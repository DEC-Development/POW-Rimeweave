import { ai, defineEntity } from "@dec-development/rimeweave/entity";
import { caveLoot, ancientLoot } from "../loot/ruin-bosses.mts";
import { otherMobFamilies } from "./combat.mts";
import { headlessVisual, ancientVisual, cannonVisual } from "./ruin-visuals.mts";
import { boulder, cannonShot, heavyShot, magma } from "./stone-guardians-projectiles.mts";
import * as skills from "./stone-guardians-skills.mts";

const guardTarget = [
  ai.retaliate(1),
  ai.nearestTarget(2, { targets: ["player"], mustSee: false }),
  ai.lookAtTarget(5, { distance: 64 }),
];

export const entity_headless_guard = defineEntity({
  id: "headless_guard",
  ...headlessVisual,
  health: 1512,
  attackDamage: 40,
  size: { width: 0.9, height: 2.9 },
  movement: 0.27,
  followRange: 64,
  canClimb: true,
  navigation: "walk",
  spawnable: true,
  bossBar: { name: "无头守卫", range: 64, darkenSky: false },
  experience: [141, 165],
  loot: caveLoot,
  behaviors: [...guardTarget, ai.wander(6, { speedMultiplier: 0.8 }), ai.lookAtPlayer(7, { distance: 6 }), ai.randomLook(9)],
  on: { load: skills.guardCombat, hit: skills.guardImpact },
  actions: {
    idle: { play: "stance" },
    melee: {
      play: "stance",
      duration: 60,
      behaviors: [...guardTarget, ai.leapAtTarget(2, { height: 0.35 }), ai.meleeAttack(3, { speedMultiplier: 1.5, trackTarget: false })],
    },
    range: {
      play: "charged",
      duration: 140,
      behaviors: [...guardTarget, ai.rangedAttack(4, {
        projectile: boulder, interval: 20, maxInterval: 30, distance: 64, burstShots: 2, burstInterval: 10,
      })],
    },
    barrage: { play: "charged", duration: 140, behaviors: guardTarget, run: skills.stoneBarrage },
    cast: { play: "summon", duration: 100, behaviors: guardTarget, run: skills.fangCast },
  },
});

export const entity_cannon_ancient_stone = defineEntity({
  id: "cannon_ancient_stone",
  ...cannonVisual,
  health: 1100,
  size: { width: 0.1, height: 0.1 },
  navigation: "fly",
  gravity: false,
  knockbackResistance: 1,
  damageResistance: { generic: 1, melee: 1, projectile: 1, explosion: 1, fire: 1, magic: 1, fall: 1 },
  followRange: 64,
  spawnable: false,
  behaviors: [],
  on: { load: skills.cannonLife },
  actions: {
    free: {
      movement: 0.01,
      behaviors: [
        ai.float(0), ai.nearestTarget(3, { targets: otherMobFamilies, mustSee: true }),
        ai.rangedAttack(4, {
          projectile: cannonShot, interval: 20, maxInterval: 30, distance: 64, burstShots: 3, burstInterval: 6,
        }),
        ai.wander(5),
      ],
    },
  },
});

const stoneTarget = [
  ai.retaliate(2),
  ai.nearestTarget(3, { targets: otherMobFamilies, mustSee: false }),
  ai.lookAtTarget(5, { distance: 128 }),
];
const patrol = [...stoneTarget, ai.wander(6), ai.lookAtPlayer(7, { distance: 6 }), ai.randomLook(8)];
const pursuit = [...patrol, ai.meleeAttack(3, { trackTarget: false })];
const stone = {
  ...ancientVisual,
  health: 1500,
  attackDamage: 90,
  size: { width: 1.8, height: 3.8 },
  navigation: "walk" as const,
  knockbackResistance: 1,
  damageResistance: { fire: 1, fall: 1 },
  followRange: 128,
  bossBar: { name: "远古石像", range: 128, darkenSky: false },
};
const farShot = { interval: 20, maxInterval: 30, distance: 128 };
const doubleShot = { interval: 20, maxInterval: 30, distance: 15, burstShots: 2, burstInterval: 10 };

// The fatal hit replaces the first statue without a death roll. Only the successor dies normally.
export const entity_ancient_stone_1 = defineEntity({
  id: "ancient_stone_1",
  loot: ancientLoot,
  ...stone,
  spawnable: false,
  movement: 0.15,
  behaviors: pursuit,
  on: { load(self, scope) { skills.stoneCombat(self, scope, true); } },
  actions: {
    idle: { play: "stance" },
    awaken: { play: ["base", "sword"], duration: 80, behaviors: stoneTarget, run: skills.awaken },
    charge: { play: "stance", duration: 80, next: "shoot", onEnter: skills.storm },
    shoot: { play: "stance",
      duration: 120, onEnter: skills.secondStorm,
      behaviors: [...pursuit, ai.rangedAttack(2, { projectile: magma, ...doubleShot })],
    },
    charge_big: { play: ["base", "spell"], duration: 80, next: "big" },
    big: { play: ["base", "spell"], duration: 80, behaviors: [...pursuit, ai.rangedAttack(2, { projectile: heavyShot, ...doubleShot })] },
    roar: { play: ["base", "chopping"], duration: 60, next: "recover", behaviors: stoneTarget, run: skills.roar },
    recover: { play: ["base", "swordx"], duration: 60 },
  },
});

export const entity_ancient_stone = defineEntity({
  id: "ancient_stone",
  ...stone,
  spawnable: true,
  movement: 0.05,
  behaviors: patrol,
  transform: { on: "fatalDamage", into: entity_ancient_stone_1 },
  on: { load(self, scope) { skills.stoneCombat(self, scope, false); } },
  actions: {
    idle: { play: "stance" },
    charge: { play: "stance", duration: 80, next: "shoot", onEnter: skills.storm },
    shoot: { play: "stance", duration: 120, behaviors: [...patrol, ai.rangedAttack(1, { projectile: magma, ...farShot })] },
    charge_big: { play: ["base", "spell"], duration: 80, next: "big" },
    big: { play: ["base", "spell"], duration: 80, behaviors: [...patrol, ai.rangedAttack(1, { projectile: heavyShot, ...farShot })] },
    summon: { play: "stance", duration: 120, run: skills.summonCannons },
  },
});
