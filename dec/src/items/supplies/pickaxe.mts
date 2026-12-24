import * as digging from "../digging.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { pickaxe } from "../../creative.mts";

// ex_items/amethyst_pickaxe.json
defineItem({
  creative: pickaxe,
  enchantable: { slot: "pickaxe", value: 20 },
  bedrockDamage: 3,
  durabilityDamageChance: "default",
  bedrockDigging: digging.pickaxe_7_wood,
  tags: [],
  bedrockToolDefaults: false,
  id: "amethyst_pickaxe",
  displayName: "紫水晶镐",
  texture: "textures/items/amethyst_pickaxe",
  maxStackSize: 1,
  durability: 230,
  handEquipped: true,
  tool: {
    kind: "pickaxe",
    tier: "gold",
    miningSpeed: 7,
    enchantability: 20,
  },
  weapon: {
    attackDamage: 4,
  },
  wear: {
    onHit: 1,
    onMine: 2,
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

// ex_items/coral_pickaxe.json
defineItem({
  creative: pickaxe,
  enchantable: { slot: "pickaxe", value: 16 },
  bedrockDamage: 4,
  durabilityDamageChance: "default",
  bedrockDigging: digging.pickaxe_5_diamond,
  tags: [],
  bedrockToolDefaults: false,
  id: "coral_pickaxe",
  displayName: "珊瑚镐",
  texture: "textures/items/coral_pickaxe",
  maxStackSize: 1,
  durability: 280,
  handEquipped: true,
  tool: {
    kind: "pickaxe",
    tier: "iron",
    miningSpeed: 5,
    enchantability: 16,
  },
  weapon: {
    attackDamage: 5,
  },
  wear: {
    onHit: 1,
    onMine: 2,
  },
  repair: {
    rates: [
      { items: ["dec:sharp_coral"], fraction: 1 },
      { items: ["dec:coral_ingot"], fraction: 0.3 },
    ],
    items: ["dec:sharp_coral", "dec:coral_ingot"],
  },
});

// ex_items/emerald_pickaxe.json
defineItem({
  creative: pickaxe,
  enchantable: { slot: "pickaxe", value: 21 },
  bedrockDamage: 4,
  durabilityDamageChance: "default",
  bedrockDigging: digging.pickaxe_7_iron,
  tags: [],
  bedrockToolDefaults: false,
  id: "emerald_pickaxe",
  displayName: "绿宝石镐",
  texture: "textures/items/emerald_pickaxe",
  maxStackSize: 1,
  durability: 648,
  handEquipped: true,
  tool: {
    kind: "pickaxe",
    tier: "gold",
    miningSpeed: 7,
    enchantability: 21,
  },
  weapon: {
    attackDamage: 5,
  },
  wear: {
    onHit: 1,
    onMine: 2,
  },
  repair: {
    rates: [
      { items: ["minecraft:emerald"], fraction: 0.3 },
      { items: ["dec:emerald_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:emerald", "dec:emerald_nugget"],
  },
});

// ex_items/glass_pickaxe.json
defineItem({
  creative: pickaxe,
  enchantable: { slot: "pickaxe", value: 2 },
  bedrockDamage: 5,
  durabilityDamageChance: "default",
  bedrockDigging: digging.pickaxe_10_wood,
  tags: [],
  bedrockToolDefaults: false,
  id: "glass_pickaxe",
  displayName: "玻璃镐",
  texture: "textures/items/glass_pickaxe",
  maxStackSize: 1,
  durability: 64,
  handEquipped: true,
  tool: {
    kind: "pickaxe",
    tier: "iron",
    miningSpeed: 10,
    enchantability: 2,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 1,
    onMine: 2,
  },
  repair: {
    rates: [
      { items: ["minecraft:glass"], fraction: 0.7 },
      { items: ["minecraft:glass_pane"], fraction: 0.5 },
      { items: ["minecraft:stained_glass"], fraction: 0.7 },
      { items: ["minecraft:stained_glass_pane"], fraction: 0.5 },
      { items: ["dec:glass_ingot"], fraction: 1 },
    ],
    items: [
      "minecraft:glass",
      "minecraft:glass_pane",
      "minecraft:white_stained_glass",
      "minecraft:white_stained_glass_pane",
      "dec:glass_ingot",
    ],
  },
});

// ex_items/slime_pickaxe.json
defineItem({
  creative: pickaxe,
  enchantable: { slot: "pickaxe", value: 50 },
  bedrockDamage: 3,
  durabilityDamageChance: "default",
  bedrockDigging: digging.pickaxe_3_diamond,
  tags: [],
  bedrockToolDefaults: false,
  id: "slime_pickaxe",
  displayName: "史莱姆镐",
  texture: "textures/items/slime_pickaxe",
  maxStackSize: 1,
  durability: 537,
  handEquipped: true,
  tool: {
    kind: "pickaxe",
    tier: "gold",
    miningSpeed: 3,
    enchantability: 50,
  },
  weapon: {
    attackDamage: 4,
  },
  wear: {
    onHit: 1,
    onMine: 2,
  },
  repair: {
    rates: [
      { items: ["minecraft:slime_ball"], fraction: 0.1 },
      { items: ["minecraft:slime"], fraction: 1 },
    ],
    items: ["minecraft:slime_ball", "minecraft:slime_block"],
  },
});
