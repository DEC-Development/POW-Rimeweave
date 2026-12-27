import {
  entity_leaves_golem,
  entity_king_of_pillager,
  entity_abyssal_controller,
  entity_predators,
  entity_enchant_illager,
  entity_enchant_illager_1,
  entity_enchant_illager_2,
  entity_escaped_soul,
  entity_escaped_soul_1,
  entity_escaped_soul_2,
  entity_escaped_soul_entity,
  entity_host_of_deep,
  entity_host_of_deep_1,
  entity_host_of_deep_2,
  entity_ash_knight,
  entity_everlasting_winter_ghast,
  entity_everlasting_winter_ghast_1,
} from "./bosses.mts";
import {
  world,
  type Entity,
  type EntityLocation,
  type GameMode,
  type Player,
} from "@dec-development/rimeweave/runtime";

// 只允许同一条链的下一阶段接管。逃逸之魂的 _3 是召唤最终实体的隐形载体。
const nextStage = new Map<string, string | undefined>();
for (const chain of [
  [entity_leaves_golem],
  [entity_king_of_pillager],
  [entity_abyssal_controller],
  [entity_predators],
  [entity_enchant_illager, entity_enchant_illager_1, entity_enchant_illager_2],
  [entity_escaped_soul, entity_escaped_soul_1, entity_escaped_soul_2, entity_escaped_soul_entity],
  [entity_host_of_deep, entity_host_of_deep_1, entity_host_of_deep_2],
  [entity_ash_knight],
  [entity_everlasting_winter_ghast, entity_everlasting_winter_ghast_1],
]) {
  const ids = chain.map((type) => world.typeId(type));
  ids.forEach((id, i) => nextStage.set(id, ids[i + 1]));
}
const delayedStages = new Set([world.typeId(entity_escaped_soul_1), world.typeId(entity_escaped_soul_2)]);
const grace = 40;
const previousMode = "dec.barrier.previousMode";
const ownerKey = "dec.barrier.id";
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
export function bossBarriers(world: World) {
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
      if (here.dimension !== battle.center.dimension) {
        for (const effect of ["minecraft:resistance", "minecraft:weakness"]) {
          player.addEffect(effect, { duration: 280, amplifier: 10, showParticles: false });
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
    for (const player of world.getPlayers()) {
      const alive = withHandle(() => player.isAlive);
      if (alive) online.set(player.id, player);
      else if (alive === false) death(player.id);
    }
    for (const battle of battles.values()) {
      // 掉线保留席位，清掉旧的回场倒计时。全员离线两秒后才撤场。
      let active = false;
      for (const id of battle.participants) {
        if (online.has(id)) active = true;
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
        const delay = delayedStages.has(battle.typeId) ? 60 : 0;
        if (now - battle.missingSince >= delay + grace) finish(battle);
      }
    }
    for (const player of online.values()) withHandle(() => updatePlayer(player, now));
  }

  function death(id: string, type?: string, cause?: string) {
    if (!type || pendingBosses.get(id)?.typeId === type) pendingBosses.delete(id);
    for (const battle of battles.values()) {
      if (battle.participants.delete(id)) {
        battle.returnAt.delete(id);
        if (!battle.participants.size) finish(battle, "defeat");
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
