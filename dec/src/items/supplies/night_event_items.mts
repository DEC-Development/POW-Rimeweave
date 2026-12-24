import { defineItem } from "@dec-development/rimeweave/item";
import { world } from "@dec-development/rimeweave/runtime";
import { sound, consume } from "../../player.mts";
import { night_event_items } from "../../creative.mts";

// ex_items/blood_meat.json
defineItem({
  creative: night_event_items,
  use: { animation: "eat", bedrockDurationTicks: 200, movementModifier: 0.7 },
  id: "blood_meat",
  cooldownCategory: "night_event",
  displayName: "血腥肉块",
  texture: "textures/items/blood_meat",
  maxStackSize: 64,
  cooldown: 200,
  onUse(self, player) {
    if (!isNight()) {
      player.sendMessage("§a白天这似乎不能引诱任何东西");
      return;
    }
    if (world.data.get<number>("dec.night") === 1) {
      player.sendMessage("§a他们已经在这了");
      return;
    }
    world.data.set("dec.night", 1);
    for (const viewer of world.getPlayers()) viewer.sendMessage("§a他们来了......");
    consume(player, self.typeId);
    sound(player.dimension, player.position, "mob.drowned.say");
  },
});

// ex_items/everlasting_winter_heart.json
defineItem({
  creative: night_event_items,
  use: { animation: "eat", bedrockDurationTicks: 200, movementModifier: 0.7 },
  id: "everlasting_winter_heart",
  cooldownCategory: "night_event",
  displayName: "永冬之心",
  texture: "textures/items/everlasting_winter_heart",
  maxStackSize: 64,
  cooldown: 200,
  onUse(self, player) {
    if (!isNight()) {
      player.sendMessage("§a太热，太亮");
      return;
    }
    if (world.data.get<number>("dec.night") === 4) {
      player.sendMessage("§a寒潮已经到来");
      return;
    }
    world.data.set("dec.night", 4);
    for (const viewer of world.getPlayers()) viewer.sendMessage("§a你的身体开始颤抖......");
    consume(player, self.typeId);
    sound(player.dimension, player.position, "conduit.activate");
  },
});

function isNight() {
  return (world.getDimension("overworld").getTimeOfDay?.() ?? 0) > 12000;
}
// 每晚仅抽签一次，物品可改写当晚结果。寒潮每 200 刻生成，其余每 400 刻。
const waves: Record<number, [string, number]> = {
  1: ["dec:event_zombie_wave", 6],
  2: ["dec:event_skeleton_wave", 6],
  3: ["dec:event_shadow_night", 3],
  4: ["dec:event_cold_wave", 7],
  5: ["dec:event_halloween", 7],
  6: ["dec:event_silent_night", 2],
};
export function tickNight(tick: number) {
  let event = world.data.get<number>("dec.night");
  if (!isNight()) {
    // Java 的夜间波次会标记原版凋灵骷髅。基岩实体使用自己的原生日间消失事件。
    const overworld = world.getDimension("overworld");
    for (const skeleton of overworld.getEntities({ typeId: "minecraft:wither_skeleton" }))
      if (skeleton.tags.includes("rw_night_wave")) skeleton.remove();
    if (event) world.data.delete("dec.night");
    return;
  }
  if (!event) {
    event = 1 + Math.floor(Math.random() * 100);
    world.data.set("dec.night", event);
  }
  if (!waves[event] || tick % (event === 4 ? 200 : 400) !== 0) return;
  const [type, limit] = waves[event];
  for (const p of world
    .getPlayers()
    .filter((p) => p.dimension.id === "overworld")
    .slice(0, limit))
    p.dimension.spawnEntity(type, p.position);
}
