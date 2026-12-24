import { defineItem } from "@dec-development/rimeweave/item";
import { boots } from "../../creative.mts";

// ex_items/amethyst_boots.json
defineItem({
  creative: boots,
  tags: ["comp:armor_protection:2","comp:armor_type:suit_:amethyst:_","comp:armor_magic_reduction:0"],
  enchantable: { slot: "armor_feet", value: 30 },
  id: "amethyst_boots",
  displayName: "紫水晶靴子",
  texture: "textures/items/amethyst_boots",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 180,
  equipment: {
    slot: "feet",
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

// ex_items/crying_boots.json
defineItem({
  creative: boots,
  tags: ["comp:armor_protection:4","comp:armor_type:suit_:crying:_","comp:armor_physical_protection:2","comp:armor_magic_protection:4"],
  enchantable: { slot: "armor_feet", value: 15 },
  id: "crying_boots",
  displayName: "曜泣之靴",
  texture: "textures/items/crying_boots",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 802,
  equipment: {
    slot: "feet",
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

// ex_items/dirt_boots.json
defineItem({
  creative: boots,
  tags: ["comp:armor_protection:1","comp:armor_type:suit_:dirt:_"],
  enchantable: { slot: "armor_feet", value: 15 },
  durabilityDamageChance: "default",
  id: "dirt_boots",
  displayName: "泥土靴子",
  texture: "textures/items/dirt_boots",
  maxStackSize: 1,
  durability: 36,
  equipment: {
    slot: "feet",
    protection: 1,
    enchantability: 15,
    texture: "textures/models/armor/dirt_1",
  },
  repair: {
    rates: [
      { items: ["minecraft:dirt"], fraction: 0.6 },
      { items: ["minecraft:dirt_with_roots"], fraction: 0.8 },
      { items: ["dec:broken_dirt"], fraction: 0.3 },
    ],
    items: ["minecraft:dirt", "minecraft:rooted_dirt", "dec:broken_dirt"],
  },
});

// ex_items/emerald_boots.json
defineItem({
  creative: boots,
  tags: ["comp:armor_protection:2","comp:armor_type:suit_:emerald:_","comp:armor_magic_protection:1","comp:armor_physical_protection:0","comp:armor_resilience:0"],
  enchantable: { slot: "armor_feet", value: 30 },
  id: "emerald_boots",
  displayName: "绿宝石靴子",
  texture: "textures/items/emerald_boots",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 143,
  equipment: {
    slot: "feet",
    protection: 2,
    enchantability: 30,
    texture: "textures/models/armor/emerald_1",
  },
  repair: {
    rates: [
      { items: ["minecraft:emerald"], fraction: 0.3 },
      { items: ["dec:emerald_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:emerald", "dec:emerald_nugget"],
  },
});

// ex_items/everlasting_winter_boots.json
defineItem({
  creative: boots,
  tags: ["comp:armor_protection:3","comp:armor_type:suit_:everlasting_winter:_","comp:armor_magic_protection:6","comp:armor_physical_protection:4","comp:armor_resilience:4"],
  enchantable: { slot: "armor_feet", value: 10 },
  id: "everlasting_winter_boots",
  displayName: "永冬靴",
  texture: "textures/items/everlasting_winter_boots",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 951,
  equipment: {
    slot: "feet",
    protection: 3,
    enchantability: 10,
    texture: "textures/models/armor/everlasting_winter_1",
  },
  repair: {
    rates: [
      { items: ["dec:ice_brick"], fraction: 0.05 },
      { items: ["dec:ice_nugget"], fraction: 0.1 },
      { items: ["dec:ice_ingot"], fraction: 0.6 },
    ],
    items: ["dec:ice_brick", "dec:ice_nugget", "dec:ice_ingot"],
  },
});

// ex_items/frozen_boots.json
defineItem({
  creative: boots,
  tags: ["comp:armor_protection:2","comp:armor_type:suit_:frozen:_","comp:armor_magic_protection:2","comp:armor_physical_protection:1"],
  enchantable: { slot: "armor_feet", value: 20 },
  id: "frozen_boots",
  displayName: "霜冻靴",
  texture: "textures/items/frozen_boots",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 289,
  equipment: {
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
      { items: ["dec:ancient_ice"], fraction: 1 },
    ],
    items: ["minecraft:ice", "minecraft:packed_ice", "minecraft:blue_ice", "dec:ancient_ice"],
  },
});

// ex_items/lava_boots.json
defineItem({
  creative: boots,
  tags: ["comp:armor_protection:2","comp:armor_type:suit_:lava:_","comp:armor_magic_protection:1","comp:armor_physical_protection:3"],
  enchantable: { slot: "armor_feet", value: 7 },
  id: "lava_boots",
  displayName: "狱岩靴子",
  texture: "textures/items/lava_boots",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 360,
  equipment: {
    slot: "feet",
    protection: 2,
    enchantability: 7,
    texture: "textures/models/armor/lava_1",
  },
  repair: {
    rates: [
      { items: ["dec:lava_ingot"], fraction: 0.4 },
      { items: ["dec:lava_nugget"], fraction: 0.04 },
      { items: ["minecraft:lava_bucket"], fraction: 0.03 },
    ],
    items: ["dec:lava_ingot", "dec:lava_nugget", "minecraft:lava_bucket"],
  },
});

// ex_items/rupert_boots.json
defineItem({
  creative: boots,
  tags: ["comp:armor_protection:1","comp:armor_type:suit_:rupert:_","comp:armor_magic_protection:4"],
  enchantable: { slot: "armor_feet", value: 15 },
  id: "rupert_boots",
  displayName: "鲁伯特靴",
  texture: "textures/items/rupert_boots",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 420,
  equipment: {
    slot: "feet",
    protection: 1,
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

// ex_items/steel_boots.json
defineItem({
  creative: boots,
  tags: ["comp:armor_protection:3","comp:armor_type:suit_:steel:_","comp:armor_resilience:1"],
  enchantable: { slot: "armor_feet", value: 10 },
  legacyBedrockKnockbackResistance: 0.1,
  id: "steel_boots",
  displayName: "钢靴",
  texture: "textures/items/steel_boots",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 265,
  equipment: {
    slot: "feet",
    protection: 3,
    enchantability: 10,
    knockbackResistance: 0.1,
    texture: "textures/models/armor/steel_1",
  },
  repair: {
    rates: [
      { items: ["dec:steel_ingot"], fraction: 0.3 },
      { items: ["dec:steel_nugget"], fraction: 0.03 },
    ],
    items: ["dec:steel_ingot", "dec:steel_nugget"],
  },
});

// ex_items/stone_boots.json
defineItem({
  creative: boots,
  tags: ["comp:armor_protection:1","comp:armor_type:suit_:stone:_"],
  enchantable: { slot: "armor_feet", value: 15 },
  id: "stone_boots",
  displayName: "石头靴子",
  texture: "textures/items/stone_boots",
  maxStackSize: 1,
  durabilityDamageChance: { min: 95, max: 100 },
  durability: 40,
  equipment: {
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
      { items: ["dec:small_stone"], fraction: 0.2 },
    ],
    items: [
      "minecraft:cobblestone",
      "minecraft:stone",
      "minecraft:cobbled_deepslate",
      "minecraft:deepslate",
      "dec:small_stone",
    ],
  },
});

// ex_items/turtle_boots.json
defineItem({
  creative: boots,
  tags: ["comp:armor_protection:3","comp:armor_type:suit_:turtle:_","comp:armor_resilience:3"],
  enchantable: { slot: "armor_feet", value: 9 },
  id: "turtle_boots",
  displayName: "海龟脚",
  texture: "textures/items/turtle_boots",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 455,
  equipment: {
    slot: "feet",
    protection: 3,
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

// ex_items/wood_boots.json
defineItem({
  creative: boots,
  tags: ["comp:armor_protection:1","comp:armor_magic_protection:2","comp:armor_type:suit_:wood:_"],
  enchantable: { slot: "armor_feet", value: 20 },
  id: "wood_boots",
  fuelTicks: 200,
  displayName: "木叶战靴",
  texture: "textures/items/wood_boots",
  maxStackSize: 1,
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 126,
  equipment: {
    slot: "feet",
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
