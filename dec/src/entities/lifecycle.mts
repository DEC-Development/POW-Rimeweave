import { everlastingWinterBoxParticle, frozenShieldParticle } from "../particles/bursts.mts";
import { entity_frozen_heart } from "./references.mts";
import { block_ghost_ice } from "../blocks/devices.mts";
import type { EntityType } from "@dec-development/rimeweave/runtime";
import {
  events,
  vec,
  world,
  type Entity,
  type EntityResources,
  type Vector3,
} from "@dec-development/rimeweave/runtime";

export function distance(a: Vector3, b: Vector3) {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}

export function arrive(self: Entity, ...companions: (EntityType)[]) {
  if (self.data.get("dec_arrived")) return;
  self.data.set("dec_arrived", true);
  for (const type of companions) self.dimension.spawnEntity(type, self.position, self);
}

export function chooseGhastAttack(self: Entity) {
  if (self.data.get("dec_initialized")) return;
  self.data.set("dec_initialized", true);
  if (Math.random() < 0.5) self.actions?.start("single", { interrupt: true });
}

export function awakenHeart(self: Entity) {
  if (!self.isAlive || self.data.get("dec_awake")) return;
  const heart = self.dimension.spawnEntity(entity_frozen_heart, self.position, self);
  self.data.set("dec_awake", true);
  heart.addTag("dec_night_wave");
  self.remove();
}

export function watchSoul(self: Entity, scope: EntityResources) {
  const cancel = scope.interval(() => {
    if (!self.tags.includes("dec_temporary_soul")) { cancel(); return; }
    const age = (self.data.get<number>("dec_age") ?? 0) + 20;
    if (age >= 400) self.remove();
    else self.data.set("dec_age", age);
  }, 20);
}

export function dive(self: Entity, scope: EntityResources, damage: number, min: number, max: number, action?: string) {
  let age = 0, ready = 0;
  scope.interval(() => {
    age++;
    if (action && self.state !== action) return;
    const target = self.attackTarget;
    if (!target?.isAlive) return;
    const here = self.position, to = target.position;
    const waiting = age < ready;
    const x = to.x - here.x + (waiting ? Math.cos(age / 10) * 5 : 0);
    const z = to.z - here.z + (waiting ? Math.sin(age / 10) * 5 : 0);
    const y = (waiting ? to.y + 5 : (to.y + target.eyePosition.y) / 2) - here.y;
    const length = Math.hypot(x, y, z);
    if (!waiting && length < 1.4) {
      target.damage(damage, { cause: "melee", source: self });
      ready = age + min + Math.floor(Math.random() * (max - min + 1));
    } else if (length > 0) {
      const scale = (waiting ? 0.5 : 1) / Math.max(length, 1);
      self.velocity = { x: x * scale, y: y * scale, z: z * scale };
    }
  }, 1);
}

export function arm(self: Entity, scope: EntityResources, start: number, stop: number, duration: number, detonate: (self: Entity) => void) {
  let fuse = 0;
  scope.interval(() => {
    const target = self.attackTarget;
    if (!target?.isAlive || distance(self.position, target.position) > (fuse ? stop : start)) {
      fuse = Math.max(0, fuse - 1);
      return;
    }
    const a = self.eyePosition, b = target.eyePosition;
    const d = distance(a, b);
    if (d && self.dimension.raycastBlock(a, { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, d)) {
      fuse = Math.max(0, fuse - 1);
      return;
    }
    self.velocity = { x: 0, y: self.velocity.y, z: 0 };
    if (++fuse < duration) return;
    detonate(self);
    if (self.isAlive) self.remove();
  }, 1);
}

export function freeze(self: Entity) {
  const { dimension, position } = self;
  const radius = 2.5;
  for (const target of dimension.getEntities({ location: position, radius, exclude: [self] })) {
    if (target.health !== undefined) target.damage(14, { source: self, cause: "explosion" });
  }
  for (let x = Math.floor(position.x - radius); x <= position.x + radius; x++)
    for (let y = Math.floor(position.y - radius); y <= position.y + radius; y++)
      for (let z = Math.floor(position.z - radius); z <= position.z + radius; z++) {
        if (dimension.getBlock({ x, y, z })?.typeId === "minecraft:air")
          dimension.setBlock({ x, y, z }, block_ghost_ice);
      }
}

export function protectOnSpawn(self: Entity, resistance = 0, slowness = 0): boolean {
  if (self.data.get("dec_spawned")) return false;
  if (resistance) self.addEffect("minecraft:resistance", { duration: resistance, amplifier: 5, showParticles: false });
  if (slowness) self.addEffect("minecraft:slowness", { duration: slowness, amplifier: 50, showParticles: false });
  self.data.set("dec_spawned", true);
  return true;
}


export function moveTo(self: Entity, position: Vector3) {
  self.teleport({ ...position, dimension: self.dimension.id });
}

export function nearbyPlayers(self: Entity, radius: number) {
  return world.getPlayers().filter(player => player.isAlive && player.dimension.id === self.dimension.id &&
    distance(player.position, self.position) <= radius);
}

export function ownedSpawn(self: Entity, type: EntityType, position = self.position): Entity {
  const child = self.dimension.spawnEntity(type, position, self);
  child.data.set("dec_boss_owner", self.id);
  child.addTag("dec_boss_owner=" + self.id);
  return child;
}

export function phaseProtection(self: Entity, scope: EntityResources, protectedNow: () => boolean, allowed?: EntityType) {
  const before = events.entity.hurt.before;
  if (before.supported) {
    scope.own(before.subscribe(event => {
      if (event.entity.id !== self.id || !protectedNow()) return;
      if (allowed && (self.data.get("dec_soul_feedback") || event.source && world.matchesType(event.source, allowed))) return;
      event.cancel();
    }));
  } else {
    scope.interval(() => {
      if (protectedNow()) self.addEffect("minecraft:resistance", { duration: 2, amplifier: 4, showParticles: false });
    }, 1);
  }
}

export function escapedSoulShell(self: Entity, scope: EntityResources, guardian: EntityType, window: number, ...shadows: EntityType[]) {
  if (!self.data.get("dec_arrived")) {
    self.data.set("dec_arrived", true);
    ownedSpawn(self, guardian);
    for (const type of shadows) ownedSpawn(self, type);
  }
  phaseProtection(self, scope, () => self.data.get("dec_soul_vulnerable") !== true);
  scope.interval(() => {
    const remaining = self.data.get<number>("dec_soul_window");
    if (remaining === undefined) return;
    if (remaining > 1) {
      self.data.set("dec_soul_window", remaining - 1);
      return;
    }
    self.data.delete("dec_soul_window");
    const origin = self.data.get<readonly number[]>("dec_soul_origin");
    if (origin) moveTo(self, { x: origin[0], y: origin[1], z: origin[2] });
    if (self.data.get("dec_soul_vulnerable")) {
      self.data.set("dec_soul_vulnerable", false);
      ownedSpawn(self, guardian);
    }
  }, 1);
  self.data.set("dec_soul_window_length", window);
}

export function exposeSoul(shell: Entity) {
  if (shell.data.get("dec_soul_vulnerable")) return;
  const { x, y, z } = shell.position;
  shell.data.set("dec_soul_origin", [x, y, z]);
  shell.data.set("dec_soul_vulnerable", true);
  shell.data.set("dec_soul_window", shell.data.get<number>("dec_soul_window_length") ?? 160);
  moveTo(shell, soulOffset(shell.position));
}

export function soulOffset(origin: Vector3): Vector3 {
  const offsets = [[24, 0], [-24, 0], [0, 24], [0, -24], [17, 17], [-17, -17], [17, -17], [-17, 17]];
  const [dx, dz] = offsets[Math.floor(Math.random() * offsets.length)];
  return { x: origin.x + dx, y: origin.y + 3, z: origin.z + dz };
}


export function escapedSoulForm(self: Entity, scope: EntityResources, soldierType: EntityType) {
  phaseProtection(self, scope, () => (self.data.get<number>("dec_soul_form_age") ?? 0) < 200);
  scope.interval(() => {
    const age = ((self.data.get<number>("dec_soul_form_age") ?? 0) + 1) % 600;
    self.data.set("dec_soul_form_age", age);
    if (age % 100 !== 0) return;
    const owner = self.data.get<string>("dec_boss_owner");
    if (!owner) return;
    const soldiers = self.dimension.getEntities({ typeId: soldierType, location: self.position, radius: 64,
      predicate: soldier => soldier.isAlive && soldier.data.get("dec_boss_owner") === owner });
    const soldier = soldiers[Math.floor(Math.random() * soldiers.length)];
    if (!soldier) return;
    moveTo(self, soldier.position);
    soldier.remove();
  }, 1);
}

export function shadowSoul(self: Entity, scope: EntityResources, partnerType: EntityType, guardianType: EntityType, first: boolean) {
  scope.interval(() => {
    const owner = self.data.get<string>("dec_boss_owner");
    const partner = owner && self.dimension.getEntities({ typeId: partnerType, location: self.position, radius: 64,
      predicate: candidate => candidate.isAlive && candidate.data.get("dec_boss_owner") === owner })[0];
    if (!partner) {
      if (self.state !== "solo") self.actions?.start("solo", { interrupt: true });
      return;
    }
    const guardian = self.dimension.getEntities({ typeId: guardianType, location: self.position, radius: 64,
      predicate: candidate => candidate.isAlive && candidate.data.get("dec_boss_owner") === owner })[0];
    guardian?.addEffect(first ? "minecraft:strength" : "minecraft:speed", { duration: 40, amplifier: 2 });
    guardian?.addEffect("minecraft:resistance", { duration: 100, amplifier: 2 });
  }, 20);
  if (first) {
    const start = scope.interval(() => {
      start();
      if (self.state === "idle") self.actions?.start("attack", { interrupt: true });
    }, 1);
  }
  let remaining = 200;
  scope.interval(() => {
    if (self.state !== "attack") { remaining = 200; return; }
    if (--remaining) return;
    const owner = self.data.get<string>("dec_boss_owner");
    const partner = owner && self.dimension.getEntities({ typeId: partnerType, location: self.position, radius: 64,
      predicate: candidate => candidate.isAlive && candidate.data.get("dec_boss_owner") === owner })[0];
    if (!partner) return;
    self.actions?.start("idle", { interrupt: true });
    partner.actions?.start("attack", { interrupt: true });
  }, 1);
}

export function advanceHeart(self: Entity) {
  const target = self.attackTarget;
  if (!target?.isAlive) {
    self.actions?.start("cure", { interrupt: true });
    return;
  }
  const direction = vec.normalize(vec.subtract(target.position, self.position));
  if (!self.dimension.raycastBlock(self.position, direction, 1)) moveTo(self, vec.add(self.position, direction));
}

export function commanderRange(self: Entity): "melee" | "ranged" | undefined {
  const target = self.attackTarget;
  if (!target?.isAlive) return;
  const delta = vec.subtract(target.eyePosition, self.eyePosition);
  const length = vec.length(delta);
  if (length <= 4 && !self.dimension.raycastBlock(self.eyePosition, delta, length)) return self.state === "melee" ? undefined : "melee";
  if (length >= 8 || self.state === "idle" || self.dimension.raycastBlock(self.eyePosition, delta, length)) return self.state === "ranged" ? undefined : "ranged";
}

export function ashKnightMovement(self: Entity, scope: EntityResources, horseType: EntityType, phantom: EntityType, thorns: (self: Entity) => void) {
  const horseNearby = (radius: number) => self.dimension.getEntities({ typeId: horseType, location: self.position, radius,
    predicate: horse => horse.isAlive }).sort((a, b) => distance(a.position, self.position) - distance(b.position, self.position));
  let close = false;
  scope.interval(() => {
    if (!self.vehicle) {
      const horse = horseNearby(2).find(candidate => !candidate.passengers.length);
      if (horse) self.ride(horse);
    }
    const target = self.attackTarget;
    const inside = target?.isAlive && distance(self.position, target.position) <= 4 &&
      !self.dimension.raycastBlock(self.eyePosition, vec.subtract(target.eyePosition, self.eyePosition), distance(self.eyePosition, target.eyePosition));
    if (inside && !close && !horseNearby(5).length && target) {
      if (Math.random() < 0.75) self.dimension.spawnEntity(phantom, vec.add(self.position, { x: 1, y: 5, z: 1 }), self);
      else thorns(self);
    }
    close = !!inside;
  }, 5);
  let still = 0;
  scope.interval(() => {
    const target = self.attackTarget;
    if (!target?.isAlive || distance(self.position, target.position) > 64 || Math.hypot(self.velocity.x, self.velocity.z) > 0.01) {
      still = 0;
      return;
    }
    still += 5;
    if (still < 100) return;
    still = 0;
    if (horseNearby(5).length) self.dimension.spawnEntity(phantom, vec.add(self.position, { x: 0, y: 3, z: 0 }), self);
    else moveTo(self, target.position);
  }, 5);
}

export function winterGhastArrival(self: Entity, scope: EntityResources, anchor: EntityType, spirit: EntityType, frozenGhast: EntityType) {
  if (protectOnSpawn(self)) {
    self.data.set("dec_winter_arrival", 100);
    for (let i = 0; i < 3; i++) ownedSpawn(self, spirit);
    const marker = ownedSpawn(self, anchor);
    self.addTag("dec_winter_anchor=" + marker.id);
  }
  phaseProtection(self, scope, () => (self.data.get<number>("dec_winter_arrival") ?? 0) > 0);
  const countArrival = scope.interval(() => {
    const remaining = self.data.get<number>("dec_winter_arrival") ?? 0;
    if (remaining > 1) self.data.set("dec_winter_arrival", remaining - 1);
    else {
      self.data.delete("dec_winter_arrival");
      countArrival();
    }
  }, 1);
  const absorb = () => {
    const ghast = self.dimension.getEntities({ typeId: frozenGhast, location: self.position, radius: 2,
      predicate: candidate => candidate.isAlive })[0];
    if (!ghast || self.health === undefined || self.maxHealth === undefined) return;
    self.health = Math.min(self.maxHealth, self.health + 20);
    ghast.remove();
  };
  const stop = scope.interval(() => { stop(); absorb(); scope.interval(absorb, 40); }, 10);
}

const winterSecondOffsets = [[20, 13, 20], [-20, 13, 20], [18, 16, 0], [0, 16, 18]] as const;

export function winterGhastSecond(
  self: Entity,
  scope: EntityResources,
  anchor: EntityType,
  summon: (self: Entity) => void,
  formation: (self: Entity, marker: Entity, laser: boolean) => void,
) {
  const marker = () => {
    const tag = self.tags.find(value => value.startsWith("dec_winter_anchor="));
    if (tag) {
      const linked = world.getEntity(tag.slice("dec_winter_anchor=".length));
      if (linked?.isAlive && linked.dimension.id === self.dimension.id && world.matchesType(linked, anchor)) return linked;
    }
    return self.dimension.getEntities({ typeId: anchor, location: self.position, predicate: entity => entity.isAlive })
      .sort((a, b) => distance(a.position, self.position) - distance(b.position, self.position))[0];
  };
  const jump = (center: Entity, laser: boolean) => {
    const [x, y, z] = winterSecondOffsets[Math.floor(Math.random() * winterSecondOffsets.length)];
    const sign = laser ? 1 : -1;
    moveTo(self, vec.add(center.position, vec.of(sign * x, y, sign * z)));
  };
  const init = scope.interval(() => {
    init();
    if (!protectOnSpawn(self)) return;
    world.spawnParticle(frozenShieldParticle.id, { ...self.position, dimension: self.dimension.id });
    const center = marker();
    if (center) jump(center, Math.random() < 0.5);
  }, 1);
  const cue = (laser: boolean) => {
    world.spawnParticle(everlastingWinterBoxParticle.id, { ...self.position, y: self.position.y + 3, dimension: self.dimension.id });
    summon(self);
    const center = marker();
    if (!center) return;
    jump(center, laser);
    formation(self, center, laser);
  };
  const thorn = scope.interval(() => {
    thorn();
    cue(false);
    scope.interval(() => cue(false), 200);
  }, 60);
  const laser = scope.interval(() => {
    laser();
    cue(true);
    scope.interval(() => cue(true), 200);
  }, 160);
}


export function markerCleanup(scope: EntityResources, marker: Entity) {
  return scope.own(() => { if (marker.isAlive) marker.remove(); });
}

export function dragonOrbit(self: Entity, scope: EntityResources) {
  let angle = 0;
  scope.interval(() => {
    const target = self.attackTarget;
    if (self.state !== "idle" || !target?.isAlive) return;
    angle += 0.04;
    const center = target.position;
    const next = vec.add(center, { x: 13 * Math.cos(angle), y: 3, z: 13 * Math.sin(angle) });
    self.velocity = vec.scale(vec.normalize(vec.subtract(next, self.position)), 0.8);
    self.lookAt(target.eyePosition);
  }, 1);
}
