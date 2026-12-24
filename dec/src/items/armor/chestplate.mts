import { defineItem } from "@dec-development/rimeweave/item";
import { chestplate } from "../../creative.mts";

// ex_items/amethyst_chestplate.json
defineItem({
  creative: chestplate,
  tags: ["comp:armor_protection:5","comp:armor_type:suit_:amethyst:_","comp:armor_magic_reduction:1"],
  enchantable: { slot: "armor_torso", value: 30 },
  id: "amethyst_chestplate",
  displayName: "紫水晶胸甲",
  texture: "textures/items/amethyst_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 237,
  equipment: {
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
defineItem({
  creative: chestplate,
  tags: ["comp:armor_protection:9","comp:armor_type:suit_:crying:_","comp:armor_physical_protection:8","comp:armor_magic_protection:14"],
  enchantable: { slot: "armor_torso", value: 15 },
  id: "crying_chestplate",
  displayName: "曜泣胸甲",
  texture: "textures/items/crying_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 996,
  equipment: {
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
defineItem({
  creative: chestplate,
  tags: ["comp:armor_protection:2","comp:armor_type:suit_:dirt:_"],
  enchantable: { slot: "armor_torso", value: 15 },
  durabilityDamageChance: "default",
  id: "dirt_chestplate",
  displayName: "泥土胸甲",
  texture: "textures/items/dirt_chestplate",
  maxStackSize: 1,
  durability: 60,
  equipment: {
    slot: "chest",
    protection: 2,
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

// ex_items/emerald_chestplate.json
defineItem({
  creative: chestplate,
  tags: ["comp:armor_protection:5","comp:armor_type:suit_:emerald:_","comp:armor_magic_protection:3","comp:armor_physical_protection:0","comp:armor_resilience:1"],
  enchantable: { slot: "armor_torso", value: 30 },
  id: "emerald_chestplate",
  displayName: "绿宝石胸甲",
  texture: "textures/items/emerald_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 233,
  equipment: {
    slot: "chest",
    protection: 5,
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

// ex_items/everlasting_winter_chestplate.json
defineItem({
  creative: chestplate,
  tags: ["comp:armor_protection:8","comp:armor_type:suit_:everlasting_winter:_","comp:armor_magic_protection:12","comp:armor_physical_protection:8","comp:armor_resilience:5"],
  enchantable: { slot: "armor_torso", value: 10 },
  id: "everlasting_winter_chestplate",
  displayName: "永冬胸甲",
  texture: "textures/items/everlasting_winter_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 2050,
  equipment: {
    slot: "chest",
    protection: 8,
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

// ex_items/frozen_chestplate.json
defineItem({
  creative: chestplate,
  tags: ["comp:armor_protection:6","comp:armor_type:suit_:frozen:_","comp:armor_magic_protection:9","comp:armor_physical_protection:3"],
  enchantable: { slot: "armor_torso", value: 20 },
  id: "frozen_chestplate",
  displayName: "霜冻甲",
  texture: "textures/items/frozen_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 321,
  equipment: {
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
      { items: ["dec:ancient_ice"], fraction: 1 },
    ],
    items: ["minecraft:ice", "minecraft:packed_ice", "minecraft:blue_ice", "dec:ancient_ice"],
  },
});

// ex_items/lava_chestplate.json
defineItem({
  creative: chestplate,
  tags: ["comp:armor_protection:6","comp:armor_type:suit_:lava:_","comp:armor_magic_protection:3","comp:armor_physical_protection:5"],
  enchantable: { slot: "armor_torso", value: 7 },
  id: "lava_chestplate",
  displayName: "狱岩胸甲",
  texture: "textures/items/lava_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 460,
  equipment: {
    slot: "chest",
    protection: 6,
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

// ex_items/piglin_chestplate.json
defineItem({
  creative: chestplate,
  tags: ["comp:armor_resilience:3","comp:armor_protection:7","comp:armor_type:singleton_"],
  enchantable: { slot: "armor_torso", value: 15 },
  legacyBedrockKnockbackResistance: 0.1,
  id: "piglin_chestplate",
  displayName: "猪灵护甲",
  texture: "textures/items/piglin_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 414,
  equipment: {
    slot: "chest",
    protection: 7,
    enchantability: 15,
    knockbackResistance: 0.1,
    texture: "textures/models/armor/piglin_1",
    geometry: "models/armor/chest_geometry.clothes.geo.json",
  },
});

// ex_items/rupert_chestplate.json
defineItem({
  creative: chestplate,
  tags: ["comp:armor_protection:4","comp:armor_type:suit_:rupert:_","comp:armor_magic_protection:7"],
  enchantable: { slot: "armor_torso", value: 15 },
  id: "rupert_chestplate",
  displayName: "鲁伯特胸甲",
  texture: "textures/items/rupert_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 420,
  equipment: {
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
defineItem({
  creative: chestplate,
  tags: ["comp:armor_protection:7","comp:armor_type:suit_:steel:_","comp:armor_resilience:2"],
  enchantable: { slot: "armor_torso", value: 10 },
  legacyBedrockKnockbackResistance: 0.1,
  id: "steel_chestplate",
  displayName: "钢胸甲",
  texture: "textures/items/steel_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 620,
  equipment: {
    slot: "chest",
    protection: 7,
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

// ex_items/stone_chestplate.json
defineItem({
  creative: chestplate,
  tags: ["comp:armor_protection:3","comp:armor_type:suit_:stone:_"],
  enchantable: { slot: "armor_torso", value: 15 },
  id: "stone_chestplate",
  displayName: "石头胸甲",
  texture: "textures/items/stone_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 95, max: 100 },
  durability: 65,
  equipment: {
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

// ex_items/turtle_chestplate.json
defineItem({
  creative: chestplate,
  tags: ["comp:armor_protection:6","comp:armor_type:suit_:turtle:_","comp:armor_resilience:4"],
  enchantable: { slot: "armor_torso", value: 9 },
  id: "turtle_chestplate",
  displayName: "海龟甲",
  texture: "textures/items/turtle_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 570,
  equipment: {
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
defineItem({
  creative: chestplate,
  tags: ["comp:armor_protection:7","comp:armor_type:singleton_"],
  enchantable: { slot: "armor_torso", value: 5 },
  id: "wings_from_deep",
  displayName: "深渊之翼",
  texture: "textures/items/wings_from_deep",
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  durability: 420,
  equipment: {
    slot: "chest",
    protection: 7,
    enchantability: 5,
    texture: "textures/models/armor/wings_from_deep",
    geometry: "models/armor/chest_geometry.humanoid.armor.wings_from_deep.geo.json",
  },
  repair: {
    rates: [
      { items: ["minecraft:wither_rose"], fraction: 0.25 },
      { items: ["dec:wither_substance"], fraction: 0.4 },
    ],
    items: ["minecraft:wither_rose", "dec:wither_substance"],
  },
});

// ex_items/wood_chestplate.json
defineItem({
  creative: chestplate,
  tags: ["comp:armor_protection:3","comp:armor_magic_protection:3","comp:armor_type:suit_:wood:_"],
  enchantable: { slot: "armor_torso", value: 20 },
  id: "wood_chestplate",
  fuelTicks: 200,
  displayName: "木叶衣甲",
  texture: "textures/items/wood_chestplate",
  maxStackSize: 1,
  durabilityDamageChance: { min: 70, max: 100 },
  durability: 204,
  equipment: {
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
