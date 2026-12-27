import { item } from "@dec-development/rimeweave/item";
import { clothes_leggings } from "../../creative.mts";
import { clothingRepair, woolRepair } from "../wearable-presets.mts";

const clothesLeggingsDefaults = {
  creative: clothes_leggings,
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
} as const;

const clothesLeggingsEquipment = {
  slot: "legs",
  category: "decoration",
  geometry: "models/armor/legs_geometry.clothes.geo.json",
} as const;

export const item_black_shorts = item("black_shorts", {
  ...clothesLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 10 },
  name: "黑短裤",
  texture: "textures/items/black_shorts",
  durabilityDamageChance: { min: 50, max: 100 },
  durability: 202,
  equipment: {
    ...clothesLeggingsEquipment,
    protection: 1,
    enchantability: 10,
    texture: "textures/models/armor/black_shorts",
  },
  repair: clothingRepair,
});

export const item_es_pants = item("es_pants", {
  ...clothesLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 20 },
  name: "ES裤子",
  texture: "textures/items/es_pants",
  durability: 424,
  equipment: {
    ...clothesLeggingsEquipment,
    protection: 2,
    enchantability: 20,
    texture: "textures/models/armor/es_pants",
  },
  repair: clothingRepair,
});

export const item_formal_style_pants = item("formal_style_pants", {
  ...clothesLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 10 },
  name: "西装裤子",
  texture: "textures/items/formal_style_pants",
  durabilityDamageChance: { min: 90, max: 100 },
  durability: 276,
  equipment: {
    ...clothesLeggingsEquipment,
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/formal_style_pants",
  },
  repair: clothingRepair,
});

export const item_glamor_pants = item("glamor_pants", {
  ...clothesLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 30 },
  name: "嫵裤子",
  texture: "textures/items/glamor_pants",
  durability: 401,
  equipment: {
    ...clothesLeggingsEquipment,
    protection: 4,
    enchantability: 30,
    texture: "textures/models/armor/glamor_pants",
  },
  repair: clothingRepair,
});

export const item_hanyi_pants = item("hanyi_pants", {
  ...clothesLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 35 },
  name: "寒翼裤子",
  texture: "textures/items/hanyi_pants",
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 265,
  equipment: {
    ...clothesLeggingsEquipment,
    protection: 3,
    enchantability: 35,
    texture: "textures/models/armor/hanyi_pants",
  },
  repair: clothingRepair,
});

export const item_jiuzhi_pants = item("jiuzhi_pants", {
  ...clothesLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 25 },
  name: "玖治裤子",
  texture: "textures/items/jiuzhi_pants",
  durability: 265,
  equipment: {
    ...clothesLeggingsEquipment,
    protection: 3,
    enchantability: 25,
    texture: "textures/models/armor/jiuzhi_pants",
  },
  repair: clothingRepair,
});

export const item_lester_pants = item("lester_pants", {
  ...clothesLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 40 },
  name: "里斯特裤子",
  texture: "textures/items/lester_pants",
  durabilityDamageChance: { min: 80, max: 100 },
  durability: 593,
  equipment: {
    ...clothesLeggingsEquipment,
    protection: 4,
    enchantability: 40,
    texture: "textures/models/armor/lester_pants",
  },
  repair: clothingRepair,
});

export const item_stray_leggings = item("stray_leggings", {
  ...clothesLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 10 },
  durabilityDamageChance: "default",
  name: "流浪者护腿",
  texture: "textures/items/stray_leggings",
  durability: 84,
  equipment: {
    ...clothesLeggingsEquipment,
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/stray_leggings",
  },
  repair: woolRepair,
});

export const item_striped_pants = item("striped_pants", {
  ...clothesLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 15 },
  name: "条纹裤",
  texture: "textures/items/striped_pants",
  durabilityDamageChance: { min: 40, max: 100 },
  durability: 197,
  equipment: {
    ...clothesLeggingsEquipment,
    protection: 4,
    enchantability: 15,
    texture: "textures/models/armor/striped_pants",
  },
  repair: woolRepair,
});

export const item_uniform_pants = item("uniform_pants", {
  ...clothesLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 10 },
  name: "校服裤子",
  texture: "textures/items/uniform_pants",
  durability: 431,
  equipment: {
    ...clothesLeggingsEquipment,
    protection: 1,
    enchantability: 10,
    texture: "textures/models/armor/uniform_pants",
  },
  repair: clothingRepair,
});
