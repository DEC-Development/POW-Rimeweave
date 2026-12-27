import type { Entity, EntityLocation, GameMode, Player } from "@dec-development/rimeweave/runtime";

const grace = 40;
type World = {
  getPlayers(): Player[];
  getEntity(id: string): Entity | undefined;
  sendMessage(message: string): void;
};
type Battle = {
  id: string;
  boss?: string;
  typeId: string;
  center: EntityLocation;
  participants: Set<string>;
  returnAt: Map<string, number>;
  team?: { deaths: number; awaitingRespawn: Set<string> };
  missingSince?: number;
  emptySince?: number;
};

// 清场或离线后，即使刚取到的句柄也可能在读取 isAlive、位置或写回模式时失效。
function withHandle<T>(use: () => T): T | undefined {
  try {
    return use();
  } catch {
    return undefined;
  }
}

function location(entity: Entity): EntityLocation {
  const { x, y, z } = entity.position;
  return { x, y, z, dimension: entity.dimension.id };
}

function inside({ center }: Battle, p: EntityLocation) {
  return (
    p.dimension === center.dimension &&
    Math.abs(p.x - center.x) <= 32 &&
    Math.abs(p.y - center.y) <= 32 &&
    Math.abs(p.z - center.z) <= 32
  );
}

/** 管理战场边界，事件订阅仍由框架提供。 */
export function createBossBarriers(
  world: World,
  nextStage: ReadonlyMap<string, string | undefined>,
  rules: { namespace: string; delayedStages?: ReadonlySet<string>; teamDeathLimit?: number },
) {
  const previousMode = `${rules.namespace}.barrier.previousMode`;
  const ownerKey = `${rules.namespace}.barrier.id`;
  const pendingBosses = new Map<string, { typeId: string; left: number }>();
  const battles = new Map<string, Battle>();
  function watch({ entity }: { entity: { id: string; typeId: string } }) {
    // 加载通知可能早于实体注册。
    if (nextStage.has(entity.typeId)) pendingBosses.set(entity.id, { typeId: entity.typeId, left: 20 });
  }

  function participantBattle(id: string) {
    for (const battle of battles.values()) if (battle.participants.has(id)) return battle;
  }

  function updateMode(player: Player, watching?: Battle) {
    const owner = player.data.get<string>(ownerKey);
    if (watching) {
      const mode = player.gameMode;
      if (!owner) {
        if (mode === "spectator") return;
        player.data.set(previousMode, mode);
      }
      if (owner !== watching.id) player.data.set(ownerKey, watching.id);
      if (mode !== "spectator") player.gameMode = "spectator";
    } else if (owner) {
      const mode = player.data.get<GameMode>(previousMode);
      if (mode && ["survival", "creative", "adventure", "spectator"].includes(mode))
        player.gameMode = mode;
      // 写回成功后再清标记，失效的玩家句柄留到下次上线或轮询恢复。
      player.data.delete(previousMode);
      player.data.delete(ownerKey);
    }
  }

  function finish(battle: Battle, reason: "end" | "defeat" | "offline" = "end") {
    if (!battles.delete(battle.id)) return;
    if (battle.boss) pendingBosses.delete(battle.boss);
    if (reason === "defeat") world.sendMessage("§c玩家被 Boss 击败");
    if (reason !== "end" && battle.boss) {
      const id = battle.boss;
      withHandle(() => {
        const boss = world.getEntity(id);
        if (boss?.typeId === battle.typeId && boss.isAlive) boss.remove();
      });
    }
    for (const player of world.getPlayers()) {
      withHandle(() => {
        if (player.isAlive && player.data.get(ownerKey) === battle.id) updateMode(player);
      });
    }
  }

  function load(entity: Entity) {
    const snapshot = withHandle(() => {
      if (!nextStage.has(entity.typeId) || !entity.isAlive) return;
      return { id: entity.id, typeId: entity.typeId, center: location(entity) };
    });
    if (!snapshot) return;
    const { id, typeId, center } = snapshot;
    pendingBosses.delete(id);
    for (const battle of battles.values()) {
      if (nextStage.get(battle.typeId) === typeId && inside(battle, center)) {
        if (battle.boss) pendingBosses.delete(battle.boss);
        battle.boss = id;
        battle.typeId = typeId;
        battle.missingSince = undefined;
        return;
      }
      if (battle.boss === id || battle.id === id) return;
    }
    const battle: Battle = {
      id,
      boss: id,
      typeId,
      center,
      participants: new Set(),
      team: rules.teamDeathLimit ? { deaths: 0, awaitingRespawn: new Set() } : undefined,
      returnAt: new Map(),
    };
    for (const player of world.getPlayers()) {
      withHandle(() => {
        if (!player.isAlive || !inside(battle, location(player)) || participantBattle(player.id)) return;
        const owner = player.data.get<string>(ownerKey);
        if (owner && !battles.has(owner)) updateMode(player);
        if (player.gameMode !== "spectator") battle.participants.add(player.id);
      });
    }
    if (!battle.participants.size) {
      withHandle(() => entity.remove());
      return;
    }
    battles.set(id, battle);
  }

  function updatePlayer(player: Player, now?: number) {
    const battle = participantBattle(player.id);
    if (!battle) {
      const here = battles.size ? location(player) : undefined;
      if (here) {
        for (const other of battles.values()) {
          if (inside(other, here)) return updateMode(player, other);
        }
      }
      return updateMode(player);
    }
    updateMode(player);
    if (now === undefined) return;
    const here = location(player);
    const due = battle.returnAt.get(player.id);
    if (inside(battle, here)) battle.returnAt.delete(player.id);
    else if (due === undefined) battle.returnAt.set(player.id, now + grace);
    else if (now >= due) {
      const changedDimension = here.dimension !== battle.center.dimension;
      if (changedDimension || battle.team) {
        const duration = battle.team ? (changedDimension ? 300 : 100) : 280;
        for (const effect of ["minecraft:resistance", "minecraft:weakness"]) {
          player.addEffect(effect, { duration, amplifier: 10, showParticles: false });
        }
      }
      player.teleport(battle.center);
      battle.returnAt.delete(player.id);
    }
  }

  function tick(now: number) {
    for (const [id, pending] of pendingBosses) {
      const entity = withHandle(() => world.getEntity(id));
      if (entity && withHandle(() => entity.typeId === pending.typeId)) load(entity);
      if (--pending.left <= 0) pendingBosses.delete(id);
    }
    const online = new Map<string, Player>();
    const respawning = new Set<string>();
    for (const player of world.getPlayers()) {
      const alive = withHandle(() => player.isAlive);
      if (alive) {
        online.set(player.id, player);
        participantBattle(player.id)?.team?.awaitingRespawn.delete(player.id);
      } else if (alive === false) {
        respawning.add(player.id);
        death(player.id);
      }
    }
    for (const battle of battles.values()) {
      // 掉线保留席位，清掉旧的回场倒计时。全员离线两秒后才撤场。
      let active = false;
      for (const id of battle.participants) {
        if (online.has(id) || (battle.team && respawning.has(id))) active = true;
        else battle.returnAt.delete(id);
      }
      if (active) battle.emptySince = undefined;
      else {
        battle.emptySince ??= now;
        if (now - battle.emptySince >= grace) {
          finish(battle, "offline");
          continue;
        }
      }
      const present = withHandle(() => {
        const boss = battle.boss && world.getEntity(battle.boss);
        if (!boss || boss.typeId !== battle.typeId || !boss.isAlive) return false;
        if (!inside(battle, location(boss))) boss.teleport(battle.center);
        return true;
      });
      if (present) battle.missingSince = undefined;
      else {
        battle.missingSince ??= now;
        // bosses.mts 中逃逸之魂两次延迟变身各需 60 刻。
        const delay = rules.delayedStages?.has(battle.typeId) ? 60 : 0;
        if (now - battle.missingSince >= delay + grace) finish(battle);
      }
    }
    for (const player of online.values()) withHandle(() => updatePlayer(player, now));
  }

  function death(id: string, type?: string, cause?: string) {
    if (!type || pendingBosses.get(id)?.typeId === type) pendingBosses.delete(id);
    for (const battle of battles.values()) {
      if (battle.participants.has(id)) {
        battle.returnAt.delete(id);
        if (battle.team && rules.teamDeathLimit) {
          // 死亡回调与轮询可能同时报告同一次死亡，复活前只计一次。
          if (battle.team.awaitingRespawn.has(id)) continue;
          battle.team.awaitingRespawn.add(id);
          if (++battle.team.deaths >= rules.teamDeathLimit) finish(battle, "defeat");
        } else {
          battle.participants.delete(id);
          if (!battle.participants.size) finish(battle, "defeat");
        }
      } else if (battle.boss === id && (!type || type === battle.typeId)) {
        if (!nextStage.get(battle.typeId) || cause === "selfDestruct") finish(battle);
        else battle.boss = undefined;
      }
    }
  }
  function join(player: Player) {
    withHandle(() => {
      if (player.isAlive) updatePlayer(player);
    });
  }
  return { watch, load, tick, death, join };
}
