import * as digging from "../digging.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { world, vec } from "@dec-development/rimeweave/runtime";
import { mana, setScore, particle } from "../../player.mts";
import { nearby, ahead } from "../../combat.mts";
import { sickles } from "../../creative.mts";
import * as gestures from "../../gestures.mts";

// ex_items/blood_sickle.json
defineItem({
  creative: sickles,
  tags: ["comp:movement_addition:-0.01","comp:equipment_type:melee_weapon_:sickle:_"],
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  bedrockDamage: 6,
  bedrockMiningSpeed: 1,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "blood_sickle",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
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
      { items: ["dec:health_stone"], fraction: 0.5 },
      { items: ["dec:health_nugget"], fraction: 0.3 },
    ],
    items: ["dec:health_stone", "dec:health_nugget"],
  },
  onUse(self, player) {
    if (mana(player) > 1) {
      particle(player.dimension, player.position, "dec:blood_spore_ball_particle");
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
            "dec:blood_spore_parasitic_particle",
          );
        }
      }
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:blood_sickle_particle");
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
            "dec:blood_spore_parasitic_particle",
          );
        }
      }
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:blood_sickle_particle");
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/copper_sickle.json
defineItem({
  creative: sickles,
  tags: ["comp:movement_addition:-0.01","comp:equipment_type:melee_weapon_:sickle:_"],
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  bedrockDamage: 6,
  bedrockMiningSpeed: 1,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "copper_sickle",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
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
      particle(player.dimension, ahead(player, 1), "dec:copper_sickle_particle");
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 8) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 100, amplifier: 0 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:copper_sickle_particle");
    }
  },
});

// ex_items/diamond_sickle.json
defineItem({
  creative: sickles,
  tags: ["comp:movement_addition:-0.01","comp:equipment_type:melee_weapon_:sickle:_"],
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  bedrockDamage: 8,
  bedrockMiningSpeed: 1,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "diamond_sickle",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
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
      { items: ["dec:diamond_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:diamond", "dec:diamond_nugget"],
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 7) {
      world.getEntity(target.id)?.addEffect("minecraft:slowness", { duration: 160, amplifier: 0 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:diamond_sickle_particle");
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 5) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 160, amplifier: 1 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:diamond_sickle_particle");
    }
  },
});

// ex_items/everlasting_winter_sickle.json
defineItem({
  creative: sickles,
  tags: ["comp:movement_addition:-0.01","comp:equipment_type:melee_weapon_:sickle:_"],
  stackedByData: false,
  enchantable: { slot: "axe", value: 5 },
  bedrockDamage: 9,
  bedrockMiningSpeed: 1,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 600000, movementModifier: "default" },
  bedrockToolDefaults: false,
  id: "everlasting_winter_sickle",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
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
      { items: ["dec:ice_brick"], fraction: 0.05 },
      { items: ["dec:ice_nugget"], fraction: 0.1 },
      { items: ["dec:ice_ingot"], fraction: 0.6 },
    ],
    items: ["dec:ice_brick", "dec:ice_nugget", "dec:ice_ingot"],
  },
  onUse(self, player) {
    if (mana(player) > 1) {
      particle(player.dimension, player.position, "dec:everlasting_winter_seep_particle");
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
          particle(player.dimension, victim.position, "dec:frozen_attack_particle");
        }
      }
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:everlasting_winter_sickle_particle");
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 5) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 100, amplifier: 2 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:everlasting_winter_sickle_particle");
    }
  },
});

// ex_items/ghost_sickle.json
defineItem({
  creative: sickles,
  tags: ["comp:movement_addition:-0.01","comp:equipment_type:melee_weapon_:sickle:_"],
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  bedrockDamage: 13,
  bedrockMiningSpeed: 1,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "ghost_sickle",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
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
      { items: ["dec:ghost_ingot"], fraction: 0.4 },
      { items: ["dec:ghost_essence"], fraction: 0.3 },
    ],
    items: ["dec:ghost_ingot", "dec:ghost_essence"],
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 9) {
      world.getEntity(target.id)?.addEffect("minecraft:slowness", { duration: 100, amplifier: 1 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:ghost_sickle_particle");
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
          particle(player.dimension, victim.position, "dec:ghost_spurt_particle");
        }
      }
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:ghost_sickle_particle");
    }
  },
});

// ex_items/gold_sickle.json
defineItem({
  creative: sickles,
  tags: ["comp:movement_addition:-0.01","comp:equipment_type:melee_weapon_:sickle:_"],
  stackedByData: false,
  enchantable: { slot: "axe", value: 22 },
  bedrockDamage: 7,
  bedrockMiningSpeed: 1,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "gold_sickle",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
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
      particle(player.dimension, ahead(player, 1), "dec:gold_sickle_particle");
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 4) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 60, amplifier: 2 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:gold_sickle_particle");
    }
  },
});

// ex_items/iron_sickle.json
defineItem({
  creative: sickles,
  tags: ["comp:movement_addition:-0.01","comp:equipment_type:melee_weapon_:sickle:_"],
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  bedrockDamage: 7,
  bedrockMiningSpeed: 1,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "iron_sickle",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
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
      particle(player.dimension, ahead(player, 1), "dec:iron_sickle_particle");
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 7) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 120, amplifier: 0 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:iron_sickle_particle");
    }
  },
});

// ex_items/netherite_sickle.json
defineItem({
  creative: sickles,
  tags: ["comp:movement_addition:-0.015","comp:equipment_type:melee_weapon_:sickle:_"],
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  bedrockDamage: 9,
  bedrockMiningSpeed: 1,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "netherite_sickle",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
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
      particle(player.dimension, ahead(player, 1), "dec:netherite_sickle_particle");
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 5) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 180, amplifier: 1 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:netherite_sickle_particle");
    }
  },
});

// ex_items/steel_sickle.json
defineItem({
  creative: sickles,
  tags: ["comp:movement_addition:-0.015","comp:equipment_type:melee_weapon_:sickle:_"],
  stackedByData: false,
  enchantable: { slot: "axe", value: 15 },
  bedrockDamage: 7,
  bedrockMiningSpeed: 1,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "steel_sickle",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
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
      { items: ["dec:steel_ingot"], fraction: 0.3 },
      { items: ["dec:steel_nugget"], fraction: 0.03 },
    ],
    items: ["dec:steel_ingot", "dec:steel_nugget"],
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 8) {
      world.getEntity(target.id)?.addEffect("minecraft:slowness", { duration: 120, amplifier: 0 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:steel_sickle_particle");
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (Math.random() < 1 / 7) {
      world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 140, amplifier: 1 });
      player.playAnimation(gestures.vertical_direction_brandish);
      particle(player.dimension, ahead(player, 1), "dec:steel_sickle_particle");
    }
  },
});
