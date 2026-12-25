import * as refs from "../references.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { ingots } from "../../creative.mts";

export const item_coral_ingot = defineItem({
  creative: ingots,
  id: "coral_ingot",
  displayName: "珊瑚锭",
  texture: "textures/items/coral_ingot",
  maxStackSize: 64,
});

export const item_everlasting_winter_ingot = defineItem({
  creative: ingots,
  id: "everlasting_winter_ingot",
  displayName: "永冬锭",
  texture: "textures/items/everlasting_winter_ingot",
  maxStackSize: 64,
});

export const item_ghost_ingot = defineItem({
  creative: ingots,
  id: "ghost_ingot",
  displayName: "幽魂锭",
  texture: "textures/items/ghost_ingot",
  maxStackSize: 64,
});

export const item_glass_ingot = defineItem({
  creative: ingots,
  id: "glass_ingot",
  displayName: "玻璃锭",
  texture: "textures/items/glass_ingot",
  maxStackSize: 64,
});

export const item_ice_brick = defineItem({
  creative: ingots,
  id: "ice_brick",
  displayName: "冰砖",
  texture: "textures/items/ice_brick",
  maxStackSize: 64,
});

export const item_ice_ingot = defineItem({
  creative: ingots,
  id: "ice_ingot",
  displayName: "冰锭",
  texture: "textures/items/ice_ingot",
  maxStackSize: 64,
});

export const item_lava_ingot = defineItem({
  creative: ingots,
  id: "lava_ingot",
  displayName: "岩浆锭",
  texture: "textures/items/lava_ingot",
  maxStackSize: 64,
});

export const item_pure_ingot = defineItem({
  creative: ingots,
  id: "pure_ingot",
  displayName: "纯洁之锭",
  texture: "textures/items/pure_ingot",
  maxStackSize: 64,
});

export const item_steel_ingot = defineItem({
  creative: ingots,
  ...refs.item_steel_ingot,
  displayName: "钢锭",
  texture: "textures/items/steel_ingot",
  maxStackSize: 64,
});
