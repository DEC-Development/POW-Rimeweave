import {
  item_wine_glass,
} from "../../content.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { miscFood } from "../../creative.mts";

// ex_items/a_bowl_of_rice.json
export const item_a_bowl_of_rice = defineItem({
  creative: miscFood,
  id: "a_bowl_of_rice",
  displayName: "一碗饭",
  texture: "textures/items/a_bowl_of_rice",
  maxStackSize: 64,
  food: {
    nutrition: 10,
    saturationModifier: 0.6,
    convertsTo: "minecraft:bowl",
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 40,
    animation: "eat",
  },
});

// ex_items/apple_juice.json
export const item_apple_juice = defineItem({
  creative: miscFood,
  id: "apple_juice",
  displayName: "苹果汁",
  texture: "textures/items/apple_juice",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "drink",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:regeneration", { duration: 400, amplifier: 1 });
  },
});

// ex_items/apple_pie.json
export const item_apple_pie = defineItem({
  creative: miscFood,
  id: "apple_pie",
  displayName: "苹果派",
  texture: "textures/items/apple_pie",
  maxStackSize: 64,
  food: {
    nutrition: 12,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:regeneration", { duration: 400, amplifier: 2 });
  },
});

// ex_items/brain_rice.json
export const item_brain_rice = defineItem({
  creative: miscFood,
  id: "brain_rice",
  displayName: "脑花拌饭",
  texture: "textures/items/brain_rice",
  maxStackSize: 64,
  food: {
    nutrition: 13,
    saturationModifier: 1,
    alwaysEdible: true,
    convertsTo: "minecraft:bowl",
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 40,
    animation: "eat",
  },
});

// ex_items/candy.json
export const item_candy = defineItem({
  creative: miscFood,
  id: "candy",
  displayName: "糖果",
  texture: "textures/items/candy",
  maxStackSize: 64,
  food: {
    nutrition: 1,
    saturationModifier: 0.4,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

// ex_items/chocolate_cookie.json
export const item_chocolate_cookie = defineItem({
  creative: miscFood,
  id: "chocolate_cookie",
  displayName: "巧克力饼干",
  texture: "textures/items/chocolate_cookie",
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

// ex_items/chocolates.json
export const item_chocolates = defineItem({
  creative: miscFood,
  id: "chocolates",
  displayName: "巧克力",
  texture: "textures/items/chocolates",
  maxStackSize: 64,
  food: {
    nutrition: 7,
    saturationModifier: 0.6,
    convertsTo: "minecraft:paper",
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 8 / 11) {
      player.addEffect("minecraft:speed", { duration: 400, amplifier: 0 });
    }
  },
});

// ex_items/coffee_of_lileyi.json
export const item_coffee_of_lileyi = defineItem({
  creative: miscFood,
  id: "coffee_of_lileyi",
  displayName: "LiLeyi的咖啡",
  texture: "textures/items/coffee_of_lileyi",
  maxStackSize: 64,
  food: {
    nutrition: 0,
    saturationModifier: 1,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "drink",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:hero_of_the_village", { duration: 12000, amplifier: 0 });
    player.addEffect("minecraft:haste", { duration: 12000, amplifier: 1 });
    player.addEffect("minecraft:speed", { duration: 12000, amplifier: 0 });
    player.addEffect("minecraft:night_vision", { duration: 12000, amplifier: 0 });
    player.addEffect("minecraft:strength", { duration: 12000, amplifier: 0 });
    player.addEffect("minecraft:resistance", { duration: 12000, amplifier: 0 });
    player.addEffect("minecraft:fire_resistance", { duration: 12000, amplifier: 0 });
    player.addEffect("minecraft:water_breathing", { duration: 12000, amplifier: 0 });
    player.addEffect("minecraft:regeneration", { duration: 12000, amplifier: 0 });
    player.addEffect("minecraft:absorption", { duration: 12000, amplifier: 0 });
  },
});

// ex_items/gingerbread_man.json
export const item_gingerbread_man = defineItem({
  creative: miscFood,
  id: "gingerbread_man",
  displayName: "姜饼人",
  texture: "textures/items/gingerbread_man",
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
    player.addEffect("minecraft:regeneration", { duration: 100, amplifier: 1 });
  },
});

// ex_items/ice_cream.json
export const item_ice_cream = defineItem({
  creative: miscFood,
  id: "ice_cream",
  displayName: "冰淇淋",
  texture: "textures/items/ice_cream",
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

// ex_items/leek_cooked.json
export const item_leek_cooked = defineItem({
  creative: miscFood,
  id: "leek_cooked",
  displayName: "熟韭菜",
  texture: "textures/items/leek_cooked",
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

// ex_items/magic_ice_cream.json
export const item_magic_ice_cream = defineItem({
  creative: miscFood,
  id: "magic_ice_cream",
  cooldownCategory: "magic_ice_cream",
  displayName: "魔法冰淇淋",
  texture: "textures/items/magic_ice_cream",
  maxStackSize: 64,
  cooldown: 1200,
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
  onConsume(self, player) {
    player.addEffect("minecraft:resistance", { duration: 80, amplifier: 4 });
    player.addEffect("minecraft:slowness", { duration: 80, amplifier: 4 });
  },
});

// ex_items/potato_rice.json
export const item_potato_rice = defineItem({
  creative: miscFood,
  id: "potato_rice",
  displayName: "土豆焖饭",
  texture: "textures/items/potato_rice",
  maxStackSize: 64,
  food: {
    nutrition: 15,
    saturationModifier: 0.8,
    alwaysEdible: true,
    convertsTo: "minecraft:bowl",
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 40,
    animation: "eat",
  },
});

// ex_items/pumpkin_candy.json
export const item_pumpkin_candy = defineItem({
  creative: miscFood,
  id: "pumpkin_candy",
  displayName: "南瓜糖",
  texture: "textures/items/pumpkin_candy",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 1.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

// ex_items/rice.json
export const item_rice = defineItem({
  creative: miscFood,
  id: "rice",
  displayName: "大米",
  texture: "textures/items/rice",
  maxStackSize: 64,
  food: {
    nutrition: 1,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 20,
    animation: "eat",
  },
});

// ex_items/rice_wine.json
export const item_rice_wine = defineItem({
  creative: miscFood,
  id: "rice_wine",
  displayName: "米酒",
  texture: "textures/items/rice_wine",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.4,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 36,
    animation: "drink",
  },
  onConsume(self, player) {
    if (Math.random() < 3 / 10) {
      player.addEffect("minecraft:nausea", { duration: 1200, amplifier: 0 });
    }
    if (player.gameMode !== "creative") player.inventory?.add(item_wine_glass, 1);
  },
});

// ex_items/tofu.json
export const item_tofu = defineItem({
  creative: miscFood,
  id: "tofu",
  displayName: "豆腐",
  texture: "textures/items/tofu",
  maxStackSize: 64,
  food: {
    nutrition: 8,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 20,
    animation: "eat",
  },
});
