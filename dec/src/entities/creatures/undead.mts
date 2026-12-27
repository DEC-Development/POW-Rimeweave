import * as riders from "../riders.mts";
import * as refs from "../references.mts";
import {
  projectile_concentrated_soul_bullet,
  projectile_energy_ball,
  projectile_iron_dart,
  projectile_poison_spit,
} from "../projectiles.mts";
import * as entities from "../../loot/entities.mts";
import { illusionZombieMount, meleeHunter, skeletonKnightMount, visibleTargetWithin } from "../behaviors.mts";
import { vec, type Entity, type EntityResources, type EntityType } from "@dec-development/rimeweave/runtime";
import * as summons from "../summons.mts";
import { ai, defineEntity } from "@dec-development/rimeweave/entity";

export const entity_blood_zombie = defineEntity({
  ...refs.entity_blood_zombie,
  health: 28,
  size: { width: 0.6, height: 1.6 },
  movement: 0.15,
  attackDamage: 2,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "HUSK",
    texture: "dec:textures/entity/zombie/blood_zombie.png",
  },
  spawnRanges: { health: [28, 50], movement: [0.15, 0.4] },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
    ai.leapAtTarget(4),
    ai.meleeAttack(5, { trackTarget: true }),
    ai.wander(6, { speedMultiplier: 1 }),
    ai.randomLook(7),
    ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
  ],
  loot: entities.l_entities_blood_zombie,
});

export const entity_illusion_zombie = defineEntity({
  ...refs.entity_illusion_zombie,
  health: 20,
  size: { width: 0.6, height: 1.9 },
  movement: 0.25,
  attackDamage: 3,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "HUSK",
    texture: "dec:textures/entity/zombie/illusion_zombie.png",
  },
  behaviors: [illusionZombieMount, ...meleeHunter],
});

export const entity_lurk_skeleton = defineEntity({
  ...refs.entity_lurk_skeleton,
  health: 60,
  size: { width: 0.6, height: 1.8 },
  movement: 0.2,
  attackDamage: 2,
  canClimb: true,
  knockbackResistance: 0.3,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SKELETON",
    texture: "dec:textures/entity/skeleton/lurk_skeleton.png",
  },
  experience: [7, 7],
  behaviors: [
    ai.float(0),
    ai.meleeAttack(4, { speedMultiplier: 1.1 }),
    ai.wander(9, { speedMultiplier: 0.5 }),
    ai.randomLook(11),
  ],
});

export const entity_lurk_zombie = defineEntity({
  ...refs.entity_lurk_zombie,
  health: 70,
  size: { width: 0.6, height: 1.9 },
  movement: 0.3,
  attackDamage: 5,
  canClimb: true,
  knockbackResistance: 0.5,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "HUSK",
    texture: "dec:textures/entity/zombie/lurk_zombie.png",
  },
  experience: [7, 7],
  behaviors: [
    ai.float(0),
    ai.meleeAttack(4, { speedMultiplier: 1.1 }),
    ai.wander(9, { speedMultiplier: 0.5 }),
    ai.randomLook(11),
  ],
  loot: entities.l_entities_lurk_zombie,
});

export const entity_mummy = defineEntity({
  ...refs.entity_mummy,
  health: 28,
  size: { width: 0.6, height: 1.9 },
  movement: 0.1,
  attackDamage: 4,
  followRange: 25,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "HUSK", texture: "dec:textures/entity/mummy.png" },
  variants: [
    [
      {
        weight: 9500,
        movement: 0.1,
        scale: 1.0625,
      },
      {
        weight: 425,
        movement: 0.16,
        scale: 0.53125,
      },
      {
        weight: 75,
        movement: 0.16,
        scale: 0.53125,
      },
    ],
  ],
  experience: [5, 5],
  equipmentExperience: [2, 4],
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
  spawnRanges: { health: [28, 40] },
  rideable: {
    passengers: riders.zombie,
    seat: [0, 1.1, -0.35],
    control: false,
  },
  behaviors: [...meleeHunter],
  loot: entities.l_entities_mummy,
});

export const entity_mummy_skeleton = defineEntity({
  ...refs.entity_mummy_skeleton,
  health: 18,
  size: { width: 0.6, height: 1.9 },
  movement: 0.23,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SKELETON",
    texture: "dec:textures/entity/skeleton/mummy_skeleton.png",
  },
  experience: [5, 5],
  equipmentExperience: [2, 4],
  equipment: {
    table: entities.l_entities_skeleton_gear,
    drops: {
      mainhand: 0.0005,
      head: 0.0005,
      chest: 0.0005,
      legs: 0.0005,
      feet: 0.0005,
    },
  },
  spawnRanges: { health: [18, 30] },
  behaviors: [
    ai.rangedAttack(0, {
      projectile: "minecraft:arrow",
      maxInterval: 60,
      interval: 20,
      distance: 30,
    }),
    ai.retaliate(1),
    ai.fleeSun(2, { speedMultiplier: 1 }),
    ai.nearestTarget(3, { targets: ["player"], mustSee: true }),
    ai.avoid(4, { targets: ["wolf"], distance: 6 }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  loot: entities.l_entities_mummy_skeleton,
});

export const entity_mushroom_zombie = defineEntity({
  ...refs.entity_mushroom_zombie,
  health: 18,
  size: { width: 0.6, height: 1.9 },
  movement: 0.23,
  attackDamage: 3,
  followRange: 25,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  variants: [
    [
      {
        weight: 70,
        movement: 0.23,
      },
      {
        weight: 25,
        movement: 0.35,
        scale: 0.5,
      },
      {
        weight: 5,
        movement: 0.35,
        scale: 0.5,
      },
    ],
  ],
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
  client: {
    geometry: "geometry.zombie.mushroom",
    texture: "textures/entity/zombie/mushroom_zombie",
  },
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

export const entity_mystical_skeleton = defineEntity({
  ...refs.entity_mystical_skeleton,
  health: 22,
  size: { width: 0.6, height: 1.9 },
  movement: 0.23,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "STRAY",
    texture: "dec:textures/entity/skeleton/mystical_skeleton_overlay.png",
  },
  experience: [5, 5],
  equipmentExperience: [2, 4],
  equipment: {
    table: entities.l_entities_skeleton_gear,
    drops: {
      mainhand: 0.0005,
      head: 0.0005,
      chest: 0.0005,
      legs: 0.0005,
      feet: 0.0005,
    },
  },
  spawnRanges: { health: [22, 30] },
  behaviors: [
    ai.rangedAttack(0, {
      projectile: "minecraft:arrow",
      maxInterval: 60,
      interval: 20,
      distance: 30,
    }),
    ai.retaliate(1),
    ai.fleeSun(2, { speedMultiplier: 1 }),
    ai.nearestTarget(3, { targets: ["player"], mustSee: true }),
    ai.avoid(4, { targets: ["wolf"], distance: 6 }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  loot: entities.l_entities_mystical_skeleton,
});

export const entity_radiate_skeleton = defineEntity({
  ...refs.entity_radiate_skeleton,
  health: 28,
  size: { width: 0.6, height: 1.8 },
  movement: 0.2,
  attackDamage: 2,
  followRange: 25,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SKELETON",
    texture: "dec:textures/entity/skeleton/radiate_skeleton.png",
  },
  variants: [
    [
      {
        weight: 70,
        movement: 0.2,
        health: [28, 35],
      },
      {
        weight: 25,
        movement: 0.23,
        scale: 0.5,
        health: [20, 25],
      },
      {
        weight: 5,
        movement: 0.23,
        scale: 0.5,
        health: [20, 25],
      },
    ],
  ],
  experience: [5, 5],
  equipmentExperience: [1, 3],
  spawnRanges: { health: [28, 35] },
  damageResistance: {
    fire: 1,
  },
  rideable: {
    passengers: riders.skeleton,
    seat: [0, 1.1, -0.35],
    control: false,
  },
  behaviors: [...meleeHunter],
  loot: entities.l_entities_radiate_skeleton,
});

function summonShadowPuppets(self: Entity, scope: EntityResources, type: EntityType) {
  let ticks = 0;
  scope.interval(() => {
    if (!self.attackTarget?.isAlive) {
      ticks = 0;
      return;
    }
    if (++ticks < 140) return;
    ticks = 0;
    const puppet = self.dimension.spawnEntity(type, self.position, self);
    // 僵尸傀儡自带引信，骷髅傀儡的十秒寿命由召唤事件赋予。
    if (type === refs.entity_shadow_skeleton_puppet) {
      puppet.run(async actor => {
        await actor.waitTicks(200);
        if (actor.isAlive) actor.remove();
      });
    }
  }, 1);
}

export const entity_shadow_skeleton = defineEntity({
  ...refs.entity_shadow_skeleton,
  on: {
    load(self, scope) {
      summonShadowPuppets(self, scope, refs.entity_shadow_skeleton_puppet);
    },
  },
  health: 22,
  size: { width: 0.6, height: 1.9 },
  movement: 1.8,
  followRange: 64,
  gravity: false,
  canClimb: false,
  spawnable: true,
  navigation: "fly",
  appearance: {
    model: "layer",
    layer: "SKELETON",
    texture: "dec:textures/entity/skeleton/shadow_skeleton.png",
  },
  experience: [10, 10],
  equipmentExperience: [4, 9],
  spawnRanges: { health: [22, 30] },
  behaviors: [
    ai.lookAtPlayer(0, { distance: 64 }),
    ai.nearestTarget(1, { targets: ["player", "villager"], mustSee: true }),
    ai.retaliate(2),
    ai.randomLook(6),
  ],
  loot: entities.l_entities_shadow_skeleton,
});

export const entity_shadow_zombie = defineEntity({
  ...refs.entity_shadow_zombie,
  on: {
    load(self, scope) {
      summonShadowPuppets(self, scope, refs.entity_shadow_zombie_puppet);
    },
  },
  health: 48,
  size: { width: 0.6, height: 1.9 },
  movement: 0.3,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "HUSK",
    texture: "dec:textures/entity/zombie/shadow_zombie.png",
  },
  spawnRanges: { health: [48, 55] },
  behaviors: [
    ai.nearestTarget(0, { targets: ["player", "villager"], mustSee: true }),
    ai.retaliate(1),
    ai.avoid(4, { targets: ["player", "villager"], distance: 64 }),
    ai.wander(6, { speedMultiplier: 1 }),
    ai.randomLook(7),
    ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
  ],
  loot: entities.l_entities_shadow_zombie,
});

export const entity_skeleton_assassin = defineEntity({
  ...refs.entity_skeleton_assassin,
  health: 38,
  size: { width: 0.6, height: 1.9 },
  movement: 0.35,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "STRAY",
    texture: "dec:textures/entity/skeleton/skeleton_assassin.png",
  },
  variants: [
    [
      {
        weight: 70,
        movement: 0.35,
        health: [38, 45],
      },
      {
        weight: 25,
        movement: 0.4,
        scale: 0.5,
        health: [28, 35],
      },
      {
        weight: 5,
        movement: 0.4,
        scale: 0.5,
        health: [28, 35],
      },
      {
        weight: 70,
        movement: 0.35,
        health: [38, 45],
      },
      {
        weight: 25,
        movement: 0.4,
        scale: 0.5,
        health: [28, 35],
      },
      {
        weight: 5,
        movement: 0.4,
        scale: 0.5,
        health: [28, 35],
      },
    ],
  ],
  experience: [5, 5],
  equipmentExperience: [1, 3],
  equipment: {
    table: entities.l_entities_skeleton_assassin_iron_dart_gear,
    drops: {
      mainhand: 0.1,
      head: 0.0005,
      chest: 0.0005,
      legs: 0.0005,
      feet: 0.0005,
    },
  },
  spawnRanges: { health: [38, 45] },
  rideable: {
    passengers: riders.skeleton,
    seat: [0, 1.6, -0.35],
    control: false,
  },
  behaviors: [
    ai.rangedAttack(0, {
      projectile: projectile_iron_dart,
      maxInterval: 60,
      interval: 20,
      distance: 63,
    }),
    ai.retaliate(1),
    ai.fleeSun(2, { speedMultiplier: 1 }),
    ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: true }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 64 }),
  ],
  loot: entities.l_entities_skeleton_assassin_iron_dart_,
});

const skeletonKnightGoals = [
  ai.float(0),
  skeletonKnightMount,
  ai.retaliate(2),
  ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: true }),
  ai.wander(5, { speedMultiplier: 1 }),
  ai.randomLook(6),
  ai.lookAtPlayer(7, { distance: 8 }),
];

export const entity_skeleton_knight = defineEntity({
  ...refs.entity_skeleton_knight,
  health: 22,
  size: { width: 0.6, height: 1.9 },
  movement: 0.27,
  attackDamage: 5,
  followRange: 32,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SKELETON",
    texture: "dec:textures/entity/skeleton/skeleton_knight.png",
  },
  experience: [10, 10],
  equipment: {
    table: entities.l_entities_skeleton_gear,
    drops: {
      mainhand: 0.0005,
      head: 0.0005,
      chest: 0.0005,
      legs: 0.0005,
      feet: 0.0005,
    },
  },
  spawnRanges: { health: [22, 30] },
  actions: {
    idle: {
      behaviors: [
        ...skeletonKnightGoals,
        ai.rangedAttack(4, { projectile: "minecraft:arrow", interval: 20, maxInterval: 60, distance: 32 }),
      ],
    },
    melee: {
      behaviors: [
        ...skeletonKnightGoals,
        ai.meleeAttack(4, { speedMultiplier: 1.25, trackTarget: true }),
      ],
    },
  },
  on: {
    tick(self, current) {
      if (current === "idle" && visibleTargetWithin(self, 4)) return "melee";
      if (current === "melee" && !visibleTargetWithin(self, 5)) return "idle";
    },
  },
});

export const entity_skeleton_warrior = defineEntity({
  ...refs.entity_skeleton_warrior,
  health: 22,
  size: { width: 0.6, height: 1.9 },
  movement: 0.25,
  attackDamage: 2,
  followRange: 25,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SKELETON",
    texture: "dec:textures/entity/skeleton/skeleton_warrior.png",
  },
  experience: [12, 12],
  equipmentExperience: [1, 3],
  equipment: {
    table: entities.l_entities_skeleton_warrior_gear,
    drops: {
      mainhand: 0.07,
      head: 0.0005,
      chest: 0.0005,
      legs: 0.0005,
      feet: 0.0005,
    },
  },
  spawnRanges: { health: [22, 30] },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: false }),
    ai.meleeAttack(3, { speedMultiplier: 1, trackTarget: false }),
    ai.wander(6, { speedMultiplier: 1 }),
    ai.randomLook(7),
    ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
  ],
});

export const entity_skeleton_wizard = defineEntity({
  ...refs.entity_skeleton_wizard,
  health: 22,
  size: { width: 0.6, height: 1.9 },
  movement: 0.25,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SKELETON",
    texture: "dec:textures/entity/skeleton/skeleton_wizard.png",
  },
  experience: [5, 5],
  equipmentExperience: [1, 3],
  equipment: {
    table: entities.l_entities_skeleton_wizard_gear,
    drops: {
      mainhand: 0.05,
      head: 0.0005,
      chest: 0.0005,
      legs: 0.0005,
      feet: 0.0005,
    },
  },
  spawnRanges: { health: [22, 30] },
  behaviors: [
    ai.rangedAttack(0, {
      projectile: projectile_energy_ball,
      maxInterval: 20,
      interval: 20,
      distance: 32,
    }),
    ai.retaliate(1),
    ai.fleeSun(2, { speedMultiplier: 1 }),
    ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: true }),
    ai.avoid(4, { targets: ["wolf"], distance: 6 }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  loot: entities.l_entities_skeleton_wizard,
});

export const entity_soul_skeleton = defineEntity({
  ...refs.entity_soul_skeleton,
  health: 22,
  size: { width: 0.6, height: 1.9 },
  movement: 0.25,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SKELETON",
    texture: "dec:textures/entity/skeleton/soul_skeleton.png",
  },
  experience: [5, 5],
  equipmentExperience: [1, 3],
  equipment: {
    table: entities.l_entities_soul_skeleton_gear,
    drops: {
      mainhand: 0.03,
    },
  },
  spawnRanges: { health: [22, 30] },
  behaviors: [
    ai.rangedAttack(0, {
      projectile: projectile_concentrated_soul_bullet,
      maxInterval: 60,
      interval: 40,
      distance: 32,
    }),
    ai.retaliate(1),
    ai.fleeSun(2, { speedMultiplier: 1 }),
    ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: true }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
});

export const entity_soul_zombie = defineEntity({
  ...refs.entity_soul_zombie,
  health: 18,
  size: { width: 0.6, height: 1.8 },
  movement: 0.25,
  attackDamage: 5,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 0,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "HUSK",
    texture: "dec:textures/entity/zombie/soul_zombie.png",
  },
  spawnRanges: { health: [18, 30] },
  behaviors: [
    ai.float(0),
    ai.meleeAttack(1, { speedMultiplier: 1.1, trackTarget: true }),
    ai.retaliate(2),
    ai.nearestTarget(3, { targets: ["villager", "player"], mustSee: true }),
    ai.wander(4, { speedMultiplier: 0.6 }),
    ai.randomLook(5),
  ],
});

const swampDrownedGoals = [
  ai.retaliate(1),
  ai.fleeSun(2, { speedMultiplier: 1 }),
  ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: true }),
  ai.wander(7, { speedMultiplier: 1 }),
  ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
  ai.randomLook(9),
];

export const entity_swamp_drowned = defineEntity({
  ...refs.entity_swamp_drowned,
  health: 18,
  size: { width: 0.6, height: 1.9 },
  movement: 0.2,
  attackDamage: 4,
  followRange: 12,
  canClimb: true,
  spawnable: true,
  navigation: "amphibious",
  appearance: {
    model: "layer",
    layer: "DROWNED",
    texture: "dec:textures/entity/zombie/swamp_drowned.png",
  },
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
  actions: {
    idle: {
      behaviors: [
        ...swampDrownedGoals,
        ai.meleeAttack(3, { speedMultiplier: 1, trackTarget: false }),
      ],
    },
    ranged: {
      behaviors: [
        ...swampDrownedGoals,
        ai.rangedAttack(3, { projectile: projectile_poison_spit, interval: 40, maxInterval: 40, distance: 8 }),
      ],
    },
  },
  on: {
    load(self) {
      // 出生时等权选择纯近战或可切换远近战，重新加载时保持原分支。
      if (self.data.get("dec_can_spit") !== undefined) return;
      const canSpit = Math.random() < 0.5;
      self.data.set("dec_can_spit", canSpit);
      if (canSpit) self.actions.start("ranged", { interrupt: true });
    },
    tick(self, current) {
      const target = self.attackTarget;
      if (!target?.isAlive || !self.data.get("dec_can_spit")) return;
      const distance = vec.distance(self.position, target.position);
      if (current === "ranged" && distance <= 3) return "idle";
      if (current === "idle" && distance >= 5) return "ranged";
    },
    hit(self) {
      const target = self.attackTarget;
      if (target?.isAlive) target.addEffect("minecraft:poison", { duration: 200 });
    },
  },
});

export const entity_zombie_fish = defineEntity({
  ...refs.entity_zombie_fish,
  health: 6,
  size: { width: 0.5, height: 0.5 },
  movement: 0.12,
  gravity: true,
  canClimb: false,
  spawnable: true,
  navigation: "swim",
  appearance: {
    model: "layer",
    layer: "SALMON",
    texture: "dec:textures/entity/fish/zombie_fish.png",
  },
  variants: [
    [
      {
        weight: 30,
        scale: 0.5,
        health: [6, 6],
      },
      {
        weight: 50,
        scale: 1,
        health: [6, 6],
      },
      {
        weight: 15,
        scale: 1.5,
        health: [6, 6],
      },
    ],
  ],
  experience: [1, 3],
  behaviors: [
    ai.avoid(1, { targets: ["player"], distance: 3 }),
    ai.wander(3, { speedMultiplier: 1 }),
  ],
  loot: entities.l_entities_zombie_fish_normal,
});

export const entity_zombie_summoner = defineEntity({
  ...refs.entity_zombie_summoner,
  health: 18,
  size: { width: 0.6, height: 1.9 },
  movement: 0.2,
  followRange: 32,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "HUSK",
    texture: "dec:textures/entity/zombie/zombie_summoner.png",
  },
  experience: [10, 10],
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
  on: { load: summons.load, tick: summons.zombieSummoner, unload: summons.unload },
  behaviors: [
    ai.float(0),
    ai.retaliate(2),
    ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: true }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  loot: entities.l_entities_zombie,
});

export const entity_zombie_warrior = defineEntity({
  ...refs.entity_zombie_warrior,
  health: 18,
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
    texture: "dec:textures/entity/zombie/zombie_warrior.png",
  },
  equipment: {
    table: entities.l_entities_zombie_warrior_gear,
    drops: {
      mainhand: 0.02,
      head: 0.0005,
      chest: 0.0005,
      legs: 0.0005,
      feet: 0.0005,
    },
  },
  spawnRanges: { health: [18, 30] },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
    ai.meleeAttack(5, { trackTarget: true }),
    ai.wander(6, { speedMultiplier: 1 }),
    ai.randomLook(7),
    ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
  ],
  loot: entities.l_entities_zombie,
});
