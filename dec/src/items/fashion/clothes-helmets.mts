import { item } from "@dec-development/rimeweave/item";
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

export const item_archer_hat = item("archer_hat", {
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 10 },
  name: "射手帽",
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

export const item_black_courtesy = item("black_courtesy", {
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 10 },
  name: "黑礼帽",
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

export const item_blue_cat_ears = item("blue_cat_ears", {
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 50 },
  name: "蓝色猫耳",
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

export const item_christmas_cap = item("christmas_cap", {
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 30 },
  name: "圣诞帽",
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

export const item_farmer_hat = item("farmer_hat", {
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 10 },
  name: "草帽",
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

export const item_glass_tank = item("glass_tank", {
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 30 },
  name: "玻璃缸",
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

export const item_hanyi_hair_accessories = item("hanyi_hair_accessories", {
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 35 },
  name: "寒翼发饰",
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

export const item_stray_helmet = item("stray_helmet", {
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 10 },
  name: "流浪者头盔",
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

export const item_witch_hat = item("witch_hat", {
  ...clothesHelmetDefaults,
  enchantable: { slot: "armor_head", value: 30 },
  name: "女巫帽",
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
