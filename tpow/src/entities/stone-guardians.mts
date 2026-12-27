import { ai, entity } from "@dec-development/rimeweave/entity";
import { caveLoot, ancientLoot } from "../loot/ruin-bosses.mts";
import { otherMobFamilies } from "./combat.mts";
import { headlessVisual, ancientFirstVisual, ancientVisual, cannonVisual } from "./ruin-visuals.mts";
import { boulder, cannonShot, heavyShot, magma } from "./stone-guardians-projectiles.mts";
import * as skills from "./stone-guardians-skills.mts";

const guardTarget = [
  ai.retaliate(1),
  ai.nearestTarget(2, { targets: ["player"], mustSee: false }),
  ai.lookAtTarget(5, { distance: 64 }),
];

// The attack spawns a separate roar at the swing position. It outlives the swing and its caster.
export const entity_ball_headless_guard_a = entity("ball_headless_guard_a", {
  health: 10000,
  size: { width: 0.1, height: 0.1 },
  gravity: false,
  knockbackResistance: 1,
  spawnable: false,
  appearance: { model: "layer", layer: "invisible" },
  fuse: { ticks: 30, explosion: { power: 0, fire: true, breaksBlocks: false, mobGriefing: true } },
  actions: { idle: { timeline: [{ tick: 10, run: skills.guardImpact }] } },
});

export const entity_headless_guard = entity("headless_guard", {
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
  on: {
    load: skills.guardCombat,
    hit(self) { self.dimension.spawnEntity(entity_ball_headless_guard_a, self.position); },
  },
  actions: {
    idle: { play: "stance" },
    attack: { play: "stance" },
    prepare_cast: { play: "stance" },
    melee: {
      play: "stance",
      duration: 60, next: "attack",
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
    cast: { play: "summon", duration: 40, next: "jump", behaviors: guardTarget, run: skills.fangCast },
    // The guard commits to the vault until the recovery pose ends, even when the player dodges.
    jump: { play: "vault", duration: 44, next: "attack", movement: 0, behaviors: [], run: skills.guardVault },
  },
});

export const entity_cannon_ancient_stone = entity("cannon_ancient_stone", {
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
        ai.float(0), ai.retaliate(2), ai.nearestTarget(3, { targets: otherMobFamilies, mustSee: true }),
        ai.rangedAttack(4, {
          projectile: cannonShot, interval: 20, maxInterval: 30, distance: 64, burstShots: 3, burstInterval: 6,
        }),
        ai.wander(2), ai.lookAtPlayer(7, { distance: 6 }), ai.randomLook(8),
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
export const entity_ancient_stone_1 = entity("ancient_stone_1", {
  ...ancientVisual,
  loot: ancientLoot,
  ...stone,
  spawnable: false,
  movement: 0.15,
  behaviors: pursuit,
  on: { load(self, scope) { skills.stoneCombat(self, scope, true); } },
  actions: {
    idle: { play: "stance" },
    awaken: { play: ["base", "sword"], duration: 80, behaviors: stoneTarget, run: skills.awaken },
    charge: { play: "stance", duration: 80, next: "shoot", onEnter: skills.storm, onExit: skills.clearCannonShots },
    shoot: { play: "stance",
      duration: 120, onEnter: skills.secondStorm, onExit: skills.clearCannonShots,
      behaviors: [...pursuit, ai.rangedAttack(2, { projectile: magma, ...doubleShot })],
    },
    charge_big: { play: ["base", "spell"], duration: 80, next: "big" },
    big: { play: ["base", "spell"], duration: 80, behaviors: [...pursuit, ai.rangedAttack(2, { projectile: heavyShot, ...doubleShot })] },
    roar: { play: ["base", "chopping"], duration: 60, next: "recover", behaviors: stoneTarget, run: skills.roar },
    recover: { play: ["base", "swordx"], duration: 60 },
  },
});

export const entity_ancient_stone = entity("ancient_stone", {
  ...ancientFirstVisual,
  ...stone,
  spawnable: true,
  movement: 0.05,
  behaviors: patrol,
  transform: { on: "fatalDamage", into: entity_ancient_stone_1 },
  on: { load(self, scope) { skills.stoneCombat(self, scope, false); } },
  actions: {
    idle: { play: "stance" },
    charge: { play: "stance", duration: 80, next: "shoot", onEnter: skills.storm, onExit: skills.clearCannonShots },
    shoot: { play: "stance", duration: 120, behaviors: [...patrol, ai.rangedAttack(1, { projectile: magma, ...farShot })] },
    charge_big: { play: ["base", "spell"], duration: 80, next: "big" },
    big: { play: ["base", "spell"], duration: 80, behaviors: [...patrol, ai.rangedAttack(1, { projectile: heavyShot, ...farShot })] },
    summon: { play: "stance", duration: 120, onExit: skills.clearCannonShots },
  },
});
