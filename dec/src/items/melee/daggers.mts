import {
  item_diamond_nugget,
  item_emerald_nugget,
  item_ice_nugget,
  item_lapis_nugget,
  item_steel_nugget,
} from "../supplies/nuggets.mts";
import { item_ghost_ingot, item_ice_brick, item_ice_ingot, item_steel_ingot } from "../supplies/ingots.mts";
import { item_ghost_essence, item_small_stone, item_stream_stone, item_wither_substance } from "../supplies/decorations.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { projectile_poison_powder, projectile_void_whispering_dagger } from "../../content.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { mana, setScore } from "../../player/stats.mts";
import { sound, particle } from "../../effects.mts";
import { stab, nearby } from "../../combat/melee.mts";
import { shoot } from "../../combat/ranged.mts";
import { daggers } from "../../creative.mts";
import * as gestures from "../../player/gestures.mts";

// ex_items/amethyst_dagger.json
export const item_amethyst_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.013 },
  enchantable: { slot: "sword", value: 20 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "amethyst_dagger",
  cooldownCategory: "dagger",
  displayName: "紫水晶短剑",
  texture: "textures/items/amethyst_dagger",
  maxStackSize: 1,
  durability: 78,
  handEquipped: true,
  cooldown: 60,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "gold",
    miningSpeed: 15,
    enchantability: 20,
  },
  weapon: {
    attackDamage: 5,
  },
  wear: {
    onHit: 1,
    onMine: 1,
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
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    stab(player, 12);
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/copper_dagger.json
export const item_copper_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "copper_dagger",
  cooldownCategory: "dagger",
  displayName: "铜短剑",
  texture: "textures/items/copper_dagger",
  maxStackSize: 1,
  durability: 343,
  handEquipped: true,
  cooldown: 80,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 5,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:copper_ingot"], fraction: 0.3 },
      { items: ["minecraft:copper_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:copper_ingot", "minecraft:copper_nugget"],
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    stab(player, 15);
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/dead_wood_dagger.json
export const item_dead_wood_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 4 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  repair: { items: [] },
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "dead_wood_dagger",
  fuelTicks: 80,
  cooldownCategory: "dagger",
  displayName: "枯蔓",
  texture: "textures/items/dead_wood_dagger",
  maxStackSize: 1,
  durability: 281,
  handEquipped: true,
  cooldown: 60,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 4,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    for (const enemy of stab(player, 14)) {
      enemy.addEffect("minecraft:poison", { duration: 280, amplifier: 1 });
      enemy.addEffect("minecraft:wither", { duration: 100, amplifier: 0 });
    }
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/diamond_dagger.json
export const item_diamond_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 10 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "diamond_dagger",
  cooldownCategory: "dagger",
  displayName: "钻石短剑",
  texture: "textures/items/diamond_dagger",
  maxStackSize: 1,
  durability: 1712,
  handEquipped: true,
  cooldown: 60,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "diamond",
    miningSpeed: 15,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:diamond"], fraction: 0.3 },
      { items: [item_diamond_nugget], fraction: 0.03 },
    ],
    items: ["minecraft:diamond", item_diamond_nugget],
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    stab(player, 18);
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/emerald_dagger.json
export const item_emerald_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.015 },
  enchantable: { slot: "sword", value: 20 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "emerald_dagger",
  cooldownCategory: "dagger",
  displayName: "绿宝石短剑",
  texture: "textures/items/emerald_dagger",
  maxStackSize: 1,
  durability: 395,
  handEquipped: true,
  cooldown: 40,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "gold",
    miningSpeed: 15,
    enchantability: 20,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:emerald"], fraction: 0.3 },
      { items: [item_emerald_nugget], fraction: 0.03 },
    ],
    items: ["minecraft:emerald", item_emerald_nugget],
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    stab(player, 16);
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/everlasting_winter_dagger.json
export const item_everlasting_winter_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 5 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "everlasting_winter_dagger",
  cooldownCategory: "dagger",
  displayName: "永冬短剑",
  texture: "textures/items/everlasting_winter_dagger",
  maxStackSize: 1,
  durability: 1823,
  handEquipped: true,
  cooldown: 80,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "diamond",
    miningSpeed: 15,
    enchantability: 5,
  },
  weapon: {
    attackDamage: 8,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: [item_ice_brick], fraction: 0.05 },
      { items: [item_ice_nugget], fraction: 0.1 },
      { items: [item_ice_ingot], fraction: 0.6 },
    ],
    items: [item_ice_brick, item_ice_nugget, item_ice_ingot],
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    particle(player.dimension, player.position, "dec:everlasting_winter_seep_particle");
    for (const enemy of nearby(player, 4))
      enemy.addEffect("minecraft:slowness", { duration: 60, amplifier: 1 });
    for (const enemy of stab(player, 21)) {
      enemy.addEffect("minecraft:slowness", { duration: 60, amplifier: 6 });
    }
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/ghost_dagger.json
export const item_ghost_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "ghost_dagger",
  cooldownCategory: "dagger",
  displayName: "灵魂突击者",
  texture: "textures/items/ghost_dagger",
  maxStackSize: 1,
  durability: 4095,
  handEquipped: true,
  cooldown: 60,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "diamond",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 12,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: [item_ghost_ingot], fraction: 0.4 },
      { items: [item_ghost_essence], fraction: 0.3 },
    ],
    items: [item_ghost_ingot, item_ghost_essence],
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    for (const enemy of stab(player, 22)) {
      enemy.addEffect("minecraft:invisibility", { duration: 60, amplifier: 0 });
    }
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/golden_dagger.json
export const item_golden_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.017 },
  enchantable: { slot: "sword", value: 22 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "golden_dagger",
  cooldownCategory: "dagger",
  displayName: "金短剑",
  texture: "textures/items/golden_dagger",
  maxStackSize: 1,
  durability: 52,
  handEquipped: true,
  cooldown: 60,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "gold",
    miningSpeed: 15,
    enchantability: 22,
  },
  weapon: {
    attackDamage: 5,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:gold_ingot"], fraction: 0.3 },
      { items: ["minecraft:gold_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:gold_ingot", "minecraft:gold_nugget"],
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    stab(player, 11);
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/iron_dagger.json
export const item_iron_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "iron_dagger",
  cooldownCategory: "dagger",
  displayName: "铁短剑",
  texture: "textures/items/iron_dagger",
  maxStackSize: 1,
  durability: 312,
  handEquipped: true,
  cooldown: 60,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:iron_ingot"], fraction: 0.3 },
      { items: ["minecraft:iron_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:iron_ingot", "minecraft:iron_nugget"],
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    stab(player, 16);
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/lapis_dagger.json
export const item_lapis_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.019 },
  enchantable: { slot: "sword", value: 30 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "lapis_dagger",
  cooldownCategory: "dagger",
  displayName: "青金石短剑",
  texture: "textures/items/lapis_dagger",
  maxStackSize: 1,
  durability: 143,
  handEquipped: true,
  cooldown: 60,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "gold",
    miningSpeed: 15,
    enchantability: 30,
  },
  weapon: {
    attackDamage: 5,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:lapis_lazuli"], fraction: 0.3 },
      { items: [item_lapis_nugget], fraction: 0.03 },
    ],
    items: ["minecraft:lapis_lazuli", item_lapis_nugget],
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    stab(player, 13);
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/leaves_dagger.json
export const item_leaves_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "leaves_dagger",
  cooldownCategory: "dagger",
  displayName: "绿叶短刀",
  texture: "textures/items/leaves_dagger",
  maxStackSize: 1,
  durability: 341,
  handEquipped: true,
  cooldown: 10,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:leaves"], fraction: 0.01 },
      { items: ["minecraft:leaves2"], fraction: 0.01 },
      { items: ["minecraft:log"], fraction: 0.03 },
      { items: ["minecraft:log2"], fraction: 0.03 },
      { items: ["minecraft:azalea_leaves"], fraction: 0.01 },
      { items: ["minecraft:azalea_leaves_flowered"], fraction: 0.01 },
    ],
    items: [
      "minecraft:oak_leaves",
      "minecraft:acacia_leaves",
      "minecraft:oak_log",
      "minecraft:acacia_log",
      "minecraft:azalea_leaves",
      "minecraft:flowering_azalea_leaves",
    ],
  },
  onUse(self, player) {
    if (mana(player) > 1) {
      sound(player.dimension, player.position, vanillaSounds["block.water.ambient"]);
      player.playAnimation(gestures.sprint);
      stab(player, 7);
      setScore(player, "magicpoint", mana(player) - 1);
      shoot(player, projectile_poison_powder, 0.9, 20);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/netherite_dagger.json
export const item_netherite_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "netherite_dagger",
  cooldownCategory: "dagger",
  displayName: "下界合金短剑",
  texture: "textures/items/netherite_dagger",
  maxStackSize: 1,
  durability: 2321,
  handEquipped: true,
  cooldown: 60,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "diamond",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 8,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:netherite_ingot"], fraction: 0.3 },
    ],
    items: ["minecraft:netherite_ingot"],
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    stab(player, 22);
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/steel_dagger.json
export const item_steel_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "steel_dagger",
  cooldownCategory: "dagger",
  displayName: "钢短剑",
  texture: "textures/items/steel_dagger",
  maxStackSize: 1,
  durability: 742,
  handEquipped: true,
  cooldown: 60,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: [item_steel_ingot], fraction: 0.3 },
      { items: [item_steel_nugget], fraction: 0.03 },
    ],
    items: [item_steel_ingot, item_steel_nugget],
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    stab(player, 18);
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/stone_dagger.json
export const item_stone_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 10 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "stone_dagger",
  cooldownCategory: "dagger",
  displayName: "石短剑",
  texture: "textures/items/stone_dagger",
  maxStackSize: 1,
  durability: 152,
  handEquipped: true,
  cooldown: 60,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 5,
  },
  wear: {
    onHit: 1,
    onMine: 1,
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
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    stab(player, 13);
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/void_whispering_dagger.json
export const item_void_whispering_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  enchantable: { slot: "sword", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "void_whispering_dagger",
  cooldownCategory: "dagger",
  displayName: "虚空之低语",
  texture: "textures/items/void_whispering_dagger",
  maxStackSize: 1,
  durability: 562,
  handEquipped: true,
  cooldown: 40,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:wither_rose"], fraction: 0.25 },
      { items: [item_wither_substance], fraction: 0.4 },
    ],
    items: ["minecraft:wither_rose", item_wither_substance],
  },
  onUse(self, player) {
    if (mana(player) > 4) {
      sound(player.dimension, player.position, vanillaSounds["entity.snow_golem.shoot"]);
      player.playAnimation(gestures.sprint);
      stab(player, 15);
      setScore(player, "magicpoint", mana(player) - 4);
      shoot(player, projectile_void_whispering_dagger, 1.5, 8);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/wind_dagger.json
export const item_wind_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  movementBonus: { walking: 0.015 },
  enchantable: { slot: "sword", value: 20 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "wind_dagger",
  cooldownCategory: "dagger",
  displayName: "冽风",
  texture: "textures/items/wind_dagger",
  maxStackSize: 1,
  durability: 128,
  handEquipped: true,
  cooldown: 20,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "gold",
    miningSpeed: 15,
    enchantability: 20,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: [item_stream_stone], fraction: 0.3 },
    ],
    items: [item_stream_stone],
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    stab(player, 15);
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/wooden_dagger.json
export const item_wooden_dagger = defineItem({
  creative: daggers,
  weaponClass: { family: "melee" },
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "wooden_dagger",
  fuelTicks: 100,
  cooldownCategory: "dagger",
  displayName: "木短剑",
  texture: "textures/items/wooden_dagger",
  maxStackSize: 1,
  durability: 75,
  handEquipped: true,
  cooldown: 60,
  tool: {
    effectiveAgainst: { "minecraft:bamboo": 15, "dec:christmas_gift_block": 15 },
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 4,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:planks"], fraction: 0.25 },
    ],
    items: ["minecraft:oak_planks"],
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    stab(player, 12);
    if (player.gameMode !== "creative") self.damage(1);
  },
});
