import * as refs from "../references.mts";
import * as riders from "../riders.mts";
import {
  projectile_concentrated_ice,
  projectile_frozen_ball,
  projectile_frozen_ball_inaccurated,
  projectile_ice_block,
} from "../projectiles.mts";
import * as entities from "../../loot/entities.mts";
import { explodeWithoutFire, meleeHunter, visibleTargetWithin, wanderingCaster } from "../behaviors.mts";
import { ai, entity } from "@dec-development/rimeweave/entity";
import * as lifecycle from "../lifecycle.mts";

export const entity_dark_snow_man = entity("dark_snow_man", {
  health: 8,
  size: { width: 0.4, height: 1.8 },
  movement: 0.2,
  attackDamage: 4,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SNOW_GOLEM",
    texture: "dec:textures/entity/dark_snow_man.png",
  },
  experience: [5, 5],
  spawnRanges: { health: [8, 15] },
  behaviors: [
    ai.float(0),
    ai.nearestTarget(1, { targets: ["player", "villager"], mustSee: false }),
    ai.retaliate(2),
    ai.meleeAttack(4, { speedMultiplier: 1.25, trackTarget: true }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  loot: entities.l_entities_dark_snow_man,
});

export const entity_everlasting_winter_shadow = entity("everlasting_winter_shadow", {
  health: 50,
  size: { width: 0.6, height: 1.8 },
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  client: {
    geometry: "geometry.everlasting_winter_ghast",
    texture: "textures/entity/everlasting_winter_shadow",
  },
  damageResistance: {
    fire: 1,
  },
  behaviors: [],
});

export const entity_evil_snow_man = entity("evil_snow_man", {
  health: 10,
  size: { width: 0.4, height: 1.8 },
  movement: 0.2,
  attackDamage: 2,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SNOW_GOLEM",
    texture: "dec:textures/entity/evil_snow_man.png",
  },
  behaviors: [
    ai.rangedAttack(1, {
      speedMultiplier: 1.25,
      projectile: "minecraft:snowball",
      interval: 20,
      distance: 16,
    }),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
    ai.wander(3, { speedMultiplier: 1 }),
    ai.lookAtPlayer(4, { distance: 6 }),
    ai.randomLook(5),
  ],
  loot: entities.l_entities_evil_snow_man,
});

export const entity_frozen_ghast = entity("frozen_ghast", {
  on: {
    load(self) {
      lifecycle.chooseGhastAttack(self);
    },
  },
  health: 15,
  size: { width: 2, height: 2 },
  movement: 0.02,
  followRange: 64,
  canClimb: false,
  spawnable: true,
  navigation: "fly",
  appearance: {
    model: "layer",
    layer: "GHAST",
    texture: "dec:textures/entity/ghast/frozen_ghast.png",
  },
  experience: [5, 5],
  equipmentExperience: [1, 3],
  damageResistance: {
    fire: 1,
  },
  behaviors: [
    ai.float(0),
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player"], mustSee: true }),
    ai.wander(3),
  ],
  actions: {
    idle: {
      behaviors: [
        ai.float(0),
        ai.retaliate(1),
        ai.nearestTarget(2, { targets: ["player"], mustSee: true }),
        ai.wander(3),
        ai.rangedAttack(4, {
          projectile: projectile_frozen_ball_inaccurated,
          burstShots: 4,
          burstInterval: 1,
          maxInterval: 40,
          interval: 40,
          distance: 64,
        }),
      ],
      duration: 100,
      next: "single",
    },
    single: {
      behaviors: [
        ai.float(0),
        ai.retaliate(1),
        ai.rangedAttack(2, { projectile: projectile_frozen_ball, interval: 20, distance: 64 }),
        ai.nearestTarget(3, { targets: ["player"], mustSee: true }),
        ai.wander(4),
      ],
      duration: 100,
      next: "idle",
    },
  },
});

export const entity_frozen_heart_sleeping = entity("frozen_heart_sleeping", {
  health: 1000000,
  size: { width: 1, height: 1 },
  canClimb: false,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  on: { hurt: lifecycle.awakenHeart },
  client: { geometry: "geometry.block", texture: "textures/entity/frozen_heart_sleeping" },
  behaviors: [],
});

export const entity_frozen_man = entity("frozen_man", {
  health: 20,
  size: { width: 0.4, height: 1.8 },
  movement: 0.12,
  attackDamage: 6,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SNOW_GOLEM",
    texture: "dec:textures/entity/frozen_man.png",
  },
  experience: [5, 5],
  spawnRanges: { health: [20, 40] },
  behaviors: [
    ai.float(0),
    ai.nearestTarget(1, { targets: ["player", "villager"], mustSee: false }),
    ai.retaliate(2),
    ai.meleeAttack(4, { speedMultiplier: 1.2, trackTarget: true }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
});

export const entity_frozen_shadow = entity("frozen_shadow", {
  health: 24,
  size: { width: 0.6, height: 1.8 },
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
  client: { geometry: "geometry.cuteboi", texture: "textures/entity/frozen_shadow" },
  behaviors: [ai.nearestTarget(1, { targets: ["player"], mustSee: false })],
});

export const entity_frozen_spider = entity("frozen_spider", {
  health: 20,
  size: { width: 1.4, height: 0.9 },
  movement: 0.3,
  attackDamage: 3,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "SPIDER", texture: "dec:textures/entity/frozen_spider.png" },
  experience: [5, 5],
  spawnRanges: { health: [20, 30] },
  rideable: {
    passengers: riders.zombie,
    seat: [0, 0.54, -0.1],
    control: false,
  },
  behaviors: [
    ai.float(1),
    ai.retaliate(2),
    ai.meleeAttack(3, { speedMultiplier: 1, trackTarget: true }),
    ai.leapAtTarget(4, { height: 0.4 }),
    ai.wander(6, { speedMultiplier: 0.8 }),
    ai.randomLook(7),
    ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
  ],
  loot: entities.l_entities_frozen_spider,
});

export const entity_ice_bat = entity("ice_bat", {
  on: {
    load(self, scope) {
      lifecycle.dive(self, scope, 2, 60, 60);
    },
  },
  health: 10,
  size: { width: 0.5, height: 0.9 },
  movement: 2.7,
  attackDamage: 2,
  followRange: 32,
  gravity: false,
  canClimb: false,
  spawnable: true,
  navigation: "fly",
  appearance: { model: "layer", layer: "BAT", texture: "dec:textures/entity/ice_bat.png" },
  experience: [10, 10],
  behaviors: [ai.nearestTarget(1, { targets: ["player"], mustSee: false })],
});

export const entity_ice_blaze = entity("ice_blaze", {
  health: 28,
  size: { width: 0.6, height: 1.8 },
  movement: 0.005,
  followRange: 64,
  gravity: false,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "fly",
  appearance: { model: "layer", layer: "BLAZE", texture: "dec:textures/entity/ice_blaze.png" },
  experience: [10, 10],
  spawnRanges: { health: [28, 35] },
  behaviors: [
    ai.float(0),
    ai.fleeSun(1, { speedMultiplier: 1 }),
    ai.retaliate(2),
    ai.rangedAttack(3, {
      projectile: projectile_concentrated_ice,
      burstShots: 3,
      burstInterval: 10,
      maxInterval: 80,
      interval: 20,
      distance: 64,
    }),
    ai.nearestTarget(4, { targets: ["player", "villager"], mustSee: false }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  loot: entities.l_entities_ice_blaze,
});

export const entity_ice_creeper = entity("ice_creeper", {
  actions: {
    idle: {},
    // 冰冻事件在 3 秒触发，早于 3.3 秒的零威力爆炸。
    armed: {
      duration: 60,
      next: "freeze",
      movement: 0,
      behaviors: [
        ai.float(0),
        ai.nearestTarget(1, { targets: ["player"], mustSee: true }),
        ai.retaliate(2),
      ],
    },
    freeze: {
      onEnter(self) {
        lifecycle.freeze(self);
        if (self.isAlive) self.remove();
      },
    },
  },
  on: {
    tick(self, current) {
      if (current === "idle" && visibleTargetWithin(self, 1.5)) return "armed";
      if (current === "armed" && !visibleTargetWithin(self, 4)) return "idle";
    },
  },
  health: 30,
  size: { width: 0.6, height: 1.8 },
  movement: 0.2,
  attackDamage: 7,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "CREEPER",
    texture: "dec:textures/entity/creeper/ice_creeper.png",
  },
  experience: [9, 9],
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
});

const iceMonsterGoals = [
  ai.retaliate(1),
  ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
  ai.meleeAttack(3, { speedMultiplier: 1.2, trackTarget: true }),
  ai.wander(6, { speedMultiplier: 1 }),
  ai.randomLook(7),
  ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
];

export const entity_ice_monster = entity("ice_monster", {
  health: 100,
  size: { width: 1.2, height: 2.9 },
  movement: 0.25,
  attackDamage: 15,
  followRange: 24,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  client: { geometry: "geometry.ice_monster", texture: "textures/entity/ice_monster" },
  actions: {
    idle: { behaviors: iceMonsterGoals },
    shoot: {
      behaviors: [
        ai.rangedAttack(0, { projectile: projectile_ice_block, interval: 20, distance: 24 }),
        ...iceMonsterGoals,
      ],
    },
  },
  on: {
    tick(self, current) {
      const target = self.attackTarget;
      if (!target?.isAlive) return "idle";
      const distance = lifecycle.distance(self.position, target.position);
      if (current === "shoot" && distance <= 4) return "idle";
      if (current === "idle" && distance >= 6) return "shoot";
    },
  },
  loot: entities.l_entities_ice_monster,
});

export const entity_ice_spirit = entity("ice_spirit", {
  health: 20,
  size: { width: 0.6, height: 0.6 },
  movement: 0.3,
  attackDamage: 6,
  followRange: 24,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  client: { geometry: "geometry.ice_spirit", texture: "textures/entity/ice_spirit" },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
    ai.meleeAttack(3, { speedMultiplier: 1.2, trackTarget: true }),
    ai.wander(6, { speedMultiplier: 1 }),
    ai.randomLook(7),
    ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
  ],
  loot: entities.l_entities_ice_spirit,
});

export const entity_ice_wizard = entity("ice_wizard", {
  health: 120,
  size: { width: 0.6, height: 1.9 },
  movement: 0.5,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [10, 10],
  client: { geometry: "geometry.ice_wizard", texture: "textures/entity/ice_wizard" },
  behaviors: [...wanderingCaster],
  loot: entities.l_entities_ice_wizard,
});

export const entity_ice_zombie = entity(refs.entity_ice_zombie, {
  health: 30,
  size: { width: 0.6, height: 1.8 },
  movement: 0.23,
  attackDamage: 3,
  followRange: 25,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "HUSK",
    texture: "dec:textures/entity/zombie/ice_zombie.png",
  },
  variants: [
    [
      {
        weight: 9500,
        movement: 0.23,
        scale: 1.0625,
      },
      {
        weight: 425,
        movement: 0.35,
        scale: 0.53125,
      },
      {
        weight: 75,
        movement: 0.35,
        scale: 0.53125,
      },
    ],
  ],
  experience: [7, 7],
  equipmentExperience: [1, 3],
  equipment: {
    table: entities.l_entities_zombie_equipment,
    drops: {
      mainhand: 0.0005,
      head: 0.0005,
      chest: 0.0005,
      legs: 0.0005,
      feet: 0.0005,
    },
  },
  spawnRanges: { health: [30, 38] },
  rideable: {
    passengers: riders.zombie,
    seat: [0, 1.1, -0.35],
    control: false,
  },
  behaviors: [...meleeHunter],
  loot: entities.l_entities_ice_zombie,
});

export const entity_polar_wolf = entity("polar_wolf", {
  health: 30,
  size: { width: 0.9, height: 1.2 },
  movement: 0.35,
  attackDamage: 7,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "WOLF", scale: 1.5, texture: "dec:textures/entity/wolf/polar_wolf.png" },
  variants: [
    [
      {
        weight: 9,
      },
      {
        weight: 1,
        scale: 0.7,
      },
    ],
  ],
  experience: [1, 3],
  rideable: {
    passengers: riders.zombie,
    seat: [0, 0.675, -0.1],
    control: false,
    taming: {
      item: "minecraft:bone",
      probability: 0.11,
      growthTicks: 1400 * 20,
      angerTicks: 25 * 20,
      seat: [0, 1, -0.2],
      health: 40,
      attackDamage: 6,
      tameTexture: "dec:textures/entity/wolf/polar_wolf_tame.png",
      angryTexture: "dec:textures/entity/wolf/angry_polar_wolf.png",
      saddledTexture: "dec:textures/entity/wolf/polar_wolf_saddled.png",
    },
  },
  behaviors: [
    ai.float(0),
    ai.retaliate(3),
    ai.nearestTarget(4, { targets: ["skeleton", "rabbit"], mustSee: true }),
    ai.leapAtTarget(5),
    ai.meleeAttack(6, { trackTarget: true }),
    ai.lookAtPlayer(7, { probability: 0.02 }),
    ai.wander(8, { speedMultiplier: 1 }),
  ],
});

export const entity_tnt_snow_man = entity("tnt_snow_man", {
  actions: {
    idle: {},
    armed: { duration: 30, movement: 0, behaviors: [ai.float(0)], next: "explode" },
    explode: { onEnter: explodeWithoutFire },
  },
  on: {
    tick(self, current) {
      if (current === "idle" && visibleTargetWithin(self, 2.5)) return "armed";
    },
  },
  health: 8,
  size: { width: 0.4, height: 1.8 },
  movement: 0.2,
  attackDamage: 4,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [5, 5],
  spawnRanges: { health: [8, 15] },
  client: { geometry: "geometry.snowgolem_have_block", texture: "textures/entity/tnt_snow_man" },
  behaviors: [
    ai.float(0),
    ai.nearestTarget(1, { targets: ["player"], mustSee: true }),
    ai.retaliate(2),
    ai.meleeAttack(4, { speedMultiplier: 1.25, trackTarget: true }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  loot: entities.l_entities_tnt_snow_man,
});
