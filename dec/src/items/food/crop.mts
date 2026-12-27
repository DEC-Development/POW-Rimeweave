import { item_cob } from "../supplies/decorations.mts";
import { item } from "@dec-development/rimeweave/item";
import { crop } from "../../creative.mts";

export const item_autumn_leaves = item("autumn_leaves", {
  creative: crop,
  compostChance: 0.3,
  name: "秋叶",
  texture: "textures/items/autumn_leaves",
  maxStackSize: 64,
});

export const item_bizarre_chilli = item("bizarre_chilli", {
  creative: crop,
  compostChance: 0.65,
  name: "奇异椒",
  texture: "textures/items/bizarre_chilli",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    const roll1 = Math.random() * 20;
    if (roll1 < 1) {
      player.addEffect("minecraft:speed", { duration: 1000, amplifier: 0 });
    }
    if (roll1 >= 1 && roll1 < 3) {
      player.addEffect("minecraft:jump_boost", { duration: 800, amplifier: 2 });
    }
    if (roll1 >= 3 && roll1 < 7) {
      player.addEffect("minecraft:jump_boost", { duration: 800, amplifier: 1 });
    }
    if (roll1 >= 7 && roll1 < 13) {
      player.addEffect("minecraft:jump_boost", { duration: 800, amplifier: 0 });
    }
    if (roll1 >= 13 && roll1 < 15) {
      player.addEffect("minecraft:regeneration", { duration: 800, amplifier: 0 });
    }
    if (roll1 >= 15 && roll1 < 16) {
      player.addEffect("minecraft:regeneration", { duration: 800, amplifier: 1 });
    }
    if (roll1 >= 16 && roll1 < 17) {
      player.addEffect("minecraft:hunger", { duration: 1200, amplifier: 0 });
    }
    if (roll1 >= 17 && roll1 < 18) {
      player.addEffect("minecraft:blindness", { duration: 400, amplifier: 0 });
    }
    if (roll1 >= 18 && roll1 < 19) {
      player.addEffect("minecraft:darkness", { duration: 800, amplifier: 0 });
    }
    if (roll1 >= 19 && roll1 < 20) {
      player.addEffect("minecraft:wither", { duration: 240, amplifier: 0 });
    }
  },
});

export const item_bracken = item("bracken", {
  creative: crop,
  compostChance: 0.3,
  name: "蕨菜",
  texture: "textures/items/bracken",
  maxStackSize: 64,
  food: {
    nutrition: 1,
    saturationModifier: 0.1,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 20,
    animation: "eat",
  },
});

export const item_corn = item("corn", {
  creative: crop,
  compostChance: 0.65,
  name: "玉米",
  texture: "textures/items/corn",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 64,
    animation: "eat",
  },
  onConsume(self, player) {
    if (player.gameMode !== "creative") player.inventory?.add(item_cob, 1);
  },
});

export const item_diamond_apple = item("diamond_apple", {
  creative: crop,
  stackedByData: true,
  name: "钻石苹果",
  texture: "textures/items/diamond_apple",
  maxStackSize: 64,
  handEquipped: false,
  food: {
    nutrition: 4,
    saturationModifier: 1,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:regeneration", { duration: 400, amplifier: 2 });
    player.addEffect("minecraft:absorption", { duration: 3600, amplifier: 2 });
    player.addEffect("minecraft:resistance", { duration: 2400, amplifier: 0 });
    player.addEffect("minecraft:fire_resistance", { duration: 2400, amplifier: 0 });
    player.addEffect("minecraft:strength", { duration: 3600, amplifier: 0 });
  },
});

export const item_diamond_apple_enchanted = item("diamond_apple_enchanted", {
  creative: crop,
  stackedByData: true,
  hoverTextColor: "light_purple",
  glint: true,
  name: "附魔钻石苹果",
  texture: "textures/items/diamond_apple",
  maxStackSize: 64,
  handEquipped: false,
  food: {
    nutrition: 6,
    saturationModifier: 1,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:regeneration", { duration: 400, amplifier: 2 });
    player.addEffect("minecraft:absorption", { duration: 3600, amplifier: 2 });
    player.addEffect("minecraft:resistance", { duration: 2400, amplifier: 1 });
    player.addEffect("minecraft:fire_resistance", { duration: 2400, amplifier: 0 });
    player.addEffect("minecraft:strength", { duration: 3600, amplifier: 0 });
    player.addEffect("minecraft:night_vision", { duration: 3600, amplifier: 0 });
    player.addEffect("minecraft:haste", { duration: 3600, amplifier: 0 });
    player.addEffect("minecraft:jump_boost", { duration: 3600, amplifier: 1 });
  },
});

export const item_emerald_apple = item("emerald_apple", {
  creative: crop,
  name: "绿宝石苹果",
  texture: "textures/items/emerald_apple",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 1,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:hero_of_the_village", { duration: 3600, amplifier: 0 });
    player.addEffect("minecraft:haste", { duration: 3600, amplifier: 1 });
    player.addEffect("minecraft:speed", { duration: 3600, amplifier: 0 });
    player.addEffect("minecraft:night_vision", { duration: 3600, amplifier: 0 });
    player.addEffect("minecraft:strength", { duration: 3600, amplifier: 1 });
    player.addEffect("minecraft:resistance", { duration: 3600, amplifier: 0 });
  },
});

export const item_emerald_apple_enchanted = item("emerald_apple_enchanted", {
  creative: crop,
  hoverTextColor: "light_purple",
  glint: true,
  name: "附魔绿宝石苹果",
  texture: "textures/items/emerald_apple",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 1,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:hero_of_the_village", { duration: 3600, amplifier: 0 });
    player.addEffect("minecraft:haste", { duration: 3600, amplifier: 1 });
    player.addEffect("minecraft:speed", { duration: 3600, amplifier: 2 });
    player.addEffect("minecraft:night_vision", { duration: 3600, amplifier: 0 });
    player.addEffect("minecraft:strength", { duration: 3600, amplifier: 1 });
    player.addEffect("minecraft:resistance", { duration: 3600, amplifier: 1 });
    player.addEffect("minecraft:jump_boost", { duration: 3600, amplifier: 0 });
    player.addEffect("minecraft:saturation", { duration: 1200, amplifier: 0 });
  },
});

export const item_fritillary = item("fritillary", {
  creative: crop,
  compostChance: 0.65,
  name: "贝母",
  texture: "textures/items/fritillary",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.6,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.removeEffect("minecraft:poison");
  },
});

export const item_houttuynia = item("houttuynia", {
  creative: crop,
  compostChance: 0.3,
  name: "折耳根",
  texture: "textures/items/houttuynia",
  maxStackSize: 64,
  food: {
    nutrition: 1,
    saturationModifier: 0.5,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 20,
    animation: "eat",
  },
  onConsume(self, player) {
    player.removeEffect("minecraft:nausea");
  },
});

export const item_iron_apple = item("iron_apple", {
  creative: crop,
  name: "铁苹果",
  texture: "textures/items/iron_apple",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 1,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:absorption", { duration: 2400, amplifier: 0 });
    player.addEffect("minecraft:resistance", { duration: 2400, amplifier: 0 });
  },
});

export const item_iron_apple_enchanted = item("iron_apple_enchanted", {
  creative: crop,
  hoverTextColor: "light_purple",
  glint: true,
  name: "附魔铁苹果",
  texture: "textures/items/iron_apple",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 1,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:resistance", { duration: 2400, amplifier: 1 });
    player.addEffect("minecraft:absorption", { duration: 2400, amplifier: 1 });
    player.addEffect("minecraft:regeneration", { duration: 1200, amplifier: 1 });
    player.addEffect("minecraft:health_boost", { duration: 3000, amplifier: 1 });
  },
});

export const item_lapis_apple = item("lapis_apple", {
  creative: crop,
  cooldownCategory: "apple",
  name: "青金石苹果",
  texture: "textures/items/lapis_apple",
  maxStackSize: 64,
  cooldown: 600,
  food: {
    nutrition: 4,
    saturationModifier: 1,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:resistance", { duration: 80, amplifier: 6 });
    player.addEffect("minecraft:speed", { duration: 400, amplifier: 1 });
    player.addEffect("minecraft:instant_health", { duration: 20, amplifier: 0 });
  },
});

export const item_leek = item("leek", {
  creative: crop,
  compostChance: 0.5,
  name: "韭菜",
  texture: "textures/items/leek",
  maxStackSize: 64,
  food: {
    nutrition: 1,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

export const item_melon_piece = item("melon_piece", {
  creative: crop,
  compostChance: 0.3,
  name: "西瓜片",
  texture: "textures/items/melon_piece",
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

export const item_mooli = item("mooli", {
  creative: crop,
  compostChance: 0.5,
  name: "白萝卜",
  texture: "textures/items/mooli",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 0.4,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

export const item_pine_cone = item("pine_cone", {
  creative: crop,
  fuelTicks: 100,
  compostChance: 0.1,
  name: "松果",
  texture: "textures/items/pine_cone",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.4,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 20,
    animation: "eat",
  },
});

export const item_redstone_apple = item("redstone_apple", {
  creative: crop,
  name: "红石苹果",
  texture: "textures/items/redstone_apple",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 1,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:absorption", { duration: 2400, amplifier: 0 });
  },
});

export const item_redstone_apple_enchanted = item("redstone_apple_enchanted", {
  creative: crop,
  hoverTextColor: "light_purple",
  glint: true,
  name: "附魔红石苹果",
  texture: "textures/items/redstone_apple",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 1,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:absorption", { duration: 3600, amplifier: 2 });
    player.addEffect("minecraft:night_vision", { duration: 2400, amplifier: 0 });
    player.addEffect("minecraft:regeneration", { duration: 3600, amplifier: 0 });
  },
});

export const item_uranium_apple = item("uranium_apple", {
  creative: crop,
  stackedByData: true,
  name: "铀苹果",
  texture: "textures/items/uranium_apple",
  maxStackSize: 64,
  handEquipped: false,
  food: {
    nutrition: 4,
    saturationModifier: 1,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:hunger", { duration: 200, amplifier: 1 });
    player.addEffect("minecraft:poison", { duration: 200, amplifier: 2 });
    player.addEffect("minecraft:strength", { duration: 200, amplifier: 7 });
    player.addEffect("minecraft:nausea", { duration: 200, amplifier: 0 });
    player.addEffect("minecraft:slowness", { duration: 200, amplifier: 2 });
  },
});
