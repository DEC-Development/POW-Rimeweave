import { everlastingWinterSeepParticle } from "../../particles/trails.mts";
import {
  item_ghost_essence,
  item_small_stone,
  item_stream_stone,
  item_wither_substance,
} from "../references.mts";
import { block_christmas_gift_block } from "../../blocks/references.mts";
import { projectile_poison_powder, projectile_void_whispering_dagger } from "../../entities/projectiles.mts";
import { item_ghost_ingot, item_ice_brick, item_ice_ingot, item_steel_ingot } from "../supplies/ingots.mts";
import {
  item_diamond_nugget,
  item_emerald_nugget,
  item_ice_nugget,
  item_lapis_nugget,
  item_steel_nugget,
} from "../supplies/nuggets.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { item } from "@dec-development/rimeweave/item";
import { mana, setScore } from "../../player/stats.mts";
import { sound, particle } from "../../effects.mts";
import { stab, nearby } from "../../combat/melee.mts";
import { shoot } from "../../combat/ranged.mts";
import { daggers } from "../../creative.mts";
import * as gestures from "../../player/gestures.mts";

const daggerDefaults = {
  creative: daggers,
  weaponClass: { family: "melee", style: "dagger" },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  cooldownCategory: "dagger",
  maxStackSize: 1,
  handEquipped: true,
  wear: {
    onHit: 1,
    onMine: 1,
  },
} as const;

export const item_amethyst_dagger = item("amethyst_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.013 },
  enchantable: { slot: "sword", value: 20 },
  name: "紫水晶短剑",
  texture: "textures/items/amethyst_dagger",
  durability: 78,
  cooldown: 60,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "gold",
    miningSpeed: 15,
    enchantability: 20,
  },
  weapon: {
    attackDamage: 5,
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

export const item_copper_dagger = item("copper_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  name: "铜短剑",
  texture: "textures/items/copper_dagger",
  durability: 343,
  cooldown: 80,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 5,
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

export const item_dead_wood_dagger = item("dead_wood_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 4 },
  repair: { items: [] },
  fuelTicks: 80,
  name: "枯蔓",
  texture: "textures/items/dead_wood_dagger",
  durability: 281,
  cooldown: 60,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 4,
  },
  weapon: {
    attackDamage: 7,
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

export const item_diamond_dagger = item("diamond_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 10 },
  name: "钻石短剑",
  texture: "textures/items/diamond_dagger",
  durability: 1712,
  cooldown: 60,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "diamond",
    miningSpeed: 15,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 7,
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

export const item_emerald_dagger = item("emerald_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.015 },
  enchantable: { slot: "sword", value: 20 },
  name: "绿宝石短剑",
  texture: "textures/items/emerald_dagger",
  durability: 395,
  cooldown: 40,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "gold",
    miningSpeed: 15,
    enchantability: 20,
  },
  weapon: {
    attackDamage: 7,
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

export const item_everlasting_winter_dagger = item("everlasting_winter_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 5 },
  name: "永冬短剑",
  texture: "textures/items/everlasting_winter_dagger",
  durability: 1823,
  cooldown: 80,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "diamond",
    miningSpeed: 15,
    enchantability: 5,
  },
  weapon: {
    attackDamage: 8,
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
    particle(player.dimension, player.position, everlastingWinterSeepParticle);
    for (const enemy of nearby(player, 4))
      enemy.addEffect("minecraft:slowness", { duration: 60, amplifier: 1 });
    for (const enemy of stab(player, 21)) {
      enemy.addEffect("minecraft:slowness", { duration: 60, amplifier: 6 });
    }
    if (player.gameMode !== "creative") self.damage(1);
  },
});

export const item_ghost_dagger = item("ghost_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  name: "灵魂突击者",
  texture: "textures/items/ghost_dagger",
  durability: 4095,
  cooldown: 60,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "diamond",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 12,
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

export const item_golden_dagger = item("golden_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.017 },
  enchantable: { slot: "sword", value: 22 },
  name: "金短剑",
  texture: "textures/items/golden_dagger",
  durability: 52,
  cooldown: 60,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "gold",
    miningSpeed: 15,
    enchantability: 22,
  },
  weapon: {
    attackDamage: 5,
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

export const item_iron_dagger = item("iron_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  name: "铁短剑",
  texture: "textures/items/iron_dagger",
  durability: 312,
  cooldown: 60,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 6,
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

export const item_lapis_dagger = item("lapis_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.019 },
  enchantable: { slot: "sword", value: 30 },
  name: "青金石短剑",
  texture: "textures/items/lapis_dagger",
  durability: 143,
  cooldown: 60,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "gold",
    miningSpeed: 15,
    enchantability: 30,
  },
  weapon: {
    attackDamage: 5,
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

export const item_leaves_dagger = item("leaves_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  name: "绿叶短刀",
  texture: "textures/items/leaves_dagger",
  durability: 341,
  cooldown: 10,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 7,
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

export const item_netherite_dagger = item("netherite_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  name: "下界合金短剑",
  texture: "textures/items/netherite_dagger",
  durability: 2321,
  cooldown: 60,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "diamond",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 8,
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

export const item_steel_dagger = item("steel_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  name: "钢短剑",
  texture: "textures/items/steel_dagger",
  durability: 742,
  cooldown: 60,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 7,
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

export const item_stone_dagger = item("stone_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 10 },
  name: "石短剑",
  texture: "textures/items/stone_dagger",
  durability: 152,
  cooldown: 60,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 5,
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

export const item_void_whispering_dagger = item("void_whispering_dagger", {
  base: daggerDefaults,
  enchantable: { slot: "sword", value: 15 },
  name: "虚空之低语",
  texture: "textures/items/void_whispering_dagger",
  durability: 562,
  cooldown: 40,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 6,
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

export const item_wind_dagger = item("wind_dagger", {
  base: daggerDefaults,
  movementBonus: { walking: 0.015 },
  enchantable: { slot: "sword", value: 20 },
  name: "冽风",
  texture: "textures/items/wind_dagger",
  durability: 128,
  cooldown: 20,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "gold",
    miningSpeed: 15,
    enchantability: 20,
  },
  weapon: {
    attackDamage: 6,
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

export const item_wooden_dagger = item("wooden_dagger", {
  base: daggerDefaults,
  weaponClass: { family: "melee" },
  movementBonus: { walking: 0.01 },
  enchantable: { slot: "sword", value: 15 },
  fuelTicks: 100,
  name: "木短剑",
  texture: "textures/items/wooden_dagger",
  durability: 75,
  cooldown: 60,
  tool: {
    effectiveAgainst: [["minecraft:bamboo", 15], [block_christmas_gift_block, 15]],
    kind: "sword",
    tier: "iron",
    miningSpeed: 15,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 4,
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
