import { block_broken_dirt } from "../../blocks/devices.mts";
import { item_emerald_nugget, item_ice_nugget, item_lava_nugget, item_steel_nugget } from "../supplies/nuggets.mts";
import { item_ice_brick, item_ice_ingot, item_lava_ingot, item_steel_ingot } from "../supplies/ingots.mts";
import { block_ancient_ice } from "../../blocks/nature.mts";
import { item_small_stone } from "../supplies/decorations.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { leggings } from "../../creative.mts";

// ex_items/amethyst_leggings.json
export const item_amethyst_leggings = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 30 },
  id: "amethyst_leggings",
  displayName: "紫水晶护腿",
  texture: "textures/items/amethyst_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 157,
  equipment: {
    set: "amethyst",
    magicReduction: 1,
    slot: "legs",
    protection: 2,
    enchantability: 30,
    texture: "textures/models/armor/amethyst_2",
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

// ex_items/camouflage_pants.json
export const item_camouflage_pants = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 25 },
  id: "camouflage_pants",
  displayName: "迷彩裤",
  texture: "textures/items/camouflage_pants",
  maxStackSize: 1,
  durabilityDamageChance: { min: 80, max: 100 },
  durability: 352,
  equipment: {
    category: "decoration",
    slot: "legs",
    protection: 3,
    enchantability: 25,
    texture: "textures/models/armor/camouflage_pants",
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

// ex_items/crying_leggings.json
export const item_crying_leggings = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 15 },
  id: "crying_leggings",
  displayName: "曜泣护腿",
  texture: "textures/items/crying_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 864,
  equipment: {
    set: "crying",
    physicalProtection: 7,
    magicProtection: 12,
    slot: "legs",
    protection: 7,
    enchantability: 15,
    texture: "textures/models/armor/crying_2",
  },
  repair: {
    rates: [
      { items: ["minecraft:obsidian"], fraction: 0.3 },
      { items: ["minecraft:crying_obsidian"], fraction: 0.5 },
    ],
    items: ["minecraft:obsidian", "minecraft:crying_obsidian"],
  },
});

// ex_items/dirt_leggings.json
export const item_dirt_leggings = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 15 },
  durabilityDamageChance: "default",
  id: "dirt_leggings",
  displayName: "泥土护腿",
  texture: "textures/items/dirt_leggings",
  maxStackSize: 1,
  durability: 42,
  equipment: {
    set: "dirt",
    slot: "legs",
    protection: 1,
    enchantability: 15,
    texture: "textures/models/armor/dirt_2",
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

// ex_items/emerald_leggings.json
export const item_emerald_leggings = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 30 },
  id: "emerald_leggings",
  displayName: "绿宝石护腿",
  texture: "textures/items/emerald_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 153,
  equipment: {
    set: "emerald",
    magicProtection: 2,
    physicalProtection: 0,
    resilience: 1,
    slot: "legs",
    protection: 4,
    enchantability: 30,
    texture: "textures/models/armor/emerald_2",
  },
  repair: {
    rates: [
      { items: ["minecraft:emerald"], fraction: 0.3 },
      { items: [item_emerald_nugget], fraction: 0.03 },
    ],
    items: ["minecraft:emerald", item_emerald_nugget],
  },
});

// ex_items/everlasting_winter_leggings.json
export const item_everlasting_winter_leggings = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 10 },
  id: "everlasting_winter_leggings",
  displayName: "永冬护腿",
  texture: "textures/items/everlasting_winter_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 2242,
  equipment: {
    set: "everlasting_winter",
    magicProtection: 9,
    physicalProtection: 4,
    resilience: 4,
    slot: "legs",
    protection: 6,
    enchantability: 10,
    texture: "textures/models/armor/everlasting_winter_2",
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

// ex_items/frozen_leggings.json
export const item_frozen_leggings = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 20 },
  id: "frozen_leggings",
  displayName: "霜冻护腿",
  texture: "textures/items/frozen_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 387,
  equipment: {
    set: "frozen",
    magicProtection: 7,
    physicalProtection: 3,
    slot: "legs",
    protection: 4,
    enchantability: 20,
    texture: "textures/models/armor/frozen_2",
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

// ex_items/lava_leggings.json
export const item_lava_leggings = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 7 },
  id: "lava_leggings",
  displayName: "狱岩护腿",
  texture: "textures/items/lava_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 230,
  equipment: {
    set: "lava",
    magicProtection: 2,
    physicalProtection: 5,
    slot: "legs",
    protection: 5,
    enchantability: 7,
    texture: "textures/models/armor/lava_2",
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

// ex_items/piglin_leggings.json
export const item_piglin_leggings = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 15 },
  id: "piglin_leggings",
  displayName: "猪灵护腿",
  texture: "textures/items/piglin_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 396,
  equipment: {
    resilience: 3,
    category: "standalone",
    slot: "legs",
    protection: 5,
    enchantability: 15,
    knockbackResistance: 0.1,
    texture: "textures/models/armor/piglin_2",
    geometry: "models/armor/legs_geometry.clothes.geo.json",
  },
});

// ex_items/rupert_leggings.json
export const item_rupert_leggings = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 15 },
  id: "rupert_leggings",
  displayName: "鲁伯特护腿",
  texture: "textures/items/rupert_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 380,
  equipment: {
    set: "rupert",
    magicProtection: 6,
    slot: "legs",
    protection: 3,
    enchantability: 15,
    texture: "textures/models/armor/rupert_2",
  },
  repair: {
    rates: [
      { items: ["minecraft:ghast_tear"], fraction: 0.2 },
    ],
    items: ["minecraft:ghast_tear"],
  },
});

// ex_items/steel_leggings.json
export const item_steel_leggings = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 10 },
  id: "steel_leggings",
  displayName: "钢护腿",
  texture: "textures/items/steel_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 411,
  equipment: {
    set: "steel",
    resilience: 2,
    slot: "legs",
    protection: 5,
    enchantability: 10,
    knockbackResistance: 0.1,
    texture: "textures/models/armor/steel_2",
  },
  repair: {
    rates: [
      { items: [item_steel_ingot], fraction: 0.3 },
      { items: [item_steel_nugget], fraction: 0.03 },
    ],
    items: [item_steel_ingot, item_steel_nugget],
  },
});

// ex_items/stone_leggings.json
export const item_stone_leggings = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 15 },
  id: "stone_leggings",
  displayName: "石头护腿",
  texture: "textures/items/stone_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 95, max: 100 },
  durability: 60,
  equipment: {
    set: "stone",
    slot: "legs",
    protection: 2,
    enchantability: 15,
    texture: "textures/models/armor/stone_2",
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

// ex_items/turtle_leggings.json
export const item_turtle_leggings = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 9 },
  id: "turtle_leggings",
  displayName: "海龟腿",
  texture: "textures/items/turtle_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 332,
  equipment: {
    set: "turtle",
    resilience: 3,
    slot: "legs",
    protection: 6,
    enchantability: 9,
    texture: "textures/models/armor/turtle_2",
  },
  repair: {
    rates: [
      { items: ["minecraft:turtle_scute"], fraction: 0.3 },
    ],
    items: ["minecraft:turtle_scute"],
  },
});

// ex_items/wood_leggings.json
export const item_wood_leggings = defineItem({
  creative: leggings,
  enchantable: { slot: "armor_legs", value: 20 },
  id: "wood_leggings",
  fuelTicks: 200,
  displayName: "木叶护腿",
  texture: "textures/items/wood_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 197,
  equipment: {
    magicProtection: 3,
    set: "wood",
    slot: "legs",
    protection: 2,
    enchantability: 20,
    texture: "textures/models/armor/wood_2",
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
