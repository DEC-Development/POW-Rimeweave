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
  type DimensionId,
  type Entity,
  type GameMode,
  type Player,
  type Vector3,
} from "@dec-development/rimeweave/runtime";

// 原包中由 DecBossController 管理的实体。阶段转换仍复用同一处战场。
const bosses = new Set(
  [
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
  ].map((type) => world.typeId(type)),
);
const finalStages = new Set(
  [
    entity_leaves_golem,
    entity_king_of_pillager,
    entity_abyssal_controller,
    entity_predators,
    entity_enchant_illager_2,
    entity_escaped_soul_entity,
    entity_host_of_deep_2,
    entity_ash_knight,
    entity_everlasting_winter_ghast_1,
  ].map((type) => world.typeId(type)),
);
const previousMode = "dec.barrier.previousMode";
const ownerKey = "dec.barrier.id";
const isBarrierBoss = (typeId: string) => bosses.has(typeId);
type World = {
  getPlayers(): Player[];
  getEntity(id: string): Entity | undefined;
  sendMessage(message: string): void;
};
type Battle = {
  id: string;
  boss: string;
  dimension: DimensionId;
  center: Vector3;
  participants: Set<string>;
  returnAt: Map<string, number>;
  missingSince?: number;
};

function inside(battle: Battle, player: Pick<Entity, "position" | "dimension">) {
  const p = player.position,
    c = battle.center;
  return (
    player.dimension.id === battle.dimension &&
    Math.abs(p.x - c.x) <= 32 &&
    Math.abs(p.y - c.y) <= 32 &&
    Math.abs(p.z - c.z) <= 32
  );
}

/** 管理原包的战场边界，事件订阅仍由框架提供。 */
export function bossBarriers(world: World) {
  const pendingBosses = new Map<string, number>();
  const watch = ({ entity }: { entity: { id: string; typeId: string } }) => {
    // 某些加载器先通知加载，再把实体放进世界注册表。
    if (isBarrierBoss(entity.typeId)) pendingBosses.set(entity.id, 20);
  };

  const battles = new Map<string, Battle>();
  function restore(player: Player, id?: string) {
    const owner = player.data.get<string>(ownerKey);
    if (!owner || (id && owner !== id)) return;
    const mode = player.data.get<GameMode>(previousMode);
    if (mode && ["survival", "creative", "adventure", "spectator"].includes(mode))
      player.gameMode = mode;
    player.data.delete(previousMode);
    player.data.delete(ownerKey);
  }
  function finish(battle: Battle, failed = false) {
    battles.delete(battle.id);
    for (const player of world.getPlayers()) restore(player, battle.id);
    if (failed) {
      world.sendMessage("§c玩家被 Boss 击败");
      world.getEntity(battle.boss)?.remove();
    }
  }
  function load(entity: Entity) {
    if (!isBarrierBoss(entity.typeId)) return;
    for (const battle of battles.values()) {
      if (inside(battle, entity)) {
        battle.boss = entity.id;
        return;
      }
    }
    const position = entity.position;
    const battle: Battle = {
      id: entity.id,
      boss: entity.id,
      dimension: entity.dimension.id,
      center: { x: position.x, y: position.y, z: position.z },
      participants: new Set(),
      returnAt: new Map(),
    };
    for (const player of world.getPlayers())
      if (inside(battle, player)) battle.participants.add(player.id);
    if (!battle.participants.size) {
      entity.remove();
      return;
    }
    battles.set(battle.id, battle);
  }
  function tick(now: number) {
    for (const [id, left] of pendingBosses) {
      const loaded = world.getEntity(id);
      if (loaded) {
        load(loaded);
        pendingBosses.delete(id);
      } else if (left <= 1) pendingBosses.delete(id);
      else pendingBosses.set(id, left - 1);
    }
    const players = world.getPlayers();
    // 玩家加入事件可能早于实体注册。下一次周期再修复遗留状态。
    for (const player of players) {
      const owner = player.data.get<string>(ownerKey);
      if (owner && !battles.has(owner)) restore(player);
    }
    for (const battle of battles.values()) {
      const boss = world.getEntity(battle.boss);
      // 实体卸载后允许阶段后继接管。若两秒后仍没有实体，释放旁观者。
      if (boss) battle.missingSince = undefined;
      else if (battle.missingSince === undefined) battle.missingSince = now;
      else if (now - battle.missingSince >= 40) {
        finish(battle);
        continue;
      }
      if (boss && boss.isAlive && !inside(battle, boss))
        boss.teleport({ ...battle.center, dimension: battle.dimension });
      for (const player of players) {
        const present = inside(battle, player);
        if (battle.participants.has(player.id)) {
          if (present) battle.returnAt.delete(player.id);
          else if (!battle.returnAt.has(player.id)) battle.returnAt.set(player.id, now + 40);
          else if (now >= battle.returnAt.get(player.id)!) {
            if (player.dimension.id !== battle.dimension) {
              player.addEffect("minecraft:resistance", {
                duration: 280,
                amplifier: 10,
                showParticles: false,
              });
              player.addEffect("minecraft:weakness", {
                duration: 280,
                amplifier: 10,
                showParticles: false,
              });
            }
            player.teleport({ ...battle.center, dimension: battle.dimension });
            battle.returnAt.delete(player.id);
          }
        } else if (present) {
          if (!player.data.get<string>(ownerKey)) {
            player.data.set(previousMode, player.gameMode);
            player.data.set(ownerKey, battle.id);
            player.gameMode = "spectator";
          }
        } else restore(player, battle.id);
      }
    }
  }
  function death(id: string, type?: string, cause?: string) {
    for (const battle of [...battles.values()]) {
      if (battle.participants.has(id)) finish(battle, true);
      else if (battle.boss === id && (finalStages.has(type ?? "") || cause === "selfDestruct"))
        finish(battle);
    }
  }
  function join(player: Player) {
    const owner = player.data.get<string>(ownerKey);
    if (owner && !battles.has(owner)) restore(player);
  }
  return { watch, load, tick, death, join };
}
