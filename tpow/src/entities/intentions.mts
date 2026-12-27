import { ai, entity } from "@dec-development/rimeweave/entity";
import { entityRef } from "@dec-development/rimeweave/resource";
import { mindLoot } from "../loot/ruin-bosses.mts";
import { otherMobFamilies } from "./combat.mts";
import { mindFirstVisual, mindSecondVisual, mindThirdVisual } from "./ruin-visuals.mts";
import { mindCombat } from "./intentions-skills.mts";
import { mindSize, swordCue, sweepWarning, cleaveWarning } from "./intentions-duel.mts";
import { duelClient, sweepLight, dropLight, wake, contactFrame, roarFrame } from "./intentions-motion.mts";
import { mindGas, mindFireball } from "./intentions-projectiles.mts";

const targeting = [
  ai.retaliate(2),
  ai.nearestTarget(3, { targets: otherMobFamilies, mustSee: false }),
  ai.lookAtTarget(5),
  ai.lookAtPlayer(7, { distance: 6, probability: 0.02 }),
  ai.randomLook(8),
];
const patrol = [...targeting, ai.wander(6)];
const mind = {
  health: 1700,
  attackDamage: 50,
  size: mindSize,
  followRange: 64,
  knockbackResistance: 1,
  damageResistance: { fire: 1 },
  bossBar: { name: "念", range: 128, darkenSky: true },
};

export const entity_intentions_first = entity("intentions_first", {
  ...mind,
  ...mindFirstVisual,
  transform: { on: "fatalDamage", into: entityRef("intentions_second") },
  damageResistance: { fire: 1, fall: 1 },
  spawnable: true,
  movement: 0.23,
  navigation: "walk",
  canClimb: true,
  behaviors: patrol,
  on: { load(self, scope) { mindCombat(self, scope, 1); } },
  actions: {
    idle: {},
    a_s: { behaviors: [...patrol, ai.meleeAttack(3, { speedMultiplier: 1.5, trackTarget: false })] },
    a_t: {},
    a_w: { behaviors: targeting },
    f_f: { behaviors: targeting },
    f_g: { behaviors: targeting },
    z_k: { behaviors: targeting },
  },
});

const flying = [...targeting, ai.float(0), ai.wander(6)];
export const entity_intentions_second = entity("intentions_second", {
  ...mind,
  ...mindSecondVisual,
  transform: { on: "fatalDamage", into: entityRef("intentions_third") },
  spawnable: false,
  movement: 0.007,
  navigation: "fly",
  gravity: false,
  behaviors: flying,
  on: { load(self, scope) { mindCombat(self, scope, 2); } },
  actions: {
    idle: {},
    attack_a: {},
    attack_b: { behaviors: [...flying, ai.rangedAttack(4, {
      projectile: mindGas, interval: 20, maxInterval: 30, distance: 64, burstShots: 3, burstInterval: 6,
    })] },
    attack_c: { behaviors: [...flying, ai.rangedAttack(4, {
      projectile: mindFireball, interval: 20, maxInterval: 30, distance: 64, burstShots: 2, burstInterval: 16,
    })] },
    attack_d: {},
    big: {},
  },
});

const duelist = [ai.nearestTarget(1, { targets: ["player"], mustSee: false }), ai.lookAtTarget(5)];
const planted = { movement: 0, behaviors: [] };
const prepare = { movement: 0, behaviors: duelist, play: ["aura", "summon"], attachments: wake };
export const entity_intentions_third = entity("intentions_third", {
  ...mind,
  ...mindThirdVisual,
  client: duelClient,
  spawnable: false,
  movement: 0.33,
  navigation: "walk",
  canClimb: true,
  bossBar: { name: "§4念", range: 128, darkenSky: true },
  behaviors: [...duelist, ai.wander(6)],
  experience: [580, 700],
  loot: mindLoot,
  on: { load(self, scope) { mindCombat(self, scope, 3); } },
  actions: {
    idle: { play: ["aura", "guard"], blendTicks: 2 },
    awaken: { ...planted, play: ["aura", "summon"], attachments: wake },
    attack_d: { play: ["aura", "summon"], behaviors: duelist, attachments: wake },
    big: { play: ["aura", "guard"], behaviors: duelist },
    pre_a: prepare,
    pre_b: prepare,
    pre_c: prepare,
    advance: { play: ["aura", "advance"], behaviors: [...duelist, ai.moveTowardsTarget(4, { distance: 64 })], blendTicks: 1 },
    attack_a: {
      ...planted, play: ["aura", "slash"], layers: sweepLight, attachments: wake,
      timeline: [{ tick: contactFrame - sweepWarning, run: swordCue }, { tick: contactFrame, run: swordCue }, { tick: roarFrame, run: swordCue }],
    },
    attack_b: {
      ...planted, play: ["aura", "reverse"], layers: sweepLight, attachments: wake,
      timeline: [{ tick: contactFrame - sweepWarning, run: swordCue }, { tick: contactFrame, run: swordCue }, { tick: roarFrame, run: swordCue }],
    },
    attack_c: {
      ...planted, play: ["aura", "cleave"], layers: dropLight, attachments: wake,
      timeline: [{ tick: contactFrame - cleaveWarning, run: swordCue }, { tick: contactFrame, run: swordCue }, { tick: roarFrame, run: swordCue }],
    },
    recoil: { ...planted, play: ["aura", "recoil"] },
  },
});
