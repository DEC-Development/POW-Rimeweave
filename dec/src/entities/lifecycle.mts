import { surface } from "@dec-development/rimeweave/entity";
import { entityRef } from "@dec-development/rimeweave/resource";
import { ashKnightHeadTeleportParticle, everlastingWinterBoxParticle, everlastingWinterExplodeParticle, frozenShieldParticle,
  ghostSpurtBigParticle, ghostSpurtParticle, ghostSpurtSlowParticle } from "../particles/bursts.mts";
import { entity_frozen_heart } from "./references.mts";
import { block_ghost_ice } from "../blocks/devices.mts";
import type { EntityType } from "@dec-development/rimeweave/runtime";
import {
  attributes,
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

// 两张逃逸之魂贴图的 RGB 相同，灵魂态把 255/20 两档透明度降为 128/10。
export const soulOpacity = surface.property("soul_opacity", 0.5);
function showSoulPhase(self: Entity, shielded: boolean) {
  self.visuals.apply(new Map([[soulOpacity, shielded ? soulOpacity.initial : 1]]));
  if (!events.entity.hurt.before.supported) {
    if (shielded) self.addEffect("minecraft:resistance", { duration: 2, amplifier: 4, showParticles: false });
    else self.removeEffect("minecraft:resistance");
  }
}

const soulStart = entityRef("escaped_soul");
const soulCarrier = entityRef("escaped_soul_3");
const soulForm = entityRef("escaped_soul_entity");
const soulSoldier = entityRef("soul_soldier");

export function ownedSpawn(self: Entity, type: EntityType, position = self.position): Entity {
  const child = self.dimension.spawnEntity(type, position, self);
  child.data.set("dec_boss_owner", self.id);
  child.addTag("dec_boss_owner=" + self.id);
  if (world.matchesType(child, soulForm)) self.data.set("dec_soul_form", child.id);
  if (world.matchesType(child, soulSoldier) && (world.matchesType(self, soulStart) || world.matchesType(self, soulCarrier))) {
    const final = world.matchesType(self, soulCarrier);
    const health = final ? 120 + Math.floor(Math.random() * 31) : 80 + Math.floor(Math.random() * 21);
    if (child.setBaseMaxHealth?.(health)) child.health = health;
    world.spawnParticle(ghostSpurtParticle.id, { ...position, y: position.y + 1, dimension: self.dimension.id });
  }
  return child;
}

function watchSoldiers(self: Entity, scope: EntityResources, owner: string, type: EntityType, seconds: number) {
  const dimension = self.dimension;
  const soldiers = () => dimension.getEntities({ typeId: type,
    predicate: child => child.isAlive && child.data.get("dec_boss_owner") === owner });
  scope.own(() => { for (const child of soldiers()) child.remove(); });
  scope.interval(() => {
    for (const child of soldiers()) {
      const left = (child.data.get<number>("dec_soldier_life") ?? seconds) - 1;
      if (left <= 0) child.remove();
      else child.data.set("dec_soldier_life", left);
    }
  }, 20);
}

// 100000 / 5000 = 20 soldiers, even when the host caps native health. Only the last hit triggers the transform.
const feedback = new Set<string>();
export function soulFeedback(owner: Entity) {
  const health = owner.health, max = owner.maxHealth ?? 100000;
  if (!health || feedback.has(owner.id)) return;
  const left = Math.round(health * 20 / max) - 1;
  if (left > 0) {
    owner.health = Math.ceil(max * left / 20);
    return;
  }
  const id = owner.id;
  feedback.add(id);
  try {
    if (!events.entity.hurt.before.supported) owner.removeEffect("minecraft:resistance");
    owner.damage(5000, { cause: "magic" });
  } finally {
    feedback.delete(id);
  }
}

export function phaseProtection(self: Entity, scope: EntityResources, protectedNow: () => boolean, soldierType?: EntityType) {
  if (soldierType) watchSoldiers(self, scope, self.id, soldierType, 60);
  const before = events.entity.hurt.before;
  if (before.supported) {
    scope.own(before.subscribe(event => {
      if (event.entity.id === self.id && !feedback.has(self.id) && protectedNow()) event.cancel();
    }));
  } else {
    scope.interval(() => {
      if (protectedNow()) self.addEffect("minecraft:resistance", { duration: 2, amplifier: 4, showParticles: false });
    }, 1);
  }
}

export function escapedSoulShell(self: Entity, scope: EntityResources, guardian: EntityType, window: number, ...shadows: EntityType[]) {
  const { id, dimension } = self;
  const children = (type: EntityType) => dimension.getEntities({ typeId: type,
    predicate: child => child.isAlive && child.data.get("dec_boss_owner") === id });
  const summon = () => self.data.set("dec_soul_guardian", ownedSpawn(self, guardian).id);
  const returnHome = () => {
    const origin = self.data.get<readonly number[]>("dec_soul_origin");
    if (origin) moveTo(self, { x: origin[0], y: origin[1], z: origin[2] });
    self.data.delete("dec_soul_origin");
    self.data.delete("dec_soul_vulnerable");
    showSoulPhase(self, true);
  };
  self.data.set("dec_soul_window_length", window);
  if (!self.data.get("dec_arrived")) {
    self.data.set("dec_arrived", true);
    summon();
    for (const type of shadows) ownedSpawn(self, type);
  }
  scope.own(() => {
    for (const type of [guardian, ...shadows]) for (const child of children(type)) child.remove();
  });
  const shielded = () => self.data.get("dec_soul_vulnerable") !== true;
  showSoulPhase(self, shielded());
  phaseProtection(self, scope, shielded);
  const before = events.entity.hurt.before;
  if (before.supported) scope.own(before.subscribe(event => {
    if (event.entity.id !== id || event.canceled || !self.data.get("dec_soul_vulnerable") || event.amount < (self.health ?? Infinity)) return;
    // The next shell must start at the summoner, not another 24 blocks from the exposed position.
    returnHome();
    self.data.set("dec_soul_window", 61);
  }));
  scope.interval(() => {
    const remaining = self.data.get<number>("dec_soul_window");
    if (remaining === undefined) return;
    if (remaining > 1) {
      self.data.set("dec_soul_window", remaining - 1);
      return;
    }
    self.data.delete("dec_soul_window");
    // The guardian appears at the exposed position before the shell returns home.
    if (self.data.get("dec_soul_vulnerable")) {
      summon();
      returnHome();
    }
  }, 1);
  // A despawn or lost death notification must not leave a permanently shielded shell.
  scope.interval(() => {
    if (self.data.get("dec_soul_window")) return;
    const current = children(guardian)[0];
    if (!current) summon();
    else if (self.data.get("dec_soul_guardian") !== current.id) self.data.set("dec_soul_guardian", current.id);
  }, 20);
}

export function exposeSoul(shell: Entity, guardianId: string) {
  const current = shell.data.get<string>("dec_soul_guardian");
  if ((current && current !== guardianId) || shell.data.get("dec_soul_window")) return;
  const { x, y, z } = shell.position;
  shell.data.set("dec_soul_origin", [x, y, z]);
  shell.data.set("dec_soul_vulnerable", true);
  shell.data.set("dec_soul_window", shell.data.get<number>("dec_soul_window_length") ?? 160);
  showSoulPhase(shell, false);
  moveTo(shell, soulOffset(shell.position));
}

export function soulOffset(origin: Vector3): Vector3 {
  const offsets = [[24, 0], [-24, 0], [0, 24], [0, -24], [17, 17], [-17, -17], [17, -17], [-17, 17]];
  const [dx, dz] = offsets[Math.floor(Math.random() * offsets.length)];
  return { x: origin.x + dx, y: origin.y + 3, z: origin.z + dz };
}


export function finishSoulForm(carrier: Entity, formId: string) {
  if (!world.matchesType(carrier, soulCarrier)) return;
  const linked = carrier.data.get<string>("dec_soul_form");
  if (linked && linked !== formId) return;
  const id = carrier.id;
  for (const soldier of carrier.dimension.getEntities({ typeId: soulSoldier,
    predicate: child => child.isAlive && child.data.get("dec_boss_owner") === id })) soldier.remove();
  carrier.remove();
}

export function escapedSoulForm(self: Entity, scope: EntityResources, soldierType: EntityType) {
  const owner = self.data.get<string>("dec_boss_owner"), id = self.id;
  if (owner) {
    watchSoldiers(self, scope, owner, soldierType, 40);
    // Barrier defeat removes the form without a death notification.
    scope.own(() => {
      if (world.getEntity(id)?.isAlive) return;
      const carrier = world.getEntity(owner);
      if (carrier?.isAlive) finishSoulForm(carrier, id);
    });
    scope.interval(() => {
      const carrier = world.getEntity(owner);
      if (carrier?.isAlive && world.matchesType(carrier, soulCarrier))
        world.spawnParticle(ghostSpurtSlowParticle.id, { ...carrier.position, y: carrier.position.y + 1, dimension: carrier.dimension.id });
    }, 10);
  }
  let age = self.data.get<number>("dec_soul_form_age") ?? 0;
  const shielded = () => age < 200;
  showSoulPhase(self, shielded());
  phaseProtection(self, scope, shielded);
  scope.interval(() => {
    const wasShielded = shielded();
    age = (age + 1) % 600;
    if (shielded() !== wasShielded) showSoulPhase(self, shielded());
    self.data.set("dec_soul_form_age", age);
    if (!owner || age % 100 !== 0) return;
    const soldiers = self.dimension.getEntities({ typeId: soldierType, location: self.position, radius: 64,
      predicate: soldier => soldier.isAlive && soldier.data.get("dec_boss_owner") === owner });
    const soldier = soldiers[Math.floor(Math.random() * soldiers.length)];
    if (!soldier) return;
    moveTo(self, soldier.position);
    world.spawnParticle(ghostSpurtBigParticle.id, { ...soldier.position, y: soldier.position.y + 1, dimension: self.dimension.id });
    soldier.remove();
  }, 1);
}

export function shadowSoul(self: Entity, scope: EntityResources, partnerType: EntityType, guardianType: EntityType, first: boolean) {
  const sibling = (type: EntityType) => {
    const owner = self.data.get<string>("dec_boss_owner");
    if (owner) return self.dimension.getEntities({ typeId: type, location: self.position, radius: 64,
      predicate: candidate => candidate.isAlive && candidate.data.get("dec_boss_owner") === owner })[0];
  };
  const solo = () => {
    if (self.state === "solo") return;
    self.actions?.start("solo", { interrupt: true });
    if (attributes.get(self, "attackDamage")?.writable) attributes.setBase(self, "attackDamage", 20);
    world.spawnParticle(ghostSpurtBigParticle.id, { ...self.position, y: self.position.y + 1, dimension: self.dimension.id });
  };
  scope.interval(() => {
    // The support animation keeps running after the other shadow dies.
    const guardian = sibling(guardianType);
    guardian?.addEffect(first ? "minecraft:strength" : "minecraft:speed", { duration: 40, amplifier: 2 });
    guardian?.addEffect("minecraft:resistance", { duration: 100, amplifier: 2 });
    if (self.state !== "solo" && !sibling(partnerType)) solo();
  }, 20);
  if (first) {
    const start = scope.interval(() => {
      start();
      if (self.state === "idle" && sibling(partnerType)?.state !== "attack") self.actions?.start("attack", { interrupt: true });
    }, 1);
  }
  let remaining = 200;
  scope.interval(() => {
    if (self.state !== "attack") { remaining = 200; return; }
    if (--remaining) return;
    remaining = 200;
    const partner = sibling(partnerType);
    if (!partner) return solo();
    if (partner.actions?.start("attack", { interrupt: true }) || partner.state === "attack")
      self.actions?.start("idle", { interrupt: true });
  }, 1);
}

export function advanceHeart(self: Entity) {
  const target = self.attackTarget;
  if (!target?.isAlive) {
    self.actions?.start("cure", { interrupt: true });
    return false;
  }
  const delta = vec.subtract(target.position, self.position);
  if (vec.length(delta) < 1) return true;
  self.lookAt(target.position);
  const direction = vec.normalize(delta);
  if (!self.dimension.raycastBlock(self.position, direction, 1)) moveTo(self, vec.add(self.position, direction));
  return true;
}

export function commanderRange(self: Entity): "melee" | "ranged" | undefined {
  const target = self.attackTarget;
  if (!target?.isAlive) return;
  const delta = vec.subtract(target.eyePosition, self.eyePosition);
  const length = vec.length(delta);
  if (length <= 4 && !self.dimension.raycastBlock(self.eyePosition, delta, length)) return self.state === "melee" ? undefined : "melee";
  if (length >= 8 || self.state === "idle" || self.dimension.raycastBlock(self.eyePosition, delta, length)) return self.state === "ranged" ? undefined : "ranged";
}

export function ashKnightMovement(self: Entity, scope: EntityResources, horseType: EntityType,
  phantom: (self: Entity, position: Vector3) => void, thorns: (self: Entity) => void) {
  const horseNearby = () => self.dimension.getEntities({ typeId: horseType, location: self.position, radius: 5,
    predicate: horse => horse.isAlive }).length > 0;
  const warnings = [0, 20, 40, 50, 60, 70, 80, 85, 90, 95];
  let close = false, still = 0;
  scope.interval(() => {
    const target = self.attackTarget;
    if (!target?.isAlive || distance(self.position, target.position) > 64) {
      close = false;
      still = 0;
      return;
    }
    const range = distance(self.position, target.position);
    if (range >= 10 || self.dimension.raycastBlock(self.eyePosition, vec.subtract(target.eyePosition, self.eyePosition), distance(self.eyePosition, target.eyePosition))) {
      close = false;
    } else if (!close && range <= 4) {
      close = true;
      if (!horseNearby()) {
        if (Math.random() < 0.75) phantom(self, vec.add(self.position, vec.of(1, 5, 1)));
        else thorns(self);
      }
    }
    const velocity = self.vehicle?.velocity ?? self.velocity;
    if (Math.hypot(velocity.x, velocity.z) > 0.01) { still = 0; return; }
    if (warnings.includes(still) && !horseNearby()) {
      for (const player of nearbyPlayers(self, 64)) {
        if (player.tags.includes("gaming")) world.spawnParticle(ashKnightHeadTeleportParticle.id,
          { ...player.position, y: player.position.y + 1, dimension: self.dimension.id });
      }
    }
    still += 5;
    if (still < 100) return;
    still = 0;
    if (horseNearby()) phantom(self, vec.add(self.position, vec.of(0, 3, 0)));
    else {
      const player = nearbyPlayers(self, 64).filter(candidate => candidate.tags.includes("gaming"))
        .sort((a, b) => distance(self.position, a.position) - distance(self.position, b.position))[0];
      if (player) moveTo(self, player.position);
    }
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
      predicate: candidate => candidate.isAlive && candidate.data.get("dec_boss_owner") === self.id })[0];
    if (!ghast) return;
    self.addEffect("minecraft:regeneration", { duration: 40, amplifier: 10 });
    world.spawnParticle(everlastingWinterExplodeParticle.id, { ...ghast.position, y: ghast.position.y + 1, dimension: self.dimension.id });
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
