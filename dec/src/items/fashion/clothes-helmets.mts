import { defineItem } from "@dec-development/rimeweave/item";
import { clothes_helmets } from "../../creative.mts";
import { clothingRepair, woolRepair } from "../wearable-presets.mts";

const clothesHelmetDefaults = {
  creative: clothes_helmets,
  maxStackSize: 1,
  durabilityDamageChance: "default",
} as const;

const clothesHelmetEquipment = {
  slot: "head",
  category: "decoration",
} as const;

export const item_archer_hat = defineItem({
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 10 },
  id: "archer_hat",
  displayName: "射手帽",
  texture: "textures/items/archer_hat",
  durability: 342,
  equipment: {
    ...clothesHelmetEquipment,
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/archer_hat",
    geometry: "models/armor/head_geometry.humanoid.armor.hat.geo.json",
  },
  repair: woolRepair,
});

export const item_black_courtesy = defineItem({
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 10 },
  id: "black_courtesy",
  displayName: "黑礼帽",
  texture: "textures/items/black_courtesy",
  durability: 124,
  equipment: {
    ...clothesHelmetEquipment,
    protection: 1,
    enchantability: 10,
    texture: "textures/models/armor/black_courtesy",
    geometry: "models/armor/head_geometry.humanoid.armor.hat.geo.json",
  },
  repair: woolRepair,
});

export const item_blue_cat_ears = defineItem({
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 50 },
  id: "blue_cat_ears",
  displayName: "蓝色猫耳",
  texture: "textures/items/blue_cat_ears",
  durabilityDamageChance: { min: 90, max: 100 },
  durability: 105,
  equipment: {
    ...clothesHelmetEquipment,
    protection: 1,
    enchantability: 50,
    texture: "textures/models/armor/blue_cat_ears",
    geometry: "models/armor/head_geometry.clothes.geo.json",
  },
  repair: clothingRepair,
});

export const item_christmas_cap = defineItem({
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 30 },
  id: "christmas_cap",
  displayName: "圣诞帽",
  texture: "textures/items/christmas_cap",
  durability: 64,
  equipment: {
    ...clothesHelmetEquipment,
    protection: 1,
    enchantability: 30,
    texture: "textures/models/armor/christmas_cap",
    geometry: "models/armor/head_geometry.humanoid.armor.christmas_cap.geo.json",
  },
  repair: woolRepair,
});

export const item_farmer_hat = defineItem({
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 10 },
  id: "farmer_hat",
  displayName: "草帽",
  texture: "textures/items/farmer_hat",
  durability: 225,
  equipment: {
    ...clothesHelmetEquipment,
    protection: 1,
    enchantability: 10,
    texture: "textures/models/armor/farmer_hat",
    geometry: "models/armor/head_geometry.humanoid.armor.hat.geo.json",
  },
  repair: woolRepair,
});

export const item_glass_tank = defineItem({
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 30 },
  id: "glass_tank",
  displayName: "玻璃缸",
  texture: "textures/items/glass_tank",
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 125,
  equipment: {
    slot: "head",
    protection: 2,
    enchantability: 30,
    texture: "textures/models/armor/glass_tank",
  },
  repair: {
    rates: [
      { items: ["minecraft:glass"], fraction: 0.6 },
    ],
    items: ["minecraft:glass"],
  },
});

export const item_hanyi_hair_accessories = defineItem({
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 35 },
  id: "hanyi_hair_accessories",
  displayName: "寒翼发饰",
  texture: "textures/items/hanyi_hair_accessories",
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 275,
  equipment: {
    ...clothesHelmetEquipment,
    protection: 2,
    enchantability: 35,
    texture: "textures/models/armor/hanyi_hair_accessories",
    geometry: "models/armor/head_geometry.clothes.geo.json",
  },
  repair: clothingRepair,
});

export const item_stray_helmet = defineItem({
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 10 },
  id: "stray_helmet",
  displayName: "流浪者头盔",
  texture: "textures/items/stray_helmet",
  durability: 64,
  equipment: {
    ...clothesHelmetEquipment,
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/stray_helmet",
    geometry: "models/armor/head_geometry.clothes.geo.json",
  },
  repair: woolRepair,
});

export const item_witch_hat = defineItem({
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 30 },
  id: "witch_hat",
  displayName: "女巫帽",
  texture: "textures/items/witch_hat",
  durability: 64,
  equipment: {
    ...clothesHelmetEquipment,
    magicProtection: 10,
    protection: 1,
    enchantability: 30,
    texture: "textures/models/armor/witch_hat",
    geometry: "models/armor/head_geometry.humanoid.armor.witch_hat.geo.json",
  },
  repair: woolRepair,
});
