import { block_broken_dirt } from "../../blocks/devices.mts";
import { item_emerald_nugget, item_ice_nugget, item_lava_nugget, item_steel_nugget } from "../supplies/nuggets.mts";
import { item_ice_brick, item_ice_ingot, item_lava_ingot, item_steel_ingot } from "../supplies/ingots.mts";
import { block_ancient_ice } from "../../blocks/nature.mts";
import { item_small_stone, item_wither_substance } from "../supplies/decorations.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { chestplate } from "../../creative.mts";

// ex_items/amethyst_chestplate.json
export const item_amethyst_chestplate = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 30 },
  id: "amethyst_chestplate",
  displayName: "紫水晶胸甲",
  texture: "textures/items/amethyst_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 237,
  equipment: {
    set: "amethyst",
    magicReduction: 1,
    slot: "chest",
    protection: 5,
    enchantability: 30,
    texture: "textures/models/armor/amethyst_1",
  },
  repair: {
    rates: [
      { items: ["minecraft:amethyst_shard"], fraction: 0.3 },
      { items: ["minecraft:amethyst_cluster"], fraction: 0.3 },
      { items: ["minecraft:amethyst_block"], fraction: 0.2 },
      { items: ["minecraft:budding_amethyst"], fraction: 0.2 },
    ],
    items: [
      "minecraft:amethyst_shard",
      "minecraft:amethyst_cluster",
      "minecraft:amethyst_block",
      "minecraft:budding_amethyst",
    ],
  },
});

// ex_items/crying_chestplate.json
export const item_crying_chestplate = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 15 },
  id: "crying_chestplate",
  displayName: "曜泣胸甲",
  texture: "textures/items/crying_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 996,
  equipment: {
    set: "crying",
    physicalProtection: 8,
    magicProtection: 14,
    slot: "chest",
    protection: 9,
    enchantability: 15,
    texture: "textures/models/armor/crying_1",
  },
  repair: {
    rates: [
      { items: ["minecraft:obsidian"], fraction: 0.3 },
      { items: ["minecraft:crying_obsidian"], fraction: 0.5 },
    ],
    items: ["minecraft:obsidian", "minecraft:crying_obsidian"],
  },
});

// ex_items/dirt_chestplate.json
export const item_dirt_chestplate = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 15 },
  durabilityDamageChance: "default",
  id: "dirt_chestplate",
  displayName: "泥土胸甲",
  texture: "textures/items/dirt_chestplate",
  maxStackSize: 1,
  durability: 60,
  equipment: {
    set: "dirt",
    slot: "chest",
    protection: 2,
    enchantability: 15,
    texture: "textures/models/armor/dirt_1",
  },
  repair: {
    rates: [
      { items: ["minecraft:dirt"], fraction: 0.6 },
      { items: ["minecraft:dirt_with_roots"], fraction: 0.8 },
      { items: [block_broken_dirt], fraction: 0.3 },
    ],
    items: ["minecraft:dirt", "minecraft:rooted_dirt", block_broken_dirt],
  },
});

// ex_items/emerald_chestplate.json
export const item_emerald_chestplate = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 30 },
  id: "emerald_chestplate",
  displayName: "绿宝石胸甲",
  texture: "textures/items/emerald_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 233,
  equipment: {
    set: "emerald",
    magicProtection: 3,
    physicalProtection: 0,
    resilience: 1,
    slot: "chest",
    protection: 5,
    enchantability: 30,
    texture: "textures/models/armor/emerald_1",
  },
  repair: {
    rates: [
      { items: ["minecraft:emerald"], fraction: 0.3 },
      { items: [item_emerald_nugget], fraction: 0.03 },
    ],
    items: ["minecraft:emerald", item_emerald_nugget],
  },
});

// ex_items/everlasting_winter_chestplate.json
export const item_everlasting_winter_chestplate = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 10 },
  id: "everlasting_winter_chestplate",
  displayName: "永冬胸甲",
  texture: "textures/items/everlasting_winter_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 2050,
  equipment: {
    set: "everlasting_winter",
    magicProtection: 12,
    physicalProtection: 8,
    resilience: 5,
    slot: "chest",
    protection: 8,
    enchantability: 10,
    texture: "textures/models/armor/everlasting_winter_1",
  },
  repair: {
    rates: [
      { items: [item_ice_brick], fraction: 0.05 },
      { items: [item_ice_nugget], fraction: 0.1 },
      { items: [item_ice_ingot], fraction: 0.6 },
    ],
    items: [item_ice_brick, item_ice_nugget, item_ice_ingot],
  },
});

// ex_items/frozen_chestplate.json
export const item_frozen_chestplate = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 20 },
  id: "frozen_chestplate",
  displayName: "霜冻甲",
  texture: "textures/items/frozen_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 321,
  equipment: {
    set: "frozen",
    magicProtection: 9,
    physicalProtection: 3,
    slot: "chest",
    protection: 6,
    enchantability: 20,
    texture: "textures/models/armor/frozen_1",
  },
  repair: {
    rates: [
      { items: ["minecraft:ice"], fraction: 0.1 },
      { items: ["minecraft:packed_ice"], fraction: 0.2 },
      { items: ["minecraft:blue_ice"], fraction: 0.4 },
      { items: [block_ancient_ice], fraction: 1 },
    ],
    items: ["minecraft:ice", "minecraft:packed_ice", "minecraft:blue_ice", block_ancient_ice],
  },
});

// ex_items/lava_chestplate.json
export const item_lava_chestplate = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 7 },
  id: "lava_chestplate",
  displayName: "狱岩胸甲",
  texture: "textures/items/lava_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 460,
  equipment: {
    set: "lava",
    magicProtection: 3,
    physicalProtection: 5,
    slot: "chest",
    protection: 6,
    enchantability: 7,
    texture: "textures/models/armor/lava_1",
  },
  repair: {
    rates: [
      { items: [item_lava_ingot], fraction: 0.4 },
      { items: [item_lava_nugget], fraction: 0.04 },
      { items: ["minecraft:lava_bucket"], fraction: 0.03 },
    ],
    items: [item_lava_ingot, item_lava_nugget, "minecraft:lava_bucket"],
  },
});

// ex_items/piglin_chestplate.json
export const item_piglin_chestplate = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 15 },
  id: "piglin_chestplate",
  displayName: "猪灵护甲",
  texture: "textures/items/piglin_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 414,
  equipment: {
    resilience: 3,
    category: "standalone",
    slot: "chest",
    protection: 7,
    enchantability: 15,
    knockbackResistance: 0.1,
    texture: "textures/models/armor/piglin_1",
    geometry: "models/armor/chest_geometry.clothes.geo.json",
  },
});

// ex_items/rupert_chestplate.json
export const item_rupert_chestplate = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 15 },
  id: "rupert_chestplate",
  displayName: "鲁伯特胸甲",
  texture: "textures/items/rupert_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 420,
  equipment: {
    set: "rupert",
    magicProtection: 7,
    slot: "chest",
    protection: 4,
    enchantability: 15,
    texture: "textures/models/armor/rupert_1",
  },
  repair: {
    rates: [
      { items: ["minecraft:ghast_tear"], fraction: 0.2 },
    ],
    items: ["minecraft:ghast_tear"],
  },
});

// ex_items/steel_chestplate.json
export const item_steel_chestplate = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 10 },
  id: "steel_chestplate",
  displayName: "钢胸甲",
  texture: "textures/items/steel_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 620,
  equipment: {
    set: "steel",
    resilience: 2,
    slot: "chest",
    protection: 7,
    enchantability: 10,
    knockbackResistance: 0.1,
    texture: "textures/models/armor/steel_1",
  },
  repair: {
    rates: [
      { items: [item_steel_ingot], fraction: 0.3 },
      { items: [item_steel_nugget], fraction: 0.03 },
    ],
    items: [item_steel_ingot, item_steel_nugget],
  },
});

// ex_items/stone_chestplate.json
export const item_stone_chestplate = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 15 },
  id: "stone_chestplate",
  displayName: "石头胸甲",
  texture: "textures/items/stone_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 95, max: 100 },
  durability: 65,
  equipment: {
    set: "stone",
    slot: "chest",
    protection: 3,
    enchantability: 15,
    texture: "textures/models/armor/stone_1",
  },
  repair: {
    rates: [
      { items: ["minecraft:cobblestone"], fraction: 0.2 },
      { items: ["minecraft:stone"], fraction: 0.3 },
      { items: ["minecraft:cobbled_deepslate"], fraction: 0.3 },
      { items: ["minecraft:deepslate"], fraction: 0.4 },
      { items: [item_small_stone], fraction: 0.2 },
    ],
    items: [
      "minecraft:cobblestone",
      "minecraft:stone",
      "minecraft:cobbled_deepslate",
      "minecraft:deepslate",
      item_small_stone,
    ],
  },
});

// ex_items/turtle_chestplate.json
export const item_turtle_chestplate = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 9 },
  id: "turtle_chestplate",
  displayName: "海龟甲",
  texture: "textures/items/turtle_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 570,
  equipment: {
    set: "turtle",
    resilience: 4,
    slot: "chest",
    protection: 6,
    enchantability: 9,
    texture: "textures/models/armor/turtle_1",
  },
  repair: {
    rates: [
      { items: ["minecraft:turtle_scute"], fraction: 0.3 },
    ],
    items: ["minecraft:turtle_scute"],
  },
});

// ex_items/wings_from_deep.json
export const item_wings_from_deep = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 5 },
  id: "wings_from_deep",
  displayName: "深渊之翼",
  texture: "textures/items/wings_from_deep",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 420,
  equipment: {
    category: "standalone",
    slot: "chest",
    protection: 7,
    enchantability: 5,
    texture: "textures/models/armor/wings_from_deep",
    geometry: "models/armor/chest_geometry.humanoid.armor.wings_from_deep.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wither_rose"], fraction: 0.25 },
      { items: [item_wither_substance], fraction: 0.4 },
    ],
    items: ["minecraft:wither_rose", item_wither_substance],
  },
});

// ex_items/wood_chestplate.json
export const item_wood_chestplate = defineItem({
  creative: chestplate,
  enchantable: { slot: "armor_torso", value: 20 },
  id: "wood_chestplate",
  fuelTicks: 200,
  displayName: "木叶衣甲",
  texture: "textures/items/wood_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 204,
  equipment: {
    magicProtection: 3,
    set: "wood",
    slot: "chest",
    protection: 3,
    enchantability: 20,
    texture: "textures/models/armor/wood_1",
  },
  repair: {
    rates: [
      { items: ["minecraft:log"], fraction: 0.2 },
      { items: ["minecraft:log2"], fraction: 0.2 },
      { items: ["minecraft:planks"], fraction: 0.04 },
    ],
    items: ["minecraft:oak_log", "minecraft:acacia_log", "minecraft:oak_planks"],
  },
});
