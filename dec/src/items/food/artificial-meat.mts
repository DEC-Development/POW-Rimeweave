import { item } from "@dec-development/rimeweave/item";
import { defineRecipe } from "@dec-development/rimeweave/recipe";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import { decorations, miscFood } from "../../creative.mts";

export const item_artificial_meat = item("artificial_meat", {
  creative: miscFood,
  name: "人造肉",
  texture: "textures/items/artificial_meat",
  food: { nutrition: 4, saturationModifier: 0.5 },
  use: { animation: "eat", durationTicks: 32, movementModifier: 0.4 },
  // 原包在 filepack/db14.ts 的 consumed 事件中施加饥饿。
  onConsume(self, player) {
    player.addEffect("minecraft:hunger", { duration: 20, amplifier: 1 });
  },
});

export const item_artificial_meat_creator_off = item("artificial_meat_creator_off", {
  creative: decorations,
  name: "AMC-OFF",
  texture: "textures/items/artificial_meat_creator_off",
  maxStackSize: 1,
  stackedByData: true,
  handEquipped: true,
});

export const item_artificial_meat_creator_on = item("artificial_meat_creator_on", {
  creative: decorations,
  name: "AMC-ON",
  texture: "textures/items/artificial_meat_creator_on",
  craftRemainder: item_artificial_meat_creator_off,
  maxStackSize: 1,
  stackedByData: true,
  handEquipped: true,
});

export const item_artificial_meat_creator_power = item("artificial_meat_creator_power", {
  creative: decorations,
  name: "AMC充能条",
  texture: "textures/items/artificial_meat_creator_power",
  maxStackSize: 64,
  stackedByData: true,
  handEquipped: true,
  glint: true,
});

export const item_wet_paper = item("wet_paper", {
  creative: decorations,
  name: "含水纸",
  texture: "textures/items/wet_paper",
});

defineRecipe({
  id: "wet_paper",
  kind: "shapeless",
  ingredients: [vanillaItems.ice, vanillaItems.paper],
  result: item_wet_paper,
});

defineRecipe({
  id: "artificial_meat_creator_off",
  kind: "shaped",
  pattern: ["ZVZ", "ZBZ", "CXC"],
  key: {
    Z: vanillaItems.iron_ingot,
    X: vanillaItems.redstone,
    C: vanillaItems.gold_ingot,
    V: vanillaItems.glass,
    B: vanillaItems.observer,
  },
  result: item_artificial_meat_creator_off,
});

defineRecipe({
  id: "artificial_meat_creator_power",
  kind: "shaped",
  pattern: ["XXX", "YYY", "XXX"],
  key: { Y: vanillaItems.redstone, X: vanillaItems.iron_nugget },
  result: item_artificial_meat_creator_power,
});

defineRecipe({
  id: "artificial_meat_creator_on",
  kind: "shapeless",
  ingredients: [item_artificial_meat_creator_off, item_artificial_meat_creator_power],
  result: item_artificial_meat_creator_on,
});

// 基岩和网易用配方副产物返还 AMC-OFF，Java 由 AMC-ON 的 craftRemainder 返还。
defineRecipe({
  id: "artificial_meat1",
  kind: "shaped",
  pattern: ["A", "B", "C"],
  key: { A: vanillaItems.beef, B: item_artificial_meat_creator_on, C: item_wet_paper },
  result: { item: item_artificial_meat, count: 3 },
  byproducts: [{ item: item_artificial_meat_creator_off }],
});

defineRecipe({
  id: "artificial_meat2",
  kind: "shaped",
  pattern: ["A", "B", "C"],
  key: { A: item_artificial_meat, B: item_artificial_meat_creator_on, C: item_wet_paper },
  result: { item: item_artificial_meat, count: 3 },
  byproducts: [{ item: item_artificial_meat_creator_off }],
});
