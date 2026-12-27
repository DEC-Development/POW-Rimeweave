import { vanillaEntities } from "@dec-development/rimeweave/vanilla";
import { registerBosses } from "../combat/melee.mts";
import { world } from "@dec-development/rimeweave/runtime";
import { roarImmuneCreatures } from "./roar-immunity.mts";
import * as riders from "./riders.mts";
import * as refs from "./references.mts";
import * as projectiles from "./projectiles.mts";
import * as entities from "../loot/entities.mts";
import {
  evasiveCaster,
  golemPursuit,
  hostilePatrol,
  meleeHunter,
  wanderingCaster,
} from "./behaviors.mts";
import * as skills from "./skills.mts";
import * as summons from "./summons.mts";
import { ai, entity, motion } from "@dec-development/rimeweave/entity";
import { ashHorseHeadProtection, swordPhantom } from "./summon-skills.mts";
import * as winter from "./creatures/winter.mts";
import { entity_soul_soldier } from "./creatures/spirits.mts";
import * as lifecycle from "./lifecycle.mts";
import { item_blizzard_staff, item_everlasting_winter_staff } from "../items/magic/staffs.mts";

const dragonTargets = [ai.nearestTarget(0, { targets: ["player", "villager"], mustSee: true })];
const frozenHeartPatrol = [ai.float(0), ai.retaliate(1), ai.nearestTarget(2, { targets: ["player"], mustSee: true }), ai.wander(3)];
const winterGhastTargeting = [ai.retaliate(1), ai.nearestTarget(2, { targets: ["player"], mustSee: true }), ai.lookAtTarget(5),
  ai.lookAtPlayer(9, { distance: 64, probability: 1 })];
const winterGhastPatrol = [...winterGhastTargeting, ai.wander(8, { speedMultiplier: 0.6 }), ai.float(20)];
const winterGhastMelee = [...winterGhastPatrol, ai.meleeAttack(3, { trackTarget: true })];
const pickRanged = () => Math.random() < 0.5 ? "ranged" : "attack";
const pickHeartAttack = () => Math.random() < 0.5 ? "repeat" : "single";
const pickHeartPhase = () => {
  const roll = Math.random() * 6;
  return roll < 2 ? "repeat" : roll < 4 ? "single" : roll < 5 ? "cure" : "advance";
};
const pickHorsePhase = () => Math.random() < 5 / 8 ? "summon" : "attack";
const pickKnightPhase = () => {
  const roll = Math.random() * 6;
  return roll < 1 ? "summon" : roll < 4 ? "attack" : roll < 5 ? "swords" : "thorns";
};
const pickWinterMelee = () => {
  const roll = Math.random() * 4;
  return roll < 1 ? "roar" : roll < 2 ? "melee" : "sprint";
};
const pickWinterApproach = () => Math.random() < 2 / 3 ? "avoid" : pickWinterMelee();
const pickWinterPhase = () => Math.random() < 10 / 13 ? "blizzard" : pickWinterApproach();

const lookAtTarget = motion.loop(motion.clip(20,
  motion.rotate("head", state => state.lookPitch, state => state.lookYaw, 0),
));

const abyssalTargets = ["player", "villager", vanillaEntities.snow_golem, vanillaEntities.iron_golem, vanillaEntities.wandering_trader] as const;
const abyssalPatrol = [
  ai.float(0),
  ai.retaliate(1),
  ai.nearestTarget(2, { targets: abyssalTargets, mustSee: false }),
  ai.lookAtTarget(4, { distance: 64 }),
  ai.wander(5, { speedMultiplier: 1 }),
  ai.randomLook(6),
  ai.lookAtPlayer(7, { distance: 8 }),
];

export const entity_abyssal_controller = entity("abyssal_controller", {
  on: { load: skills.abyssalController },
  health: 150,
  size: { width: 0.6, height: 1.8 },
  movement: 0.005,
  followRange: 256,
  gravity: false,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "fly",
  appearance: { model: "geometry" },
  experience: [200, 200],
  client: {
    geometry: "geometry.abyssal_controller",
    texture: "textures/entity/abyssal_controller",
    clips: {
      spawn: motion.clip(42.4,
        motion.move("root", motion.smooth(3.2, 0, -24, 0), motion.smooth(13.6, 0, 0, 0), motion.smooth(42.4, 0, 0, 0)),
        motion.scale("root", motion.smooth(3.2, 0, 0, 0), motion.smooth(13.6, 1, 1, 1), motion.smooth(42.4, 1, 1, 1)),
        motion.rotate("head", motion.smooth(22.4, 0, 0, 0), motion.smooth(29.6, -45, 0, 0), motion.smooth(38.4, 0, 0, 0), motion.smooth(42.4, 0, 0, 0)),
        motion.rotate("hat", motion.smooth(22.4, 0, 0, 0), motion.smooth(29.6, -45, 0, 0), motion.smooth(38.4, 0, 0, 0), motion.smooth(42.4, 0, 0, 0)),
        motion.rotate("rightArm", motion.smooth(16, 0, 0, 0), motion.smooth(22.4, -175, 0, -27.5), motion.smooth(38.4, 0, 0, 0), motion.smooth(42.4, 0, 0, 0)),
        motion.rotate("leftArm", motion.smooth(16, 0, 0, 0), motion.smooth(22.4, -175, 0, 27.5), motion.smooth(38.4, 0, 0, 0), motion.smooth(42.4, 0, 0, 0)),
      ),
      float: motion.loop(motion.clip(124.8,
        motion.rotate("rightArm", motion.smooth(0, 0, 0, 0), motion.smooth(62.4, 0, 0, 7.5), motion.smooth(124.8, 0, 0, 0)),
        motion.rotate("leftArm", motion.smooth(0, 0, 0, 0), motion.smooth(62.4, 0, 0, -7.5), motion.smooth(124.8, 0, 0, 0)),
        motion.rotate("rightLeg", motion.smooth(0, 0, 0, 0), motion.smooth(62.4, 0, 0, 5), motion.smooth(124.8, 0, 0, 0)),
        motion.rotate("leftLeg", motion.smooth(0, 0, 0, 0), motion.smooth(62.4, 0, 0, -5), motion.smooth(124.8, 0, 0, 0)),
        motion.rotate("head", state => state.lookPitch, state => state.lookYaw, 0),
        motion.rotate("hat", state => state.lookPitch, state => state.lookYaw, 0),
      )),
      shoot: motion.loop(motion.clip(20,
        motion.rotate("rightArm", motion.at(0, 0, 0, 0), motion.at(4.8, -87.5, 110, 0), motion.at(11.2, -87.5, 110, 0),
          motion.at(13.6, -87.5, 2.5, 0), motion.at(19.2, -87.5, 2.5, 0)),
      )),
    },
    controllers: {
      arrival: motion.controller("spawn", {
        spawn: { play: ["spawn"], transitions: [{ to: "floating", when: state => state.finished }] },
        floating: { play: ["float"] },
      }),
    },
  },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "深海牢笼",
    range: 64,
    darkenSky: false,
  },
  behaviors: abyssalPatrol,
  actions: {
    idle: { behaviors: abyssalPatrol, run: skills.abyssalScatter },
    accurate_shoot: {
      play: "shoot",
      behaviors: [
        ai.float(0),
        ai.rangedAttack(1, {
          projectile: projectiles.projectile_wave_energy,
          maxInterval: 20,
          interval: 20,
          distance: 64,
        }),
        ai.retaliate(2),
        ai.nearestTarget(3, { targets: abyssalTargets, mustSee: false }),
        ai.wander(5, { speedMultiplier: 1 }),
        ai.randomLook(6),
        ai.lookAtPlayer(7, { distance: 8 }),
      ],
      duration: 140,
      next: "idle",
    },
  },
  loot: entities.l_entities_abyssal_controller,
});

const ashHorsePatrol = [
  ai.float(0), ai.retaliate(1),
  ai.nearestTarget(2, { targets: ["player", "villager", vanillaEntities.iron_golem, vanillaEntities.wandering_trader], mustSee: true }),
  ai.wander(7, { speedMultiplier: 1 }), ai.randomLook(8), ai.lookAtPlayer(9, { distance: 8 }),
];

export const entity_ash_horse = entity("ash_horse", {
  health: 300,
  attackDamage: 15,
  size: { width: 1.4, height: 1.6 },
  movement: 0.25,
  followRange: 256,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [50, 50],
  client: {
    geometry: "geometry.ash_horse",
    texture: "textures/entity/ash_horse",
    clips: {
      size: motion.loop(motion.clip(20, motion.scale("waist", 1.3, 1.3, 1.3))),
      look: motion.loop(motion.clip(20, motion.rotate("Head", state => state.lookPitch, state => state.lookYaw, 0))),
    },
    controllers: {
      locomotion: {
        initial: "walk",
        states: {
          walk: {
            play: [
              "size", "animation.ash_horse.stay",
              { clip: "look", when: state => state.behavior !== "summon" },
              { clip: "animation.ash_horse.walk", when: state => state.behavior !== "summon", weight: state => Math.min(1, state.speed * 2) },
            ],
          },
        },
      },
    },
  },
  damageResistance: {
    fire: 1,
  },
  rideable: {
    passengers: riders.ash_knight,
    seat: [0, 1.1, -0.2],
    control: false,
  },
  bossBar: {
    name: "灰烬马",
    range: 32,
    darkenSky: false,
  },
  behaviors: ashHorsePatrol,
  on: {
    load(self, scope) {
      skills.ashHorse(self, scope);
      lifecycle.phaseProtection(self, scope, () => self.state === "idle");
    },
  },
  actions: {
    idle: { run: self => skills.choose(self, "idle", 100, pickHorsePhase) },
    summon: {
      behaviors: ashHorsePatrol,
      movement: 0.01,
      run: self => skills.ashSummon(self, false, pickHorsePhase),
      play: "animation.ash_horse.summon",
    },
    attack: {
      behaviors: [...ashHorsePatrol, ai.meleeAttack(4, { trackTarget: true })],
      movement: 0.25,
      run: self => skills.choose(self, "attack", 240, pickHorsePhase),
    },
  },
});

const ashSwing = { idle: motion.controller("swing", { swing: { play: ["swing"] } }) };

export const entity_ash_horse_head = entity("ash_horse_head", {
  health: 150,
  size: { width: 1, height: 1 },
  movement: 0.01,
  followRange: 64,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "fly",
  appearance: { model: "geometry" },
  experience: [300, 300],
  client: {
    geometry: "geometry.ash_horse_head",
    texture: "textures/entity/ash_horse",
    clips: {
      swing: motion.loop(motion.clip(20,
        motion.rotate("UMouth", motion.smooth(0, 0, 0, 0), motion.smooth(10, -17.5, 0, 0), motion.smooth(20, 0, 0, 0)),
        motion.rotate("main", motion.smooth(0, 0, 0, 0), motion.smooth(10, 12.5, 0, 0), motion.smooth(20, 0, 0, 0)),
        motion.rotate("LMouthWithSaddle", motion.smooth(0, 0, 0, 0), motion.smooth(10, 55, 0, 0), motion.smooth(20, 0, 0, 0)),
      )),
    },
    controllers: ashSwing,
  },
  damageResistance: {
    fire: 1,
    fall: 1,
  },
  bossBar: {
    name: "灰烬马的头",
    range: 32,
    darkenSky: false,
  },
  behaviors: [
    ai.float(0),
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", vanillaEntities.snow_golem, vanillaEntities.iron_golem, vanillaEntities.wandering_trader], mustSee: true }),
    ai.wander(3, { when: state => !state.hasTarget }),
    ai.rangedAttack(4, {
      projectile: projectiles.projectile_ash_energy,
      burstShots: 7,
      burstInterval: 10,
      maxInterval: 40,
      interval: 20,
      distance: 64,
    }),
  ],
  loot: entities.l_entities_ash_horse_head,
  on: {
    load(self, scope) {
      ashHorseHeadProtection(self, scope);
      skills.ashHeadSkills(self, scope, entity_ash_horse_head_tp_anchor, 260, 320, false);
    },
  },
});

export const entity_ash_horse_head_tp_anchor = entity("ash_horse_head_tp_anchor", {
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "invisible" },
  behaviors: [],
});

const pickKnightFollowUp = () => Math.random() < 1 / 3 ? "summon" : "attack";
const knightPatrol = [
  ai.float(0),
  ai.findMount(1, { distance: 16, startDelay: 0, maxFailedAttempts: 5 }),
  ai.retaliate(1),
  ai.nearestTarget(2, { targets: ["player", "villager", vanillaEntities.iron_golem, vanillaEntities.wandering_trader], mustSee: false }),
  ai.wander(7, { speedMultiplier: 1 }),
  ai.randomLook(8),
  ai.lookAtPlayer(9, { distance: 8 }),
];

export const entity_ash_knight = entity(refs.entity_ash_knight, {
  health: 400,
  attackDamage: 10,
  size: { width: 0.6, height: 1.9 },
  movement: 0.2,
  followRange: 256,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [70, 70],
  equipment: {
    table: entities.l_entities_ash_knight_gear,
    drops: {},
  },
  client: {
    geometry: "geometry.ash_knight",
    texture: "textures/entity/ash_knight",
    clips: {
      look: lookAtTarget,
      // 旧客户端的 hit_ground 由近身传感器单独触发。
      hit_ground: motion.clip(19.1666,
        motion.rotate("main", motion.at(0, 0, 0, 0), motion.at(3.334, -42.5, 0, 0), motion.at(8.334, -42.5, 0, 0), motion.at(11.666, 107.5, 0, 0), motion.at(18.334, 0, 0, 0)),
        motion.move("main", motion.at(0, 0, 0, 0), motion.at(3.334, 0, -2, 9), motion.at(8.334, 0, -2, 9), motion.at(11.666, 0, -12, -12), motion.at(18.334, 0, 0, 0)),
        motion.rotate("cope", motion.smooth(0, 0, 0, 0), motion.smooth(3.334, 32.5, 0, 0), motion.smooth(8.334, 67.5, 0, 0), motion.smooth(11.666, 5, 0, 0), motion.smooth(18.334, 0, 0, 0)),
        motion.rotate("rightArm", motion.at(0, 0, 0, 0), motion.at(3.334, -137.74511, -5.05904, 5.54401), motion.at(8.334, -137.74511, -5.05904, 5.54401), motion.at(11.666, -137.75, -5.06, 5.54), motion.at(18.334, 0, 0, 0)),
        motion.rotate("rightItem", motion.at(0, 0, 0, 0), motion.at(3.334, 70, 0, 0), motion.at(8.334, 70, 0, 0), motion.at(11.666, 70, 0, 0), motion.at(18.334, 0, 0, 0)),
        motion.rotate("leftArm", motion.at(0, 0, 0, 0), motion.at(3.334, -132.24682, 17.04679, -14.9092), motion.at(8.334, -132.24682, 17.04679, -14.9092), motion.at(11.666, -132.25, 17.05, -14.91), motion.at(18.334, 0, 0, 0)),
        motion.rotate("rightLeg", motion.at(0, 0, 0, 0), motion.at(3.334, 22.5, 0, 0), motion.at(8.334, 22.5, 0, 0), motion.at(11.666, -42.5, 0, 0), motion.at(18.334, 0, 0, 0)),
        motion.rotate("leftLeg", motion.at(0, 0, 0, 0), motion.at(3.334, 0, 0, 0), motion.at(8.334, 0, 0, 0), motion.at(11.666, 27.5, 0, 0), motion.at(18.334, 0, 0, 0)),
      ),
    },
    controllers: {
      melee: {
        initial: "locomotion",
        states: {
          locomotion: {
            play: [
              { clip: "look", when: state => state.behavior === "idle" || state.behavior === "attack" },
              { clip: "animation.ash_knight.walk", when: state => state.behavior === "idle" || state.behavior === "attack", weight: state => Math.min(1, state.speed * 2) },
            ],
            transitions: [{ to: "strike", when: state => state.behavior === "attack" && state.attackProgress > 0 }],
          },
          strike: {
            play: ["animation.ash_knight.attack"],
            transitions: [
              { to: "locomotion", when: state => state.behavior !== "attack" },
              { to: "locomotion", when: state => state.finished && state.attackProgress === 0 },
            ],
          },
        },
      },
    },
  },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "灰烬骑士",
    range: 32,
    darkenSky: false,
  },
  behaviors: knightPatrol,
  on: {
    load(self, scope) {
      lifecycle.protectOnSpawn(self, 100, 100);
      lifecycle.phaseProtection(self, scope, () => self.state === "idle");
      lifecycle.ashKnightMovement(self, scope, entity_ash_horse, swordPhantom, skills.ashGroundStrike);
    },
  },
  actions: {
    idle: { run: self => skills.choose(self, "idle", 100, pickKnightPhase) },
    hit_ground: { channel: "sensor", duration: 20, play: "hit_ground", onEnter: skills.ashHitGround },
    mounted_summon: { channel: "sensor", duration: 35, play: "animation.ash_knight.summon" },
    summon: {
      behaviors: knightPatrol,
      run: self => skills.ashSummon(self, true, pickKnightPhase),
      play: "animation.ash_knight.summon",
    },
    attack: { behaviors: [...knightPatrol, ai.meleeAttack(4, { trackTarget: true })], run: self => skills.choose(self, "attack", 440, pickKnightPhase) },
    swords: { movement: 0.1, play: "animation.ash_knight.summon", onEnter: skills.ashSwordVolley, run: self => skills.choose(self, "swords", 60, pickKnightFollowUp) },
    thorns: { movement: 0.1, play: "animation.ash_knight.summon", onEnter: skills.ashThorn, run: self => skills.choose(self, "thorns", 60, pickKnightFollowUp) },
  },
});

export const entity_ash_knight_head = entity("ash_knight_head", {
  health: 300,
  size: { width: 0.8, height: 0.8 },
  attackDamage: 14,
  followRange: 64,
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [300, 300],
  client: {
    geometry: "geometry.ash_knight_head",
    texture: "textures/entity/ash_knight",
    clips: {
      swing: motion.loop(motion.clip(20,
        motion.move("main", motion.smooth(0, 0, 0, 0), motion.smooth(10, 0, 4, 0), motion.smooth(20, 0, 0, 0)),
      )),
    },
    controllers: ashSwing,
  },
  bossBar: {
    name: "灰烬之首",
    range: 32,
    darkenSky: false,
  },
  behaviors: [
    ai.nearestTarget(2, { targets: ["player", "villager", vanillaEntities.iron_golem, vanillaEntities.wandering_trader], mustSee: true }),
    ai.lookAtPlayer(8, { distance: 8 }),
    ai.randomLook(9),
  ],
  loot: entities.l_entities_ash_knight_head,
  on: { load(self, scope) { skills.ashHeadSkills(self, scope, entity_ash_knight_head_tp_anchor, 140, 180, true); } },
});

export const entity_ash_knight_head_tp_anchor = entity("ash_knight_head_tp_anchor", {
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "invisible" },
  behaviors: [],
});

export const entity_ash_sword = entity("ash_sword", {
  on: { load: lifecycle.ashSwordFlight },
  health: 100,
  size: { width: 1, height: 0.5 },
  movement: 1.7,
  attackDamage: 10,
  followRange: 64,
  gravity: false,
  canClimb: false,
  spawnable: false,
  navigation: "fly",
  appearance: { model: "geometry" },
  experience: [200, 200],
  client: {
    geometry: "geometry.ash_sword",
    texture: "textures/items/dust_destroyer",
    clips: {
      swing: motion.loop(motion.clip(40,
        motion.rotate("main", motion.at(0, -30, 30, 0), motion.at(10, 30, 30, 0), motion.at(20, 30, -30, 0),
          motion.at(30, -30, -30, 0), motion.at(40, -30, 30, 0)),
      )),
    },
    controllers: ashSwing,
  },
  bossBar: {
    name: "灰烬之刃",
    range: 32,
    darkenSky: false,
  },
  behaviors: [ai.nearestTarget(1, { targets: ["player"], mustSee: false })],
  loot: entities.l_entities_ash_sword,
});

export const entity_baby_ender_dragon = entity("baby_ender_dragon", {
  health: 300,
  size: { width: 3, height: 1.5 },
  movement: 0.8,
  attackDamage: 12,
  followRange: 256,
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "fly",
  appearance: { model: "geometry" },
  experience: [200, 200],
  client: {
    geometry: "geometry.dragon_small",
    texture: "textures/entity/baby_ender_dragon",
    // Scale about the model origin, accounting for the dragon pivot at (4, 0, -8).
    clips: { size: motion.loop(motion.clip(20, motion.scale("dragon", 2, 2, 2), motion.move("dragon", 4, 0, -8))) },
    controllers: {
      flight: {
        initial: "flying",
        states: { flying: { play: ["size", "animation.dragon_small.fly"] } },
      },
    },
  },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "末影幼龙",
    range: 64,
    darkenSky: false,
  },
  behaviors: dragonTargets,
  on: { load(self, scope) { lifecycle.dive(self, scope, 12, 0, 100, "melee"); lifecycle.dragonOrbit(self, scope); } },
  actions: {
    idle: {
      duration: 100, next: "ranged",
      behaviors: [...dragonTargets, ai.wander(6)],
    },
    ranged: {
      duration: 60, next: "melee",
      behaviors: [...dragonTargets, ai.lookAtTarget(3)],
    },
    melee: { duration: 300, next: "idle", behaviors: dragonTargets, onEnter: skills.dragonHeads },
  },
});

export const entity_dark_werewolf = entity(refs.entity_dark_werewolf, {
  health: 100,
  size: { width: 0.6, height: 1.9 },
  movement: 0.23,
  attackDamage: 7,
  followRange: 25,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  variants: [
    [
      {
        weight: 380,
        movement: 0.23,
        scale: 1.2,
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
  experience: [50, 50],
  client: {
    geometry: "geometry.werewolf",
    texture: "textures/entity/dark_werewolf",
    clips: {
      look: lookAtTarget,
      base_pose: motion.loop(motion.clip(20,
        motion.rotate("waist", 40, 0, 0),
        motion.rotate("rightLeg", 10, 0, 0), motion.scale("rightLeg", 1.2, 1.2, 1.2),
        motion.rotate("leftLeg", 10, 0, 0), motion.scale("leftLeg", 1.2, 1.2, 1.2),
        motion.rotate("rightArm", -30, 0, 0), motion.scale("rightArm", 1.3, 1.3, 1.3),
        motion.rotate("leftArm", -30, 0, 0), motion.scale("leftArm", 1.3, 1.3, 1.3),
      )),
      move: motion.loop(motion.clip(20,
        motion.rotate("leftArm", state => Math.cos(state.distanceMoved * 38.17 * Math.PI / 180) * 57.3 * 0.8, 0, 0),
        motion.rotate("rightArm", state => Math.cos(state.distanceMoved * 38.17 * Math.PI / 180) * 57.3 * 0.8, 0, 0),
        motion.rotate("leftLeg", state => Math.cos(state.distanceMoved * 38.17 * Math.PI / 180) * 57.3 * -1.5, 0, 0),
        motion.rotate("rightLeg", state => Math.cos(state.distanceMoved * 38.17 * Math.PI / 180) * 57.3 * 1.5, 0, 0),
      )),
      attack: motion.loop(motion.clip(20, motion.rotate("rightArm", 50, 0, 0), motion.rotate("leftArm", 50, 0, 0))),
    },
    controllers: {
      melee: motion.controller("active", {
        active: { play: ["base_pose", "look", { clip: "move", weight: state => state.speed }, { clip: "attack", weight: state => state.attackProgress }] },
      }),
    },
  },
  rideable: {
    passengers: riders.werewolf,
    seat: [0, 1.1, -0.35],
    control: false,
  },
  bossBar: {
    name: "暗狼人",
    range: 16,
    darkenSky: false,
  },
  behaviors: [...meleeHunter],
});

export const entity_enchant_illager_2 = entity("enchant_illager_2", {
  health: 400,
  size: { width: 0.6, height: 1.9 },
  movement: 0.3,
  attackDamage: 1,
  followRange: 256,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "VINDICATOR", scale: 0.9375 },
  client: { geometry: "geometry.vindicator.v1.8", texture: "textures/entity/illager/enchant_illager_2" },
  experience: [300, 300],
  equipment: {
    table: entities.l_entities_enchant_illager_gear,
    drops: {
      mainhand: 0.1,
    },
  },
  on: { load(self, scope) { skills.enchantIllager(self, scope, 3, roarImmunity); } },
  bossBar: {
    name: "附魔师",
    range: 64,
    darkenSky: false,
  },
  actions: {
    idle: { behaviors: [ai.float(0), ai.retaliate(1)] },
    attack: { behaviors: [
      ai.float(0),
      ai.retaliate(1),
      ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
      ai.meleeAttack(3, { speedMultiplier: 1, trackTarget: false }),
      ai.wander(9, { speedMultiplier: 1 }),
      ai.lookAtPlayer(10, { distance: 8, probability: 0.02 }),
    ] },
  },
  loot: entities.l_entities_enchant_illager,
});

export const entity_enchant_illager_1 = entity("enchant_illager_1", {
  health: 700,
  size: { width: 0.6, height: 1.9 },
  movement: 0.55,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 0.5,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "EVOKER", scale: 0.9375 },
  client: { geometry: "geometry.evoker", texture: "textures/entity/illager/enchant_illager" },
  transform: { on: "fatalDamage", into: entity_enchant_illager_2 },
  on: { load(self, scope) { skills.enchantIllager(self, scope, 2, roarImmunity); } },
  bossBar: {
    name: "附魔师",
    range: 64,
    darkenSky: false,
  },
  behaviors: [...evasiveCaster],
});

export const entity_enchant_illager = entity("enchant_illager", {
  health: 700,
  size: { width: 0.6, height: 1.9 },
  movement: 0.55,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 0.5,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "EVOKER", scale: 0.9375 },
  client: { geometry: "geometry.evoker", texture: "textures/entity/illager/enchant_illager" },
  transform: { on: "fatalDamage", into: entity_enchant_illager_1 },
  on: { load(self, scope) {
    lifecycle.phaseProtection(self, scope, () => self.state === "idle");
    skills.enchantIllager(self, scope, 1, roarImmunity);
  } },
  bossBar: {
    name: "附魔师",
    range: 64,
    darkenSky: false,
  },
  behaviors: [...evasiveCaster],
  actions: {
    idle: { duration: 100, next: "choose" },
    choose: { onTick(self) {
      self.actions.start(Math.random() < 1 / 3 ? "summon" : "roar", { interrupt: true });
    } },
    summon: { behaviors: evasiveCaster, duration: 400, next: "choose" },
    roar: {
      behaviors: evasiveCaster,
      duration: 40,
      next: "choose",
      onExit(self) {
        skills.knockbackRoar(self, 4, 3, 6, 0.4, target => target.isHostile || roarImmunity().has(target.typeId));
      },
    },
  },
});

const soulModel = {
  geometry: "geometry.escaped_soul",
  clips: { look: lookAtTarget },
  controllers: { hovering: motion.controller("float", { float: { play: ["look", "animation.soul.float"] } }) },
};

const phasedSoulModel = {
  ...soulModel,
  texture: "textures/entity/escaped_soul/escaped_soul_entity",
  properties: [lifecycle.soulOpacity],
  render: { material: { blend: "translucent", tint: [1, 1, 1, lifecycle.soulOpacity] } },
} as const;

export const entity_entity_soul = entity("entity_soul", {
  health: 170,
  size: { width: 0.6, height: 1.8 },
  movement: 0.5,
  followRange: 256,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  on: { load: skills.entitySoul },
  client: { ...soulModel, texture: "textures/entity/entity_soul" },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "实体灵魂",
    range: 64,
    darkenSky: false,
  },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
    ai.wander(8, { speedMultiplier: 0.6 }),
    ai.lookAtPlayer(9, { distance: 3, probability: 1 }),
    ai.float(20),
  ],
});

export const entity_entity_soul_1 = entity("entity_soul_1", {
  health: 100,
  size: { width: 0.6, height: 1.8 },
  movement: 0.5,
  followRange: 256,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  on: { load: skills.entitySoul },
  client: { ...soulModel, texture: "textures/entity/entity_soul" },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "实体灵魂",
    range: 64,
    darkenSky: false,
  },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
    ai.wander(8, { speedMultiplier: 0.6 }),
    ai.lookAtPlayer(9, { distance: 3, probability: 1 }),
    ai.float(20),
  ],
});

export const entity_escaped_soul_3 = entity("escaped_soul_3", {
  on: {
    load(self, scope) {
      if (!self.data.get("dec_arrived")) {
        self.data.set("dec_arrived", true);
        lifecycle.ownedSpawn(self, entity_escaped_soul_entity);
      }
      summons.escapedSoulSoldiers(self, scope, true);
    },
  },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "invisible" },
  behaviors: [],
  loot: entities.l_entities_escaped_soul,
});

export const entity_escaped_soul_2 = entity("escaped_soul_2", {
  on: {
    load(self, scope) {
      lifecycle.escapedSoulShell(self, scope, entity_entity_soul_1, 160, entity_shadow_soul_1, entity_shadow_soul_2);
    },
  },
  health: 150,
  size: { width: 1.8, height: 0.7 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  transform: { on: "fatalDamage", into: entity_escaped_soul_3, delayTicks: 60 },
  client: phasedSoulModel,
  bossBar: {
    name: "逃逸之魂",
    range: 2,
    darkenSky: false,
  },
  behaviors: [],
});

export const entity_escaped_soul_1 = entity("escaped_soul_1", {
  on: {
    load(self, scope) {
      lifecycle.escapedSoulShell(self, scope, entity_entity_soul, 300);
    },
  },
  health: 250,
  size: { width: 1.8, height: 0.7 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  transform: { on: "fatalDamage", into: entity_escaped_soul_2, delayTicks: 60 },
  client: phasedSoulModel,
  bossBar: {
    name: "逃逸之魂",
    range: 2,
    darkenSky: false,
  },
  behaviors: [],
});

export const entity_escaped_soul = entity("escaped_soul", {
  health: 100000,
  size: { width: 1.8, height: 0.7 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  transform: { on: "fatalDamage", into: entity_escaped_soul_1 },
  client: {
    ...soulModel,
    texture: "textures/entity/escaped_soul/escaped_soul_soul",
    render: { material: { blend: "translucent" } },
  },
  bossBar: {
    name: "逃逸之魂",
    range: 64,
    darkenSky: false,
  },
  behaviors: [],
  on: { load(self, scope) {
    lifecycle.phaseProtection(self, scope, () => true, entity_soul_soldier);
    summons.escapedSoulSoldiers(self, scope, false);
  } },
});

export const entity_escaped_soul_entity = entity("escaped_soul_entity", {
  health: 400,
  size: { width: 0.6, height: 1.8 },
  movement: 0.32,
  attackDamage: 20,
  followRange: 16,
  canClimb: true,
  knockbackResistance: 0.7,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [400, 400],
  client: phasedSoulModel,
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "逃逸之魂",
    range: 64,
    darkenSky: false,
  },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player"], mustSee: true }),
    ai.meleeAttack(3, { speedMultiplier: 1, trackTarget: false }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  loot: entities.l_entities_escaped_soul,
  on: { load(self, scope) { lifecycle.escapedSoulForm(self, scope, entity_soul_soldier); } },
});

export const entity_everlasting_winter_ghast = entity("everlasting_winter_ghast", {
  health: 300,
  size: { width: 0.6, height: 1.8 },
  movement: 0.35,
  attackDamage: 2,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  equipment: {
    table: entities.l_entities_everlasting_winter_ghast_staff_gear,
    drops: {
      mainhand: 0,
    },
  },
  client: {
    geometry: "geometry.everlasting_winter_ghast",
    texture: "textures/entity/everlasting_winter_ghast",
    clips: {
      look: lookAtTarget,
      laser_attack: motion.clip(40,
        motion.rotate("head", motion.at(0, 0, 0, 0), motion.at(3.334, -22.5, 0, 0), motion.at(35.834, -22.5, 0, 0), motion.at(40, 0, 0, 0)),
        motion.rotate("rightLeg", motion.at(0, 0, 0, 0), motion.at(3.334, 0, 0, 5), motion.at(35.834, 0, 0, 5), motion.at(40, 0, 0, 0)),
        motion.rotate("leftLeg", motion.at(0, 0, 0, 0), motion.at(3.334, 0, 0, -5), motion.at(35.834, 0, 0, -5), motion.at(40, 0, 0, 0)),
        motion.rotate("rightArm", motion.at(0, 0, 0, 0), motion.at(3.334, -155.30014, 1.70818, -19.9299), motion.at(35.834, -155.30014, 1.70818, -19.9299), motion.at(40, 0, 0, 0)),
        motion.rotate("rightItem", motion.at(0, 0, 0, 0), motion.at(3.334, 90, 0, 0), motion.at(35.834, 90, 0, 0), motion.at(40, 0, 0, 0)),
      ),
      float: motion.clip(103.334,
        motion.rotate("leftArm", motion.smooth(0, 0, 0, 0), motion.smooth(10, 0, 0, -7.5), motion.smooth(100, 0, 0, -7.5), motion.smooth(103.334, 0, 0, 0)),
        motion.rotate("rightArm", motion.smooth(0, 0, 0, 0), motion.smooth(10, 0, 0, 7.5), motion.smooth(100, 0, 0, 7.5), motion.smooth(103.334, 0, 0, 0)),
        motion.rotate("rightLeg", motion.smooth(0, 0, 0, 0), motion.smooth(10, 0, 0, 7.5), motion.smooth(100, 0, 0, 7.5), motion.smooth(103.334, 0, 0, 0)),
        motion.rotate("leftLeg", motion.smooth(0, 0, 0, 0), motion.smooth(10, 0, 0, -7.5), motion.smooth(100, 0, 0, -7.5), motion.smooth(103.334, 0, 0, 0)),
      ),
    },
    controllers: {
      facing: motion.controller("active", {
        active: { play: [{ clip: "look", when: state => state.behavior !== "roar" && state.behavior !== "sprint" }] },
      }),
    },
  },
  damageResistance: {
    fire: 1,
    fall: 1,
  },
  bossBar: {
    name: "永冬恶魂",
    range: 64,
    darkenSky: false,
  },
  behaviors: winterGhastPatrol,
  on: {
    load(self, scope) {
      skills.winterProtection(self, scope);
      lifecycle.winterGhastArrival(self, scope, entity_everlasting_winter_ghast_anchor, winter.entity_ice_spirit, winter.entity_frozen_ghast);
    },
    tick(self) {
      if (!self.attackTarget?.isAlive) {
        if (self.state !== "idle") return "idle";
      } else if (self.state === "idle") {
        self.data.delete("dec_winter_arrival");
        return "avoid";
      }
    },
  },
  actions: {
    idle: { onEnter: self => { self.equip("mainhand", { item: item_everlasting_winter_staff, count: 1 }); } },
    avoid: {
      behaviors: [...winterGhastPatrol, ai.avoid(5, { targets: ["player", "dec:everlasting_winter_shadow"], distance: 16, walkSpeed: 1, sprintSpeed: 1 })],
      onEnter(self) {
        self.equip("mainhand", { item: item_everlasting_winter_staff, count: 1 });
        skills.winterShadow(self);
      },
      async run(self) {
        await self.waitTicks(60);
        if (!self.attackTarget?.isAlive) return;
        self.actions.start("laser_pose", { interrupt: true });
        skills.winterAvoidSkill(self);
        self.actions.start(pickWinterMelee(), { interrupt: true });
      },
    },
    melee: { behaviors: winterGhastMelee, run: self => skills.winterApproach(self, "melee", pickWinterPhase) },
    roar: {
      behaviors: winterGhastMelee,
      run: self => skills.winterApproach(self, "roar", pickWinterPhase),
      play: "animation.everlasting_winter_ghast.roar",
    },
    sprint: {
      behaviors: winterGhastMelee,
      run: self => skills.winterApproach(self, "sprint", pickWinterPhase),
      onExit(self) { self.actions.stop("winter_pose"); },
    },
    laser_pose: { channel: "winter_pose", play: "laser_attack", duration: 40 },
    sprint_pose: { channel: "winter_pose", play: "animation.everlasting_winter_ghast.sprint", duration: 17 },
    float_pose: { channel: "winter_pose", play: "float", duration: 104 },
    blizzard: {
      behaviors: winterGhastTargeting,
      movement: 0,
      onEnter(self) {
        self.equip("mainhand", { item: item_blizzard_staff, count: 1 });
        // The 20 s camera animation loops independently of the escalating volleys.
        self.run(async actor => {
          while (actor.isAlive) {
            await actor.waitTicks(20);
            skills.winterBlizzardCamera();
            await actor.waitTicks(340);
            skills.winterBlizzardCamera();
            await actor.waitTicks(40);
          }
        }, { channel: "winter_camera" });
      },
      onExit(self) {
        self.cancelAction("winter_camera");
        self.actions.stop("winter_pose");
      },
      async run(self) {
        await skills.winterBlizzard(self);
        if (self.attackTarget?.isAlive) self.actions.start(pickWinterApproach(), { interrupt: true });
      },
    },
  },
});

export const entity_everlasting_winter_ghast_1 = entity("everlasting_winter_ghast_1", {
  health: 350,
  size: { width: 5, height: 5 },
  followRange: 64,
  gravity: false,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "GHAST", scale: 0.25 },
  client: { geometry: "geometry.ghast", texture: "textures/entity/ghast/everlasting_winter_ghast_1" },
  experience: [500, 500],
  damageResistance: {
    fire: 1,
    fall: 1,
  },
  bossBar: {
    name: "永冬恶魂",
    range: 64,
    darkenSky: true,
  },
  behaviors: [
    ai.nearestTarget(0, { targets: ["player", "villager"], mustSee: true }),
    ai.retaliate(1),
    ai.rangedAttack(4, {
      projectile: projectiles.projectile_frozen_ball,
      burstShots: 10,
      burstInterval: 8,
      maxInterval: 40,
      interval: 40,
      distance: 64,
    }),
    ai.lookAtPlayer(6, { distance: 8 }),
    ai.randomLook(7),
  ],
  on: {
    load(self, scope) {
      skills.winterProtection(self, scope);
      lifecycle.winterGhastSecond(self, scope, entity_everlasting_winter_ghast_anchor, skills.winterSecondSummons, skills.winterSecondFormation);
    },
  },
});

export const entity_everlasting_winter_ghast_anchor = entity("everlasting_winter_ghast_anchor", {
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "invisible" },
  behaviors: [],
});

export const entity_frozen_heart = entity(refs.entity_frozen_heart, {
  health: 150,
  size: { width: 1, height: 1 },
  movement: 0.01,
  followRange: 64,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "fly",
  appearance: { model: "geometry" },
  experience: [100, 100],
  client: {
    geometry: "geometry.frozen_heart",
    texture: "textures/entity/frozen_heart",
    clips: {
      look: lookAtTarget,
      move: motion.loop(motion.clip(20,
        motion.rotate("down", motion.smooth(0, 0, 0, 0), motion.smooth(10, 50, 0, 0), motion.smooth(20, 0, 0, 0)),
        motion.move("down", motion.smooth(0, 0, 0, 0), motion.smooth(10, 0, -2, 0), motion.smooth(20, 0, 0, 0)),
        motion.rotate("up", motion.smooth(0, 0, 0, 0), motion.smooth(10, -50, 0, 0), motion.smooth(20, 0, 0, 0)),
        motion.move("up", motion.smooth(0, 0, 0, 0), motion.smooth(10, 0, 2, 0), motion.smooth(20, 0, 0, 0)),
        motion.rotate("left", motion.smooth(0, 0, 0, 0), motion.smooth(10, 0, -50, 0), motion.smooth(20, 0, 0, 0)),
        motion.move("left", motion.smooth(0, 0, 0, 0), motion.smooth(10, 2, 0, 0), motion.smooth(20, 0, 0, 0)),
        motion.rotate("right", motion.smooth(0, 0, 0, 0), motion.smooth(10, 0, 50, 0), motion.smooth(20, 0, 0, 0)),
        motion.move("right", motion.smooth(0, 0, 0, 0), motion.smooth(10, -2, 0, 0), motion.smooth(20, 0, 0, 0)),
        motion.rotate("behind", motion.smooth(0, 0, 0, 0), motion.smooth(10, -70, 0, 0), motion.smooth(20, 0, 0, 0)),
      )),
      cure: motion.clip(46.6666,
        motion.move("head",
          motion.smooth(0, 0, 0, 0), motion.smooth(3.334, 0, 32, 0), motion.smooth(6.666, -32, 0, 0),
          motion.smooth(10, 0, -32, 0), motion.smooth(13.334, 32, 0, 0), motion.smooth(16.666, 0, 32, 0),
          motion.smooth(20, -32, 0, 0), motion.smooth(23.334, 0, -32, 0), motion.smooth(26.666, 32, 0, 0),
          motion.smooth(30, 0, 32, 0), motion.smooth(33.334, -32, 0, 0), motion.smooth(36.666, 0, -32, 0),
          motion.smooth(40, 32, 0, 0), motion.smooth(43.334, 0, 32, 0), motion.smooth(46.666, 0, 0, 0)),
      ),
      go_forward: motion.clip(60, motion.rotate("head", motion.smooth(0, 0, 0, 0), motion.smooth(60, 0, 0, -720))),
    },
    controllers: { hovering: motion.controller("active", { active: { play: ["move", "look"] } }) },
  },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "冰冻之心",
    range: 32,
    darkenSky: false,
  },
  behaviors: frozenHeartPatrol,
  loot: entities.l_entities_frozen_heart,
  on: { load: lifecycle.chooseGhastAttack },
  actions: {
    idle: { duration: 1, next: "repeat" },
    repeat: { behaviors: [...frozenHeartPatrol, ai.rangedAttack(4, {
      projectile: projectiles.projectile_frozen_ball_inaccurated, burstShots: 20, burstInterval: 1, interval: 20, distance: 64,
    })], run: self => skills.choose(self, "repeat", 100, pickHeartPhase) },
    single: { behaviors: [...frozenHeartPatrol, ai.rangedAttack(4, {
      projectile: projectiles.projectile_frozen_ball, burstShots: 20, burstInterval: 4, interval: 40, distance: 64,
    })], run: self => skills.choose(self, "single", 300, pickHeartPhase) },
    cure: { play: "cure", behaviors: frozenHeartPatrol, onEnter: self => self.addEffect("minecraft:regeneration", { duration: 40, amplifier: 6 }),
      run: self => skills.choose(self, "cure", 48, pickHeartAttack) },
    advance: {
      play: "go_forward",
      behaviors: frozenHeartPatrol,
      async run(self) {
        for (let tick = 1; tick <= 60; tick++) {
          await self.waitTicks(1);
          if (tick % 2 === 1 && !lifecycle.advanceHeart(self)) return;
        }
        self.actions.start(pickHeartAttack(), { interrupt: true });
      },
    },
  },
});

const deepHostModel = {
  geometry: "geometry.host_of_deep",
  texture: "textures/entity/illager/host_of_deep",
  clips: {
    look: lookAtTarget,
    // Lower the 24 px body pivot along with the model to keep the feet on the ground.
    size: motion.loop(motion.clip(20, motion.scale("body", 0.9375, 0.9375, 0.9375), motion.move("body", 0, -1.5, 0))),
  },
  controllers: { pose: motion.controller("active", { active: { play: ["size", "look"] } }) },
};

export const entity_host_of_deep_2 = entity("host_of_deep_2", {
  health: 100,
  size: { width: 0.6, height: 1.9 },
  movement: 0.4,
  followRange: 64,
  canClimb: true,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [500, 500],
  equipment: {
    table: entities.l_entities_host_of_deep_gear,
    drops: {
      mainhand: 0,
    },
  },
  on: { load(self, scope) { skills.hostOfDeep(self, scope, 3); } },
  client: deepHostModel,
  bossBar: {
    name: "深渊之主",
    range: 64,
    darkenSky: false,
  },
  behaviors: [...wanderingCaster],
  actions: {
    idle: {
      behaviors: [...wanderingCaster],
      duration: 120,
      next: "ranged_mode",
    },
    ranged_mode: {
      behaviors: [
        ai.float(0),
        ai.rangedAttack(1, {
          projectile: projectiles.projectile_deep_cloud,
          burstShots: 20,
          burstInterval: 6,
          maxInterval: 20,
          interval: 20,
          distance: 64,
        }),
        ai.retaliate(2),
        ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: true }),
        ai.wander(8, { speedMultiplier: 0.6 }),
        ai.lookAtPlayer(9, { distance: 3, probability: 1 }),
      ],
      duration: 160,
      next: "idle",
    },
  },
  loot: entities.l_entities_host_of_deep,
});

export const entity_host_of_deep_1 = entity("host_of_deep_1", {
  health: 400,
  size: { width: 0.6, height: 1.9 },
  movement: 0.4,
  followRange: 64,
  canClimb: true,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  equipment: {
    table: entities.l_entities_host_of_deep_gear,
    drops: {
      mainhand: 0,
    },
  },
  transform: { on: "fatalDamage", into: entity_host_of_deep_2 },
  on: { load(self, scope) { skills.hostOfDeep(self, scope, 2); } },
  client: deepHostModel,
  bossBar: {
    name: "深渊之主",
    range: 64,
    darkenSky: false,
  },
  behaviors: [...wanderingCaster],
  actions: {
    idle: {
      behaviors: [...wanderingCaster],
      duration: 120,
      next: "ranged_mode",
    },
    ranged_mode: {
      behaviors: [
        ai.float(0),
        ai.rangedAttack(1, {
          projectile: projectiles.projectile_deep_cloud,
          burstShots: 20,
          burstInterval: 6,
          maxInterval: 20,
          interval: 20,
          distance: 64,
        }),
        ai.retaliate(2),
        ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: true }),
        ai.wander(8, { speedMultiplier: 0.6 }),
        ai.lookAtPlayer(9, { distance: 3, probability: 1 }),
      ],
      duration: 160,
      next: "idle",
    },
  },
});

export const entity_host_of_deep = entity("host_of_deep", {
  health: 400,
  size: { width: 0.6, height: 1.9 },
  movement: 0.5,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  transform: { on: "fatalDamage", into: entity_host_of_deep_1 },
  on: { load(self, scope) { skills.hostOfDeep(self, scope, 1); } },
  client: deepHostModel,
  bossBar: {
    name: "深渊之主",
    range: 64,
    darkenSky: false,
  },
  behaviors: [...evasiveCaster],
  actions: {
    idle: {
      behaviors: [...evasiveCaster],
      duration: 120,
      next: "ranged_mode",
    },
    ranged_mode: {
      behaviors: [
        ai.float(0),
        ai.rangedAttack(1, {
          projectile: projectiles.projectile_deep_cloud,
          burstShots: 20,
          burstInterval: 6,
          maxInterval: 20,
          interval: 20,
          distance: 64,
        }),
        ai.retaliate(2),
        ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: true }),
        ai.avoid(5, { targets: ["player"], distance: 8 }),
        ai.wander(8, { speedMultiplier: 0.6 }),
        ai.lookAtPlayer(9, { distance: 3, probability: 1 }),
      ],
      duration: 160,
      next: "idle",
    },
  },
});

const pillagerKingPatrol = [
  ai.float(0), ai.retaliate(1),
  ai.nearestTarget(2, { targets: ["player", "villager", vanillaEntities.iron_golem, vanillaEntities.wandering_trader], mustSee: true }),
  ai.wander(7, { speedMultiplier: 1 }), ai.randomLook(8), ai.lookAtPlayer(9, { distance: 8 }),
];

export const entity_king_of_pillager = entity("king_of_pillager", {
  health: 200,
  attackDamage: 4,
  size: { width: 0.6, height: 2 },
  movement: 0.37,
  followRange: 256,
  canClimb: false,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [110, 110],
  equipment: {
    table: entities.l_entities_king_of_pillager_gear,
    drops: {
      mainhand: 0,
    },
  },
  on: {
    load(self, scope) {
      summons.loadWithProtection(self, 100, 100);
      lifecycle.phaseProtection(self, scope, () => self.state === "idle");
    },
    tick: summons.kingOfPillager,
    unload: summons.unload,
  },
  client: {
    geometry: "geometry.king_of_pillager",
    texture: "textures/entity/king_of_pillager",
    clips: { look: lookAtTarget },
    controllers: {
      melee: {
        initial: "locomotion",
        states: {
          locomotion: {
            play: [
              { clip: "look", when: state => state.behavior === "attack" },
              { clip: "animation.king_of_pillager.move", when: state => state.behavior === "attack", weight: state => state.speed },
            ],
            transitions: [{ to: "strike", when: state => state.behavior === "attack" && state.attackProgress > 0 }],
          },
          strike: {
            play: ["animation.king_of_pillager.attack"],
            transitions: [
              { to: "locomotion", when: state => state.behavior !== "attack" },
              { to: "locomotion", when: state => state.finished && state.attackProgress === 0 },
            ],
          },
        },
      },
    },
  },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "掠夺者之王",
    range: 64,
    darkenSky: false,
  },
  behaviors: pillagerKingPatrol,
  actions: {
    idle: {
      behaviors: pillagerKingPatrol,
      play: "animation.king_of_pillager.spawn",
      async run(self) {
        await skills.pillager(self, "idle", 100);
      },
    },
    summon: {
      behaviors: pillagerKingPatrol,
      play: "animation.king_of_pillager.summon",
      async run(self) {
        await skills.pillager(self, "summon", 100);
      },
    },
    attack: {
      behaviors: [...pillagerKingPatrol, ai.meleeAttack(4, { trackTarget: true })],
      async run(self) {
        await skills.pillager(self, "attack", 300);
      },
    },
  },
  loot: entities.l_entities_king_of_pillager,
});

const leavesPatrol = [
  ai.nearestTarget(2, { targets: ["player", "villager", vanillaEntities.iron_golem], mustSee: true }),
  ai.moveTowardsTarget(3, { speedMultiplier: 0.9, distance: 256 }),
  ai.wander(6, { speedMultiplier: 1 }),
  ai.lookAtPlayer(7, { distance: 6, probability: 0.02 }),
  ai.randomLook(8),
];

export const entity_leaves_golem = entity("leaves_golem", {
  health: 200,
  size: { width: 1.4, height: 2.9 },
  movement: 0.3,
  attackDamage: 5,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [100, 100],
  spawnRanges: { attackDamage: [5, 9] },
  on: {
    load(self, scope) {
      lifecycle.protectOnSpawn(self, 0, 100);
      lifecycle.phaseProtection(self, scope, () => self.state === "idle");
    },
  },
  client: {
    geometry: "geometry.leaves_golem",
    texture: "textures/entity/leaves_golem",
    clips: { look: lookAtTarget },
    controllers: {
      melee: {
        initial: "locomotion",
        states: {
          locomotion: {
            play: [
              { clip: "look", when: state => state.behavior === "normal" },
              { clip: "animation.leaves_golem.move", when: state => state.behavior === "normal", weight: state => Math.min(1, state.speed * 1.2) },
            ],
            transitions: [{ to: "strike", when: state => state.behavior === "normal" && state.attackProgress > 0 }],
          },
          strike: {
            play: ["animation.leaves_golem.attack"],
            transitions: [
              { to: "locomotion", when: state => state.behavior !== "normal" },
              { to: "locomotion", when: state => state.finished && state.attackProgress === 0 },
            ],
          },
        },
      },
    },
  },
  damageResistance: {
    fire: 1,
    fall: 1,
  },
  bossBar: {
    name: "绿叶精华",
    range: 64,
    darkenSky: false,
  },
  behaviors: leavesPatrol,
  actions: {
    idle: {
      behaviors: leavesPatrol,
      duration: 100,
      next: "normal",
      play: "animation.leaves_golem.spawn",
    },
    normal: {
      behaviors: [ai.meleeAttack(1, { trackTarget: true }), ...leavesPatrol],
      duration: 200,
      next: "roar",
    },
    roar: {
      run: (self) => skills.roar(self, roarImmunity()),
      play: "animation.leaves_golem.roar",
      behaviors: leavesPatrol,
    },
  },
  loot: entities.l_entities_leaves_golem,
});

export const entity_life_insect = entity("life_insect", {
  health: 40,
  size: { width: 0.4, height: 0.3 },
  movement: 0.3,
  attackDamage: 7,
  followRange: 8,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SILVERFISH",
    texture: "dec:textures/entity/life_insect.png",
  },
  experience: [20, 20],
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "生命虫",
    range: 16,
    darkenSky: false,
  },
  behaviors: [
    ai.float(1),
    ai.retaliate(2),
    ai.nearestTarget(3, { targets: ["player"] }),
    ai.meleeAttack(4, { speedMultiplier: 1, trackTarget: true }),
  ],
  loot: entities.l_entities_life_insect,
});

export const entity_nether_golem = entity("nether_golem", {
  health: 50,
  attackDamage: 5,
  spawnRanges: { attackDamage: [5, 9] },
  size: { width: 0.6, height: 2 },
  movement: 0.25,
  followRange: 64,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "IRON_GOLEM", animation: "native" },
  experience: [50, 50],
  client: { geometry: "geometry.irongolem", texture: "textures/entity/nether_golem" },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "地狱傀儡",
    range: 16,
    darkenSky: false,
  },
  behaviors: [...hostilePatrol],
  actions: {
    idle: { run: self => skills.choose(self, "idle", 1, pickRanged) },
    ranged: { behaviors: [...hostilePatrol, ai.rangedAttack(4, { projectile: projectiles.projectile_sun_energy, interval: 20, maxInterval: 40, distance: 8 })],
      run: self => skills.choose(self, "ranged", 100, () => Math.random() < 1 / 3 ? "ranged" : "attack") },
    attack: { behaviors: [...hostilePatrol, ai.meleeAttack(4, { trackTarget: true })],
      run: self => skills.choose(self, "attack", 300, () => Math.random() < 1 / 3 ? "ranged" : "attack") },
  },
});

export const entity_obsidian_golem = entity("obsidian_golem", {
  health: 250,
  size: { width: 1.4, height: 2.9 },
  movement: 0.2,
  attackDamage: 6,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "layer", layer: "IRON_GOLEM", animation: "native" },
  experience: [60, 60],
  spawnRanges: { attackDamage: [6, 15] },
  client: { geometry: "geometry.irongolem", texture: "textures/entity/obsidian_golem" },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "黑曜石傀儡",
    range: 16,
    darkenSky: false,
  },
  behaviors: [...golemPursuit],
  loot: entities.l_entities_obsidian_golem,
});

export const entity_predators = entity("predators", {
  on: {
    load(self, scope) {
      lifecycle.predatorFlight(self, scope, skills.predatorFlightCue);
    },
  },
  health: 300,
  size: { width: 2.5, height: 4.5 },
  movement: 1,
  attackDamage: 12,
  followRange: 256,
  gravity: false,
  canClimb: false,
  spawnable: true,
  navigation: "fly",
  appearance: { model: "layer", layer: "BAT", animation: "native", scale: 1.75, texture: "dec:textures/entity/predators.png" },
  experience: [200, 200],
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "扑食者",
    range: 64,
    darkenSky: false,
  },
  behaviors: [ai.nearestTarget(1, { targets: ["player"], mustSee: false })],
  actions: {
    idle: {
      behaviors: [ai.nearestTarget(1, { targets: ["player"], mustSee: false })],
      async run(self) {
        await skills.predator(self, "idle", 100);
      },
    },
    summon: {
      behaviors: [ai.nearestTarget(1, { targets: ["player"], mustSee: false })],
      async run(self) {
        await skills.predator(self, "summon", 100);
      },
    },
    attack: {
      behaviors: [ai.nearestTarget(1, { targets: ["player"], mustSee: false })],
      async run(self) {
        await skills.predator(self, "attack", 400);
      },
    },
  },
  loot: entities.l_entities_predators,
});

const crystalModel = {
  geometry: "geometry.radiate_crystal",
  clips: {
    span: motion.loop(motion.clip(41.6,
      motion.rotate("outside", motion.at(0, 0, 0, 0), motion.at(20.8, 180, 180, 0), motion.at(41.6, 360, 360, 0)),
      motion.rotate("inside", motion.at(0, 45, 0, 45), motion.at(20.8, 45, 180, 45), motion.at(41.6, 45, 360, 45)),
    )),
    float: motion.loop(motion.clip(124.8,
      motion.move("radiate_crystal", motion.at(0, 0, 0, 0), motion.at(62.4, 0, 7, 0), motion.smooth(124.8, 0, 0, 0)),
    )),
  },
  controllers: { hovering: motion.controller("active", { active: { play: ["span", "float"] } }) },
};

export const entity_radiate_crystal = entity("radiate_crystal", {
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  client: { ...crystalModel, texture: "textures/entity/radiate_crystal" },
  bossBar: {
    name: "污染",
    range: 64,
    darkenSky: false,
  },
  behaviors: [],
  on: { load(self, scope) { summons.radiateCrystal(self, scope, entity_dark_werewolf); } },
});

export const entity_shadow_crystal = entity(refs.entity_shadow_crystal, {
  on: { load(self, scope) { summons.shadowCrystal(self, scope, entity_baby_ender_dragon); } },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  client: { ...crystalModel, texture: "textures/entity/shadow_crystal" },
  bossBar: {
    name: "暗影侵袭",
    range: 64,
    darkenSky: false,
  },
  behaviors: [],
});

export const entity_shadow_soul_1 = entity("shadow_soul_1", {
  health: 200,
  attackDamage: 14,
  size: { width: 0.6, height: 1.8 },
  movement: 0.15,
  followRange: 16,
  canClimb: true,
  knockbackResistance: 0.7,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [100, 100],
  client: {
    ...soulModel,
    texture: "textures/entity/shadow_soul/shadow_soul_1_entity",
    render: { material: { blend: "translucent", tint: [1, 1, 1, state => state.behavior === "idle" ? 160 / 255 : 1] } },
  },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "暗影之魂",
    range: 64,
    darkenSky: false,
  },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player"], mustSee: true }),
    ai.avoid(5, { targets: ["player"], distance: 16, walkSpeed: 1, sprintSpeed: 1.2 }),
    ai.wander(6, { speedMultiplier: 1 }),
    ai.randomLook(7),
    ai.lookAtPlayer(8, { distance: 8 }),
  ],
  on: { load(self, scope) { lifecycle.shadowSoul(self, scope, entity_shadow_soul_2, entity_entity_soul_1, true); } },
  actions: {
    idle: {},
    attack: { movement: 0.25, behaviors: [...hostilePatrol, ai.meleeAttack(3, { trackTarget: false })] },
    solo: { movement: 0.35, behaviors: [...hostilePatrol, ai.meleeAttack(3, { trackTarget: false })] },
  },
});

export const entity_shadow_soul_2 = entity("shadow_soul_2", {
  health: 200,
  attackDamage: 14,
  size: { width: 0.6, height: 1.8 },
  movement: 0.15,
  followRange: 16,
  canClimb: true,
  knockbackResistance: 0.7,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  experience: [100, 100],
  client: {
    ...soulModel,
    texture: "textures/entity/shadow_soul/shadow_soul_2_entity",
    render: { material: { blend: "translucent", tint: [1, 1, 1, state => state.behavior === "idle" ? 160 / 255 : 1] } },
  },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "暗影之魂",
    range: 64,
    darkenSky: false,
  },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player"], mustSee: true }),
    ai.avoid(5, { targets: ["player"], distance: 16, walkSpeed: 1, sprintSpeed: 1.2 }),
    ai.wander(6, { speedMultiplier: 1 }),
    ai.randomLook(7),
    ai.lookAtPlayer(8, { distance: 8 }),
  ],
  on: { load(self, scope) { lifecycle.shadowSoul(self, scope, entity_shadow_soul_1, entity_entity_soul_1, false); } },
  actions: {
    idle: {},
    attack: { movement: 0.25, behaviors: [...hostilePatrol, ai.meleeAttack(3, { trackTarget: false })] },
    solo: { movement: 0.35, behaviors: [...hostilePatrol, ai.meleeAttack(3, { trackTarget: false })] },
  },
});

export const entity_skeleton_knight_commander = entity(refs.entity_skeleton_knight_commander, {
  health: 100,
  attackDamage: 5,
  size: { width: 0.6, height: 1.9 },
  movement: 0.3,
  followRange: 32,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "SKELETON",
    texture: "dec:textures/entity/skeleton/skeleton_knight_commander.png",
  },
  experience: [10, 10],
  equipment: {
    table: entities.l_entities_skeleton_knight_commander_gear,
    drops: {
      mainhand: 0,
      head: 0.01,
      chest: 0.01,
      legs: 0.01,
      feet: 0.01,
    },
  },
  spawnRanges: { health: [100, 150] },
  bossBar: {
    name: "骷髅骑士长",
    range: 16,
    darkenSky: false,
  },
  behaviors: [
    ai.float(0),
    ai.retaliate(2),
    ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: true }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  on: { tick: lifecycle.commanderRange },
  actions: {
    idle: {},
    melee: { behaviors: [...hostilePatrol, ai.meleeAttack(4, { speedMultiplier: 1.25, trackTarget: true })] },
    ranged: { behaviors: [...hostilePatrol, ai.rangedAttack(4, { projectile: vanillaEntities.arrow, interval: 20, maxInterval: 60, distance: 32 })] },
  },
});

export const entity_star = entity("star", {
  health: 45,
  size: { width: 1, height: 1 },
  movement: 0.005,
  followRange: 64,
  gravity: false,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "fly",
  appearance: { model: "geometry" },
  experience: [15, 15],
  spawnRanges: { health: [45, 55] },
  client: {
    geometry: "geometry.star",
    texture: "textures/entity/star",
    clips: {
      span: motion.loop(motion.clip(31.4,
        // The light and planet are separate roots. Scale the light pivot by the same factor.
        motion.scale("planet", 1.5, 1.5, 1.5),
        motion.scale("light", 1.5, 1.5, 1.5),
        motion.move("light", -0.23077, 3.46154, -0.23077),
        motion.rotate("light", motion.at(0, 0, 0, 0), motion.at(11.334, 0, -90, 0), motion.at(20.666, 0, -180, 0), motion.at(31.334, 0, -270, 0)),
      )),
    },
    controllers: { spin: motion.controller("active", { active: { play: ["span"] } }) },
  },
  bossBar: {
    name: "星星",
    range: 16,
    darkenSky: false,
  },
  behaviors: [
    ai.float(0),
    ai.fleeSun(1, { speedMultiplier: 1 }),
    ai.retaliate(2),
    ai.rangedAttack(3, {
      projectile: projectiles.projectile_spots,
      burstShots: 30,
      burstInterval: 6,
      maxInterval: 60,
      interval: 60,
      distance: 64,
    }),
    ai.nearestTarget(4, { targets: ["player", "villager"], mustSee: false }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  loot: entities.l_entities_star,
});

export const entity_swamp_golem = entity("swamp_golem", {
  health: 110,
  attackDamage: 5,
  spawnRanges: { attackDamage: [5, 7] },
  size: { width: 0.6, height: 2 },
  movement: 0.25,
  followRange: 64,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "amphibious",
  appearance: { model: "layer", layer: "IRON_GOLEM", animation: "native" },
  experience: [40, 40],
  client: { geometry: "geometry.irongolem", texture: "textures/entity/swamp_golem" },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "沼泽巨怪",
    range: 16,
    darkenSky: false,
  },
  behaviors: [
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
    ai.wander(7, { speedMultiplier: 1 }),
    ai.randomLook(8),
    ai.lookAtPlayer(9, { distance: 8 }),
  ],
  loot: entities.l_entities_swamp_golem,
  actions: {
    idle: { run: self => skills.choose(self, "idle", 1, pickRanged) },
    ranged: { behaviors: [...hostilePatrol, ai.rangedAttack(4, { projectile: projectiles.projectile_poison_spit, interval: 20, burstShots: 2, distance: 8 })],
      run: self => skills.choose(self, "ranged", 100, () => Math.random() < 0.5 ? "spurt" : pickRanged()) },
    attack: { behaviors: [...hostilePatrol, ai.meleeAttack(4, { trackTarget: true })],
      run: self => skills.choose(self, "attack", 200, () => Math.random() < 0.5 ? "spurt" : pickRanged()) },
    spurt: { onEnter: skills.poisonBurst, run: self => skills.choose(self, "spurt", 20, pickRanged) },
  },
});

export const entity_vengeful_ghost = entity("vengeful_ghost", {
  health: 30,
  size: { width: 0.6, height: 1.9 },
  movement: 0.3,
  attackDamage: 6,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "ZOMBIE",
    texture: "dec:textures/entity/vengeful_ghost.png",
  },
  bossBar: {
    name: "怨魂",
    range: 16,
    darkenSky: false,
  },
  behaviors: [
    ai.nearestTarget(2, { targets: ["player"], mustSee: true }),
    ai.meleeAttack(3),
    ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
  ],
});

let immuneToRoar: ReadonlySet<string> | undefined;
function roarImmunity(): ReadonlySet<string> {
  return immuneToRoar ??= new Set([
    ...roarImmuneCreatures,
    entity_abyssal_controller,
    entity_ash_horse,
    entity_ash_horse_head,
    entity_ash_knight,
    entity_ash_knight_head,
    entity_ash_sword,
    entity_baby_ender_dragon,
    entity_dark_werewolf,
    entity_enchant_illager,
    entity_enchant_illager_1,
    entity_enchant_illager_2,
    entity_entity_soul,
    entity_entity_soul_1,
    entity_escaped_soul,
    entity_escaped_soul_1,
    entity_escaped_soul_2,
    entity_escaped_soul_3,
    entity_escaped_soul_entity,
    entity_everlasting_winter_ghast,
    entity_everlasting_winter_ghast_1,
    entity_frozen_heart,
    entity_host_of_deep,
    entity_host_of_deep_1,
    entity_host_of_deep_2,
    entity_king_of_pillager,
    entity_leaves_golem,
    entity_life_insect,
    entity_nether_golem,
    entity_obsidian_golem,
    entity_predators,
    entity_shadow_soul_1,
    entity_shadow_soul_2,
    entity_skeleton_knight_commander,
    entity_star,
    entity_swamp_golem,
  ].map((type) => world.typeId(type)));
}

registerBosses(
  entity_abyssal_controller,
  entity_ash_horse,
  entity_ash_horse_head,
  entity_ash_horse_head_tp_anchor,
  entity_ash_knight,
  entity_ash_knight_head,
  entity_ash_knight_head_tp_anchor,
  entity_ash_sword,
  entity_enchant_illager,
  entity_enchant_illager_1,
  entity_enchant_illager_2,
  entity_entity_soul,
  entity_entity_soul_1,
  entity_escaped_soul,
  entity_escaped_soul_1,
  entity_escaped_soul_2,
  entity_escaped_soul_3,
  entity_escaped_soul_entity,
  entity_everlasting_winter_ghast,
  entity_everlasting_winter_ghast_1,
  entity_everlasting_winter_ghast_anchor,
  entity_host_of_deep,
  entity_host_of_deep_1,
  entity_host_of_deep_2,
  entity_king_of_pillager,
  entity_leaves_golem,
  entity_predators,
  entity_radiate_crystal,
  entity_shadow_crystal,
  entity_shadow_soul_1,
  entity_shadow_soul_2,
);
