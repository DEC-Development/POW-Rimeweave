import { brewingItems } from "../brewing-ids.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { rawFood } from "../../creative.mts";

// ex_items/a_piece_of_salmon.json
export const item_a_piece_of_salmon = defineItem({
  creative: rawFood,
  id: "a_piece_of_salmon",
  displayName: "三文鱼片",
  texture: "textures/items/a_piece_of_salmon",
  maxStackSize: 64,
  food: {
    nutrition: 1,
    saturationModifier: 0.4,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 20,
    animation: "eat",
  },
});

// ex_items/blood_worm.json
export const item_blood_worm = defineItem({
  creative: rawFood,
  id: "blood_worm",
  displayName: "血蠕虫",
  texture: "textures/items/blood_worm",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 20,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:strength", { duration: 400, amplifier: 1 });
  },
});

// ex_items/blue_jellyfish.json
export const item_blue_jellyfish = defineItem({
  creative: rawFood,
  id: "blue_jellyfish",
  displayName: "蓝水母",
  texture: "textures/items/blue_jellyfish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.2,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 7 / 10) {
      player.addEffect("minecraft:poison", { duration: 100, amplifier: 2 });
    }
    if (Math.random() < 1 / 2) {
      player.addEffect("minecraft:instant_damage", { duration: 20, amplifier: 0 });
    }
  },
});

// ex_items/coal_fish.json
export const item_coal_fish = defineItem({
  creative: rawFood,
  id: "coal_fish",
  fuelTicks: 1600,
  displayName: "煤炭鱼",
  texture: "textures/items/coal_fish",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.4,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 40,
    animation: "eat",
  },
});

// ex_items/crab_leg.json
export const item_crab_leg = defineItem({
  creative: rawFood,
  id: "crab_leg",
  displayName: "螃蟹腿",
  texture: "textures/items/crab_leg",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

// ex_items/diamond_fish.json
export const item_diamond_fish = defineItem({
  creative: rawFood,
  id: "diamond_fish",
  displayName: "钻石鱼",
  texture: "textures/items/diamond_fish",
  maxStackSize: 64,
  food: {
    nutrition: 8,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 160,
    animation: "eat",
  },
});

// ex_items/emerald_fish.json
export const item_emerald_fish = defineItem({
  creative: rawFood,
  id: "emerald_fish",
  displayName: "绿宝石鱼",
  texture: "textures/items/emerald_fish",
  maxStackSize: 64,
  food: {
    nutrition: 6,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 80,
    animation: "eat",
  },
});

// ex_items/ender_fish.json
export const item_ender_fish = defineItem({
  creative: rawFood,
  id: "ender_fish",
  cooldownCategory: "ender_fish",
  displayName: "末影鱼",
  texture: "textures/items/ender_fish",
  maxStackSize: 64,
  cooldown: 100,
  food: {
    nutrition: 3,
    saturationModifier: 0.5,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

// ex_items/frozen_fish.json
export const item_frozen_fish = defineItem({
  creative: rawFood,
  id: "frozen_fish",
  displayName: "冰霜鱼",
  texture: "textures/items/frozen_fish",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:slowness", { duration: 600, amplifier: 1 });
  },
});

// ex_items/gold_fish.json
export const item_gold_fish = defineItem({
  creative: rawFood,
  id: "gold_fish",
  displayName: "金矿鱼",
  texture: "textures/items/gold_fish",
  maxStackSize: 64,
  food: {
    nutrition: 5,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

// ex_items/intestine.json
export const item_intestine = defineItem({
  creative: rawFood,
  id: "intestine",
  displayName: "肠子",
  texture: "textures/items/intestine",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 7 / 8) {
      player.addEffect("minecraft:poison", { duration: 200, amplifier: 0 });
    }
    if (Math.random() < 2 / 3) {
      player.addEffect("minecraft:nausea", { duration: 600, amplifier: 0 });
    }
    if (Math.random() < 4 / 5) {
      player.damage(3, { cause: "magic" });
    }
  },
});

// ex_items/iron_fish.json
export const item_iron_fish = defineItem({
  creative: rawFood,
  id: "iron_fish",
  displayName: "铁矿鱼",
  texture: "textures/items/iron_fish",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 80,
    animation: "eat",
  },
});

// ex_items/lamprey.json
export const item_lamprey = defineItem({
  creative: rawFood,
  id: "lamprey",
  displayName: "七鳃鳗",
  texture: "textures/items/lamprey",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 7 / 10) {
      player.addEffect("minecraft:instant_damage", { duration: 20, amplifier: 1 });
    }
  },
});

// ex_items/moon_jellyfish.json
export const item_moon_jellyfish = defineItem({
  creative: rawFood,
  id: "moon_jellyfish",
  displayName: "海月水母",
  texture: "textures/items/moon_jellyfish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.2,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 7 / 10) {
      player.addEffect("minecraft:poison", { duration: 100, amplifier: 2 });
    }
    if (Math.random() < 3 / 4) {
      player.addEffect("minecraft:instant_damage", { duration: 20, amplifier: 0 });
    }
  },
});

// ex_items/muddy_fish.json
export const item_muddy_fish = defineItem({
  creative: rawFood,
  id: "muddy_fish",
  displayName: "泥鱼",
  texture: "textures/items/muddy_fish",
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
  onConsume(self, player) {
    if (Math.random() < 1 / 2) {
      player.addEffect("minecraft:slowness", { duration: 200, amplifier: 0 });
    }
  },
});

// ex_items/nautilus_alive.json
export const item_nautilus_alive = defineItem({
  creative: rawFood,
  stackedByData: true,
  id: "nautilus_alive",
  displayName: "活的鹦鹉螺",
  texture: "textures/items/nautilus_alive",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.4,
    convertsTo: "minecraft:nautilus_shell",
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

// ex_items/perch.json
export const item_perch = defineItem({
  creative: rawFood,
  id: "perch",
  displayName: "鲈鱼",
  texture: "textures/items/perch",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

// ex_items/pink_jellyfish.json
export const item_pink_jellyfish = defineItem({
  creative: rawFood,
  id: "pink_jellyfish",
  displayName: "粉水母",
  texture: "textures/items/pink_jellyfish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.2,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 7 / 10) {
      player.addEffect("minecraft:poison", { duration: 100, amplifier: 3 });
    }
  },
});

// ex_items/poison_fish.json
export const item_poison_fish = defineItem({
  creative: rawFood,
  id: "poison_fish",
  displayName: "剧毒鱼",
  texture: "textures/items/poison_fish",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 9 / 10) {
      player.addEffect("minecraft:poison", { duration: 100, amplifier: 3 });
    }
  },
});

// ex_items/sardine.json
export const item_sardine = defineItem({
  creative: rawFood,
  id: "sardine",
  displayName: "沙丁鱼",
  texture: "textures/items/sardine",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

// ex_items/sea_urchin.json
export const item_sea_urchin = defineItem({
  creative: rawFood,
  stackedByData: false,
  id: "sea_urchin",
  displayName: "海胆",
  texture: "textures/items/sea_urchin",
  maxStackSize: 64,
  handEquipped: false,
  food: {
    nutrition: 3,
    saturationModifier: 0.5,
    alwaysEdible: false,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:poison", { duration: 100, amplifier: 1 });
  },
});

// ex_items/skeleton_fish.json
export const item_skeleton_fish = defineItem({
  creative: rawFood,
  id: "skeleton_fish",
  displayName: "骷髅鱼",
  texture: "textures/items/skeleton_fish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.4,
    alwaysEdible: false,
    convertsTo: "minecraft:bone",
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

// ex_items/snailfish.json
export const item_snailfish = defineItem({
  creative: rawFood,
  id: brewingItems.snailfish,
  displayName: "狮子鱼",
  texture: "textures/items/snailfish",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 8 / 10) {
      player.addEffect("minecraft:poison", { duration: 400, amplifier: 1 });
    }
  },
});

// ex_items/tropical_fish.json
export const item_tropical_fish = defineItem({
  creative: rawFood,
  id: "tropical_fish",
  displayName: "热带鱼",
  texture: "textures/items/tropical_fish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

// ex_items/yellow_jellyfish.json
export const item_yellow_jellyfish = defineItem({
  creative: rawFood,
  id: "yellow_jellyfish",
  displayName: "黄水母",
  texture: "textures/items/yellow_jellyfish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.2,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 7 / 10) {
      player.addEffect("minecraft:poison", { duration: 100, amplifier: 2 });
    }
  },
});

// ex_items/zombie_brain.json
export const item_zombie_brain = defineItem({
  creative: rawFood,
  id: "zombie_brain",
  displayName: "僵尸大脑",
  texture: "textures/items/zombie_brain",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 9 / 10) {
      player.addEffect("minecraft:poison", { duration: 300, amplifier: 0 });
    }
    if (Math.random() < 1 / 2) {
      player.addEffect("minecraft:nausea", { duration: 400, amplifier: 0 });
    }
  },
});

// ex_items/zombie_fish.json
export const item_zombie_fish = defineItem({
  creative: rawFood,
  id: "zombie_fish",
  displayName: "僵尸鱼",
  texture: "textures/items/zombie_fish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 3 / 10) {
      player.addEffect("minecraft:poison", { duration: 200, amplifier: 0 });
    }
    if (Math.random() < 1 / 4) {
      player.addEffect("minecraft:hunger", { duration: 600, amplifier: 0 });
    }
  },
});
