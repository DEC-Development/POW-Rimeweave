import {
  entity_elf_of_deep,
  entity_real_soul,
  entity_shadow_of_deep,
  entity_soul,
  entity_soul_soldier,
} from "./creatures/spirits.mts";
import * as summons from "./creatures/summons.mts";
import { entity_blackstone_thorn, entity_illusioner_blindness } from "./devices.mts";
import { entity_illusion_zombie } from "./references.mts";
import { world, type Entity, type EntityType } from "@dec-development/rimeweave/runtime";
import { protectOnSpawn } from "./skills.mts";

type Position = Entity["position"];
type Frame = { self: Entity; target: Entity; age: number; expiry: Map<string, number> };
// A cast yields ticks until its next step and returns its cooldown on completion.
type Cast = Generator<number, number, Frame>;
type Offer = (weight: number, cast: Cast) => void;
type Select = (frame: Frame, distance: number, offer: Offer) => void;

interface Caster {
  age: number;
  ready: number;
  active?: Cast;
  expiry: Map<string, number>;
}

const casters = new Map<string, Caster>();

export function load(self: Entity): void {
  loadWithProtection(self, 0);
}

export function loadWithProtection(self: Entity, resistance: number, slowness = 0): void {
  const first = protectOnSpawn(self, resistance, slowness);
  casters.set(self.id, { age: 0, ready: first ? resistance : 0, expiry: new Map() });
}

export function unload(self: Entity): void {
  casters.delete(self.id);
}

function tick(self: Entity, select: Select, enabled = true): void {
  const caster = casters.get(self.id);
  if (!caster) return;
  const age = ++caster.age;
  for (const [id, expires] of caster.expiry) {
    if (age < expires) continue;
    caster.expiry.delete(id);
    world.getEntity(id)?.remove();
  }
  if (!enabled) {
    caster.active = undefined;
    caster.ready = 0;
    return;
  }
  if (age < caster.ready) return;
  const target = self.attackTarget;
  if (!target?.isAlive) {
    caster.active = undefined;
    return;
  }
  const frame = { self, target, age, expiry: caster.expiry };
  if (!caster.active) {
    const here = self.position, there = target.position;
    const distance = Math.hypot(there.x - here.x, there.y - here.y, there.z - here.z);
    let total = 0;
    select(frame, distance, (weight, cast) => {
      total += weight;
      if (Math.random() * total < weight) caster.active = cast;
    });
  }
  if (caster.active) {
    const step = caster.active.next(frame);
    caster.ready = age + step.value;
    if (step.done) caster.active = undefined;
  }
}

interface Cap {
  count: number;
  radius?: number;
}

function hasRoom(self: Entity, type: EntityType, cap: Cap): boolean {
  return self.dimension.getEntities({
    location: self.position, radius: cap.radius ?? 16, typeId: type, exclude: [self],
  }).length < cap.count;
}

function spawn(frame: Frame, type: EntityType, origin: Position, angle: number, radius: number, lifetime?: number): void {
  const { self, age, expiry } = frame;
  const child = self.dimension.spawnEntity(type, {
    x: origin.x + Math.cos(angle) * radius, y: origin.y, z: origin.z + Math.sin(angle) * radius,
  }, self);
  if (lifetime !== undefined) expiry.set(child.id, age + lifetime);
}

function circle(frame: Frame, type: EntityType, origin: Position, count: number, radius: number, lifetime?: number, cap?: Cap): void {
  for (let index = 0; index < count; index++) {
    if (cap && !hasRoom(frame.self, type, cap)) break;
    spawn(frame, type, origin, Math.PI * 2 * index / count, radius, lifetime);
  }
}

function* line(type: EntityType, delay: number, count: number, length: number, interval: number, lifetime: number): Generator<number, void, Frame> {
  let frame = yield delay;
  for (let index = 0; index < count; index++) {
    const here = frame.self.position, there = frame.target.position;
    const angle = Math.atan2(there.z - here.z, there.x - here.x);
    spawn(frame, type, here, angle, length * (index + 1) / count, lifetime);
    if (index + 1 < count) frame = yield interval;
  }
}

function* summonLine(type: EntityType, delay: number, cooldown: number, count: number, length: number, interval: number, lifetime: number): Cast {
  yield* line(type, delay, count, length, interval, lifetime);
  return cooldown;
}

interface CircleSummon {
  delay: number;
  cooldown: number;
  count: number;
  radius: number;
  lifetime: number;
  cap: Cap;
}

function offerCircle(self: Entity, offer: Offer, weight: number, type: EntityType, summon: CircleSummon): void {
  if (hasRoom(self, type, summon.cap)) offer(weight, summonCircle(type, summon));
}

function* summonCircle(type: EntityType, { delay, cooldown, count, radius, lifetime, cap }: CircleSummon): Cast {
  const frame = yield delay;
  circle(frame, type, frame.self.position, count, radius, lifetime, cap);
  return cooldown;
}

const axeCap = { count: 30, radius: 6 };
const eightNearby = { count: 8 };

function* diamondAxes(): Cast {
  const first = yield 106;
  circle(first, summons.entity_ghost_diamond_axe, first.self.position, 20, 6, 400, axeCap);
  const second = yield 1;
  circle(second, summons.entity_ghost_diamond_axe, second.self.position, 3, 2, 600, axeCap);
  return 100;
}

export function enchantIllager(self: Entity): void {
  tick(self, ({ self }, distance, offer) => {
    if (distance > 64) return;
    if (distance >= 3) offer(1, summonLine(summons.entity_ghost_iron_sword, 60, 100, 2, 2, 20, 400));
    offerCircle(self, offer, 2, summons.entity_ghost_wooden_staff, { delay: 100, cooldown: 100, count: 4, radius: 2, lifetime: 400, cap: eightNearby });
    offerCircle(self, offer, 1, summons.entity_enchant_armor_by_boss, { delay: 100, cooldown: 100, count: 3, radius: 2, lifetime: 800, cap: eightNearby });
    offerCircle(self, offer, 1, summons.entity_ghost_iron_axe, { delay: 100, cooldown: 100, count: 20, radius: 6, lifetime: 400, cap: axeCap });
  });
}

export function enchantIllagerSecond(self: Entity): void {
  tick(self, ({ self }, distance, offer) => {
    if (distance > 64) return;
    if (distance >= 3) offer(1, summonLine(summons.entity_ghost_diamond_sword, 60, 60, 2, 2, 20, 400));
    offerCircle(self, offer, 2, summons.entity_ghost_diamond_staff, { delay: 40, cooldown: 60, count: 3, radius: 2, lifetime: 400, cap: eightNearby });
    offerCircle(self, offer, 1, summons.entity_enchant_diamond_armor, { delay: 40, cooldown: 60, count: 3, radius: 2, lifetime: 800, cap: eightNearby });
    if (hasRoom(self, summons.entity_ghost_diamond_axe, axeCap)) offer(1, diamondAxes());
  });
}

export function soul(self: Entity): void {
  tick(self, ({ self }, distance, offer) => {
    if (distance > 256) return;
    offerCircle(self, offer, 5, entity_real_soul, { delay: 60, cooldown: 40, count: 2, radius: 8, lifetime: 800, cap: eightNearby });
    offerCircle(self, offer, 3, entity_soul_soldier, { delay: 40, cooldown: 20, count: 4, radius: 3, lifetime: 400, cap: eightNearby });
    offerCircle(self, offer, 3, entity_soul, { delay: 50, cooldown: 0, count: 3, radius: 2, lifetime: 400, cap: eightNearby });
  });
}

const fangs = "minecraft:evoker_fangs";
const fangLifetime = 22;

function* deepFangs(): Cast {
  yield* line(fangs, 50, 15, 15, 2, fangLifetime);
  let frame = yield 1;
  for (let wave = 0; wave <= 16; wave++) {
    const radius = 2 + Math.min(wave, 16 - wave);
    circle(frame, fangs, frame.self.position, Math.min(23, 4 * radius - 1), radius, fangLifetime);
    if (wave < 16) frame = yield 4;
  }
  return 20;
}

function* summonBesideTarget(type: EntityType, delay: number, cooldown: number, radius: number, lifetime?: number, cap?: Cap): Cast {
  const frame = yield delay;
  circle(frame, type, frame.target.position, 1, radius, lifetime, cap);
  return cooldown;
}

function deepHost(self: Entity, type: EntityType, radius: number, lifetime: number, cap: Cap): void {
  tick(self, ({ self }, distance, offer) => {
    if (distance <= 10) offer(2, deepFangs());
    if (distance <= 64 && hasRoom(self, type, cap)) {
      offer(1, summonBesideTarget(type, 80, 20, radius, lifetime, cap));
    }
  }, self.state === "idle");
}

export function hostOfDeep(self: Entity): void {
  deepHost(self, entity_elf_of_deep, 4, 600, { count: 6 });
}

export function hostOfDeepSecond(self: Entity): void {
  deepHost(self, entity_shadow_of_deep, 1, 1200, eightNearby);
}

export function hostOfDeepThird(self: Entity): void {
  deepHost(self, entity_shadow_of_deep, 5, 1200, eightNearby);
}

function* pillagerFangRings(): Cast {
  let frame = yield 60;
  for (let radius = 1; radius <= 7; radius++) {
    circle(frame, fangs, frame.self.position, 2 * radius + 3, radius, fangLifetime);
    if (radius < 7) frame = yield 3;
  }
  return 0;
}

export function kingOfPillager(self: Entity): void {
  tick(self, ({ self }, distance, offer) => {
    if (distance > 256) return;
    if (distance <= 3) offer(4, pillagerFangRings());
    if (distance >= 3) offer(5, summonLine(fangs, 60, 0, 40, 40, 1, fangLifetime));
    offerCircle(self, offer, 2, summons.entity_pillager_by_boss, { delay: 80, cooldown: 200, count: 3, radius: 10, lifetime: 400, cap: eightNearby });
    offerCircle(self, offer, 2, summons.entity_vindicator_by_boss, { delay: 80, cooldown: 200, count: 2, radius: 10, lifetime: 400, cap: eightNearby });
  }, self.state === "summon");
}

export function ashBomb(self: Entity): void {
  tick(self, (_frame, distance, offer) => {
    if (distance >= 3 && distance <= 64) offer(1, summonLine(entity_blackstone_thorn, 60, 40, 10, 20, 6, 100));
  });
}

export function enderWitch(self: Entity): void {
  tick(self, ({ self }, distance, offer) => {
    if (distance <= 64) {
      offerCircle(self, offer, 1, summons.entity_ender_witch_puppet, { delay: 10, cooldown: 20, count: 2, radius: 3, lifetime: 320, cap: { count: 4 } });
    }
  });
}

export function illusioner(self: Entity): void {
  tick(self, ({ self }, distance, offer) => {
    if (distance >= 1 && distance <= 16) offer(3, summonBesideTarget(entity_illusioner_blindness, 40, 300, 1));
    if (distance <= 64) {
      offerCircle(self, offer, 2, summons.entity_illusioner_puppet, { delay: 40, cooldown: 340, count: 3, radius: 1, lifetime: 200, cap: eightNearby });
    }
  });
}

export function zombieSummoner(self: Entity): void {
  tick(self, (_frame, distance, offer) => {
    if (distance >= 3 && distance <= 32) offer(1, summonLine(entity_illusion_zombie, 60, 60, 2, 4, 1, 200));
  });
}
