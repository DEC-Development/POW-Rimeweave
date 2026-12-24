import { defineItem } from "@dec-development/rimeweave/item";
import { clothes_boots } from "../../creative.mts";

// ex_items/black_shoes.json
export const item_black_shoes = defineItem({
  creative: clothes_boots,
  enchantable: { slot: "armor_feet", value: 25 },
  id: "black_shoes",
  displayName: "黑鞋子",
  texture: "textures/items/black_shoes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 80, max: 100 },
  durability: 304,
  equipment: {
    category: "decoration",
    slot: "feet",
    protection: 1,
    enchantability: 25,
    texture: "textures/models/armor/black_shoes",
    geometry: "models/armor/feet_geometry.clothes.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.05 },
      { items: ["minecraft:string"], fraction: 0.015 },
      { items: ["minecraft:leather"], fraction: 0.06 },
      { items: ["minecraft:slime_ball"], fraction: 0.06 },
    ],
    items: [
      "minecraft:white_wool",
      "minecraft:string",
      "minecraft:leather",
      "minecraft:slime_ball",
    ],
  },
});

// ex_items/es_shoes.json
export const item_es_shoes = defineItem({
  creative: clothes_boots,
  enchantable: { slot: "armor_feet", value: 20 },
  id: "es_shoes",
  displayName: "ES鞋子",
  texture: "textures/items/es_shoes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 397,
  equipment: {
    category: "decoration",
    slot: "feet",
    protection: 1,
    enchantability: 20,
    texture: "textures/models/armor/es_shoes",
    geometry: "models/armor/feet_geometry.clothes.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.05 },
      { items: ["minecraft:string"], fraction: 0.015 },
      { items: ["minecraft:leather"], fraction: 0.06 },
      { items: ["minecraft:slime_ball"], fraction: 0.06 },
    ],
    items: [
      "minecraft:white_wool",
      "minecraft:string",
      "minecraft:leather",
      "minecraft:slime_ball",
    ],
  },
});

// ex_items/glamor_shoes.json
export const item_glamor_shoes = defineItem({
  creative: clothes_boots,
  enchantable: { slot: "armor_feet", value: 30 },
  id: "glamor_shoes",
  displayName: "嫵鞋",
  texture: "textures/items/glamor_shoes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 397,
  equipment: {
    category: "decoration",
    slot: "feet",
    protection: 2,
    enchantability: 30,
    texture: "textures/models/armor/glamor_shoes",
    geometry: "models/armor/feet_geometry.clothes.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.05 },
      { items: ["minecraft:string"], fraction: 0.015 },
      { items: ["minecraft:leather"], fraction: 0.06 },
      { items: ["minecraft:slime_ball"], fraction: 0.06 },
    ],
    items: [
      "minecraft:white_wool",
      "minecraft:string",
      "minecraft:leather",
      "minecraft:slime_ball",
    ],
  },
});

// ex_items/gray_shoes.json
export const item_gray_shoes = defineItem({
  creative: clothes_boots,
  enchantable: { slot: "armor_feet", value: 15 },
  id: "gray_shoes",
  displayName: "灰鞋",
  texture: "textures/items/gray_shoes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 40, max: 100 },
  durability: 178,
  equipment: {
    category: "decoration",
    slot: "feet",
    protection: 1,
    enchantability: 15,
    texture: "textures/models/armor/grey_shoes",
    geometry: "models/armor/feet_geometry.clothes.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.3 },
    ],
    items: ["minecraft:white_wool"],
  },
});

// ex_items/hanyi_shoes.json
export const item_hanyi_shoes = defineItem({
  creative: clothes_boots,
  enchantable: { slot: "armor_feet", value: 35 },
  id: "hanyi_shoes",
  displayName: "寒翼鞋子",
  texture: "textures/items/hanyi_shoes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 241,
  equipment: {
    category: "decoration",
    slot: "feet",
    protection: 2,
    enchantability: 35,
    texture: "textures/models/armor/hanyi_shoes",
    geometry: "models/armor/feet_geometry.clothes.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.05 },
      { items: ["minecraft:string"], fraction: 0.015 },
      { items: ["minecraft:leather"], fraction: 0.06 },
      { items: ["minecraft:slime_ball"], fraction: 0.06 },
    ],
    items: [
      "minecraft:white_wool",
      "minecraft:string",
      "minecraft:leather",
      "minecraft:slime_ball",
    ],
  },
});

// ex_items/jiuzhi_shoes.json
export const item_jiuzhi_shoes = defineItem({
  creative: clothes_boots,
  enchantable: { slot: "armor_feet", value: 25 },
  id: "jiuzhi_shoes",
  displayName: "玖治鞋",
  texture: "textures/items/jiuzhi_shoes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 341,
  equipment: {
    category: "decoration",
    slot: "feet",
    protection: 2,
    enchantability: 25,
    texture: "textures/models/armor/jiuzhi_shoes",
    geometry: "models/armor/feet_geometry.clothes.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.05 },
      { items: ["minecraft:string"], fraction: 0.015 },
      { items: ["minecraft:leather"], fraction: 0.06 },
      { items: ["minecraft:slime_ball"], fraction: 0.06 },
    ],
    items: [
      "minecraft:white_wool",
      "minecraft:string",
      "minecraft:leather",
      "minecraft:slime_ball",
    ],
  },
});

// ex_items/lester_shoes.json
export const item_lester_shoes = defineItem({
  creative: clothes_boots,
  enchantable: { slot: "armor_feet", value: 40 },
  id: "lester_shoes",
  displayName: "里斯特鞋",
  texture: "textures/items/lester_shoes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 80, max: 100 },
  durability: 572,
  equipment: {
    category: "decoration",
    slot: "feet",
    protection: 2,
    enchantability: 40,
    texture: "textures/models/armor/lester_shoes",
    geometry: "models/armor/feet_geometry.clothes.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.05 },
      { items: ["minecraft:string"], fraction: 0.015 },
      { items: ["minecraft:leather"], fraction: 0.06 },
      { items: ["minecraft:slime_ball"], fraction: 0.06 },
    ],
    items: [
      "minecraft:white_wool",
      "minecraft:string",
      "minecraft:leather",
      "minecraft:slime_ball",
    ],
  },
});

// ex_items/white_shoes.json
export const item_white_shoes = defineItem({
  creative: clothes_boots,
  enchantable: { slot: "armor_feet", value: 10 },
  id: "white_shoes",
  displayName: "白鞋",
  texture: "textures/items/white_shoes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 430,
  equipment: {
    category: "decoration",
    slot: "feet",
    protection: 1,
    enchantability: 10,
    texture: "textures/models/armor/white_shoes",
    geometry: "models/armor/feet_geometry.clothes.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.05 },
      { items: ["minecraft:string"], fraction: 0.015 },
      { items: ["minecraft:leather"], fraction: 0.06 },
      { items: ["minecraft:slime_ball"], fraction: 0.06 },
    ],
    items: [
      "minecraft:white_wool",
      "minecraft:string",
      "minecraft:leather",
      "minecraft:slime_ball",
    ],
  },
});
