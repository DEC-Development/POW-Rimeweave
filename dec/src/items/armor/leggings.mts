import { defineItem } from "@dec-development/rimeweave/item";
import { leggings } from "../../creative.mts";

// ex_items/amethyst_leggings.json
defineItem({
  creative: leggings,
  tags: ["comp:armor_protection:2","comp:armor_type:suit_:amethyst:_","comp:armor_magic_reduction:1"],
  enchantable: { slot: "armor_legs", value: 30 },
  id: "amethyst_leggings",
  displayName: "紫水晶护腿",
  texture: "textures/items/amethyst_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 157,
  equipment: {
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
defineItem({
  creative: leggings,
  tags: ["comp:armor_protection:3","comp:armor_type:decorate_"],
  enchantable: { slot: "armor_legs", value: 25 },
  id: "camouflage_pants",
  displayName: "迷彩裤",
  texture: "textures/items/camouflage_pants",
  maxStackSize: 1,
  durabilityDamageChance: { min: 80, max: 100 },
  durability: 352,
  equipment: {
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
defineItem({
  creative: leggings,
  tags: ["comp:armor_protection:7","comp:armor_type:suit_:crying:_","comp:armor_physical_protection:7","comp:armor_magic_protection:12"],
  enchantable: { slot: "armor_legs", value: 15 },
  id: "crying_leggings",
  displayName: "曜泣护腿",
  texture: "textures/items/crying_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 864,
  equipment: {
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
defineItem({
  creative: leggings,
  tags: ["comp:armor_protection:1","comp:armor_type:suit_:dirt:_"],
  enchantable: { slot: "armor_legs", value: 15 },
  durabilityDamageChance: "default",
  id: "dirt_leggings",
  displayName: "泥土护腿",
  texture: "textures/items/dirt_leggings",
  maxStackSize: 1,
  durability: 42,
  equipment: {
    slot: "legs",
    protection: 1,
    enchantability: 15,
    texture: "textures/models/armor/dirt_2",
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

// ex_items/emerald_leggings.json
defineItem({
  creative: leggings,
  tags: ["comp:armor_protection:4","comp:armor_type:suit_:emerald:_","comp:armor_magic_protection:2","comp:armor_physical_protection:0","comp:armor_resilience:1"],
  enchantable: { slot: "armor_legs", value: 30 },
  id: "emerald_leggings",
  displayName: "绿宝石护腿",
  texture: "textures/items/emerald_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 153,
  equipment: {
    slot: "legs",
    protection: 4,
    enchantability: 30,
    texture: "textures/models/armor/emerald_2",
  },
  repair: {
    rates: [
      { items: ["minecraft:emerald"], fraction: 0.3 },
      { items: ["dec:emerald_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:emerald", "dec:emerald_nugget"],
  },
});

// ex_items/everlasting_winter_leggings.json
defineItem({
  creative: leggings,
  tags: ["comp:armor_protection:6","comp:armor_type:suit_:everlasting_winter:_","comp:armor_magic_protection:9","comp:armor_physical_protection:4","comp:armor_resilience:4"],
  enchantable: { slot: "armor_legs", value: 10 },
  id: "everlasting_winter_leggings",
  displayName: "永冬护腿",
  texture: "textures/items/everlasting_winter_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 2242,
  equipment: {
    slot: "legs",
    protection: 6,
    enchantability: 10,
    texture: "textures/models/armor/everlasting_winter_2",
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

// ex_items/frozen_leggings.json
defineItem({
  creative: leggings,
  tags: ["comp:armor_protection:4","comp:armor_type:suit_:frozen:_","comp:armor_magic_protection:7","comp:armor_physical_protection:3"],
  enchantable: { slot: "armor_legs", value: 20 },
  id: "frozen_leggings",
  displayName: "霜冻护腿",
  texture: "textures/items/frozen_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 387,
  equipment: {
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
      { items: ["dec:ancient_ice"], fraction: 1 },
    ],
    items: ["minecraft:ice", "minecraft:packed_ice", "minecraft:blue_ice", "dec:ancient_ice"],
  },
});

// ex_items/lava_leggings.json
defineItem({
  creative: leggings,
  tags: ["comp:armor_protection:5","comp:armor_type:suit_:lava:_","comp:armor_magic_protection:2","comp:armor_physical_protection:5"],
  enchantable: { slot: "armor_legs", value: 7 },
  id: "lava_leggings",
  displayName: "狱岩护腿",
  texture: "textures/items/lava_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 230,
  equipment: {
    slot: "legs",
    protection: 5,
    enchantability: 7,
    texture: "textures/models/armor/lava_2",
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

// ex_items/piglin_leggings.json
defineItem({
  creative: leggings,
  tags: ["comp:armor_resilience:3","comp:armor_protection:5","comp:armor_type:singleton_"],
  enchantable: { slot: "armor_legs", value: 15 },
  legacyBedrockKnockbackResistance: 0.1,
  id: "piglin_leggings",
  displayName: "猪灵护腿",
  texture: "textures/items/piglin_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 396,
  equipment: {
    slot: "legs",
    protection: 5,
    enchantability: 15,
    knockbackResistance: 0.1,
    texture: "textures/models/armor/piglin_2",
    geometry: "models/armor/legs_geometry.clothes.geo.json",
  },
});

// ex_items/rupert_leggings.json
defineItem({
  creative: leggings,
  tags: ["comp:armor_protection:3","comp:armor_type:suit_:rupert:_","comp:armor_magic_protection:6"],
  enchantable: { slot: "armor_legs", value: 15 },
  id: "rupert_leggings",
  displayName: "鲁伯特护腿",
  texture: "textures/items/rupert_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 380,
  equipment: {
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
defineItem({
  creative: leggings,
  tags: ["comp:armor_protection:5","comp:armor_type:suit_:steel:_","comp:armor_resilience:2"],
  enchantable: { slot: "armor_legs", value: 10 },
  legacyBedrockKnockbackResistance: 0.1,
  id: "steel_leggings",
  displayName: "钢护腿",
  texture: "textures/items/steel_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 411,
  equipment: {
    slot: "legs",
    protection: 5,
    enchantability: 10,
    knockbackResistance: 0.1,
    texture: "textures/models/armor/steel_2",
  },
  repair: {
    rates: [
      { items: ["dec:steel_ingot"], fraction: 0.3 },
      { items: ["dec:steel_nugget"], fraction: 0.03 },
    ],
    items: ["dec:steel_ingot", "dec:steel_nugget"],
  },
});

// ex_items/stone_leggings.json
defineItem({
  creative: leggings,
  tags: ["comp:armor_protection:2","comp:armor_type:suit_:stone:_"],
  enchantable: { slot: "armor_legs", value: 15 },
  id: "stone_leggings",
  displayName: "石头护腿",
  texture: "textures/items/stone_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 95, max: 100 },
  durability: 60,
  equipment: {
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

// ex_items/turtle_leggings.json
defineItem({
  creative: leggings,
  tags: ["comp:armor_protection:6","comp:armor_type:suit_:turtle:_","comp:armor_resilience:3"],
  enchantable: { slot: "armor_legs", value: 9 },
  id: "turtle_leggings",
  displayName: "海龟腿",
  texture: "textures/items/turtle_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 332,
  equipment: {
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
defineItem({
  creative: leggings,
  tags: ["comp:armor_protection:2","comp:armor_magic_protection:3","comp:armor_type:suit_:wood:_"],
  enchantable: { slot: "armor_legs", value: 20 },
  id: "wood_leggings",
  fuelTicks: 200,
  displayName: "木叶护腿",
  texture: "textures/items/wood_leggings",
  maxStackSize: 1,
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 197,
  equipment: {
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
