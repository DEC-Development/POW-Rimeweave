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
import { boots } from "../../creative.mts";
import {
  amethystRepair,
  cryingObsidianRepair,
  rupertRepair,
  turtleScuteRepair,
  woodRepair,
} from "../wearable-presets.mts";

const armorBootsDefaults = {
  creative: boots,
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
} as const;

export const item_amethyst_boots = defineItem({
  ...armorBootsDefaults,
  enchantable: { slot: "armor_feet", value: 30 },
  id: "amethyst_boots",
  displayName: "紫水晶靴子",
  texture: "textures/items/amethyst_boots",
  durability: 180,
  equipment: {
    set: "amethyst",
    magicReduction: 0,
    slot: "feet",
    protection: 2,
    enchantability: 30,
    texture: "textures/models/armor/amethyst_1",
  },
  repair: amethystRepair,
});

export const item_crying_boots = defineItem({
  ...armorBootsDefaults,
  enchantable: { slot: "armor_feet", value: 15 },
  id: "crying_boots",
  displayName: "曜泣之靴",
  texture: "textures/items/crying_boots",
  durability: 802,
  equipment: {
    set: "crying",
    physicalProtection: 2,
    magicProtection: 4,
    slot: "feet",
    protection: 4,
    enchantability: 15,
    texture: "textures/models/armor/crying_1",
  },
  repair: cryingObsidianRepair,
});

export const item_dirt_boots = defineItem({
  ...armorBootsDefaults,
  enchantable: { slot: "armor_feet", value: 15 },
  durabilityDamageChance: "default",
  id: "dirt_boots",
  displayName: "泥土靴子",
  texture: "textures/items/dirt_boots",
  durability: 36,
  equipment: {
    set: "dirt",
    slot: "feet",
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

export const item_emerald_boots = defineItem({
  ...armorBootsDefaults,
  enchantable: { slot: "armor_feet", value: 30 },
  id: "emerald_boots",
  displayName: "绿宝石靴子",
  texture: "textures/items/emerald_boots",
  durability: 143,
  equipment: {
    set: "emerald",
    magicProtection: 1,
    physicalProtection: 0,
    resilience: 0,
    slot: "feet",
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

export const item_everlasting_winter_boots = defineItem({
  ...armorBootsDefaults,
  enchantable: { slot: "armor_feet", value: 10 },
  id: "everlasting_winter_boots",
  displayName: "永冬靴",
  texture: "textures/items/everlasting_winter_boots",
  durability: 951,
  equipment: {
    set: "everlasting_winter",
    magicProtection: 6,
    physicalProtection: 4,
    resilience: 4,
    slot: "feet",
    protection: 3,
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

export const item_frozen_boots = defineItem({
  ...armorBootsDefaults,
  enchantable: { slot: "armor_feet", value: 20 },
  id: "frozen_boots",
  displayName: "霜冻靴",
  texture: "textures/items/frozen_boots",
  durability: 289,
  equipment: {
    set: "frozen",
    magicProtection: 2,
    physicalProtection: 1,
    slot: "feet",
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

export const item_lava_boots = defineItem({
  ...armorBootsDefaults,
  enchantable: { slot: "armor_feet", value: 7 },
  id: "lava_boots",
  displayName: "狱岩靴子",
  texture: "textures/items/lava_boots",
  durability: 360,
  equipment: {
    set: "lava",
    magicProtection: 1,
    physicalProtection: 3,
    slot: "feet",
    protection: 2,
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

export const item_rupert_boots = defineItem({
  ...armorBootsDefaults,
  enchantable: { slot: "armor_feet", value: 15 },
  id: "rupert_boots",
  displayName: "鲁伯特靴",
  texture: "textures/items/rupert_boots",
  durability: 420,
  equipment: {
    set: "rupert",
    magicProtection: 4,
    slot: "feet",
    protection: 1,
    enchantability: 15,
    texture: "textures/models/armor/rupert_1",
  },
  repair: rupertRepair,
});

export const item_steel_boots = defineItem({
  ...armorBootsDefaults,
  enchantable: { slot: "armor_feet", value: 10 },
  id: "steel_boots",
  displayName: "钢靴",
  texture: "textures/items/steel_boots",
  durability: 265,
  equipment: {
    set: "steel",
    resilience: 1,
    slot: "feet",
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

export const item_stone_boots = defineItem({
  ...armorBootsDefaults,
  enchantable: { slot: "armor_feet", value: 15 },
  id: "stone_boots",
  displayName: "石头靴子",
  texture: "textures/items/stone_boots",
  durabilityDamageChance: { min: 95, max: 100 },
  durability: 40,
  equipment: {
    set: "stone",
    slot: "feet",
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

export const item_turtle_boots = defineItem({
  ...armorBootsDefaults,
  enchantable: { slot: "armor_feet", value: 9 },
  id: "turtle_boots",
  displayName: "海龟脚",
  texture: "textures/items/turtle_boots",
  durability: 455,
  equipment: {
    set: "turtle",
    resilience: 3,
    slot: "feet",
    protection: 3,
    enchantability: 9,
    texture: "textures/models/armor/turtle_1",
  },
  repair: turtleScuteRepair,
});

export const item_wood_boots = defineItem({
  ...armorBootsDefaults,
  enchantable: { slot: "armor_feet", value: 20 },
  id: "wood_boots",
  fuelTicks: 200,
  displayName: "木叶战靴",
  texture: "textures/items/wood_boots",
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 126,
  equipment: {
    magicProtection: 2,
    set: "wood",
    slot: "feet",
    protection: 1,
    enchantability: 20,
    texture: "textures/models/armor/wood_1",
  },
  repair: woodRepair,
});
