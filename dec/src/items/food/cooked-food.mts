import { item } from "@dec-development/rimeweave/item";
import { cookedFood } from "../../creative.mts";

export const item_cooked_brain = item("cooked_brain", {
  creative: cookedFood,
  name: "煮熟的大脑",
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

export const item_crab_leg_cooked = item("crab_leg_cooked", {
  creative: cookedFood,
  name: "烤熟的螃蟹腿",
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

export const item_fried_egg = item("fried_egg", {
  creative: cookedFood,
  name: "煎蛋",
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

export const item_fried_melon_seed = item("fried_melon_seed", {
  creative: cookedFood,
  name: "炒瓜子",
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

export const item_perch_cooked = item("perch_cooked", {
  creative: cookedFood,
  name: "烤鲈鱼",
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

export const item_tropical_fish_cooked = item("tropical_fish_cooked", {
  creative: cookedFood,
  name: "烤熟的热带鱼",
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
