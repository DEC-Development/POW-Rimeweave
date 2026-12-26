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
import { ai, defineEntity } from "@dec-development/rimeweave/entity";
import { entity_ash_sword_phantom } from "./creatures/nether-and-end.mts";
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

export const entity_abyssal_controller = defineEntity({
  id: "abyssal_controller",
  on: { load: summons.abyssalController },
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
  },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "深海牢笼",
    range: 64,
    darkenSky: false,
  },
  behaviors: [
    ai.float(0),
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: false }),
    ai.rangedAttack(4, {
      projectile: projectiles.projectile_wave_energy_inaccurated,
      burstShots: 10,
      burstInterval: 1,
      maxInterval: 20,
      interval: 20,
      distance: 64,
    }),
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  actions: {
    idle: {
      behaviors: [
        ai.float(0),
        ai.retaliate(1),
        ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: false }),
        ai.rangedAttack(4, {
          projectile: projectiles.projectile_wave_energy_inaccurated,
          burstShots: 10,
          burstInterval: 1,
          maxInterval: 20,
          interval: 20,
          distance: 64,
        }),
        ai.wander(5, { speedMultiplier: 1 }),
        ai.randomLook(6),
        ai.lookAtPlayer(7, { distance: 8 }),
      ],
      duration: 140,
      next: "accurate_shoot",
    },
    accurate_shoot: {
      behaviors: [
        ai.float(0),
        ai.rangedAttack(1, {
          projectile: projectiles.projectile_wave_energy,
          maxInterval: 20,
          interval: 20,
          distance: 64,
        }),
        ai.retaliate(2),
        ai.nearestTarget(3, { targets: ["player", "villager"], mustSee: false }),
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

export const entity_ash_horse = defineEntity({
  id: "ash_horse",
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
    controllers: {
      locomotion: {
        initial: "walk",
        states: {
          walk: {
            play: ["animation.ash_horse.stay", { clip: "animation.ash_horse.walk", when: state => state.behavior !== "summon", weight: state => state.speed }],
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
  behaviors: [...hostilePatrol],
  on: {
    load(self, scope) {
      summons.loadWithProtection(self, 100);
      scope.interval(() => {
        for (const knight of self.passengers) {
          if (world.matchesType(knight, refs.entity_ash_knight)) knight.addEffect("minecraft:resistance", { duration: 40, amplifier: 7 });
        }
      }, 20);
    },
    tick: summons.ashHorse,
    unload: summons.unload,
  },
  actions: {
    idle: { run: self => skills.choose(self, "idle", 100, () => Math.random() < 5 / 8 ? "summon" : "attack") },
    summon: {
      behaviors: hostilePatrol,
      run: self => skills.choose(self, "summon", 40, () => Math.random() < 5 / 8 ? "summon" : "attack"),
      play: "animation.ash_horse.summon",
    },
    attack: { behaviors: [...hostilePatrol, ai.meleeAttack(4, { trackTarget: true })], run: skills.ashHorseAttack },
  },
});

export const entity_ash_horse_head = defineEntity({
  id: "ash_horse_head",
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
  client: { geometry: "geometry.ash_horse_head", texture: "textures/entity/ash_horse" },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "灰烬马的头",
    range: 32,
    darkenSky: false,
  },
  behaviors: [
    ai.float(0),
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player"], mustSee: true }),
    ai.wander(3),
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
  on: { load(self, scope) { skills.ashHeadSkills(self, scope, entity_ash_horse_head_tp_anchor, 260, 320, false); } },
});

export const entity_ash_horse_head_tp_anchor = defineEntity({
  id: "ash_horse_head_tp_anchor",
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

export const entity_ash_knight = defineEntity({
  ...refs.entity_ash_knight,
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
    controllers: {
      melee: {
        initial: "locomotion",
        states: {
          locomotion: {
            play: [{ clip: "animation.ash_knight.walk", when: state => state.behavior !== "summon", weight: state => state.speed }],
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
  behaviors: [
    ai.float(0),
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: false }),
    ai.wander(7, { speedMultiplier: 1 }),
    ai.randomLook(8),
    ai.lookAtPlayer(9, { distance: 8 }),
  ],
  on: {
    load(self, scope) {
      summons.loadWithProtection(self, 100);
      lifecycle.ashKnightMovement(self, scope, entity_ash_horse, entity_ash_sword_phantom, skills.ashThorn);
    },
    tick: summons.ashKnight,
    unload: summons.unload,
  },
  actions: {
    idle: { run: self => skills.choose(self, "idle", 100, pickKnightPhase) },
    summon: {
      behaviors: hostilePatrol,
      run: self => skills.choose(self, "summon", 80, pickKnightPhase),
      play: "animation.ash_knight.summon",
    },
    attack: { behaviors: [...hostilePatrol, ai.meleeAttack(4, { trackTarget: true })], run: self => skills.choose(self, "attack", 440, pickKnightPhase) },
    swords: { onEnter: skills.ashSwordVolley, run: self => skills.choose(self, "swords", 60, () => Math.random() < 1 / 3 ? "summon" : "attack") },
    thorns: { onEnter: skills.ashThorn, run: self => skills.choose(self, "thorns", 60, () => Math.random() < 1 / 3 ? "summon" : "attack") },
  },
});

export const entity_ash_knight_head = defineEntity({
  id: "ash_knight_head",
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
  client: { geometry: "geometry.ash_knight_head", texture: "textures/entity/ash_knight" },
  bossBar: {
    name: "灰烬之首",
    range: 32,
    darkenSky: false,
  },
  behaviors: [
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
    ai.lookAtPlayer(8, { distance: 8 }),
  ],
  loot: entities.l_entities_ash_knight_head,
  on: { load(self, scope) { skills.ashHeadSkills(self, scope, entity_ash_knight_head_tp_anchor, 140, 180, true); } },
});

export const entity_ash_knight_head_tp_anchor = defineEntity({
  id: "ash_knight_head_tp_anchor",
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

export const entity_ash_sword = defineEntity({
  id: "ash_sword",
  on: {
    load(self, scope) {
      lifecycle.dive(self, scope, 10, 4, 10);
    },
  },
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
  client: { geometry: "geometry.ash_sword", texture: "textures/items/dust_destroyer" },
  bossBar: {
    name: "灰烬之刃",
    range: 32,
    darkenSky: false,
  },
  behaviors: [ai.nearestTarget(1, { targets: ["player"], mustSee: false })],
  loot: entities.l_entities_ash_sword,
});

export const entity_baby_ender_dragon = defineEntity({
  id: "baby_ender_dragon",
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
    controllers: {
      flight: {
        initial: "flying",
        states: { flying: { play: ["animation.dragon_small.fly"] } },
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

export const entity_dark_werewolf = defineEntity({
  ...refs.entity_dark_werewolf,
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
  client: { geometry: "geometry.werewolf", texture: "textures/entity/dark_werewolf" },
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

export const entity_enchant_illager_2 = defineEntity({
  id: "enchant_illager_2",
  health: 400,
  size: { width: 0.6, height: 1.9 },
  movement: 0.3,
  attackDamage: 1,
  followRange: 256,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "VINDICATOR",
    texture: "dec:textures/entity/illager/enchant_illager_2.png",
  },
  experience: [300, 300],
  equipment: {
    table: entities.l_entities_enchant_illager_gear,
    drops: {
      mainhand: 0.1,
    },
  },
  bossBar: {
    name: "附魔师",
    range: 64,
    darkenSky: false,
  },
  behaviors: [
    ai.float(0),
    ai.retaliate(1),
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
    ai.meleeAttack(3, { speedMultiplier: 1, trackTarget: false }),
    ai.wander(9, { speedMultiplier: 1 }),
    ai.lookAtPlayer(10, { distance: 8, probability: 0.02 }),
  ],
  loot: entities.l_entities_enchant_illager,
});

export const entity_enchant_illager_1 = defineEntity({
  id: "enchant_illager_1",
  health: 700,
  size: { width: 0.6, height: 1.9 },
  movement: 0.55,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 0.5,
  spawnable: false,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "EVOKER",
    texture: "dec:textures/entity/illager/enchant_illager.png",
  },
  transform: { on: "fatalDamage", into: entity_enchant_illager_2 },
  on: { load: summons.load, tick: summons.enchantIllagerSecond, unload: summons.unload },
  bossBar: {
    name: "附魔师",
    range: 64,
    darkenSky: false,
  },
  behaviors: [...evasiveCaster],
});

export const entity_enchant_illager = defineEntity({
  id: "enchant_illager",
  health: 700,
  size: { width: 0.6, height: 1.9 },
  movement: 0.55,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 0.5,
  spawnable: true,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "EVOKER",
    texture: "dec:textures/entity/illager/enchant_illager.png",
  },
  transform: { on: "fatalDamage", into: entity_enchant_illager_1 },
  on: { load: self => summons.loadWithProtection(self, 100, 100), tick: summons.enchantIllager, unload: summons.unload },
  bossBar: {
    name: "附魔师",
    range: 64,
    darkenSky: false,
  },
  behaviors: [...evasiveCaster],
  actions: {
    idle: { duration: 100, next: "choose" },
    choose: { async run(self) {
      await self.waitTicks(1);
      self.actions.start(Math.random() < 1 / 3 ? "summon" : "roar", { interrupt: true });
    } },
    summon: { behaviors: evasiveCaster, duration: 400, next: "choose" },
    roar: {
      behaviors: evasiveCaster,
      async run(self) {
        while (!self.attackTarget?.isAlive) await self.waitTicks(1);
        await self.waitTicks(40);
        skills.knockbackRoar(self, 4, 3, 6, 0.4, target => target.isHostile);
        self.actions.start("choose", { interrupt: true });
      },
    },
  },
});

export const entity_entity_soul = defineEntity({
  id: "entity_soul",
  health: 170,
  size: { width: 0.6, height: 1.8 },
  movement: 0.5,
  followRange: 256,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  on: { load: summons.load, tick: summons.soul, unload: summons.unload },
  client: { geometry: "geometry.escaped_soul", texture: "textures/entity/entity_soul" },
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

export const entity_entity_soul_1 = defineEntity({
  id: "entity_soul_1",
  health: 100,
  size: { width: 0.6, height: 1.8 },
  movement: 0.5,
  followRange: 256,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  on: { load: summons.load, tick: summons.soul, unload: summons.unload },
  client: { geometry: "geometry.escaped_soul", texture: "textures/entity/entity_soul" },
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

export const entity_escaped_soul_3 = defineEntity({
  id: "escaped_soul_3",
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

export const entity_escaped_soul_2 = defineEntity({
  id: "escaped_soul_2",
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
  client: {
    geometry: "geometry.escaped_soul",
    texture: "textures/entity/escaped_soul/escaped_soul_entity",
  },
  bossBar: {
    name: "逃逸之魂",
    range: 2,
    darkenSky: false,
  },
  behaviors: [],
});

export const entity_escaped_soul_1 = defineEntity({
  id: "escaped_soul_1",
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
  client: {
    geometry: "geometry.escaped_soul",
    texture: "textures/entity/escaped_soul/escaped_soul_entity",
  },
  bossBar: {
    name: "逃逸之魂",
    range: 2,
    darkenSky: false,
  },
  behaviors: [],
});

export const entity_escaped_soul = defineEntity({
  id: "escaped_soul",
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
    geometry: "geometry.escaped_soul",
    texture: "textures/entity/escaped_soul/escaped_soul_soul",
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

export const entity_escaped_soul_entity = defineEntity({
  id: "escaped_soul_entity",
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
  client: {
    geometry: "geometry.escaped_soul",
    texture: "textures/entity/escaped_soul/escaped_soul_entity",
  },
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

export const entity_everlasting_winter_ghast = defineEntity({
  id: "everlasting_winter_ghast",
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
  },
  damageResistance: {
    fire: 1,
  },
  bossBar: {
    name: "永冬恶魂",
    range: 64,
    darkenSky: false,
  },
  behaviors: winterGhastPatrol,
  on: {
    load(self, scope) {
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
      behaviors: [...winterGhastPatrol, ai.avoid(5, { targets: ["player", "dec:everlasting_winter_shadow"], distance: 16 })],
      onEnter(self) {
        self.equip("mainhand", { item: item_everlasting_winter_staff, count: 1 });
        lifecycle.ownedSpawn(self, winter.entity_everlasting_winter_shadow);
      },
      async run(self) {
        await self.waitTicks(60);
        if (!self.attackTarget?.isAlive) return;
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
      play: "animation.everlasting_winter_ghast.sprint",
    },
    blizzard: {
      behaviors: winterGhastTargeting,
      movement: 0,
      onEnter: self => { self.equip("mainhand", { item: item_blizzard_staff, count: 1 }); },
      // Keep the existing timed volley until the archived script handler is available.
      async run(self) {
        for (let i = 0; i < 20; i++) {
          await self.waitTicks(20);
          if (!self.attackTarget?.isAlive) return;
          skills.winterBlizzard(self);
        }
        self.actions.start(pickWinterApproach(), { interrupt: true });
      },
    },
  },
});

export const entity_everlasting_winter_ghast_1 = defineEntity({
  id: "everlasting_winter_ghast_1",
  health: 350,
  size: { width: 5, height: 5 },
  followRange: 64,
  gravity: false,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: {
    model: "layer",
    layer: "GHAST",
    texture: "dec:textures/entity/ghast/everlasting_winter_ghast_1.png",
  },
  experience: [500, 500],
  damageResistance: {
    fire: 1,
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
  ],
  on: { load(self, scope) { lifecycle.winterGhastSecond(self, scope, entity_everlasting_winter_ghast_anchor, skills.winterSecondSummons, skills.winterSecondFormation); } },
});

export const entity_everlasting_winter_ghast_anchor = defineEntity({
  id: "everlasting_winter_ghast_anchor",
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

export const entity_frozen_heart = defineEntity({
  ...refs.entity_frozen_heart,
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
  client: { geometry: "geometry.frozen_heart", texture: "textures/entity/frozen_heart" },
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
    cure: { behaviors: frozenHeartPatrol, onEnter: self => self.addEffect("minecraft:regeneration", { duration: 40, amplifier: 6 }),
      run: self => skills.choose(self, "cure", 48, pickHeartAttack) },
    advance: { behaviors: frozenHeartPatrol, onTick: lifecycle.advanceHeart,
      run: self => skills.choose(self, "advance", 60, pickHeartAttack) },
  },
});

export const entity_host_of_deep_2 = defineEntity({
  id: "host_of_deep_2",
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
  on: { load(self, scope) {
    summons.load(self);
    summons.deepHostSkills(self, scope, true, [entity_host_of_deep, entity_host_of_deep_1, entity_host_of_deep_2]);
  }, tick: summons.hostOfDeepThird, unload: summons.unload },
  client: { geometry: "geometry.host_of_deep", texture: "textures/entity/illager/host_of_deep" },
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

export const entity_host_of_deep_1 = defineEntity({
  id: "host_of_deep_1",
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
  on: { load(self, scope) {
    summons.load(self);
    summons.deepHostSkills(self, scope, false, [entity_host_of_deep, entity_host_of_deep_1, entity_host_of_deep_2]);
  }, tick: summons.hostOfDeepSecond, unload: summons.unload },
  client: { geometry: "geometry.host_of_deep", texture: "textures/entity/illager/host_of_deep" },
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

export const entity_host_of_deep = defineEntity({
  id: "host_of_deep",
  health: 400,
  size: { width: 0.6, height: 1.9 },
  movement: 0.5,
  followRange: 64,
  canClimb: true,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
  transform: { on: "fatalDamage", into: entity_host_of_deep_1 },
  on: { load: summons.load, tick: summons.hostOfDeep, unload: summons.unload },
  client: { geometry: "geometry.host_of_deep", texture: "textures/entity/illager/host_of_deep" },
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

export const entity_king_of_pillager = defineEntity({
  id: "king_of_pillager",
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
  on: { load: self => summons.loadWithProtection(self, 100, 100), tick: summons.kingOfPillager, unload: summons.unload },
  client: {
    geometry: "geometry.king_of_pillager",
    texture: "textures/entity/king_of_pillager",
    controllers: {
      melee: {
        initial: "locomotion",
        states: {
          locomotion: {
            play: [{ clip: "animation.king_of_pillager.move", when: state => state.behavior === "attack", weight: state => state.speed }],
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
  behaviors: [...hostilePatrol],
  actions: {
    idle: {
      behaviors: [...hostilePatrol],
      play: "animation.king_of_pillager.spawn",
      async run(self) {
        await skills.pillager(self, "idle", 100);
      },
    },
    summon: {
      behaviors: [...hostilePatrol],
      play: "animation.king_of_pillager.summon",
      async run(self) {
        await skills.pillager(self, "summon", 100);
      },
    },
    attack: {
      behaviors: [...hostilePatrol, ai.meleeAttack(4, { trackTarget: true })],
      async run(self) {
        await skills.pillager(self, "attack", 300);
      },
    },
  },
  loot: entities.l_entities_king_of_pillager,
});

export const entity_leaves_golem = defineEntity({
  id: "leaves_golem",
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
  on: { load: self => { lifecycle.protectOnSpawn(self, 100, 100); } },
  client: {
    geometry: "geometry.leaves_golem",
    texture: "textures/entity/leaves_golem",
    controllers: {
      melee: {
        initial: "locomotion",
        states: {
          locomotion: {
            play: [{ clip: "animation.leaves_golem.move", when: state => state.behavior === "normal", weight: state => state.speed }],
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
  },
  bossBar: {
    name: "绿叶精华",
    range: 64,
    darkenSky: false,
  },
  behaviors: [
    ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
    ai.moveTowardsTarget(3, { speedMultiplier: 0.9 }),
    ai.wander(6, { speedMultiplier: 1 }),
    ai.lookAtPlayer(7, { distance: 6, probability: 0.02 }),
    ai.randomLook(8),
  ],
  actions: {
    idle: {
      behaviors: [
        ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
        ai.moveTowardsTarget(3, { speedMultiplier: 0.9 }),
        ai.wander(6, { speedMultiplier: 1 }),
        ai.lookAtPlayer(7, { distance: 6, probability: 0.02 }),
        ai.randomLook(8),
      ],
      duration: 100,
      next: "normal",
      play: "animation.leaves_golem.spawn",
    },
    normal: {
      behaviors: [...golemPursuit],
      duration: 200,
      next: "roar",
    },
    roar: {
      run: (self) => skills.roar(self, roarImmunity()),
      play: "animation.leaves_golem.roar",
      behaviors: [
        ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
        ai.moveTowardsTarget(3, { speedMultiplier: 0.9 }),
        ai.wander(6, { speedMultiplier: 1 }),
        ai.lookAtPlayer(7, { distance: 6, probability: 0.02 }),
        ai.randomLook(8),
      ],
    },
  },
  loot: entities.l_entities_leaves_golem,
});

export const entity_life_insect = defineEntity({
  id: "life_insect",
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

export const entity_nether_golem = defineEntity({
  id: "nether_golem",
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
  appearance: { model: "geometry" },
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

export const entity_obsidian_golem = defineEntity({
  id: "obsidian_golem",
  health: 250,
  size: { width: 1.4, height: 2.9 },
  movement: 0.2,
  attackDamage: 6,
  followRange: 64,
  canClimb: true,
  knockbackResistance: 1,
  spawnable: true,
  navigation: "walk",
  appearance: { model: "geometry" },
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

export const entity_predators = defineEntity({
  id: "predators",
  on: {
    load(self, scope) {
      lifecycle.dive(self, scope, 12, 100, 100, "attack");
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
  appearance: { model: "layer", layer: "BAT", texture: "dec:textures/entity/predators.png" },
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

export const entity_radiate_crystal = defineEntity({
  id: "radiate_crystal",
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  client: { geometry: "geometry.radiate_crystal", texture: "textures/entity/radiate_crystal" },
  bossBar: {
    name: "污染",
    range: 64,
    darkenSky: false,
  },
  behaviors: [],
  on: { load(self, scope) { summons.radiateCrystal(self, scope, entity_dark_werewolf); } },
});

export const entity_shadow_crystal = defineEntity({
  ...refs.entity_shadow_crystal,
  on: { load(self, scope) { summons.shadowCrystal(self, scope, entity_baby_ender_dragon); } },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "geometry" },
  client: { geometry: "geometry.radiate_crystal", texture: "textures/entity/shadow_crystal" },
  bossBar: {
    name: "暗影侵袭",
    range: 64,
    darkenSky: false,
  },
  behaviors: [],
});

export const entity_shadow_soul_1 = defineEntity({
  id: "shadow_soul_1",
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
    geometry: "geometry.escaped_soul",
    texture: "textures/entity/shadow_soul/shadow_soul_1_entity",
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
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  on: { load(self, scope) { lifecycle.shadowSoul(self, scope, entity_shadow_soul_2, entity_entity_soul_1, true); } },
  actions: {
    idle: {},
    attack: { behaviors: [...hostilePatrol, ai.meleeAttack(3, { trackTarget: true })] },
    solo: { behaviors: [...hostilePatrol, ai.meleeAttack(3, { trackTarget: true })] },
  },
});

export const entity_shadow_soul_2 = defineEntity({
  id: "shadow_soul_2",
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
    geometry: "geometry.escaped_soul",
    texture: "textures/entity/shadow_soul/shadow_soul_2_entity",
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
    ai.wander(5, { speedMultiplier: 1 }),
    ai.randomLook(6),
    ai.lookAtPlayer(7, { distance: 8 }),
  ],
  on: { load(self, scope) { lifecycle.shadowSoul(self, scope, entity_shadow_soul_1, entity_entity_soul_1, false); } },
  actions: {
    idle: {},
    attack: { behaviors: [...hostilePatrol, ai.meleeAttack(3, { trackTarget: true })] },
    solo: { behaviors: [...hostilePatrol, ai.meleeAttack(3, { trackTarget: true })] },
  },
});

export const entity_skeleton_knight_commander = defineEntity({
  ...refs.entity_skeleton_knight_commander,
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

export const entity_star = defineEntity({
  id: "star",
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
  client: { geometry: "geometry.star", texture: "textures/entity/star" },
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

export const entity_swamp_golem = defineEntity({
  id: "swamp_golem",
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
  appearance: { model: "geometry" },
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

export const entity_vengeful_ghost = defineEntity({
  id: "vengeful_ghost",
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
