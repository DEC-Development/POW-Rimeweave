import { vanillaEffects, vanillaEntities } from "@dec-development/rimeweave/vanilla";
import { entity_radiate_creeper, entity_radiate_enderman } from "./creatures/monsters.mts";
import { entity_radiate_spider, entity_werewolf } from "./creatures/animals.mts";
import { crystalAt, shadowAltar } from "../blocks/summoner-types.mts";
import { particle } from "../effects.mts";
import { enderFuseParticle, enderSpotParticle } from "../particles/bursts.mts";
import { entity_dragon_head } from "./creatures/devices.mts";
import { l_entities_shadow_crystal_fail } from "../loot/entities.mts";
import {
  entity_end_stone_golem, entity_radiate_skeleton, entity_shadow_zombie, entity_shadow_skeleton,
  entity_ash_bomb, entity_illusion_zombie, entity_shadow_crystal,
} from "./references.mts";
import {
  entity_abyssal_shadow,
  entity_elf_of_ash,
  entity_elf_of_chaos,
  entity_elf_of_deep,
  entity_real_soul,
  entity_shadow_of_deep,
  entity_soul,
  entity_soul_soldier,
  entity_shadow_archer,
  entity_shadow_creeper,
} from "./creatures/spirits.mts";
import * as summons from "./creatures/summons.mts";
import { entity_blackstone_thorn, entity_illusioner_blindness, entity_shadow_fuse, entity_shadow_portal } from "./devices.mts";
import { vec, world, type Entity, type EntityType, type EntityResources } from "@dec-development/rimeweave/runtime";
import { spawnThorns } from "./summon-skills.mts";
import { distance as spatialDistance, moveTo, nearbyPlayers, ownedSpawn, protectOnSpawn, soulOffset } from "./lifecycle.mts";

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
  const position = { x: origin.x + Math.cos(angle) * radius, y: origin.y, z: origin.z + Math.sin(angle) * radius };
  if (type === entity_blackstone_thorn) return spawnThorns(self, [position], "blackstone");
  const child = type === entity_shadow_of_deep ? ownedSpawn(self, type, position) : self.dimension.spawnEntity(type, position, self);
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
  }, self.state === "summon");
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

const fangs = vanillaEntities.evoker_fangs;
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

// 0.03 秒为 0.6 刻。按累计时间取整，同刻的尖牙一起生成，沿起手时的方向排成直线。
function* pillagerFangLine(): Cast {
  let frame = yield 60;
  const origin = frame.self.position, target = frame.target.position;
  const angle = Math.atan2(target.z - origin.z, target.x - origin.x);
  for (let i = 0; i < 40; i++) {
    const delay = i === 0 ? 0 : Math.ceil(i * 0.6) - Math.ceil((i - 1) * 0.6);
    if (delay) frame = yield delay;
    spawn(frame, fangs, origin, angle, i + 1, fangLifetime);
  }
  return 0;
}

function* pillagerReinforcements(type: EntityType, count: number): Cast {
  const { self } = yield 80;
  const room = 8 - self.dimension.getEntities({ typeId: type, location: self.position, radius: 16, predicate: mob => mob.isAlive }).length;
  for (let i = 0; i < Math.min(room, count); i++) {
    const angle = i * Math.PI * 2 / count;
    const child = ownedSpawn(self, type, vec.add(self.position, vec.of(Math.cos(angle) * 10, 0, Math.sin(angle) * 10)));
    // entity_lifespan 属于增援本身，国王死亡后仍须到期撤场。
    child.run(async mob => {
      await mob.waitTicks(400);
      if (mob.isAlive) mob.remove();
    });
  }
  return 200;
}

export function kingOfPillager(self: Entity): void {
  tick(self, ({ self }, distance, offer) => {
    if (distance > 256) return;
    if (distance <= 3) offer(4, pillagerFangRings());
    if (distance >= 3) offer(5, pillagerFangLine());
    if (hasRoom(self, summons.entity_pillager_by_boss, eightNearby)) offer(2, pillagerReinforcements(summons.entity_pillager_by_boss, 3));
    if (hasRoom(self, summons.entity_vindicator_by_boss, eightNearby)) offer(2, pillagerReinforcements(summons.entity_vindicator_by_boss, 2));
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


export function ashHorse(self: Entity): void {
  tick(self, ({ self }, distance, offer) => {
    if (distance <= 64) offerCircle(self, offer, 1, entity_ash_bomb, { delay: 36, cooldown: 40, count: 2, radius: 10, lifetime: 1200, cap: eightNearby });
  }, self.state === "summon");
}

export function ashKnight(self: Entity): void {
  tick(self, ({ self }, distance, offer) => {
    if (distance > 64) return;
    offerCircle(self, offer, 1, entity_elf_of_chaos, { delay: 40, cooldown: 60, count: 1, radius: 2, lifetime: 1200, cap: eightNearby });
    offerCircle(self, offer, 2, entity_elf_of_ash, { delay: 40, cooldown: 60, count: 2, radius: 10, lifetime: 1200, cap: eightNearby });
  }, self.state === "summon");
}

export function abyssalController(self: Entity, scope: EntityResources) {
  protectOnSpawn(self, 120);
  const local = (ticks: number, fn: () => void) => {
    const stop = scope.interval(() => { fn(); scope.interval(fn, ticks); stop(); }, 100);
  };
  local(200, () => {
    for (let i = 0; i < 3; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 8 + Math.random() * 8;
      const { x, y, z } = self.position;
      ownedSpawn(self, entity_abyssal_shadow, { x: x + Math.cos(angle) * radius, y, z: z + Math.sin(angle) * radius });
    }
  });
  local(600, () => {
    const target = self.attackTarget;
    if (!target?.isAlive) return;
    const angle = Math.random() * Math.PI * 2;
    const radius = 8 + Math.random() * 8;
    const { x, z } = target.position;
    moveTo(self, { x: x + Math.cos(angle) * radius, y: self.position.y, z: z + Math.sin(angle) * radius });
  });
}

export function deepHostSkills(self: Entity, scope: EntityResources, third: boolean, bossTypes: EntityType[]) {
  scope.interval(() => {
    for (const target of self.dimension.getEntities({ location: self.position, radius: 4, exclude: [self] })) {
      if (!target.isAlive || target.health === undefined || spatialDistance(target.position, self.position) < 1.5) continue;
      if ([entity_elf_of_deep, entity_shadow_of_deep, ...bossTypes].some(type => world.matchesType(target, type))) continue;
      target.addEffect(vanillaEffects.wither, { duration: 120 });
    }
  }, 10);
  scope.interval(() => {
    const shadows = self.dimension.getEntities({ typeId: entity_shadow_of_deep, location: self.position, radius: 32,
      predicate: shadow => shadow.isAlive && shadow.data.get("dec_boss_owner") === self.id });
    const shadow = shadows[Math.floor(Math.random() * shadows.length)];
    if (!shadow) return;
    moveTo(self, shadow.position);
    shadow.remove();
  }, third ? 300 : 400);
  if (third) scope.interval(() => {
    const players = nearbyPlayers(self, 128).sort((a, b) => spatialDistance(a.position, self.position) - spatialDistance(b.position, self.position));
    for (const player of players.slice(0, 3)) self.dimension.spawnEntity(fangs, player.position, self);
  }, 100);
}

export function escapedSoulSoldiers(self: Entity, scope: EntityResources, final: boolean) {
  // The summon command checks @e[family=!soul,r=64], including non-player entities.
  const souls = new Set([
    "soul", "little_soul", "real_soul", "soul_blaze", "soul_insect", "soul_skeleton", "soul_soldier", "soul_zombie",
    "entity_soul", "entity_soul_1", "shadow_soul_1", "shadow_soul_2", "escaped_soul", "escaped_soul_1",
    "escaped_soul_2", "escaped_soul_3", "escaped_soul_entity",
  ]);
  const summon = () => {
    const nearby = self.dimension.getEntities({ location: self.position, radius: 64, exclude: [self] });
    if (!nearby.some(entity => entity.isAlive && (!world.isLocalType(entity.typeId) || !souls.has(entity.typeId.split(":")[1])))) return;
    const position = soulOffset(self.position);
    for (let i = 0; i < (final ? 5 : 1); i++) ownedSpawn(self, entity_soul_soldier, position);
  };
  if (final && !self.data.get("dec_soldiers_arrived")) {
    self.data.set("dec_soldiers_arrived", true);
    summon();
  }
  scope.interval(summon, final ? 300 : 100);
}

// 两颗水晶的四次阶段伤害各占原始生命的 20000 / 100000。按宿主实际生命上限折算。
function advanceCrystal(self: Entity) {
  self.damage((self.maxHealth ?? 100000) / 5, { cause: "magic" });
}

export function radiateCrystal(self: Entity, scope: EntityResources, darkWerewolf: EntityType) {
  const types: EntityType[] = [entity_radiate_spider, entity_radiate_skeleton, vanillaEntities.zombie, entity_radiate_enderman,
    entity_radiate_creeper, entity_werewolf, darkWerewolf];
  const counts = [[3, 3, 5], [3, 4, 4, 1, 2], [3, 5, 4, 3, 2], [3, 5, 2, 2, 2], [3, 6, 3, 4, 1, 3, 1]];
  const cancel = scope.interval(() => {
    const age = (self.data.get<number>("dec_radiate_age") ?? 0) + 1;
    self.data.set("dec_radiate_age", age);
    if (age < 100 || (age - 100) % 400) return;
    const wave = counts[(age - 100) / 400];
    if (!wave) {
      cancel();
      world.sendMessage("§e世界已被净化");
      self.remove();
      return;
    }
    for (const [index, count] of wave.entries()) {
      const type = types[index];
      for (let i = 0; i < count; i++) {
        const mob = self.dimension.spawnEntity(type, self.position, self);
        if (type === entity_radiate_enderman) mob.run(async actor => {
          await actor.waitTicks(1);
          actor.actions?.start("angry", { interrupt: true });
        });
      }
    }
    if (age > 100) advanceCrystal(self);
  }, 1);
}

const shadowMobs = [
  entity_shadow_archer, entity_shadow_creeper, entity_shadow_zombie, entity_shadow_skeleton,
  entity_end_stone_golem, entity_shadow_portal,
];
const shadowWaves: Readonly<Record<number, number>> = { 10: 3, 30: 3, 60: 4, 80: 4, 120: 8, 150: 8, 190: 12 };

function shadowPortal(portal: Entity) {
  portal.run(async gate => {
    for (let second = 2; second <= 36; second += 2) {
      await gate.waitTicks(40);
      const { dimension: dim, position: pos } = gate;
      if (second <= 16 || second === 20 || second === 24) particle(dim, pos, enderFuseParticle);
      if (second === 36) particle(dim, pos, enderSpotParticle);
      if (![6, 12, 18, 22, 26, 28, 30].includes(second)) continue;
      const roll = Math.floor(Math.random() * (second === 6 ? 6 : 7));
      if (roll === 6) {
        // 原时间轴的 12 秒分支只有 7 才撤场，该轮只能取到 0 至 6。
        if (second === 12) continue;
        gate.remove();
        return;
      }
      const head = roll === 5;
      particle(dim, head ? vec.add(pos, vec.of(0, 3.5, 0)) : pos, enderSpotParticle);
      dim.spawnEntity(head ? entity_dragon_head : shadowMobs[roll], head ? vec.add(pos, vec.of(0, 4, 0)) : pos, gate);
    }
    await gate.waitTicks(4);
    gate.remove();
  });
}

function shadowFuse(self: Entity, origin: Position, dragon?: EntityType) {
  const angle = Math.random() * Math.PI * 2, radius = 1 + Math.random() * 15;
  const marker = self.dimension.spawnEntity(entity_shadow_fuse, {
    x: origin.x + Math.cos(angle) * radius, y: origin.y, z: origin.z + Math.sin(angle) * radius,
  }, self);
  const child = dragon ?? shadowMobs[Math.floor(Math.random() * shadowMobs.length)];
  // 末波在 190 秒点火，水晶 193 秒退场。引信独立计时，到 194 秒仍需生成子实体。
  marker.run(async fuse => {
    let last = 0;
    for (const tick of [10, 30, 50, 60, 66, 72, 76, 78]) {
      await fuse.waitTicks(tick - last);
      particle(fuse.dimension, fuse.position, enderFuseParticle);
      last = tick;
    }
    await fuse.waitTicks(2);
    particle(fuse.dimension, fuse.position, enderSpotParticle);
    const mob = fuse.dimension.spawnEntity(child, fuse.position, fuse);
    if (child === entity_shadow_portal) shadowPortal(mob);
    await fuse.waitTicks(6);
    fuse.remove();
  });
}

export function shadowCrystal(self: Entity, scope: EntityResources, dragon: EntityType) {
  const { dimension, position } = self;
  // 原生放置和发射器也能进入此处。相同格内先通过校验的水晶继续原来的波次。
  const duplicate = crystalAt(dimension, position, entity_shadow_crystal)
    .some(other => other.id !== self.id && other.data.get("dec_shadow_crystal_valid") === true);
  const valid = self.data.get<boolean>("dec_shadow_crystal_valid") ?? shadowAltar(dimension, position);
  self.data.set("dec_shadow_crystal_valid", valid && !duplicate);
  if (!valid || duplicate) {
    const stop = scope.interval(() => {
      stop();
      const players = nearbyPlayers(self, 7).sort((a, b) => spatialDistance(a.position, position) - spatialDistance(b.position, position));
      players[0]?.giveLoot(l_entities_shadow_crystal_fail);
      if (!valid) for (const player of players) player.sendMessage("§e结构不完整");
      self.remove();
    }, 20);
    return;
  }
  const stop = scope.interval(() => {
    const seconds = (self.data.get<number>("dec_shadow_crystal_time") ?? 0) + 1;
    self.data.set("dec_shadow_crystal_time", seconds);
    if (seconds >= 193) {
      stop();
      self.remove();
      return;
    }
    const count = shadowWaves[seconds] ?? 0;
    const atPlayers = [20, 40, 70, 160].includes(seconds);
    const spawnDragon = [90, 150, 190].includes(seconds);
    if (count || atPlayers || spawnDragon) particle(self.dimension, self.position, enderFuseParticle);
    for (let i = 0; i < count; i++) shadowFuse(self, self.position);
    if (atPlayers) {
      for (const player of nearbyPlayers(self, 64)) {
        if (player.gameMode !== "survival" && player.gameMode !== "adventure") continue;
        shadowFuse(self, player.position);
        shadowFuse(self, player.position);
      }
    }
    if (spawnDragon) shadowFuse(self, self.position, dragon);
    if ([40, 80, 120, 160].includes(seconds)) advanceCrystal(self);
    if (seconds === 190) world.sendMessage("§e来自远古的暗影已经减退");
  }, 20);
}
