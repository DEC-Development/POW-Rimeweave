import { defineItem } from "@dec-development/rimeweave/item";
import { cookedFood } from "../../creative.mts";

// ex_items/cooked_brain.json
export const item_cooked_brain = defineItem({
  creative: cookedFood,
  id: "cooked_brain",
  displayName: "煮熟的大脑",
  texture: "textures/items/cooked_brain",
  maxStackSize: 64,
  food: {
    nutrition: 5,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 3 / 10) {
      player.addEffect("minecraft:nausea", { duration: 300, amplifier: 0 });
    }
  },
});

// ex_items/crab_leg_cooked.json
export const item_crab_leg_cooked = defineItem({
  creative: cookedFood,
  id: "crab_leg_cooked",
  displayName: "烤熟的螃蟹腿",
  texture: "textures/items/crab_leg_cooked",
  maxStackSize: 64,
  food: {
    nutrition: 5,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

// ex_items/fried_egg.json
export const item_fried_egg = defineItem({
  creative: cookedFood,
  id: "fried_egg",
  displayName: "煎蛋",
  texture: "textures/items/fried_egg",
  maxStackSize: 64,
  food: {
    nutrition: 5,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

// ex_items/fried_melon_seed.json
export const item_fried_melon_seed = defineItem({
  creative: cookedFood,
  id: "fried_melon_seed",
  displayName: "炒瓜子",
  texture: "textures/items/fried_melon_seed",
  maxStackSize: 64,
  food: {
    nutrition: 1,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 20,
    animation: "eat",
  },
});

// ex_items/perch_cooked.json
export const item_perch_cooked = defineItem({
  creative: cookedFood,
  id: "perch_cooked",
  displayName: "烤鲈鱼",
  texture: "textures/items/perch_cooked",
  maxStackSize: 64,
  food: {
    nutrition: 6,
    saturationModifier: 0.8,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

// ex_items/tropical_fish_cooked.json
export const item_tropical_fish_cooked = defineItem({
  creative: cookedFood,
  id: "tropical_fish_cooked",
  displayName: "烤熟的热带鱼",
  texture: "textures/items/tropical_fish_cooked",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});
