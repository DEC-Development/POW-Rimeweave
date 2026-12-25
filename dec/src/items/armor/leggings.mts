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
import { leggings } from "../../creative.mts";
import {
  amethystRepair,
  clothingRepair,
  cryingObsidianRepair,
  rupertRepair,
  turtleScuteRepair,
  woodRepair,
} from "../wearable-presets.mts";

const armorLeggingsDefaults = {
  creative: leggings,
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
} as const;

export const item_amethyst_leggings = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 30 },
  id: "amethyst_leggings",
  displayName: "紫水晶护腿",
  texture: "textures/items/amethyst_leggings",
  durability: 157,
  equipment: {
    set: "amethyst",
    magicReduction: 1,
    slot: "legs",
    protection: 2,
    enchantability: 30,
    texture: "textures/models/armor/amethyst_2",
  },
  repair: amethystRepair,
});

export const item_camouflage_pants = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 25 },
  id: "camouflage_pants",
  displayName: "迷彩裤",
  texture: "textures/items/camouflage_pants",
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
  repair: clothingRepair,
});

export const item_crying_leggings = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 15 },
  id: "crying_leggings",
  displayName: "曜泣护腿",
  texture: "textures/items/crying_leggings",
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
  repair: cryingObsidianRepair,
});

export const item_dirt_leggings = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 15 },
  durabilityDamageChance: "default",
  id: "dirt_leggings",
  displayName: "泥土护腿",
  texture: "textures/items/dirt_leggings",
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

export const item_emerald_leggings = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 30 },
  id: "emerald_leggings",
  displayName: "绿宝石护腿",
  texture: "textures/items/emerald_leggings",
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

export const item_everlasting_winter_leggings = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 10 },
  id: "everlasting_winter_leggings",
  displayName: "永冬护腿",
  texture: "textures/items/everlasting_winter_leggings",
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

export const item_frozen_leggings = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 20 },
  id: "frozen_leggings",
  displayName: "霜冻护腿",
  texture: "textures/items/frozen_leggings",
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

export const item_lava_leggings = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 7 },
  id: "lava_leggings",
  displayName: "狱岩护腿",
  texture: "textures/items/lava_leggings",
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

export const item_piglin_leggings = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 15 },
  id: "piglin_leggings",
  displayName: "猪灵护腿",
  texture: "textures/items/piglin_leggings",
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

export const item_rupert_leggings = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 15 },
  id: "rupert_leggings",
  displayName: "鲁伯特护腿",
  texture: "textures/items/rupert_leggings",
  durability: 380,
  equipment: {
    set: "rupert",
    magicProtection: 6,
    slot: "legs",
    protection: 3,
    enchantability: 15,
    texture: "textures/models/armor/rupert_2",
  },
  repair: rupertRepair,
});

export const item_steel_leggings = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 10 },
  id: "steel_leggings",
  displayName: "钢护腿",
  texture: "textures/items/steel_leggings",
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

export const item_stone_leggings = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 15 },
  id: "stone_leggings",
  displayName: "石头护腿",
  texture: "textures/items/stone_leggings",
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

export const item_turtle_leggings = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 9 },
  id: "turtle_leggings",
  displayName: "海龟腿",
  texture: "textures/items/turtle_leggings",
  durability: 332,
  equipment: {
    set: "turtle",
    resilience: 3,
    slot: "legs",
    protection: 6,
    enchantability: 9,
    texture: "textures/models/armor/turtle_2",
  },
  repair: turtleScuteRepair,
});

export const item_wood_leggings = defineItem({
  ...armorLeggingsDefaults,
  enchantable: { slot: "armor_legs", value: 20 },
  id: "wood_leggings",
  fuelTicks: 200,
  displayName: "木叶护腿",
  texture: "textures/items/wood_leggings",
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
  repair: woodRepair,
});
