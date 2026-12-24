import { brewingItems } from "../brewing-ids.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { potion } from "../../creative.mts";

// ex_items/haste_potion.json
export const item_haste_potion = defineItem({
  creative: potion,
  stackedByData: false,
  id: brewingItems.haste_potion,
  glint: true,
  displayName: "挖掘药水",
  texture: "textures/items/haste_potion",
  maxStackSize: 1,
  handEquipped: false,
  food: {
    nutrition: 0,
    saturationModifier: 1,
    alwaysEdible: true,
    convertsTo: "minecraft:glass_bottle",
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "drink",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:haste", { duration: 6000, amplifier: 0 });
  },
});

// ex_items/resistance_potion.json
export const item_resistance_potion = defineItem({
  creative: potion,
  stackedByData: false,
  id: brewingItems.resistance_potion,
  glint: true,
  displayName: "抗性药水",
  texture: "textures/items/resistance_potion",
  maxStackSize: 1,
  handEquipped: false,
  food: {
    nutrition: 0,
    saturationModifier: 1,
    alwaysEdible: true,
    convertsTo: "minecraft:glass_bottle",
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "drink",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:resistance", { duration: 6000, amplifier: 0 });
  },
});
