import * as riders from "../riders.mts";
import * as refs from "../references.mts";
import { l_empty } from "../../loot/empty.mts";
import * as entities from "../../loot/entities.mts";
import { meleeHunter } from "../behaviors.mts";
import { ai, entity } from "@dec-development/rimeweave/entity";
import * as lifecycle from "../lifecycle.mts";

export const entity_angry_chicken = entity(refs.entity_angry_chicken, {
  health: 4,
  size: { width: 0.6, height: 0.8 },
  movement: 0.4,
  attackDamage: 2,
  followRange: 20,
  canClimb: true,
  spawnable: false,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "CHICKEN",
    animation: "native",
    texture: "dec:textures/entity/angry_chicken.png",
  },
  behaviors: [
    ai.float(0),
    ai.panic(1, { speedMultiplier: 1.5 }),
    ai.nearestTarget(2, { targets: ["monster"] }),
    ai.meleeAttack(3, { speedMultiplier: 1, trackTarget: true }),
    ai.wander(6, { speedMultiplier: 1 }),
    ai.lookAtPlayer(7, { distance: 6, probability: 0.02 }),
    ai.randomLook(8),
  ],
});

export const entity_brown_bear = entity("brown_bear", {
  health: 30,
  size: { width: 1.3, height: 1.4 },
  movement: 0.28,
  followRange: 32,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "POLAR_BEAR",
    scale: 1.2,
    texture: "dec:textures/entity/brown_bear/brown_bear.png",
  },
  variants: [
    [
      {
        weight: 9,
      },
      {
        weight: 1,
        scale: 0.5,
        damage: 8,
      },
    ],
  ],
  experience: [1, 3],
  spawnRanges: { health: [30, 40] },
  rideable: {
    passengers: riders.zombie,
    seat: [0, 1.4, 0],
    control: false,
    taming: {
      item: "minecraft:salmon",
      probability: 0.08,
      babyOnly: true,
      growthTicks: 1200 * 20,
      growthFoods: { "minecraft:cod": 0.05, "minecraft:salmon": 0.07 },
      seat: [0, 1.3, -0.2],
      bareback: true,
      health: 50,
      movement: 0.15,
      saddledTexture: "dec:textures/entity/brown_bear/brown_bear_saddle.png",
    },
  },
  behaviors: [
    ai.float(0),
    ai.retaliate(1),
    ai.wander(5),
    ai.lookAtPlayer(6, { probability: 0.02 }),
    ai.randomLook(7),
  ],
  loot: entities.l_entities_brown_bear,
});

export const entity_clam = entity("clam", {
  health: 30,
  size: { width: 0.2, height: 0.1 },
  movement: 0.005,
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
        health: [30, 30],
        damage: 1,
      },
      {
        weight: 50,
        scale: 2,
        health: [40, 40],
        damage: 3,
      },
      {
        weight: 10,
        scale: 3,
        health: [50, 50],
        damage: 7,
      },
      {
        weight: 1,
        scale: 5,
        health: [70, 70],
        damage: 11,
      },
    ],
  ],
  experience: [5, 5],
  client: { geometry: "geometry.clam", texture: "textures/entity/clam" },
  behaviors: [
    ai.meleeAttack(2, { speedMultiplier: 1, trackTarget: false }),
    ai.nearestTarget(3, { targets: ["player", "villager", "monster"], mustSee: true }),
  ],
  loot: entities.l_entities_clam,
});

export const entity_crab = entity("crab", {
  health: 10,
  size: { width: 0.2, height: 0.1 },
  movement: 0.15,
  attackDamage: 1,
  followRange: 25,
  gravity: true,
  canClimb: false,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  variants: [
    [
      {
        weight: 90,
        scale: 1,
        health: [10, 10],
        damage: 1,
      },
      {
        weight: 50,
        scale: 2,
        health: [20, 20],
        damage: 3,
      },
      {
        weight: 10,
        scale: 3,
        health: [30, 30],
        damage: 7,
      },
      {
        weight: 1,
        scale: 5,
        health: [50, 50],
        damage: 11,
      },
    ],
  ],
  experience: [5, 5],
  client: { geometry: "geometry.crab", texture: "textures/entity/crab" },
  behaviors: [
    ai.meleeAttack(2, { speedMultiplier: 1, trackTarget: false }),
    ai.nearestTarget(3, { targets: ["player", "villager", "monster"], mustSee: true }),
  ],
  loot: l_empty,
});

export const entity_jungle_spider = entity("jungle_spider", {
  health: 8,
  size: { width: 0.4, height: 0.2 },
  movement: 0.33,
  attackDamage: 2,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "SPIDER", texture: "dec:textures/entity/jungle_spider.png" },
  experience: [5, 5],
  spawnRanges: { health: [8, 15] },
  rideable: {
    passengers: riders.zombie,
    seat: [0, 0.3, 0],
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
  loot: entities.l_entities_jungle_spider,
});

export const entity_little_bat = entity(refs.entity_little_bat, {
  on: {
    load(self, scope) {
      lifecycle.dive(self, scope, 6, 60, 60);
    },
  },
  health: 5,
  size: { width: 0.4, height: 0.72 },
  movement: 6,
  attackDamage: 6,
  followRange: 64,
  gravity: false,
  canClimb: false,
  spawnable: false,
  navigation: "fly",
  appearance: {
    model: "layer",
    layer: "BAT",
    animation: "native",
    scale: 0.28,
    texture: "dec:textures/entity/little_bat.png",
  },
  behaviors: [ai.nearestTarget(1, { targets: ["monster"], mustSee: false })],
});

export const entity_nautilus = entity("nautilus", {
  health: 10,
  size: { width: 0.3, height: 0.3 },
  movement: 0.05,
  gravity: true,
  canClimb: false,
  spawnable: true,
  navigation: "swim",
  appearance: { model: "geometry" },
  experience: [1, 3],
  client: { geometry: "geometry.nautilus", texture: "textures/entity/nautilus" },
  behaviors: [
    ai.avoid(1, { targets: ["player"], distance: 6 }),
    ai.wander(3, { speedMultiplier: 1 }),
  ],
  loot: entities.l_entities_nautilus,
});

export const entity_radiate_spider = entity("radiate_spider", {
  health: 32,
  size: { width: 1.68, height: 1.08 },
  movement: 0.3,
  attackDamage: 2,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SPIDER",
    texture: "dec:textures/entity/radiate_spider.png",
  },
  experience: [5, 5],
  spawnRanges: { health: [32, 40] },
  rideable: {
    passengers: riders.zombie,
    seat: [0, 0.3, 0],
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
  loot: entities.l_entities_radiate_spider,
});

export const entity_sardine = entity("sardine", {
  health: 6,
  size: { width: 0.6, height: 0.3 },
  movement: 0.1,
  attackDamage: 3,
  followRange: 8,
  gravity: true,
  canClimb: false,
  spawnable: true,
  navigation: "swim",
  appearance: { model: "geometry" },
  experience: [1, 3],
  client: { geometry: "geometry.sardine", texture: "textures/entity/fish/sardine" },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
    ai.meleeAttack(3, { speedMultiplier: 1, trackTarget: false }),
    ai.wander(4, { speedMultiplier: 1 }),
  ],
  loot: entities.l_entities_sardine,
});

export const entity_sea_urchin = entity("sea_urchin", {
  health: 6,
  size: { width: 0.8, height: 0.8 },
  movement: 0.01,
  attackDamage: 4,
  followRange: 25,
  gravity: true,
  canClimb: false,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [5, 5],
  client: { geometry: "geometry.sea_urchin", texture: "textures/entity/sea_urchin" },
  behaviors: [
    ai.meleeAttack(2, { speedMultiplier: 1, trackTarget: false }),
    ai.nearestTarget(3, { targets: ["player", "villager", "monster"], mustSee: true }),
    ai.wander(4, { speedMultiplier: 1 }),
  ],
  loot: entities.l_entities_sea_urchin,
});

export const entity_vampire_bat = entity("vampire_bat", {
  on: {
    load(self, scope) {
      lifecycle.dive(self, scope, 1, 60, 60);
    },
  },
  health: 1,
  size: { width: 0.4, height: 0.72 },
  movement: 2.7,
  attackDamage: 1,
  followRange: 32,
  gravity: false,
  canClimb: false,
  spawnable: true,
  navigation: "fly",
  appearance: { model: "layer", layer: "BAT", texture: "dec:textures/entity/vampire_bat.png" },
  experience: [10, 10],
  behaviors: [ai.nearestTarget(1, { targets: ["player"], mustSee: false })],
  loot: entities.l_entities_vampire_bat,
});

export const entity_werewolf = entity(refs.entity_werewolf, {
  health: 50,
  size: { width: 0.6, height: 1.9 },
  movement: 0.23,
  attackDamage: 5,
  followRange: 25,
  canClimb: true,
  knockbackResistance: 0.75,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  variants: [
    [
      {
        weight: 380,
        movement: 0.23,
      },
      {
        weight: 17,
        movement: 0.35,
        scale: 0.8,
      },
      {
        weight: 3,
        movement: 0.35,
        scale: 0.8,
      },
    ],
  ],
  spawnRanges: { health: [50, 60] },
  client: { geometry: "geometry.werewolf", texture: "textures/entity/werewolf" },
  rideable: {
    passengers: riders.werewolf,
    seat: [0, 1.1, -0.35],
    control: false,
  },
  behaviors: [...meleeHunter],
});
