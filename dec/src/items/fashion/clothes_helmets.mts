import { defineItem } from "@dec-development/rimeweave/item";
import { clothes_helmets } from "../../creative.mts";

// ex_items/archer_hat.json
defineItem({
  creative: clothes_helmets,
  tags: ["comp:armor_protection:2","comp:armor_type:decorate_"],
  enchantable: { slot: "armor_head", value: 10 },
  durabilityDamageChance: "default",
  id: "archer_hat",
  displayName: "射手帽",
  texture: "textures/items/archer_hat",
  maxStackSize: 1,
  durability: 342,
  equipment: {
    slot: "head",
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/archer_hat",
    geometry: "models/armor/head_geometry.humanoid.armor.hat.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.3 },
    ],
    items: ["minecraft:white_wool"],
  },
});

// ex_items/black_courtesy.json
defineItem({
  creative: clothes_helmets,
  tags: ["comp:armor_protection:1","comp:armor_type:decorate_"],
  enchantable: { slot: "armor_head", value: 10 },
  durabilityDamageChance: "default",
  id: "black_courtesy",
  displayName: "黑礼帽",
  texture: "textures/items/black_courtesy",
  maxStackSize: 1,
  durability: 124,
  equipment: {
    slot: "head",
    protection: 1,
    enchantability: 10,
    texture: "textures/models/armor/black_courtesy",
    geometry: "models/armor/head_geometry.humanoid.armor.hat.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.3 },
    ],
    items: ["minecraft:white_wool"],
  },
});

// ex_items/blue_cat_ears.json
defineItem({
  creative: clothes_helmets,
  tags: ["comp:armor_protection:1","comp:armor_type:decorate_"],
  enchantable: { slot: "armor_head", value: 50 },
  id: "blue_cat_ears",
  displayName: "蓝色猫耳",
  texture: "textures/items/blue_cat_ears",
  maxStackSize: 1,
  durabilityDamageChance: { min: 90, max: 100 },
  durability: 105,
  equipment: {
    slot: "head",
    protection: 1,
    enchantability: 50,
    texture: "textures/models/armor/blue_cat_ears",
    geometry: "models/armor/head_geometry.clothes.geo.json",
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

// ex_items/christmas_cap.json
defineItem({
  creative: clothes_helmets,
  tags: ["comp:armor_protection:1","comp:armor_type:decorate_"],
  enchantable: { slot: "armor_head", value: 30 },
  durabilityDamageChance: "default",
  id: "christmas_cap",
  displayName: "圣诞帽",
  texture: "textures/items/christmas_cap",
  maxStackSize: 1,
  durability: 64,
  equipment: {
    slot: "head",
    protection: 1,
    enchantability: 30,
    texture: "textures/models/armor/christmas_cap",
    geometry: "models/armor/head_geometry.humanoid.armor.christmas_cap.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.3 },
    ],
    items: ["minecraft:white_wool"],
  },
});

// ex_items/farmer_hat.json
defineItem({
  creative: clothes_helmets,
  tags: ["comp:armor_protection:1","comp:armor_type:decorate_"],
  enchantable: { slot: "armor_head", value: 10 },
  durabilityDamageChance: "default",
  id: "farmer_hat",
  displayName: "草帽",
  texture: "textures/items/farmer_hat",
  maxStackSize: 1,
  durability: 225,
  equipment: {
    slot: "head",
    protection: 1,
    enchantability: 10,
    texture: "textures/models/armor/farmer_hat",
    geometry: "models/armor/head_geometry.humanoid.armor.hat.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.3 },
    ],
    items: ["minecraft:white_wool"],
  },
});

// ex_items/glass_tank.json
defineItem({
  creative: clothes_helmets,
  enchantable: { slot: "armor_head", value: 30 },
  id: "glass_tank",
  displayName: "玻璃缸",
  texture: "textures/items/glass_tank",
  maxStackSize: 1,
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

// ex_items/hanyi_hair_accessories.json
defineItem({
  creative: clothes_helmets,
  tags: ["comp:armor_protection:2","comp:armor_type:decorate_"],
  enchantable: { slot: "armor_head", value: 35 },
  id: "hanyi_hair_accessories",
  displayName: "寒翼发饰",
  texture: "textures/items/hanyi_hair_accessories",
  maxStackSize: 1,
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 275,
  equipment: {
    slot: "head",
    protection: 2,
    enchantability: 35,
    texture: "textures/models/armor/hanyi_hair_accessories",
    geometry: "models/armor/head_geometry.clothes.geo.json",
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

// ex_items/stray_helmet.json
defineItem({
  creative: clothes_helmets,
  tags: ["comp:armor_protection:2","comp:armor_type:decorate_"],
  enchantable: { slot: "armor_head", value: 10 },
  durabilityDamageChance: "default",
  id: "stray_helmet",
  displayName: "流浪者头盔",
  texture: "textures/items/stray_helmet",
  maxStackSize: 1,
  durability: 64,
  equipment: {
    slot: "head",
    protection: 2,
    enchantability: 10,
    texture: "textures/models/armor/stray_helmet",
    geometry: "models/armor/head_geometry.clothes.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.3 },
    ],
    items: ["minecraft:white_wool"],
  },
});

// ex_items/witch_hat.json
defineItem({
  creative: clothes_helmets,
  tags: ["comp:armor_magic_protection:10","comp:armor_protection:1","comp:armor_type:decorate_"],
  enchantable: { slot: "armor_head", value: 30 },
  durabilityDamageChance: "default",
  id: "witch_hat",
  displayName: "女巫帽",
  texture: "textures/items/witch_hat",
  maxStackSize: 1,
  durability: 64,
  equipment: {
    slot: "head",
    protection: 1,
    enchantability: 30,
    texture: "textures/models/armor/witch_hat",
    geometry: "models/armor/head_geometry.humanoid.armor.witch_hat.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.3 },
    ],
    items: ["minecraft:white_wool"],
  },
});
