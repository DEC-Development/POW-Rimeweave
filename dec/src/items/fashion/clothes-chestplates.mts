import { item_wither_substance } from "../supplies/decorations.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { clothes_chestplates } from "../../creative.mts";
import { clothingRepair, woolRepair } from "../wearable-presets.mts";

const clothesChestplateDefaults = {
  creative: clothes_chestplates,
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
} as const;

const clothesChestplateEquipment = {
  slot: "chest",
  category: "decoration",
  geometry: "models/armor/chest_geometry.clothes.geo.json",
} as const;

export const item_dark_blue_jacket = defineItem({
  ...clothesChestplateDefaults,
  enchantable: { slot: "armor_torso", value: 25 },
  id: "dark_blue_jacket",
  displayName: "深蓝夹克",
  texture: "textures/items/dark_blue_jacket",
  durabilityDamageChance: { min: 80, max: 100 },
  durability: 375,
  equipment: {
    ...clothesChestplateEquipment,
    protection: 5,
    enchantability: 25,
    texture: "textures/models/armor/dark_blue_jacket",
    geometry: "models/armor/chest_geometry.clothes_with_hood.geo.json",
  },
  repair: clothingRepair,
});

export const item_es_clothes = defineItem({
  ...clothesChestplateDefaults,
  enchantable: { slot: "armor_torso", value: 20 },
  id: "es_clothes",
  displayName: "ES上衣",
  texture: "textures/items/es_clothes",
  durability: 451,
  equipment: {
    ...clothesChestplateEquipment,
    protection: 3,
    enchantability: 20,
    texture: "textures/models/armor/es_clothes",
  },
  repair: clothingRepair,
});

export const item_following_particle = defineItem({
  ...clothesChestplateDefaults,
  enchantable: { slot: "armor_torso", value: 20 },
  durabilityDamageChance: "default",
  id: "following_particle",
  displayName: "跟随粒子",
  texture: "textures/items/following_particle",
  durability: 351,
  equipment: {
    ...clothesChestplateEquipment,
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

export const item_formal_style_clothes = defineItem({
  ...clothesChestplateDefaults,
  enchantable: { slot: "armor_torso", value: 10 },
  id: "formal_style_clothes",
  displayName: "西装上衣",
  texture: "textures/items/formal_style_clothes",
  durabilityDamageChance: { min: 90, max: 100 },
  durability: 298,
  equipment: {
    ...clothesChestplateEquipment,
    protection: 3,
    enchantability: 10,
    texture: "textures/models/armor/formal_style_clothes",
  },
  repair: clothingRepair,
});

export const item_giant_bat_wings = defineItem({
  ...clothesChestplateDefaults,
  enchantable: { slot: "armor_torso", value: 5 },
  id: "giant_bat_wings",
  displayName: "巨型蝙蝠翅",
  texture: "textures/items/giant_bat_wings",
  durability: 274,
  equipment: {
    category: "standalone",
    slot: "chest",
    protection: 3,
    enchantability: 5,
    texture: "textures/models/armor/giant_bat_wings",
    geometry: "models/dec/geometry.humanoid.armor.giant_bat_wings.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wither_rose"], fraction: 0.25 },
      { items: [item_wither_substance], fraction: 0.4 },
    ],
    items: ["minecraft:wither_rose", item_wither_substance],
  },
});

export const item_glamor_clothes = defineItem({
  ...clothesChestplateDefaults,
  enchantable: { slot: "armor_torso", value: 30 },
  id: "glamor_clothes",
  displayName: "嫵上衣",
  texture: "textures/items/glamor_clothes",
  durability: 422,
  equipment: {
    ...clothesChestplateEquipment,
    protection: 5,
    enchantability: 30,
    texture: "textures/models/armor/glamor_clothes",
  },
  repair: clothingRepair,
});

export const item_hanyi_clothes = defineItem({
  ...clothesChestplateDefaults,
  enchantable: { slot: "armor_torso", value: 35 },
  id: "hanyi_clothes",
  displayName: "寒翼上衣",
  texture: "textures/items/hanyi_clothes",
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 287,
  equipment: {
    ...clothesChestplateEquipment,
    protection: 4,
    enchantability: 35,
    texture: "textures/models/armor/hanyi_clothes",
  },
  repair: clothingRepair,
});

export const item_jacket = defineItem({
  ...clothesChestplateDefaults,
  enchantable: { slot: "armor_torso", value: 15 },
  id: "jacket",
  displayName: "夹克衫",
  texture: "textures/items/jacket",
  durabilityDamageChance: { min: 40, max: 100 },
  durability: 217,
  equipment: {
    ...clothesChestplateEquipment,
    protection: 5,
    enchantability: 15,
    texture: "textures/models/armor/jacket",
  },
  repair: woolRepair,
});

export const item_jiuzhi_jacket = defineItem({
  ...clothesChestplateDefaults,
  enchantable: { slot: "armor_torso", value: 25 },
  id: "jiuzhi_jacket",
  displayName: "玖治夹克",
  texture: "textures/items/jiuzhi_jacket",
  durability: 287,
  equipment: {
    ...clothesChestplateEquipment,
    protection: 3,
    enchantability: 25,
    texture: "textures/models/armor/jiuzhi_jacket",
  },
  repair: clothingRepair,
});

export const item_lester_clothes = defineItem({
  ...clothesChestplateDefaults,
  enchantable: { slot: "armor_torso", value: 40 },
  id: "lester_clothes",
  displayName: "里斯特上衣",
  texture: "textures/items/lester_clothes",
  durabilityDamageChance: { min: 80, max: 100 },
  durability: 630,
  equipment: {
    ...clothesChestplateEquipment,
    protection: 5,
    enchantability: 40,
    texture: "textures/models/armor/lester_clothes",
    geometry: "models/armor/chest_geometry.clothes_with_hood.geo.json",
  },
  repair: clothingRepair,
});

export const item_stray_chestplate = defineItem({
  ...clothesChestplateDefaults,
  enchantable: { slot: "armor_torso", value: 10 },
  durabilityDamageChance: "default",
  id: "stray_chestplate",
  displayName: "流浪者胸甲",
  texture: "textures/items/stray_chestplate",
  durability: 120,
  equipment: {
    ...clothesChestplateEquipment,
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/stray_chestplate",
  },
  repair: woolRepair,
});

export const item_uniform_clothes = defineItem({
  ...clothesChestplateDefaults,
  enchantable: { slot: "armor_torso", value: 10 },
  id: "uniform_clothes",
  displayName: "校服上衣",
  texture: "textures/items/uniform_clothes",
  durability: 432,
  equipment: {
    ...clothesChestplateEquipment,
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/uniform_clothes",
  },
  repair: clothingRepair,
});

export const item_white_t_shirt = defineItem({
  ...clothesChestplateDefaults,
  enchantable: { slot: "armor_torso", value: 10 },
  id: "white_t_shirt",
  displayName: "白短袖",
  texture: "textures/items/white_t_shirt",
  durabilityDamageChance: { min: 50, max: 100 },
  durability: 243,
  equipment: {
    ...clothesChestplateEquipment,
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/white_t_shirt",
  },
  repair: clothingRepair,
});
