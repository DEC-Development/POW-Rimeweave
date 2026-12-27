import * as refs from "../references.mts";
import * as riders from "../riders.mts";
import * as entities from "../../loot/entities.mts";
import { golemPursuit, otherMobFamilies, visibleTargetWithin } from "../behaviors.mts";
import { ai, defineEntity } from "@dec-development/rimeweave/entity";
import * as lifecycle from "../lifecycle.mts";

export const entity_bomber = defineEntity({
  id: "bomber",
  health: 18,
  size: { width: 0.6, height: 1.9 },
  movement: 0.25,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "ZOMBIE", texture: "dec:textures/entity/bomber.png" },
  experience: [5, 5],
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
  spawnRanges: { health: [18, 30] },
  damageResistance: {
    fire: 1,
  },
  behaviors: [
    ai.rangedAttack(0, {
      projectile: "minecraft:fireball",
      maxInterval: 100,
      interval: 100,
      distance: 64,
    }),
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: otherMobFamilies, mustSee: false }),
    ai.wander(6, { speedMultiplier: 1 }),
    ai.lookAtPlayer(7, { distance: 8 }),
    ai.randomLook(8),
  ],
  loot: entities.l_entities_bomber,
});

const chestMonsterGoals = [
  ai.float(0),
  ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
];

export const entity_chest_monster = defineEntity({
  id: "chest_monster",
  health: 30,
  size: { width: 1, height: 1 },
  movement: 0.4,
  attackDamage: 7,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  spawnRanges: { health: [30, 50] },
  client: { geometry: "geometry.chester", texture: "textures/entity/chest_monster" },
  actions: {
    idle: { behaviors: chestMonsterGoals },
    angry: {
      behaviors: [
        ...chestMonsterGoals,
        ai.meleeAttack(4, { speedMultiplier: 1, trackTarget: true }),
      ],
    },
  },
  on: {
    hurt: "angry",
    tick(self, current) {
      if (current === "idle" && visibleTargetWithin(self, 0.4)) return "angry";
      if (current === "angry" && !visibleTargetWithin(self, 13)) return "idle";
    },
  },
});

export const entity_chester = defineEntity({
  id: "chester",
  health: 20,
  size: { width: 0.56, height: 0.56 },
  movement: 0.3,
  attackDamage: 3,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  client: { geometry: "geometry.chester", texture: "textures/entity/chester" },
  behaviors: [ai.float(0)],
});

export const entity_gargoyle = defineEntity({
  id: "gargoyle",
  on: {
    load(self, scope) {
      lifecycle.dive(self, scope, 2, 40, 40);
    },
  },
  health: 23,
  size: { width: 1, height: 1.8 },
  movement: 2,
  attackDamage: 2,
  followRange: 64,
  gravity: false,
  canClimb: false,
  spawnable: true,
  navigation: "fly",
  appearance: { model: "layer", layer: "BAT", texture: "dec:textures/entity/gargoyle.png" },
  experience: [10, 10],
  behaviors: [ai.nearestTarget(1, { targets: ["player", "villager"], mustSee: false })],
  loot: entities.l_entities_gargoyle,
});

export const entity_mushroom_monster = defineEntity({
  id: "mushroom_monster",
  health: 2,
  size: { width: 0.2, height: 0.2 },
  movement: 0.25,
  attackDamage: 1,
  followRange: 25,
  gravity: true,
  canClimb: false,
  spawnable: true,
  navigation: "amphibious",
  appearance: { model: "geometry" },
  variants: [
    [
      {
        weight: 90,
        scale: 1,
        health: [2, 2],
        damage: 1,
      },
      {
        weight: 50,
        scale: 1.5,
        health: [5, 5],
        damage: 3,
      },
      {
        weight: 10,
        scale: 2,
        health: [7, 7],
        damage: 4,
      },
      {
        weight: 1,
        scale: 2.5,
        health: [10, 10],
        damage: 7,
      },
    ],
  ],
  experience: [5, 5],
  client: { geometry: "geometry.mushroom_monster", texture: "textures/entity/mushroom_monster" },
  behaviors: [
    ai.meleeAttack(2, { speedMultiplier: 1, trackTarget: false }),
    ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: true }),
  ],
});

export const entity_pumpkin_slime = defineEntity({
  id: "pumpkin_slime",
  health: 20,
  size: { width: 0.5, height: 0.5 },
  movement: 0.3,
  attackDamage: 6,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  spawnRanges: { health: [20, 30] },
  client: { geometry: "geometry.block", texture: "textures/entity/pumpkin_slime" },
  behaviors: [
    ai.float(1),
    ai.nearestTarget(2, { targets: ["player"], mustSee: true }),
    ai.meleeAttack(3, { speedMultiplier: 1, trackTarget: false }),
  ],
});

export const entity_radiate_creeper = defineEntity({
  id: "radiate_creeper",
  actions: {
    idle: {},
    armed: { duration: 20, movement: 0, behaviors: [ai.float(0)], next: "explode" },
    explode: {
      onEnter(self) {
        self.explode({ power: 3, fire: true, mobGriefing: true });
        if (self.isAlive) self.remove();
      },
    },
  },
  on: {
    tick(self, current) {
      const target = self.attackTarget;
      if (current === "idle" && target?.isAlive && lifecycle.distance(self.position, target.position) <= 1)
        return "armed";
    },
  },
  health: 20,
  size: { width: 0.6, height: 1.8 },
  movement: 0.2,
  attackDamage: 3,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "CREEPER",
    texture: "dec:textures/entity/creeper/radiate_creeper.png",
  },
  experience: [10, 10],
  spawnRanges: { health: [20, 30] },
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
  loot: entities.l_entities_radiate_creeper,
});

const radiateEndermanGoals = [
  ai.float(0),
  ai.retaliate(3),
  ai.wander(7, { speedMultiplier: 1 }),
  ai.randomLook(8),
  ai.lookAtPlayer(9, { distance: 8, probability: 1 }),
];

export const entity_radiate_enderman = defineEntity({
  id: "radiate_enderman",
  health: 40,
  size: { width: 0.6, height: 2.9 },
  movement: 0.32,
  attackDamage: 7,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "ENDERMAN",
    texture: "dec:textures/entity/enderman/radiate_enderman.png",
  },
  experience: [7, 7],
  spawnRanges: { health: [40, 50] },
  actions: {
    idle: { behaviors: radiateEndermanGoals },
    angry: {
      movement: 0.47,
      duration: 900,
      behaviors: [
        ...radiateEndermanGoals,
        ai.meleeAttack(2, { speedMultiplier: 1, trackTarget: true }),
      ],
    },
  },
  on: {
    load(self, scope) {
      let hadTarget = false;
      scope.interval(() => {
        const hasTarget = !!self.attackTarget?.isAlive;
        if (hasTarget && !hadTarget && self.state === "idle") self.actions.start("angry");
        hadTarget = hasTarget;
      }, 1);
    },
  },
  loot: entities.l_entities_radiate_enderman,
});

export const entity_stone_golem = defineEntity({
  id: "stone_golem",
  health: 60,
  size: { width: 1.4, height: 2.9 },
  movement: 0.28,
  attackDamage: 3,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [20, 20],
  spawnRanges: { health: [60, 70], attackDamage: [3, 6] },
  client: { geometry: "geometry.irongolem", texture: "textures/entity/stone_golem" },
  behaviors: [...golemPursuit],
  loot: entities.l_entities_stone_golem,
});

export const entity_tnt_creeper = defineEntity({
  id: "tnt_creeper",
  health: 28,
  size: { width: 0.6, height: 1.8 },
  movement: 0.5,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "CREEPER",
    texture: "dec:textures/entity/creeper/tnt_creeper.png",
  },
  experience: [10, 10],
  spawnRanges: { health: [28, 35] },
  damageResistance: {
    fire: 1,
  },
  behaviors: [
    ai.float(0),
    ai.rangedAttack(1, {
      projectile: "minecraft:tnt",
      maxInterval: 60,
      interval: 40,
      distance: 15,
    }),
    ai.retaliate(2),
    ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: true }),
    ai.avoid(5, { targets: ["player"], distance: 8, walkSpeed: 0.6, sprintSpeed: 1 }),
    ai.wander(8, { speedMultiplier: 0.6 }),
    ai.lookAtPlayer(9, { distance: 3, probability: 1 }),
  ],
  loot: entities.l_entities_tnt_creeper,
});

export const entity_watcher = defineEntity({
  ...refs.entity_watcher,
  health: 40,
  size: { width: 0.6, height: 1.9 },
  movement: 0.23,
  attackDamage: 3,
  followRange: 25,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "ZOMBIE",
    texture: "dec:textures/entity/zombie/watcher.png",
  },
  variants: [
    [
      {
        weight: 70,
        movement: 0.23,
        health: [40, 50],
      },
      {
        weight: 25,
        movement: 0.35,
        scale: 0.5,
        health: [40, 50],
      },
      {
        weight: 60,
        movement: 0.23,
        health: [60, 70],
      },
      {
        weight: 10,
        movement: 0.35,
        scale: 0.5,
        health: [60, 70],
      },
    ],
  ],
  experience: [5, 5],
  equipmentExperience: [1, 3],
  equipment: {
    table: entities.l_entities_watcher_attack_equipment,
    drops: {
      mainhand: 0.0005,
      head: 0.0005,
      chest: 0.0005,
      legs: 0.0005,
      feet: 0.0005,
    },
  },
  spawnRanges: { health: [40, 50] },
  rideable: {
    passengers: riders.zombie,
    seat: [0, 1.1, -0.35],
    control: false,
  },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
    ai.meleeAttack(3),
    ai.wander(7, { speedMultiplier: 1 }),
    ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
    ai.randomLook(9),
  ],
  loot: entities.l_entities_zombie,
});
