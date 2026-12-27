import { defineBlock } from "@dec-development/rimeweave/block";
import { hud, vec, world, type EntityRef, type Player, type ScriptBlock, type SlotExchange } from "@dec-development/rimeweave/runtime";
import { At, Stack, Text } from "@dec-development/rimeweave/ui";
import { dec } from "./dec.mts";
import { entity_headless_guard, entity_ancient_stone, entity_ancient_stone_1 } from "./entities/stone-guardians.mts";
import { entity_intentions_first, entity_intentions_second, entity_intentions_third } from "./entities/intentions.mts";
import { entity_god_of_guard_first, entity_god_of_guard_second, entity_god_of_guard_third } from "./entities/guard-god.mts";

export const ruinStages = {
  cave: [entity_headless_guard],
  ancient: [entity_ancient_stone, entity_ancient_stone_1],
  mind: [entity_intentions_first, entity_intentions_second, entity_intentions_third],
  guard: [entity_god_of_guard_first, entity_god_of_guard_second, entity_god_of_guard_third],
} as const;

const offerings = [
  [dec.blue_gem, 5], [dec.red_gem, 5], [dec.heart_egg, 1],
  [dec.spurt_egg, 1], [dec.ender_egg, 1], [dec.magic_crystal, 1],
] as const;
const recipe = "蓝宝石和红宝石各 5，活力蛋、迸发蛋、末影蛋、魔法水晶各 1";

function preparePayment(player: Player) {
  if (player.gameMode === "creative") return () => true;
  const bag = player.inventory;
  if (!bag) return;
  const edits: SlotExchange[] = [];
  for (const [item, count] of offerings) {
    let left: number = count;
    for (let slot = 0; slot < Math.min(36, bag.size) && left; slot++) {
      const stack = bag.get(slot);
      if (!stack || !world.matchesType(stack, item)) continue;
      const used = Math.min(left, stack.count);
      edits.push({ slot, consume: stack, count: used });
      left -= used;
    }
    if (left) return;
  }
  return () => bag.exchange(edits);
}

async function challenge(block: ScriptBlock, player: Player, name: string, stages: readonly EntityRef[]) {
  const { dimension, position } = block;
  if (dimension.id !== "dec:mistvale" || !["survival", "adventure", "creative"].includes(player.gameMode)) return;
  const spawn = vec.add(position, vec.of(0.5, 1, 0.5));
  const cost = player.gameMode === "creative" ? "创造模式不消耗材料" : recipe;
  player.sendMessage(`§6${name}  §f${cost}`);
  let poll;
  try {
    poll = hud?.openChoices?.(player, {
      title: `召唤${name}`,
      rows: [{ label: "队友到齐后确认", choices: ["取消", "确认召唤"], selected: 0 }],
      preview: () => Stack([
        At(12, 12, Text(name, { width: 210, height: 13 })),
        At(12, 36, Text(player.gameMode === "creative" ? cost : "蓝宝石和红宝石各 5", { width: 210, height: 13 })),
        At(12, 54, Text(player.gameMode === "creative" ? "" : "活力蛋、迸发蛋、末影蛋、魔法水晶各 1", { width: 230, height: 13 })),
      ]),
    });
  } catch (error) {
    if (!(error instanceof Error && error.message === "This runtime does not support choice forms")) throw error;
  }
  if (poll) {
    for (;;) {
      await block.waitTicks(1);
      if (!player.isAlive || player.dimension.id !== dimension.id || vec.distance(player.position, spawn) > 7) return;
      const result = poll();
      if (result === undefined) continue;
      if (result?.[0] !== 1) return;
      break;
    }
  } else if (!player.movement.sneaking) {
    player.sendMessage("§e潜行并空手使用祭台确认召唤");
    return;
  }
  // 弹窗期间可能换人、换物或已有队友开战。用确认时的状态一次结算。
  if (player.gameMode === "spectator" || dimension.getBlock(position)?.typeId !== block.typeId) return;
  if (dimension.getEntities({ location: spawn, radius: 56 }).some(e =>
    e.isAlive && stages.some(stage => world.matchesType(e, stage)))) {
    player.sendMessage("§c本场战斗已经开始");
    return;
  }
  const pay = preparePayment(player);
  if (!pay) {
    player.sendMessage(`§c召唤材料不足  ${recipe}`);
    return;
  }
  // 生成失败时背包保持原样。生成与扣费之间不等待，若槽位已变则撤销本次生成。
  const boss = dimension.spawnEntity(stages[0], spawn);
  let paid = false;
  try {
    paid = pay();
  } finally {
    if (!paid) boss.remove();
  }
  if (!paid) {
    player.sendMessage("§c材料已变动，召唤取消");
    return;
  }
  world.sendMessage(`§6${player.name} 唤醒了${name}`);
}

const altar = {
  texture: "textures/blocks/boss_keeper_block", mapColor: "#FCBA46", light: 15, lightDampening: 15,
  dropsSelf: false, explosionResistance: 3600000, destroyTime: 100000, pistonReaction: "block",
} as const;
export const caveAltar = defineBlock({
  ...altar, id: "headless_cave_summoner", displayName: "无头守卫祭台",
  onInteract(block, player) { return challenge(block, player, "无头守卫", ruinStages.cave); },
});
export const ancientAltar = defineBlock({
  ...altar, id: "ancient_temple_summoner", displayName: "远古石像祭台",
  onInteract(block, player) { return challenge(block, player, "远古石像", ruinStages.ancient); },
});
export const mindAltar = defineBlock({
  ...altar, id: "mind_sanctuary_summoner", displayName: "念之祭台",
  onInteract(block, player) {
    return challenge(block, player, "念", ruinStages.mind);
  },
});
export const guardAltar = defineBlock({
  ...altar, id: "desert_labyrinth_summoner", displayName: "守卫战神祭台",
  onInteract(block, player) {
    return challenge(block, player, "守卫战神", ruinStages.guard);
  },
});
