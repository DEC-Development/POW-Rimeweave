import { registerBosses } from "../combat/melee.mts";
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
import { world } from "@dec-development/rimeweave/runtime";
import { createBossBarriers } from "../../../shared/boss-barrier.mts";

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

// DEC 武器对附加首领也要遵循 Boss 限制。战斗与阶段交接由 wb 自行管理。
registerBosses(
  "wb:headless_guard", "wb:ancient_stone", "wb:ancient_stone_1",
  "wb:intentions_first", "wb:intentions_second", "wb:intentions_third",
  "wb:god_of_guard_first", "wb:god_of_guard_second", "wb:god_of_guard_third",
);

export function bossBarriers(game: typeof world) {
  return createBossBarriers(game, nextStage, { namespace: "dec", delayedStages });
}
