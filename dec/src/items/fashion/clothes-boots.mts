import { defineItem } from "@dec-development/rimeweave/item";
import { clothes_boots } from "../../creative.mts";
import { clothingRepair, woolRepair } from "../wearable-presets.mts";

const clothesBootsDefaults = {
  creative: clothes_boots,
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
} as const;

const clothesBootsEquipment = {
  slot: "feet",
  category: "decoration",
  geometry: "models/armor/feet_geometry.clothes.geo.json",
} as const;

export const item_black_shoes = defineItem({
  ...clothesBootsDefaults,
  enchantable: { slot: "armor_feet", value: 25 },
  id: "black_shoes",
  displayName: "黑鞋子",
  texture: "textures/items/black_shoes",
  durabilityDamageChance: { min: 80, max: 100 },
  durability: 304,
  equipment: {
    ...clothesBootsEquipment,
    protection: 1,
    enchantability: 25,
    texture: "textures/models/armor/black_shoes",
  },
  repair: clothingRepair,
});

export const item_es_shoes = defineItem({
  ...clothesBootsDefaults,
  enchantable: { slot: "armor_feet", value: 20 },
  id: "es_shoes",
  displayName: "ES鞋子",
  texture: "textures/items/es_shoes",
  durability: 397,
  equipment: {
    ...clothesBootsEquipment,
    protection: 1,
    enchantability: 20,
    texture: "textures/models/armor/es_shoes",
  },
  repair: clothingRepair,
});

export const item_glamor_shoes = defineItem({
  ...clothesBootsDefaults,
  enchantable: { slot: "armor_feet", value: 30 },
  id: "glamor_shoes",
  displayName: "嫵鞋",
  texture: "textures/items/glamor_shoes",
  durability: 397,
  equipment: {
    ...clothesBootsEquipment,
    protection: 2,
    enchantability: 30,
    texture: "textures/models/armor/glamor_shoes",
  },
  repair: clothingRepair,
});

export const item_gray_shoes = defineItem({
  ...clothesBootsDefaults,
  enchantable: { slot: "armor_feet", value: 15 },
  id: "gray_shoes",
  displayName: "灰鞋",
  texture: "textures/items/gray_shoes",
  durabilityDamageChance: { min: 40, max: 100 },
  durability: 178,
  equipment: {
    ...clothesBootsEquipment,
    protection: 1,
    enchantability: 15,
    texture: "textures/models/armor/grey_shoes",
  },
  repair: woolRepair,
});

export const item_hanyi_shoes = defineItem({
  ...clothesBootsDefaults,
  enchantable: { slot: "armor_feet", value: 35 },
  id: "hanyi_shoes",
  displayName: "寒翼鞋子",
  texture: "textures/items/hanyi_shoes",
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 241,
  equipment: {
    ...clothesBootsEquipment,
    protection: 2,
    enchantability: 35,
    texture: "textures/models/armor/hanyi_shoes",
  },
  repair: clothingRepair,
});

export const item_jiuzhi_shoes = defineItem({
  ...clothesBootsDefaults,
  enchantable: { slot: "armor_feet", value: 25 },
  id: "jiuzhi_shoes",
  displayName: "玖治鞋",
  texture: "textures/items/jiuzhi_shoes",
  durability: 341,
  equipment: {
    ...clothesBootsEquipment,
    protection: 2,
    enchantability: 25,
    texture: "textures/models/armor/jiuzhi_shoes",
  },
  repair: clothingRepair,
});

export const item_lester_shoes = defineItem({
  ...clothesBootsDefaults,
  enchantable: { slot: "armor_feet", value: 40 },
  id: "lester_shoes",
  displayName: "里斯特鞋",
  texture: "textures/items/lester_shoes",
  durabilityDamageChance: { min: 80, max: 100 },
  durability: 572,
  equipment: {
    ...clothesBootsEquipment,
    protection: 2,
    enchantability: 40,
    texture: "textures/models/armor/lester_shoes",
  },
  repair: clothingRepair,
});

export const item_white_shoes = defineItem({
  ...clothesBootsDefaults,
  enchantable: { slot: "armor_feet", value: 10 },
  id: "white_shoes",
  displayName: "白鞋",
  texture: "textures/items/white_shoes",
  durability: 430,
  equipment: {
    ...clothesBootsEquipment,
    protection: 1,
    enchantability: 10,
    texture: "textures/models/armor/white_shoes",
  },
  repair: clothingRepair,
});
