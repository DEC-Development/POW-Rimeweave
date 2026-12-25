import { block_ancient_ice, block_broken_dirt } from "../../blocks/references.mts";
import { item_small_stone } from "../references.mts";
import { item_ice_brick, item_ice_ingot, item_lava_ingot, item_steel_ingot } from "../supplies/ingots.mts";
import {
  item_emerald_nugget,
  item_ice_nugget,
  item_lava_nugget,
  item_steel_nugget,
} from "../supplies/nuggets.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { helmet } from "../../creative.mts";
import {
  amethystRepair,
  cryingObsidianRepair,
  rupertRepair,
  woodRepair,
  woolRepair,
} from "../wearable-presets.mts";

const armorHelmetDefaults = {
  creative: helmet,
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
} as const;

export const item_amethyst_helmet = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 30 },
  id: "amethyst_helmet",
  displayName: "紫水晶头盔",
  texture: "textures/items/amethyst_helmet",
  durability: 152,
  equipment: {
    set: "amethyst",
    magicReduction: 0,
    slot: "head",
    protection: 2,
    enchantability: 30,
    texture: "textures/models/armor/amethyst_1",
  },
  repair: amethystRepair,
});

export const item_blue_gem_hat = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 37 },
  durabilityDamageChance: "default",
  id: "blue_gem_hat",
  displayName: "蓝宝石帽",
  texture: "textures/items/blue_gem_hat",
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
  repair: woolRepair,
});

export const item_crying_helmet = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 15 },
  id: "crying_helmet",
  displayName: "曜泣头盔",
  texture: "textures/items/crying_helmet",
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
  repair: cryingObsidianRepair,
});

export const item_dirt_helmet = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 15 },
  durabilityDamageChance: "default",
  id: "dirt_helmet",
  displayName: "泥土头盔",
  texture: "textures/items/dirt_helmet",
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

export const item_emerald_helmet = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 30 },
  id: "emerald_helmet",
  displayName: "绿宝石头盔",
  texture: "textures/items/emerald_helmet",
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

export const item_everlasting_winter_helmet = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 10 },
  id: "everlasting_winter_helmet",
  displayName: "永冬头盔",
  texture: "textures/items/everlasting_winter_helmet",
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

export const item_frozen_helmet = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 20 },
  id: "frozen_helmet",
  displayName: "霜冻头盔",
  texture: "textures/items/frozen_helmet",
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

export const item_knight_helmet = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 30 },
  id: "knight_helmet",
  displayName: "骑士头盔",
  texture: "textures/items/knight_helmet",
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

export const item_lava_helmet = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 7 },
  id: "lava_helmet",
  displayName: "狱岩头盔",
  texture: "textures/items/lava_helmet",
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

export const item_red_gem_hat = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 45 },
  durabilityDamageChance: "default",
  id: "red_gem_hat",
  displayName: "红宝石帽",
  texture: "textures/items/red_gem_hat",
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
  repair: woolRepair,
});

export const item_rupert_helmet = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 15 },
  id: "rupert_helmet",
  displayName: "鲁伯特头盔",
  texture: "textures/items/rupert_helmet",
  durability: 260,
  equipment: {
    set: "rupert",
    magicProtection: 3,
    slot: "head",
    protection: 2,
    enchantability: 15,
    texture: "textures/models/armor/rupert_1",
  },
  repair: rupertRepair,
});

export const item_shulker_helmet = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 15 },
  id: "shulker_helmet",
  displayName: "潜影头盔",
  texture: "textures/items/shulker_helmet",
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

export const item_steel_helmet = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 10 },
  id: "steel_helmet",
  displayName: "钢头盔",
  texture: "textures/items/steel_helmet",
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

export const item_stone_helmet = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 15 },
  id: "stone_helmet",
  displayName: "石头头盔",
  texture: "textures/items/stone_helmet",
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

export const item_wood_helmet = defineItem({
  ...armorHelmetDefaults,
  enchantable: { slot: "armor_head", value: 20 },
  id: "wood_helmet",
  fuelTicks: 200,
  displayName: "木叶头冠",
  texture: "textures/items/wood_helmet",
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
  repair: woodRepair,
});
