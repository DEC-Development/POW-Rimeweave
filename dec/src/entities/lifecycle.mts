import { block_ghost_ice } from "../blocks/references.mts";
import { entity_frozen_heart } from "./references.mts";
import type { EntityType } from "@dec-development/rimeweave/runtime";
import {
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
