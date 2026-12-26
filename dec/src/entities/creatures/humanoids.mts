import {
  projectile_bullet_by_flintlock_pro,
  projectile_bullet_by_short_flintlock,
  projectile_golden_energy_ball,
  projectile_wave_energy,
} from "../projectiles.mts";
import * as entities from "../../loot/entities.mts";
import * as summons from "../summons.mts";
import { ai, defineEntity } from "@dec-development/rimeweave/entity";

export const entity_archer = defineEntity({
  id: "archer",
  health: 24,
  size: { width: 0.6, height: 1.9 },
  movement: 0.35,
  followRange: 64,
  canClimb: false,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "PILLAGER", texture: "dec:textures/entity/archer.png" },
  experience: [5, 5],
  equipment: {
    table: entities.l_entities_archer_gear,
    drops: {},
  },
  behaviors: [
    ai.float(0),
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["monster"], mustSee: true }),
    ai.rangedAttack(4, {
      projectile: "minecraft:arrow",
      maxInterval: 20,
      interval: 20,
      distance: 16,
    }),
    ai.wander(7, { speedMultiplier: 1 }),
    ai.randomLook(8),
    ai.lookAtPlayer(9, { distance: 8 }),
  ],
});

export const entity_carnager = defineEntity({
  id: "carnager",
  health: 25,
  size: { width: 0.6, height: 1.9 },
  movement: 0.29,
  attackDamage: 2,
  followRange: 64,
  canClimb: false,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "VINDICATOR",
    texture: "dec:textures/entity/illager/carnager.png",
  },
  equipment: {
    table: entities.l_entities_carnager_gear,
    drops: {},
  },
  spawnRanges: { health: [25, 35] },
  behaviors: [
    ai.float(0),
    ai.nearestTarget(1, { targets: ["player", "villager"], mustSee: true }),
    ai.retaliate(2),
    ai.meleeAttack(3, { speedMultiplier: 1, trackTarget: false }),
    ai.wander(9, { speedMultiplier: 1 }),
    ai.lookAtPlayer(10, { distance: 8, probability: 0.02 }),
  ],
  loot: entities.l_entities_carnager,
});

export const entity_doctor = defineEntity({
  id: "doctor",
  health: 20,
  size: { width: 0.6, height: 1.9 },
  movement: 0.5,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "VILLAGER", texture: "dec:textures/entity/doctor.png" },
  behaviors: [
    ai.float(0),
    ai.avoid(5, { targets: ["monster"], distance: 16 }),
    ai.wander(8, { speedMultiplier: 0.6 }),
    ai.lookAtPlayer(9, { distance: 3, probability: 1 }),
  ],
});

export const entity_goblin = defineEntity({
  id: "goblin",
  health: 18,
  size: { width: 0.8, height: 1.3 },
  movement: 0.35,
  attackDamage: 2,
  followRange: 12,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [12, 12],
  equipmentExperience: [1, 3],
  equipment: {
    table: entities.l_entities_goblin_gear,
    drops: {},
  },
  spawnRanges: { health: [18, 30] },
  client: { geometry: "geometry.goblin", texture: "textures/entity/goblin" },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["monster"], mustSee: true }),
    ai.meleeAttack(3),
    ai.wander(7, { speedMultiplier: 1 }),
    ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
    ai.randomLook(9),
  ],
  loot: entities.l_entities_goblin,
});

export const entity_goblin_sniper = defineEntity({
  id: "goblin_sniper",
  health: 12,
  size: { width: 0.8, height: 1.3 },
  movement: 0.2,
  attackDamage: 3,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [40, 40],
  equipmentExperience: [1, 3],
  equipment: {
    table: entities.l_entities_goblin_sniper_gear,
    drops: {},
  },
  spawnRanges: { health: [12, 20] },
  client: { geometry: "geometry.goblin_wizard", texture: "textures/entity/goblin_sniper" },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["monster"], mustSee: true }),
    ai.rangedAttack(4, {
      projectile: projectile_bullet_by_flintlock_pro,
      maxInterval: 60,
      interval: 40,
      distance: 64,
    }),
    ai.wander(7, { speedMultiplier: 1 }),
    ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
    ai.randomLook(9),
  ],
  loot: entities.l_entities_goblin_sniper,
});

export const entity_goblin_wizard = defineEntity({
  id: "goblin_wizard",
  health: 12,
  size: { width: 0.8, height: 1.3 },
  movement: 0.25,
  attackDamage: 3,
  followRange: 12,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [12, 12],
  equipmentExperience: [1, 3],
  equipment: {
    table: entities.l_entities_goblin_wizard_gear,
    drops: {},
  },
  spawnRanges: { health: [12, 20] },
  client: { geometry: "geometry.goblin_wizard", texture: "textures/entity/goblin_wizard" },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["monster"], mustSee: true }),
    ai.rangedAttack(4, {
      projectile: projectile_golden_energy_ball,
      burstShots: 5,
      burstInterval: 14,
      maxInterval: 60,
      interval: 20,
      distance: 16,
    }),
    ai.wander(7, { speedMultiplier: 1 }),
    ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
    ai.randomLook(9),
  ],
  loot: entities.l_entities_goblin_wizard,
});

export const entity_illusioner = defineEntity({
  id: "illusioner",
  health: 32,
  size: { width: 0.6, height: 1.9 },
  movement: 0.5,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [10, 10],
  equipment: {
    table: entities.l_entities_illusioner_gear,
    drops: {},
  },
  on: { load: summons.load, tick: summons.illusioner, unload: summons.unload },
  client: { geometry: "geometry.illusioner", texture: "textures/entity/illager/illusioner" },
  behaviors: [
    ai.float(0),
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: false }),
    ai.rangedAttack(3, {
      projectile: "minecraft:arrow",
      maxInterval: 60,
      interval: 20,
      distance: 15,
    }),
    ai.avoid(5, { targets: ["player"], distance: 8 }),
    ai.wander(8, { speedMultiplier: 0.6 }),
    ai.lookAtPlayer(9, { distance: 3, probability: 1 }),
  ],
});

export const entity_murloc = defineEntity({
  id: "murloc",
  health: 8,
  size: { width: 0.6, height: 1.9 },
  movement: 0.12,
  attackDamage: 5,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "amphibious",
  appearance: { model: "geometry" },
  variants: [
    [
      {
        weight: 70,
        movement: 0.12,
      },
      {
        weight: 25,
        movement: 0.18,
        scale: 0.5,
      },
    ],
  ],
  experience: [10, 10],
  spawnRanges: { health: [8, 11] },
  client: { geometry: "geometry.murloc", texture: "textures/entity/murloc" },
  behaviors: [
    ai.nearestTarget(1, { targets: ["player"], mustSee: true }),
    ai.wander(7, { speedMultiplier: 1, interval: 80 }),
    ai.lookAtPlayer(8, { distance: 12, probability: 0.01 }),
    ai.randomLook(9),
  ],
  loot: entities.l_entities_murloc,
});

export const entity_murloc_wizard = defineEntity({
  id: "murloc_wizard",
  health: 8,
  size: { width: 0.6, height: 1.9 },
  movement: 0.12,
  attackDamage: 5,
  followRange: 16,
  canClimb: true,
  spawnable: true,
  navigation: "amphibious",
  appearance: { model: "geometry" },
  variants: [
    [
      {
        weight: 70,
        movement: 0.12,
      },
      {
        weight: 25,
        movement: 0.18,
        scale: 0.5,
      },
    ],
  ],
  experience: [10, 10],
  spawnRanges: { health: [8, 11] },
  client: { geometry: "geometry.murloc", texture: "textures/entity/murloc_wizard" },
  behaviors: [
    ai.nearestTarget(1, { targets: ["player"], mustSee: true }),
    ai.rangedAttack(3, {
      projectile: projectile_wave_energy,
      maxInterval: 80,
      interval: 80,
      distance: 4,
    }),
    ai.wander(7, { speedMultiplier: 1, interval: 80 }),
    ai.lookAtPlayer(8, { distance: 12, probability: 0.01 }),
    ai.randomLook(9),
  ],
  loot: entities.l_entities_murloc,
});

export const entity_pirate = defineEntity({
  id: "pirate",
  health: 28,
  size: { width: 0.6, height: 1.9 },
  movement: 0.37,
  followRange: 32,
  canClimb: false,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "PILLAGER", texture: "dec:textures/entity/pirate.png" },
  experience: [5, 5],
  equipment: {
    table: entities.l_entities_pirate_ranged_gear,
    drops: {},
  },
  behaviors: [
    ai.float(0),
    ai.rangedAttack(1, {
      projectile: projectile_bullet_by_short_flintlock,
      maxInterval: 60,
      interval: 20,
      distance: 32,
    }),
    ai.retaliate(2),
    ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: true }),
    ai.wander(8, { speedMultiplier: 1 }),
    ai.lookAtPlayer(9, { distance: 32 }),
    ai.randomLook(10),
  ],
  loot: entities.l_entities_pirate,
});

export const entity_rumorer = defineEntity({
  id: "rumorer",
  health: 28,
  size: { width: 0.7, height: 1.2 },
  movement: 0.31,
  attackDamage: 7,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 0.6,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "COW", texture: "dec:textures/entity/rumorer.png" },
  spawnRanges: { health: [28, 40] },
  behaviors: [
    ai.float(0),
    ai.meleeAttack(1, { speedMultiplier: 1.1, trackTarget: true }),
    ai.retaliate(2),
    ai.nearestTarget(3, { targets: ["villager", "player"], mustSee: true }),
    ai.wander(4, { speedMultiplier: 0.6 }),
    ai.randomLook(5),
  ],
  loot: entities.l_entities_rumorer,
});

export const entity_soldier = defineEntity({
  id: "soldier",
  health: 18,
  size: { width: 0.6, height: 1.9 },
  movement: 0.3,
  attackDamage: 2,
  followRange: 64,
  canClimb: false,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "VINDICATOR", texture: "dec:textures/entity/soldier.png" },
  experience: [5, 5],
  equipment: {
    table: entities.l_entities_soldier_gear,
    drops: {
      mainhand: 0.06,
    },
  },
  spawnRanges: { health: [18, 30] },
  behaviors: [
    ai.float(0),
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["monster"], mustSee: true }),
    ai.meleeAttack(3, { speedMultiplier: 1.2, trackTarget: false }),
    ai.wander(9, { speedMultiplier: 1 }),
    ai.lookAtPlayer(10, { distance: 8, probability: 0.02 }),
  ],
});
