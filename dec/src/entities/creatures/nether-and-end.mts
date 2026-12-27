import { item_crab_leg } from "../../items/food/raw-food.mts";
import * as refs from "../references.mts";
import * as riders from "../riders.mts";
import {
  projectile_ender_snake_ball,
  projectile_flame_ball,
  projectile_sun_energy,
} from "../projectiles.mts";
import * as entities from "../../loot/entities.mts";
import { explodeWithoutFire, golemPursuit, meleeHunter, otherMobFamilies } from "../behaviors.mts";
import { world } from "@dec-development/rimeweave/runtime";
import * as summons from "../summons.mts";
import { ai, defineEntity } from "@dec-development/rimeweave/entity";
import * as lifecycle from "../lifecycle.mts";

export const entity_ash_blaze = defineEntity({
  id: "ash_blaze",
  health: 30,
  size: { width: 0.6, height: 1.8 },
  movement: 0.005,
  followRange: 32,
  gravity: false,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "fly",
  appearance: { model: "layer", layer: "BLAZE", texture: "dec:textures/entity/ash_blaze.png" },
  experience: [10, 10],
  damageResistance: {
    fire: 1,
  },
  behaviors: [
    ai.float(0),
    ai.rangedAttack(1, {
      projectile: "minecraft:fireball",
      maxInterval: 60,
      interval: 60,
      distance: 16,
    }),
    ai.fleeSun(2, { speedMultiplier: 1 }),
    ai.retaliate(3),
    ai.nearestTarget(4, { targets: ["player", "villager"], mustSee: false }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  loot: entities.l_entities_ash_blaze,
});

export const entity_ash_bomb = defineEntity({
  ...refs.entity_ash_bomb,
  health: 10,
  size: { width: 1, height: 0.5 },
  followRange: 64,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  on: { load: summons.load, tick: summons.ashBomb, unload: summons.unload },
  client: { geometry: "geometry.half_block", texture: "textures/entity/ash_bomb" },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: false }),
  ],
});

export const entity_ash_pufferfish = defineEntity({
  id: "ash_pufferfish",
  health: 6,
  size: { width: 0.8, height: 0.8 },
  movement: 0.13,
  gravity: false,
  canClimb: false,
  spawnable: true,
  navigation: "swim",
  appearance: {
    model: "layer",
    layer: "PUFFERFISH_SMALL",
    texture: "dec:textures/entity/fish/ash_pufferfish.png",
  },
  experience: [1, 3],
  actions: {
    idle: {},
    inflating: { duration: 40, next: "half" },
    half: { duration: 40, next: "idle" },
    // 完全膨胀后引信只有 1.5 秒，先于 3 秒的泄气计时结束。
    full: { duration: 30, next: "explode" },
    explode: { onEnter: explodeWithoutFire },
  },
  on: {
    tick(self, current) {
      if (current !== "idle" && current !== "half") return;
      const nearby = self.dimension.getEntities({ location: self.position, radius: 2.5, exclude: [self] });
      const threatened = nearby.some(other => {
        if (!other.isAlive || other.typeId === self.typeId) return false;
        const player = world.getPlayer(other.id);
        if (player) return player.gameMode !== "creative" && player.gameMode !== "spectator";
        return other.isHostile || other.getBody?.().animal;
      });
      if (threatened) return current === "idle" ? "inflating" : "full";
    },
  },
  behaviors: [
    ai.wander(3, { speedMultiplier: 1 }),
    ai.tempt(5, { items: [item_crab_leg], speedMultiplier: 1.2 }),
  ],
});

export const entity_ash_sword_phantom = defineEntity({
  id: "ash_sword_phantom",
  health: 8,
  size: { width: 1, height: 1 },
  movement: 4,
  attackDamage: 10,
  followRange: 64,
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  fuse: {
    ticks: 600,
    explosion: {
      power: 0,
      fire: false,
      breaksBlocks: true,
      mobGriefing: false,
    },
  },
  client: { geometry: "geometry.ash_sword", texture: "textures/entity/ash_sword_phantom" },
  behaviors: [ai.nearestTarget(1, { targets: ["player"], mustSee: false })],
});

export const entity_crimson_slime = defineEntity({
  id: "crimson_slime",
  health: 4,
  size: { width: 1.04, height: 1.04 },
  movement: 0.4,
  attackDamage: 4,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "SLIME", texture: "dec:textures/entity/crimson_slime.png" },
  behaviors: [
    ai.float(1),
    ai.nearestTarget(2, { targets: ["player"], mustSee: true }),
    ai.meleeAttack(3),
  ],
});

export const entity_end_stone_golem = defineEntity({
  ...refs.entity_end_stone_golem,
  health: 60,
  size: { width: 1.4, height: 2.9 },
  movement: 0.21,
  attackDamage: 6,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [90, 90],
  spawnRanges: { attackDamage: [6, 15] },
  client: { geometry: "geometry.irongolem", texture: "textures/entity/end_stone_golem" },
  damageResistance: {
    fire: 1,
  },
  behaviors: [...golemPursuit],
  loot: entities.l_entities_end_stone_golem,
});

export const entity_ender_snail = defineEntity({
  id: "ender_snail",
  health: 30,
  size: { width: 0.8, height: 0.8 },
  movement: 0.2,
  attackDamage: 5,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  client: { geometry: "geometry.snail", texture: "textures/entity/snail/ender_snail" },
  behaviors: [
    ai.float(0),
    ai.retaliate(3),
    ai.meleeAttack(5),
    ai.lookAtPlayer(6, { probability: 0.02 }),
    ai.wander(8, { speedMultiplier: 1 }),
  ],
});

export const entity_ender_snake = defineEntity({
  id: "ender_snake",
  health: 30,
  size: { width: 1, height: 0.6 },
  movement: 0.02,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "fly",
  appearance: { model: "geometry" },
  experience: [5, 5],
  client: { geometry: "geometry.ender_snake", texture: "textures/entity/ender_snake" },
  damageResistance: {
    fire: 1,
  },
  behaviors: [
    ai.float(0),
    ai.rangedAttack(1, {
      projectile: projectile_ender_snake_ball,
      burstShots: 3,
      burstInterval: 10,
      maxInterval: 60,
      interval: 20,
      distance: 64,
    }),
    ai.retaliate(2),
    ai.tempt(3, {
      items: ["minecraft:chorus_fruit", "minecraft:bone", "minecraft:dragon_breath"],
      speedMultiplier: 1,
    }),
    ai.wander(6, { speedMultiplier: 1 }),
    ai.randomLook(7),
    ai.lookAtPlayer(8, { distance: 8 }),
  ],
  loot: entities.l_entities_ender_snake,
});

export const entity_ender_witch = defineEntity({
  id: "ender_witch",
  health: 10,
  size: { width: 0.6, height: 1.9 },
  movement: 0.25,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "WITCH", texture: "dec:textures/entity/ender_witch.png" },
  experience: [78, 78],
  on: { load: summons.load, tick: summons.enderWitch, unload: summons.unload },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
    ai.avoid(5, { targets: ["player"], distance: 8, walkSpeed: 0.6, sprintSpeed: 1 }),
    ai.wander(8, { speedMultiplier: 0.6 }),
    ai.lookAtPlayer(9, { distance: 3, probability: 1 }),
    ai.float(20),
  ],
});

const lavaLizardPatrol = [
  ai.retaliate(3),
  ai.wander(8, { speedMultiplier: 0.8 }),
  ai.lookAtPlayer(9, { distance: 6, probability: 0.02 }),
  ai.randomLook(10),
];

export const entity_lava_lizard = defineEntity({
  id: "lava_lizard",
  health: 8,
  size: { width: 1.2, height: 0.6 },
  movement: 0.16,
  attackDamage: 5,
  followRange: 12,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  spawnRanges: { health: [8, 15] },
  client: { geometry: "geometry.lava_lizard", texture: "textures/entity/lava_lizard" },
  damageResistance: {
    fire: 1,
  },
  actions: {
    idle: {
      behaviors: [
        ai.rangedAttack(0, {
          projectile: projectile_flame_ball,
          maxInterval: 340,
          interval: 240,
          distance: 10,
        }),
        ai.nearestTarget(2, { targets: otherMobFamilies, mustSee: true }),
        ...lavaLizardPatrol,
      ],
    },
    angry: {
      duration: 500,
      behaviors: [
        ai.leapAtTarget(4),
        ai.meleeAttack(5, { trackTarget: true }),
        ...lavaLizardPatrol,
      ],
    },
  },
  on: { hurt: "angry" },
  loot: entities.l_entities_lava_lizard,
});

export const entity_nether_creeper = defineEntity({
  id: "nether_creeper",
  on: {
    load(self, scope) {
      lifecycle.arm(self, scope, 2.5, 6, 60, () =>
        self.explode({ power: 7, fire: true, mobGriefing: true }),
      );
    },
  },
  health: 30,
  size: { width: 0.6, height: 1.8 },
  movement: 0.25,
  attackDamage: 7,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "CREEPER",
    texture: "dec:textures/entity/creeper/nether_creeper.png",
  },
  experience: [7, 7],
  spawnRanges: { health: [30, 40] },
  damageResistance: {
    fire: 1,
  },
  behaviors: [
    ai.float(0),
    ai.nearestTarget(1, { targets: ["player"], mustSee: true }),
    ai.retaliate(2),
    ai.meleeAttack(4, { speedMultiplier: 1.25, trackTarget: false }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  loot: entities.l_entities_nether_creeper,
});

export const entity_nether_phantom = defineEntity({
  id: "nether_phantom",
  on: {
    load(self, scope) {
      lifecycle.dive(self, scope, 8, 600, 600);
    },
  },
  health: 18,
  size: { width: 1.2, height: 0.75 },
  movement: 1.25,
  attackDamage: 8,
  followRange: 64,
  gravity: false,
  canClimb: false,
  spawnable: true,
  navigation: "fly",
  appearance: {
    model: "layer",
    layer: "PHANTOM",
    texture: "dec:textures/entity/nether_phantom.png",
  },
  experience: [10, 10],
  spawnRanges: { health: [18, 25] },
  behaviors: [ai.nearestTarget(1, { targets: ["player"], mustSee: false })],
  loot: entities.l_entities_nether_phantom,
});

export const entity_nether_skeleton = defineEntity({
  ...refs.entity_nether_skeleton,
  health: 38,
  size: { width: 0.6, height: 1.8 },
  movement: 0.3,
  attackDamage: 2,
  followRange: 25,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SKELETON",
    texture: "dec:textures/entity/skeleton/nether_skeleton.png",
  },
  variants: [
    [
      {
        weight: 380,
        movement: 0.3,
      },
      {
        weight: 17,
        movement: 0.42,
        scale: 0.5,
      },
      {
        weight: 3,
        movement: 0.42,
        scale: 0.5,
      },
    ],
  ],
  experience: [5, 5],
  equipmentExperience: [1, 3],
  equipment: {
    table: entities.l_entities_nether_skeleton_gear,
    drops: {
      mainhand: 0.05,
      head: 0.0005,
      chest: 0.0005,
      legs: 0.0005,
      feet: 0.0005,
    },
  },
  spawnRanges: { health: [38, 50] },
  damageResistance: {
    fire: 1,
  },
  rideable: {
    passengers: riders.skeleton,
    seat: [0, 1.1, -0.35],
    control: false,
  },
  behaviors: [...meleeHunter],
  loot: entities.l_entities_nether_skeleton,
});

export const entity_nether_skeleton_wizard = defineEntity({
  ...refs.entity_nether_skeleton_wizard,
  health: 28,
  size: { width: 0.6, height: 1.9 },
  movement: 0.25,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SKELETON",
    texture: "dec:textures/entity/skeleton/nether_skeleton_wizard.png",
  },
  experience: [5, 5],
  equipmentExperience: [1, 3],
  equipment: {
    table: entities.l_entities_nether_skeleton_wizard_gear,
    drops: {
      mainhand: 0.05,
      head: 0.0005,
      chest: 0.0005,
      legs: 0.0005,
      feet: 0.0005,
    },
  },
  spawnRanges: { health: [28, 40] },
  behaviors: [
    ai.rangedAttack(0, {
      projectile: projectile_sun_energy,
      maxInterval: 60,
      interval: 40,
      distance: 16,
    }),
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player"], mustSee: true }),
    ai.avoid(4, { targets: ["wolf"], distance: 6 }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  loot: entities.l_entities_nether_skeleton_wizard,
});

export const entity_warped_skeleton = defineEntity({
  ...refs.entity_warped_skeleton,
  health: 18,
  size: { width: 0.63, height: 1.98 },
  movement: 0.28,
  attackDamage: 2,
  followRange: 32,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "WITHER_SKELETON",
    texture: "dec:textures/entity/skeleton/warped_skeleton.png",
  },
  experience: [5, 5],
  equipmentExperience: [1, 6],
  equipment: {
    table: entities.l_entities_warped_skeleton_gear,
    drops: {},
  },
  spawnRanges: { health: [18, 30] },
  damageResistance: {
    fire: 1,
  },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player"], mustSee: true }),
    ai.meleeAttack(4, { speedMultiplier: 1.25, trackTarget: true }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  loot: entities.l_entities_warped_skeleton,
});
