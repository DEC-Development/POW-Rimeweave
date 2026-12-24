import { item_wither_substance } from "../supplies/decorations.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { clothes_chestplates } from "../../creative.mts";

// ex_items/dark_blue_jacket.json
export const item_dark_blue_jacket = defineItem({
  creative: clothes_chestplates,
  enchantable: { slot: "armor_torso", value: 25 },
  id: "dark_blue_jacket",
  displayName: "深蓝夹克",
  texture: "textures/items/dark_blue_jacket",
  maxStackSize: 1,
  durabilityDamageChance: { min: 80, max: 100 },
  durability: 375,
  equipment: {
    category: "decoration",
    slot: "chest",
    protection: 5,
    enchantability: 25,
    texture: "textures/models/armor/dark_blue_jacket",
    geometry: "models/armor/chest_geometry.clothes_with_hood.geo.json",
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

// ex_items/es_clothes.json
export const item_es_clothes = defineItem({
  creative: clothes_chestplates,
  enchantable: { slot: "armor_torso", value: 20 },
  id: "es_clothes",
  displayName: "ES上衣",
  texture: "textures/items/es_clothes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 451,
  equipment: {
    category: "decoration",
    slot: "chest",
    protection: 3,
    enchantability: 20,
    texture: "textures/models/armor/es_clothes",
    geometry: "models/armor/chest_geometry.clothes.geo.json",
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

// ex_items/following_particle.json
export const item_following_particle = defineItem({
  creative: clothes_chestplates,
  enchantable: { slot: "armor_torso", value: 20 },
  durabilityDamageChance: "default",
  id: "following_particle",
  displayName: "跟随粒子",
  texture: "textures/items/following_particle",
  maxStackSize: 1,
  durability: 351,
  equipment: {
    category: "decoration",
    slot: "chest",
    protection: 3,
    enchantability: 20,
    texture: "textures/models/armor/following_particle",
    geometry: "models/armor/chest_geometry.player.armor.following_particle.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:phantom_membrane"], fraction: 0.3 },
    ],
    items: ["minecraft:phantom_membrane"],
  },
});

// ex_items/formal_style_clothes.json
export const item_formal_style_clothes = defineItem({
  creative: clothes_chestplates,
  enchantable: { slot: "armor_torso", value: 10 },
  id: "formal_style_clothes",
  displayName: "西装上衣",
  texture: "textures/items/formal_style_clothes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 90, max: 100 },
  durability: 298,
  equipment: {
    category: "decoration",
    slot: "chest",
    protection: 3,
    enchantability: 10,
    texture: "textures/models/armor/formal_style_clothes",
    geometry: "models/armor/chest_geometry.clothes.geo.json",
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

// ex_items/giant_bat_wings.json
export const item_giant_bat_wings = defineItem({
  creative: clothes_chestplates,
  enchantable: { slot: "armor_torso", value: 5 },
  id: "giant_bat_wings",
  displayName: "巨型蝙蝠翅",
  texture: "textures/items/giant_bat_wings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 274,
  equipment: {
    category: "standalone",
    slot: "chest",
    protection: 3,
    enchantability: 5,
    texture: "textures/models/armor/giant_bat_wings",
  },
  repair: {
    rates: [
      { items: ["minecraft:wither_rose"], fraction: 0.25 },
      { items: [item_wither_substance], fraction: 0.4 },
    ],
    items: ["minecraft:wither_rose", item_wither_substance],
  },
});

// ex_items/glamor_clothes.json
export const item_glamor_clothes = defineItem({
  creative: clothes_chestplates,
  enchantable: { slot: "armor_torso", value: 30 },
  id: "glamor_clothes",
  displayName: "嫵上衣",
  texture: "textures/items/glamor_clothes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 422,
  equipment: {
    category: "decoration",
    slot: "chest",
    protection: 5,
    enchantability: 30,
    texture: "textures/models/armor/glamor_clothes",
    geometry: "models/armor/chest_geometry.clothes.geo.json",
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

// ex_items/hanyi_clothes.json
export const item_hanyi_clothes = defineItem({
  creative: clothes_chestplates,
  enchantable: { slot: "armor_torso", value: 35 },
  id: "hanyi_clothes",
  displayName: "寒翼上衣",
  texture: "textures/items/hanyi_clothes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 287,
  equipment: {
    category: "decoration",
    slot: "chest",
    protection: 4,
    enchantability: 35,
    texture: "textures/models/armor/hanyi_clothes",
    geometry: "models/armor/chest_geometry.clothes.geo.json",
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

// ex_items/jacket.json
export const item_jacket = defineItem({
  creative: clothes_chestplates,
  enchantable: { slot: "armor_torso", value: 15 },
  id: "jacket",
  displayName: "夹克衫",
  texture: "textures/items/jacket",
  maxStackSize: 1,
  durabilityDamageChance: { min: 40, max: 100 },
  durability: 217,
  equipment: {
    category: "decoration",
    slot: "chest",
    protection: 5,
    enchantability: 15,
    texture: "textures/models/armor/jacket",
    geometry: "models/armor/chest_geometry.clothes.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.3 },
    ],
    items: ["minecraft:white_wool"],
  },
});

// ex_items/jiuzhi_jacket.json
export const item_jiuzhi_jacket = defineItem({
  creative: clothes_chestplates,
  enchantable: { slot: "armor_torso", value: 25 },
  id: "jiuzhi_jacket",
  displayName: "玖治夹克",
  texture: "textures/items/jiuzhi_jacket",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 287,
  equipment: {
    category: "decoration",
    slot: "chest",
    protection: 3,
    enchantability: 25,
    texture: "textures/models/armor/jiuzhi_jacket",
    geometry: "models/armor/chest_geometry.clothes.geo.json",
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

// ex_items/lester_clothes.json
export const item_lester_clothes = defineItem({
  creative: clothes_chestplates,
  enchantable: { slot: "armor_torso", value: 40 },
  id: "lester_clothes",
  displayName: "里斯特上衣",
  texture: "textures/items/lester_clothes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 80, max: 100 },
  durability: 630,
  equipment: {
    category: "decoration",
    slot: "chest",
    protection: 5,
    enchantability: 40,
    texture: "textures/models/armor/lester_clothes",
    geometry: "models/armor/chest_geometry.clothes_with_hood.geo.json",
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

// ex_items/stray_chestplate.json
export const item_stray_chestplate = defineItem({
  creative: clothes_chestplates,
  enchantable: { slot: "armor_torso", value: 10 },
  durabilityDamageChance: "default",
  id: "stray_chestplate",
  displayName: "流浪者胸甲",
  texture: "textures/items/stray_chestplate",
  maxStackSize: 1,
  durability: 120,
  equipment: {
    category: "decoration",
    slot: "chest",
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/stray_chestplate",
    geometry: "models/armor/chest_geometry.clothes.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.3 },
    ],
    items: ["minecraft:white_wool"],
  },
});

// ex_items/uniform_clothes.json
export const item_uniform_clothes = defineItem({
  creative: clothes_chestplates,
  enchantable: { slot: "armor_torso", value: 10 },
  id: "uniform_clothes",
  displayName: "校服上衣",
  texture: "textures/items/uniform_clothes",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 432,
  equipment: {
    category: "decoration",
    slot: "chest",
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/uniform_clothes",
    geometry: "models/armor/chest_geometry.clothes.geo.json",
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

// ex_items/white_t_shirt.json
export const item_white_t_shirt = defineItem({
  creative: clothes_chestplates,
  enchantable: { slot: "armor_torso", value: 10 },
  id: "white_t_shirt",
  displayName: "白短袖",
  texture: "textures/items/white_t_shirt",
  maxStackSize: 1,
  durabilityDamageChance: { min: 50, max: 100 },
  durability: 243,
  equipment: {
    category: "decoration",
    slot: "chest",
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/white_t_shirt",
    geometry: "models/armor/chest_geometry.clothes.geo.json",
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
