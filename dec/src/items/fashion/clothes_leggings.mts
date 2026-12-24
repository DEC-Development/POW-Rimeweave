import { defineItem } from "@dec-development/rimeweave/item";
import { clothes_leggings } from "../../creative.mts";

// ex_items/black_shorts.json
export const item_black_shorts = defineItem({
  creative: clothes_leggings,
  enchantable: { slot: "armor_legs", value: 10 },
  id: "black_shorts",
  displayName: "黑短裤",
  texture: "textures/items/black_shorts",
  maxStackSize: 1,
  durabilityDamageChance: { min: 50, max: 100 },
  durability: 202,
  equipment: {
    category: "decoration",
    slot: "legs",
    protection: 1,
    enchantability: 10,
    texture: "textures/models/armor/black_shorts",
    geometry: "models/armor/legs_geometry.clothes.geo.json",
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

// ex_items/es_pants.json
export const item_es_pants = defineItem({
  creative: clothes_leggings,
  enchantable: { slot: "armor_legs", value: 20 },
  id: "es_pants",
  displayName: "ES裤子",
  texture: "textures/items/es_pants",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 424,
  equipment: {
    category: "decoration",
    slot: "legs",
    protection: 2,
    enchantability: 20,
    texture: "textures/models/armor/es_pants",
    geometry: "models/armor/legs_geometry.clothes.geo.json",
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

// ex_items/formal_style_pants.json
export const item_formal_style_pants = defineItem({
  creative: clothes_leggings,
  enchantable: { slot: "armor_legs", value: 10 },
  id: "formal_style_pants",
  displayName: "西装裤子",
  texture: "textures/items/formal_style_pants",
  maxStackSize: 1,
  durabilityDamageChance: { min: 90, max: 100 },
  durability: 276,
  equipment: {
    category: "decoration",
    slot: "legs",
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/formal_style_pants",
    geometry: "models/armor/legs_geometry.clothes.geo.json",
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

// ex_items/glamor_pants.json
export const item_glamor_pants = defineItem({
  creative: clothes_leggings,
  enchantable: { slot: "armor_legs", value: 30 },
  id: "glamor_pants",
  displayName: "嫵裤子",
  texture: "textures/items/glamor_pants",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 401,
  equipment: {
    category: "decoration",
    slot: "legs",
    protection: 4,
    enchantability: 30,
    texture: "textures/models/armor/glamor_pants",
    geometry: "models/armor/legs_geometry.clothes.geo.json",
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

// ex_items/hanyi_pants.json
export const item_hanyi_pants = defineItem({
  creative: clothes_leggings,
  enchantable: { slot: "armor_legs", value: 35 },
  id: "hanyi_pants",
  displayName: "寒翼裤子",
  texture: "textures/items/hanyi_pants",
  maxStackSize: 1,
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 265,
  equipment: {
    category: "decoration",
    slot: "legs",
    protection: 3,
    enchantability: 35,
    texture: "textures/models/armor/hanyi_pants",
    geometry: "models/armor/legs_geometry.clothes.geo.json",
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

// ex_items/jiuzhi_pants.json
export const item_jiuzhi_pants = defineItem({
  creative: clothes_leggings,
  enchantable: { slot: "armor_legs", value: 25 },
  id: "jiuzhi_pants",
  displayName: "玖治裤子",
  texture: "textures/items/jiuzhi_pants",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 265,
  equipment: {
    category: "decoration",
    slot: "legs",
    protection: 3,
    enchantability: 25,
    texture: "textures/models/armor/jiuzhi_pants",
    geometry: "models/armor/legs_geometry.clothes.geo.json",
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

// ex_items/lester_pants.json
export const item_lester_pants = defineItem({
  creative: clothes_leggings,
  enchantable: { slot: "armor_legs", value: 40 },
  id: "lester_pants",
  displayName: "里斯特裤子",
  texture: "textures/items/lester_pants",
  maxStackSize: 1,
  durabilityDamageChance: { min: 80, max: 100 },
  durability: 593,
  equipment: {
    category: "decoration",
    slot: "legs",
    protection: 4,
    enchantability: 40,
    texture: "textures/models/armor/lester_pants",
    geometry: "models/armor/legs_geometry.clothes.geo.json",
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

// ex_items/stray_leggings.json
export const item_stray_leggings = defineItem({
  creative: clothes_leggings,
  enchantable: { slot: "armor_legs", value: 10 },
  durabilityDamageChance: "default",
  id: "stray_leggings",
  displayName: "流浪者护腿",
  texture: "textures/items/stray_leggings",
  maxStackSize: 1,
  durability: 84,
  equipment: {
    category: "decoration",
    slot: "legs",
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/stray_leggings",
    geometry: "models/armor/legs_geometry.clothes.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.3 },
    ],
    items: ["minecraft:white_wool"],
  },
});

// ex_items/striped_pants.json
export const item_striped_pants = defineItem({
  creative: clothes_leggings,
  enchantable: { slot: "armor_legs", value: 15 },
  id: "striped_pants",
  displayName: "条纹裤",
  texture: "textures/items/striped_pants",
  maxStackSize: 1,
  durabilityDamageChance: { min: 40, max: 100 },
  durability: 197,
  equipment: {
    category: "decoration",
    slot: "legs",
    protection: 4,
    enchantability: 15,
    texture: "textures/models/armor/striped_pants",
    geometry: "models/armor/legs_geometry.clothes.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.3 },
    ],
    items: ["minecraft:white_wool"],
  },
});

// ex_items/uniform_pants.json
export const item_uniform_pants = defineItem({
  creative: clothes_leggings,
  enchantable: { slot: "armor_legs", value: 10 },
  id: "uniform_pants",
  displayName: "校服裤子",
  texture: "textures/items/uniform_pants",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 431,
  equipment: {
    category: "decoration",
    slot: "legs",
    protection: 1,
    enchantability: 10,
    texture: "textures/models/armor/uniform_pants",
    geometry: "models/armor/legs_geometry.clothes.geo.json",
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
