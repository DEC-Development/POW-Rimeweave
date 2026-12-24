import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { isNight } from "../../events/night.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { world } from "@dec-development/rimeweave/runtime";
import { sound } from "../../effects.mts";
import { consume } from "../use.mts";
import { night_event_items } from "../../creative.mts";

// ex_items/blood_meat.json
export const item_blood_meat = defineItem({
  creative: night_event_items,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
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
    sound(player.dimension, player.position, vanillaSounds["entity.drowned.ambient"]);
  },
});

// ex_items/everlasting_winter_heart.json
export const item_everlasting_winter_heart = defineItem({
  creative: night_event_items,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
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
    sound(player.dimension, player.position, vanillaSounds["block.conduit.activate"]);
  },
});
