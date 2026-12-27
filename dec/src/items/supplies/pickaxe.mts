import { item_sharp_coral } from "../melee/sword.mts";
import { item_coral_ingot, item_glass_ingot } from "./ingots.mts";
import { item_emerald_nugget } from "./nuggets.mts";
import { item } from "@dec-development/rimeweave/item";
import { pickaxe } from "../../creative.mts";

export const item_amethyst_pickaxe = item("amethyst_pickaxe", {
  creative: pickaxe,
  enchantable: { slot: "pickaxe", value: 20 },
  durabilityDamageChance: "default",
  name: "紫水晶镐",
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

export const item_coral_pickaxe = item("coral_pickaxe", {
  creative: pickaxe,
  enchantable: { slot: "pickaxe", value: 16 },
  durabilityDamageChance: "default",
  name: "珊瑚镐",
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
      { items: [item_sharp_coral], fraction: 1 },
      { items: [item_coral_ingot], fraction: 0.3 },
    ],
    items: [item_sharp_coral, item_coral_ingot],
  },
});

export const item_emerald_pickaxe = item("emerald_pickaxe", {
  creative: pickaxe,
  enchantable: { slot: "pickaxe", value: 21 },
  durabilityDamageChance: "default",
  name: "绿宝石镐",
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
      { items: [item_emerald_nugget], fraction: 0.03 },
    ],
    items: ["minecraft:emerald", item_emerald_nugget],
  },
});

export const item_glass_pickaxe = item("glass_pickaxe", {
  creative: pickaxe,
  enchantable: { slot: "pickaxe", value: 2 },
  durabilityDamageChance: "default",
  name: "玻璃镐",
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
      { items: [item_glass_ingot], fraction: 1 },
    ],
    items: [
      "minecraft:glass",
      "minecraft:glass_pane",
      "minecraft:white_stained_glass",
      "minecraft:white_stained_glass_pane",
      item_glass_ingot,
    ],
  },
});

export const item_slime_pickaxe = item("slime_pickaxe", {
  creative: pickaxe,
  enchantable: { slot: "pickaxe", value: 50 },
  durabilityDamageChance: "default",
  name: "史莱姆镐",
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
