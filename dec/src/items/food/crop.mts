import {
  item_cob,
} from "../../content.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { crop } from "../../creative.mts";

// ex_items/autumn_leaves.json
export const item_autumn_leaves = defineItem({
  creative: crop,
  id: "autumn_leaves",
  compostChance: 0.3,
  displayName: "秋叶",
  texture: "textures/items/autumn_leaves",
  maxStackSize: 64,
});

// ex_items/bizarre_chilli.json
export const item_bizarre_chilli = defineItem({
  creative: crop,
  id: "bizarre_chilli",
  compostChance: 0.65,
  displayName: "奇异椒",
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

// ex_items/bracken.json
export const item_bracken = defineItem({
  creative: crop,
  id: "bracken",
  compostChance: 0.3,
  displayName: "蕨菜",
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

// ex_items/corn.json
export const item_corn = defineItem({
  creative: crop,
  id: "corn",
  compostChance: 0.65,
  displayName: "玉米",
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

// ex_items/diamond_apple.json
export const item_diamond_apple = defineItem({
  creative: crop,
  stackedByData: true,
  id: "diamond_apple",
  displayName: "钻石苹果",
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

// ex_items/diamond_apple_enchanted.json
export const item_diamond_apple_enchanted = defineItem({
  creative: crop,
  stackedByData: true,
  hoverTextColor: "light_purple",
  id: "diamond_apple_enchanted",
  glint: true,
  displayName: "附魔钻石苹果",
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

// ex_items/emerald_apple.json
export const item_emerald_apple = defineItem({
  creative: crop,
  id: "emerald_apple",
  displayName: "绿宝石苹果",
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

// ex_items/emerald_apple_enchanted.json
export const item_emerald_apple_enchanted = defineItem({
  creative: crop,
  hoverTextColor: "light_purple",
  id: "emerald_apple_enchanted",
  glint: true,
  displayName: "附魔绿宝石苹果",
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

// ex_items/fritillary.json
export const item_fritillary = defineItem({
  creative: crop,
  id: "fritillary",
  compostChance: 0.65,
  displayName: "贝母",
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

// ex_items/houttuynia.json
export const item_houttuynia = defineItem({
  creative: crop,
  id: "houttuynia",
  compostChance: 0.3,
  displayName: "折耳根",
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

// ex_items/iron_apple.json
export const item_iron_apple = defineItem({
  creative: crop,
  id: "iron_apple",
  displayName: "铁苹果",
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

// ex_items/iron_apple_enchanted.json
export const item_iron_apple_enchanted = defineItem({
  creative: crop,
  hoverTextColor: "light_purple",
  id: "iron_apple_enchanted",
  glint: true,
  displayName: "附魔铁苹果",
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

// ex_items/lapis_apple.json
export const item_lapis_apple = defineItem({
  creative: crop,
  id: "lapis_apple",
  cooldownCategory: "apple",
  displayName: "青金石苹果",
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

// ex_items/leek.json
export const item_leek = defineItem({
  creative: crop,
  id: "leek",
  compostChance: 0.5,
  displayName: "韭菜",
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

// ex_items/melon_piece.json
export const item_melon_piece = defineItem({
  creative: crop,
  id: "melon_piece",
  compostChance: 0.3,
  displayName: "西瓜片",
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

// ex_items/mooli.json
export const item_mooli = defineItem({
  creative: crop,
  id: "mooli",
  compostChance: 0.5,
  displayName: "白萝卜",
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

// ex_items/pine_cone.json
export const item_pine_cone = defineItem({
  creative: crop,
  id: "pine_cone",
  fuelTicks: 100,
  compostChance: 0.1,
  displayName: "松果",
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

// ex_items/redstone_apple.json
export const item_redstone_apple = defineItem({
  creative: crop,
  id: "redstone_apple",
  displayName: "红石苹果",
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

// ex_items/redstone_apple_enchanted.json
export const item_redstone_apple_enchanted = defineItem({
  creative: crop,
  hoverTextColor: "light_purple",
  id: "redstone_apple_enchanted",
  glint: true,
  displayName: "附魔红石苹果",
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

// ex_items/uranium_apple.json
export const item_uranium_apple = defineItem({
  creative: crop,
  stackedByData: true,
  id: "uranium_apple",
  displayName: "铀苹果",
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
