import { bloodSporeBallParticle } from "../../particles/ambient.mts";
import { bloodSporeParasiticParticle, frozenAttackParticle, ghostSpurtParticle } from "../../particles/bursts.mts";
import { bloodSickleParticle, copperSickleParticle, diamondSickleParticle, everlastingWinterSickleParticle, ghostSickleParticle, goldSickleParticle, ironSickleParticle, netheriteSickleParticle, steelSickleParticle } from "../../particles/slashes.mts";
import { everlastingWinterSeepParticle } from "../../particles/trails.mts";
import { item_ghost_essence, item_health_stone } from "../references.mts";
import { item_ghost_ingot, item_ice_brick, item_ice_ingot, item_steel_ingot } from "../supplies/ingots.mts";
import {
  item_diamond_nugget,
  item_health_nugget,
  item_ice_nugget,
  item_steel_nugget,
} from "../supplies/nuggets.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { world, vec } from "@dec-development/rimeweave/runtime";
import { mana, setScore } from "../../player/stats.mts";
import { particle } from "../../effects.mts";
import { nearby, ahead } from "../../combat/melee.mts";
import { sickles } from "../../creative.mts";
import * as gestures from "../../player/gestures.mts";

export const item_blood_sickle = defineItem({
  creative: sickles,
  weaponClass: { family: "melee", style: "sickle" },
  movementBonus: { walking: -0.01 },
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "blood_sickle",
  cooldownCategory: "blood_sickle",
  displayName: "血色镰刀",
  texture: "textures/items/blood_sickle",
  maxStackSize: 1,
  durability: 302,
  handEquipped: true,
  cooldown: 8,
  tool: {
    kind: "axe",
    tier: "iron",
    miningSpeed: 1,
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
      { items: [item_health_stone], fraction: 0.5 },
      { items: [item_health_nugget], fraction: 0.3 },
    ],
    items: [item_health_stone, item_health_nugget],
  },
  onUse(self, player) {
    if (mana(player) > 1) {
      particle(player.dimension, player.position, bloodSporeBallParticle);
      const victims = nearby(player, 4, 2);
      for (const enemy of victims) enemy.damage(2, { source: player, cause: "magic" });
      if (victims.length && mana(player) >= 1)
        player.addEffect("minecraft:regeneration", { duration: 60, amplifier: 0 });
      setScore(player, "magicpoint", mana(player) - 1);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 9) {
      world.getEntity(target.id)?.addEffect("minecraft:slowness", { duration: 100, amplifier: 0 });
      {
        const victim = world.getEntity(target.id);
        if (victim) {
          particle(
            player.dimension,
            vec.add(victim.position, vec.of(0, 3, 0)),
            bloodSporeParasiticParticle,
          );
        }
      }
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), bloodSickleParticle);
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 8) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 100, amplifier: 0 });
      {
        const victim = world.getEntity(target.id);
        if (victim) {
          particle(
            player.dimension,
            vec.add(victim.position, vec.of(0, 3, 0)),
            bloodSporeParasiticParticle,
          );
        }
      }
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), bloodSickleParticle);
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_copper_sickle = defineItem({
  creative: sickles,
  weaponClass: { family: "melee", style: "sickle" },
  movementBonus: { walking: -0.01 },
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  id: "copper_sickle",
  displayName: "黄铜镰刀",
  texture: "textures/items/copper_sickle",
  maxStackSize: 1,
  durability: 251,
  handEquipped: true,
  tool: {
    kind: "axe",
    tier: "iron",
    miningSpeed: 1,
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
      { items: ["minecraft:copper_ingot"], fraction: 0.3 },
      { items: ["minecraft:copper_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:copper_ingot", "minecraft:copper_nugget"],
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 9) {
      world.getEntity(target.id)?.addEffect("minecraft:slowness", { duration: 100, amplifier: 0 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), copperSickleParticle);
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 8) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 100, amplifier: 0 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), copperSickleParticle);
    }
  },
});

export const item_diamond_sickle = defineItem({
  creative: sickles,
  weaponClass: { family: "melee", style: "sickle" },
  movementBonus: { walking: -0.01 },
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  id: "diamond_sickle",
  displayName: "钻石镰刀",
  texture: "textures/items/diamond_sickle",
  maxStackSize: 1,
  durability: 1562,
  handEquipped: true,
  tool: {
    kind: "axe",
    tier: "diamond",
    miningSpeed: 1,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 9,
  },
  wear: {
    onHit: 0,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:diamond"], fraction: 0.3 },
      { items: [item_diamond_nugget], fraction: 0.03 },
    ],
    items: ["minecraft:diamond", item_diamond_nugget],
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 7) {
      world.getEntity(target.id)?.addEffect("minecraft:slowness", { duration: 160, amplifier: 0 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), diamondSickleParticle);
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 5) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 160, amplifier: 1 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), diamondSickleParticle);
    }
  },
});

export const item_everlasting_winter_sickle = defineItem({
  creative: sickles,
  weaponClass: { family: "melee", style: "sickle" },
  movementBonus: { walking: -0.01 },
  stackedByData: false,
  enchantable: { slot: "axe", value: 5 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 600000, movementModifier: "default" },
  id: "everlasting_winter_sickle",
  cooldownCategory: "everlasting_winter_sickle",
  displayName: "永冬镰刀",
  texture: "textures/items/everlasting_winter_sickle",
  maxStackSize: 1,
  durability: 1645,
  handEquipped: true,
  cooldown: 20,
  tool: {
    kind: "axe",
    tier: "diamond",
    miningSpeed: 1,
    enchantability: 5,
  },
  weapon: {
    attackDamage: 10,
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
  onUse(self, player) {
    if (mana(player) > 1) {
      particle(player.dimension, player.position, everlastingWinterSeepParticle);
      for (const enemy of nearby(player, 4, 2))
        enemy.addEffect("minecraft:slowness", { duration: 60, amplifier: 1 });
      setScore(player, "magicpoint", mana(player) - 1);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 6) {
      world.getEntity(target.id)?.addEffect("minecraft:slowness", { duration: 40, amplifier: 6 });
      {
        const victim = world.getEntity(target.id);
        if (victim) {
          particle(player.dimension, victim.position, frozenAttackParticle);
        }
      }
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), everlastingWinterSickleParticle);
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 5) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 100, amplifier: 2 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), everlastingWinterSickleParticle);
    }
  },
});

export const item_ghost_sickle = defineItem({
  creative: sickles,
  weaponClass: { family: "melee", style: "sickle" },
  movementBonus: { walking: -0.01 },
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  id: "ghost_sickle",
  displayName: "灵魂收割者",
  texture: "textures/items/ghost_sickle",
  maxStackSize: 1,
  durability: 2048,
  handEquipped: true,
  tool: {
    kind: "axe",
    tier: "diamond",
    miningSpeed: 1,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 14,
  },
  wear: {
    onHit: 0,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: [item_ghost_ingot], fraction: 0.4 },
      { items: [item_ghost_essence], fraction: 0.3 },
    ],
    items: [item_ghost_ingot, item_ghost_essence],
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 9) {
      world.getEntity(target.id)?.addEffect("minecraft:slowness", { duration: 100, amplifier: 1 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), ghostSickleParticle);
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 6) {
      world
        .getEntity(target.id)
        ?.addEffect("minecraft:invisibility", { duration: 60, amplifier: 0 });
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 60, amplifier: 255 });
      {
        const victim = world.getEntity(target.id);
        if (victim) {
          particle(player.dimension, victim.position, ghostSpurtParticle);
        }
      }
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), ghostSickleParticle);
    }
  },
});

export const item_gold_sickle = defineItem({
  creative: sickles,
  weaponClass: { family: "melee", style: "sickle" },
  movementBonus: { walking: -0.01 },
  stackedByData: false,
  enchantable: { slot: "axe", value: 22 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  id: "gold_sickle",
  displayName: "金镰刀",
  texture: "textures/items/gold_sickle",
  maxStackSize: 1,
  durability: 132,
  handEquipped: true,
  tool: {
    kind: "axe",
    tier: "gold",
    miningSpeed: 1,
    enchantability: 22,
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
      { items: ["minecraft:gold_ingot"], fraction: 0.3 },
      { items: ["minecraft:gold_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:gold_ingot", "minecraft:gold_nugget"],
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 5) {
      world.getEntity(target.id)?.addEffect("minecraft:slowness", { duration: 60, amplifier: 2 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), goldSickleParticle);
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 4) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 60, amplifier: 2 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), goldSickleParticle);
    }
  },
});

export const item_iron_sickle = defineItem({
  creative: sickles,
  weaponClass: { family: "melee", style: "sickle" },
  movementBonus: { walking: -0.01 },
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  id: "iron_sickle",
  displayName: "铁镰刀",
  texture: "textures/items/iron_sickle",
  maxStackSize: 1,
  durability: 251,
  handEquipped: true,
  tool: {
    kind: "axe",
    tier: "iron",
    miningSpeed: 1,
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
      { items: ["minecraft:iron_ingot"], fraction: 0.3 },
      { items: ["minecraft:iron_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:iron_ingot", "minecraft:iron_nugget"],
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 8) {
      world.getEntity(target.id)?.addEffect("minecraft:slowness", { duration: 120, amplifier: 0 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), ironSickleParticle);
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 7) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 120, amplifier: 0 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), ironSickleParticle);
    }
  },
});

export const item_netherite_sickle = defineItem({
  creative: sickles,
  weaponClass: { family: "melee", style: "sickle" },
  movementBonus: { walking: -0.015 },
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  id: "netherite_sickle",
  displayName: "下界合金镰刀",
  texture: "textures/items/netherite_sickle",
  maxStackSize: 1,
  durability: 2031,
  handEquipped: true,
  tool: {
    kind: "axe",
    tier: "diamond",
    miningSpeed: 1,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 10,
  },
  wear: {
    onHit: 0,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:netherite_ingot"], fraction: 0.3 },
    ],
    items: ["minecraft:netherite_ingot"],
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 7) {
      world.getEntity(target.id)?.addEffect("minecraft:slowness", { duration: 180, amplifier: 0 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), netheriteSickleParticle);
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 5) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 180, amplifier: 1 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), netheriteSickleParticle);
    }
  },
});

export const item_steel_sickle = defineItem({
  creative: sickles,
  weaponClass: { family: "melee", style: "sickle" },
  movementBonus: { walking: -0.015 },
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  id: "steel_sickle",
  displayName: "钢镰刀",
  texture: "textures/items/steel_sickle",
  maxStackSize: 1,
  durability: 723,
  handEquipped: true,
  tool: {
    kind: "axe",
    tier: "iron",
    miningSpeed: 1,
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
      { items: [item_steel_ingot], fraction: 0.3 },
      { items: [item_steel_nugget], fraction: 0.03 },
    ],
    items: [item_steel_ingot, item_steel_nugget],
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 8) {
      world.getEntity(target.id)?.addEffect("minecraft:slowness", { duration: 120, amplifier: 0 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), steelSickleParticle);
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 7) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 140, amplifier: 1 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), steelSickleParticle);
    }
  },
});
