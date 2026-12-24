import { block_broken_dirt } from "../../blocks/devices.mts";
import { item_emerald_nugget, item_ice_nugget, item_lava_nugget, item_steel_nugget } from "../supplies/nuggets.mts";
import { item_ice_brick, item_ice_ingot, item_lava_ingot, item_steel_ingot } from "../supplies/ingots.mts";
import { block_ancient_ice } from "../../blocks/nature.mts";
import { item_small_stone } from "../supplies/decorations.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { helmet } from "../../creative.mts";

// ex_items/amethyst_helmet.json
export const item_amethyst_helmet = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 30 },
  id: "amethyst_helmet",
  displayName: "紫水晶头盔",
  texture: "textures/items/amethyst_helmet",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 152,
  equipment: {
    set: "amethyst",
    magicReduction: 0,
    slot: "head",
    protection: 2,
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

// ex_items/blue_gem_hat.json
export const item_blue_gem_hat = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 37 },
  durabilityDamageChance: "default",
  id: "blue_gem_hat",
  displayName: "蓝宝石帽",
  texture: "textures/items/blue_gem_hat",
  maxStackSize: 1,
  durability: 441,
  equipment: {
    magicProtection: 15,
    category: "decoration",
    slot: "head",
    protection: 2,
    enchantability: 37,
    texture: "textures/models/armor/blue_gem_hat",
    geometry: "models/armor/head_geometry.humanoid.armor.hat.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.3 },
    ],
    items: ["minecraft:white_wool"],
  },
});

// ex_items/crying_helmet.json
export const item_crying_helmet = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 15 },
  id: "crying_helmet",
  displayName: "曜泣头盔",
  texture: "textures/items/crying_helmet",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 648,
  equipment: {
    set: "crying",
    physicalProtection: 5,
    magicProtection: 6,
    slot: "head",
    protection: 4,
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

// ex_items/dirt_helmet.json
export const item_dirt_helmet = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 15 },
  durabilityDamageChance: "default",
  id: "dirt_helmet",
  displayName: "泥土头盔",
  texture: "textures/items/dirt_helmet",
  maxStackSize: 1,
  durability: 32,
  equipment: {
    set: "dirt",
    slot: "head",
    protection: 1,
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

// ex_items/emerald_helmet.json
export const item_emerald_helmet = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 30 },
  id: "emerald_helmet",
  displayName: "绿宝石头盔",
  texture: "textures/items/emerald_helmet",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 144,
  equipment: {
    set: "emerald",
    magicProtection: 2,
    physicalProtection: 0,
    resilience: 1,
    slot: "head",
    protection: 2,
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

// ex_items/everlasting_winter_helmet.json
export const item_everlasting_winter_helmet = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 10 },
  id: "everlasting_winter_helmet",
  displayName: "永冬头盔",
  texture: "textures/items/everlasting_winter_helmet",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 1612,
  equipment: {
    set: "everlasting_winter",
    magicProtection: 6,
    physicalProtection: 2,
    resilience: 4,
    slot: "head",
    protection: 4,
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

// ex_items/frozen_helmet.json
export const item_frozen_helmet = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 20 },
  id: "frozen_helmet",
  displayName: "霜冻头盔",
  texture: "textures/items/frozen_helmet",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 245,
  equipment: {
    set: "frozen",
    magicProtection: 4,
    physicalProtection: 2,
    slot: "head",
    protection: 2,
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

// ex_items/knight_helmet.json
export const item_knight_helmet = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 30 },
  id: "knight_helmet",
  displayName: "骑士头盔",
  texture: "textures/items/knight_helmet",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 231,
  equipment: {
    category: "decoration",
    slot: "head",
    protection: 3,
    enchantability: 30,
    knockbackResistance: 0.1,
    texture: "textures/models/armor/knight_helmet",
  },
  repair: {
    rates: [
      { items: ["minecraft:iron_ingot"], fraction: 0.2 },
      { items: ["minecraft:iron_nugget"], fraction: 0.02 },
    ],
    items: ["minecraft:iron_ingot", "minecraft:iron_nugget"],
  },
});

// ex_items/lava_helmet.json
export const item_lava_helmet = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 7 },
  id: "lava_helmet",
  displayName: "狱岩头盔",
  texture: "textures/items/lava_helmet",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 300,
  equipment: {
    set: "lava",
    magicProtection: 1,
    physicalProtection: 4,
    slot: "head",
    protection: 3,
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

// ex_items/red_gem_hat.json
export const item_red_gem_hat = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 45 },
  durabilityDamageChance: "default",
  id: "red_gem_hat",
  displayName: "红宝石帽",
  texture: "textures/items/red_gem_hat",
  maxStackSize: 1,
  durability: 741,
  equipment: {
    magicProtection: 18,
    category: "decoration",
    slot: "head",
    protection: 2,
    enchantability: 45,
    texture: "textures/models/armor/red_gem_hat",
    geometry: "models/armor/head_geometry.humanoid.armor.hat.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.3 },
    ],
    items: ["minecraft:white_wool"],
  },
});

// ex_items/rupert_helmet.json
export const item_rupert_helmet = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 15 },
  id: "rupert_helmet",
  displayName: "鲁伯特头盔",
  texture: "textures/items/rupert_helmet",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 260,
  equipment: {
    set: "rupert",
    magicProtection: 3,
    slot: "head",
    protection: 2,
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

// ex_items/shulker_helmet.json
export const item_shulker_helmet = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 15 },
  id: "shulker_helmet",
  displayName: "潜影头盔",
  texture: "textures/items/shulker_helmet",
  maxStackSize: 1,
  durabilityDamageChance: { min: 90, max: 100 },
  durability: 120,
  equipment: {
    resilience: 5,
    category: "standalone",
    slot: "head",
    protection: 3,
    enchantability: 15,
    texture: "textures/models/armor/shulker_1",
  },
  repair: {
    rates: [
      { items: ["minecraft:shulker_shell"], fraction: 0.3 },
    ],
    items: ["minecraft:shulker_shell"],
  },
});

// ex_items/steel_helmet.json
export const item_steel_helmet = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 10 },
  id: "steel_helmet",
  displayName: "钢头盔",
  texture: "textures/items/steel_helmet",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 205,
  equipment: {
    set: "steel",
    resilience: 1,
    slot: "head",
    protection: 3,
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

// ex_items/stone_helmet.json
export const item_stone_helmet = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 15 },
  id: "stone_helmet",
  displayName: "石头头盔",
  texture: "textures/items/stone_helmet",
  maxStackSize: 1,
  durabilityDamageChance: { min: 95, max: 100 },
  durability: 40,
  equipment: {
    set: "stone",
    slot: "head",
    protection: 1,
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

// ex_items/wood_helmet.json
export const item_wood_helmet = defineItem({
  creative: helmet,
  enchantable: { slot: "armor_head", value: 20 },
  id: "wood_helmet",
  fuelTicks: 200,
  displayName: "木叶头冠",
  texture: "textures/items/wood_helmet",
  maxStackSize: 1,
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 137,
  equipment: {
    magicProtection: 2,
    set: "wood",
    slot: "head",
    protection: 1,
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
