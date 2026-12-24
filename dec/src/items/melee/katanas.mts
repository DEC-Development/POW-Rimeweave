import { item_ice_brick, item_ice_ingot } from "../supplies/ingots.mts";
import { item_health_nugget, item_ice_nugget } from "../supplies/nuggets.mts";
import { item_health_stone } from "../supplies/decorations.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { projectile_blizzard_energy } from "../../content.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { mana, combo, setScore } from "../../player/stats.mts";
import { sound, particle } from "../../effects.mts";
import { sweep, ahead } from "../../combat/melee.mts";
import { shoot } from "../../combat/ranged.mts";
import { katanas } from "../../creative.mts";
import * as gestures from "../../player/gestures.mts";

// ex_items/absolute_zero.json
export const item_absolute_zero = defineItem({
  creative: katanas,
  weaponClass: { family: "melee", style: "sword" },
  movementBonus: { walking: 0.03 },
  stackedByData: false,
  enchantable: { slot: "sword", value: 10 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "absolute_zero",
  cooldownCategory: "katana",
  displayName: "绝对零度",
  texture: "textures/items/absolute_zero",
  maxStackSize: 1,
  durability: 2098,
  handEquipped: true,
  cooldown: 60,
  tool: {
    useEfficiency: false,
    kind: "sword",
    tier: "diamond",
    miningSpeed: 1.5,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 12,
  },
  wear: {
    onHit: 0,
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
  // 主动技能至少需要 20 点魔力，扣 19 点。近战范围和五枚冰弹分别结算。
  onUse(self, player) {
    if (mana(player) > 19) {
      sound(player.dimension, player.position, vanillaSounds["block.snow.break"]);
      particle(player.dimension, ahead(player, 1), "dec:absolute_zero_particle");
      particle(player.dimension, ahead(player, 1), "dec:absolute_zero_smoke_particle");
      player.playAnimation(gestures.brandish);
      setScore(player, "skill_count", 0);
      for (const enemy of sweep(player, 2, 12))
        enemy.addEffect("minecraft:slowness", { duration: 200, amplifier: 0 });
      setScore(player, "magicpoint", mana(player) - 19);
      shoot(player, projectile_blizzard_energy, 0.05, 30, 5);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
  onHitEntity(self, player) {
    if (Math.random() < 1 / 6) {
      sound(player.dimension, player.position, vanillaSounds["block.snow.break"]);
      particle(player.dimension, ahead(player, 1), "dec:absolute_zero_particle");
      particle(player.dimension, ahead(player, 1), "dec:absolute_zero_smoke_small_particle");
      player.playAnimation(gestures.brandish);
      setScore(player, "skill_count", 0);
      for (const enemy of sweep(player, 1.1, 6))
        enemy.addEffect("minecraft:slowness", { duration: 80, amplifier: 0 });
    }
  },
});

// ex_items/bamboo_katana.json
export const item_bamboo_katana = defineItem({
  creative: katanas,
  weaponClass: { family: "melee", style: "katana" },
  stackedByData: false,
  enchantable: { slot: "sword", value: 10 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "bamboo_katana",
  fuelTicks: 140,
  cooldownCategory: "katana",
  displayName: "竹太刀",
  texture: "textures/items/bamboo_katana",
  maxStackSize: 1,
  durability: 157,
  handEquipped: true,
  cooldown: 50,
  tool: {
    kind: "sword",
    tier: "iron",
    enchantability: 10,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 0,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:bamboo"], fraction: 0.6 },
    ],
    items: ["minecraft:bamboo"],
  },
  onUse(self, player) {
    particle(player.dimension, ahead(player, 1), "dec:bamboo_katana_particle");
    player.playAnimation(gestures.brandish);
    setScore(player, "skill_count", 0);
    sweep(player, 1.2, 4);
  },
  onHitEntity(self, player) {
    if (combo(player) > 6) {
      particle(player.dimension, ahead(player, 1), "dec:bamboo_katana_particle");
      player.playAnimation(gestures.brandish);
      setScore(player, "skill_count", 0);
      sweep(player, 1.2, 4);
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (combo(player) < 7) {
      setScore(player, "skill_count", combo(player) + 1);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/blood_mare.json
export const item_blood_mare = defineItem({
  creative: katanas,
  weaponClass: { family: "melee", style: "katana" },
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "blood_mare",
  cooldownCategory: "katana",
  displayName: "血魔",
  texture: "textures/items/blood_mare",
  maxStackSize: 1,
  durability: 376,
  handEquipped: true,
  cooldown: 40,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 8,
  },
  wear: {
    onHit: 0,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: [item_health_stone], fraction: 0.5 },
      { items: [item_health_nugget], fraction: 0.3 },
    ],
    items: [item_health_stone, item_health_nugget],
  },
  onUse(self, player) {
    particle(player.dimension, ahead(player, 1), "dec:blood_mare_particle");
    particle(player.dimension, ahead(player, 1), "dec:blood_spore_sweep_particle");
    player.playAnimation(gestures.brandish);
    setScore(player, "skill_count", 0);
    if (sweep(player, 1.3, 8).length)
      player.addEffect("minecraft:regeneration", { duration: 80, amplifier: 0 });
  },
  onHitEntity(self, player) {
    if ((player.health ?? 0) <= 2) {
      if (Math.random() < 3 / 4) {
        particle(player.dimension, ahead(player, 1), "dec:blood_mare_particle");
        particle(player.dimension, ahead(player, 1), "dec:blood_spore_sweep_particle");
        player.playAnimation(gestures.brandish);
        setScore(player, "skill_count", 0);
        if (sweep(player, 1.3, 7).length)
          player.addEffect("minecraft:regeneration", { duration: 60, amplifier: 1 });
        if (player.gameMode !== "creative") self.damage(2);
      }
    }
    if (combo(player) > 3 && (player.health ?? 0) > 2) {
      particle(player.dimension, ahead(player, 1), "dec:blood_mare_particle");
      particle(player.dimension, ahead(player, 1), "dec:blood_spore_sweep_particle");
      player.playAnimation(gestures.brandish);
      setScore(player, "skill_count", 0);
      if (sweep(player, 1.3, 8).length)
        player.addEffect("minecraft:regeneration", { duration: 80, amplifier: 0 });
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (combo(player) < 4 && (player.health ?? 0) > 2) {
      setScore(player, "skill_count", combo(player) + 1);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/hard_bamboo_katana.json
export const item_hard_bamboo_katana = defineItem({
  creative: katanas,
  weaponClass: { family: "melee", style: "katana" },
  stackedByData: false,
  enchantable: { slot: "sword", value: 5 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "hard_bamboo_katana",
  fuelTicks: 280,
  cooldownCategory: "katana",
  displayName: "硬化竹太刀",
  texture: "textures/items/hard_bamboo_katana",
  maxStackSize: 1,
  durability: 273,
  handEquipped: true,
  cooldown: 44,
  tool: {
    kind: "sword",
    tier: "iron",
    enchantability: 5,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 0,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:bamboo"], fraction: 0.3 },
    ],
    items: ["minecraft:bamboo"],
  },
  onUse(self, player) {
    particle(player.dimension, ahead(player, 1), "dec:hard_bamboo_katana_particle");
    player.playAnimation(gestures.brandish);
    setScore(player, "skill_count", 0);
    sweep(player, 1.2, 5);
  },
  onHitEntity(self, player) {
    if (combo(player) > 5) {
      particle(player.dimension, ahead(player, 1), "dec:hard_bamboo_katana_particle");
      player.playAnimation(gestures.brandish);
      setScore(player, "skill_count", 0);
      sweep(player, 1.2, 5);
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (combo(player) < 6) {
      setScore(player, "skill_count", combo(player) + 1);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/illager_sword.json
export const item_illager_sword = defineItem({
  creative: katanas,
  weaponClass: { family: "melee", style: "katana" },
  movementBonus: { walking: 0.015 },
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "illager_sword",
  cooldownCategory: "katana",
  displayName: "绝望长剑",
  texture: "textures/items/illager_sword",
  maxStackSize: 1,
  durability: 513,
  handEquipped: true,
  cooldown: 46,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 0,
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
    particle(player.dimension, ahead(player, 1), "dec:illager_sword_particle");
    player.playAnimation(gestures.brandish);
    setScore(player, "skill_count", 0);
    sweep(player, 1.4, 6);
    if (player.gameMode !== "creative") self.damage(1);
  },
  onHitEntity(self, player) {
    if (Math.random() < 1 / 8) {
      particle(player.dimension, ahead(player, 1), "dec:illager_sword_particle");
      player.playAnimation(gestures.brandish);
      setScore(player, "skill_count", 0);
      sweep(player, 1.4, 6);
    }
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/the_blade.json
export const item_the_blade = defineItem({
  creative: katanas,
  weaponClass: { family: "melee", style: "katana" },
  stackedByData: false,
  enchantable: { slot: "sword", value: 10 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "the_blade",
  cooldownCategory: "katana",
  displayName: "刃",
  texture: "textures/items/the_blade",
  maxStackSize: 1,
  durability: 312,
  handEquipped: true,
  cooldown: 40,
  tool: {
    kind: "sword",
    tier: "iron",
    enchantability: 10,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 0,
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
    particle(player.dimension, ahead(player, 1), "dec:the_blade_particle");
    player.playAnimation(gestures.brandish);
    setScore(player, "skill_count", 0);
    sweep(player, 1.3, 3);
  },
  onHitEntity(self, player) {
    if (combo(player) > 3) {
      particle(player.dimension, ahead(player, 1), "dec:the_blade_particle");
      player.playAnimation(gestures.brandish);
      setScore(player, "skill_count", 0);
      sweep(player, 1.3, 3);
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (combo(player) < 4) {
      setScore(player, "skill_count", combo(player) + 1);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});
