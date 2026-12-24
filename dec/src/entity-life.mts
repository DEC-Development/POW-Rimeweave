import {
  block_ghost_ice,
  entity_ash_horse_head,
  entity_ash_knight_head,
  entity_ash_sword,
  entity_everlasting_winter_ghast_1,
  entity_frozen_heart,
  entity_ice_spirit,
  entity_mushroom_monster,
  entity_soul,
} from "./content.mts";
import type { EntityRef } from "@dec-development/rimeweave/runtime";
import { l_entities_soul_blaze } from "./loot/entities.mts";
import {
  world,
  type Entity,
  type EntityResources,
  type EntityDamageEvent,
  type EntityDeathEvent,
  type Vector3,
} from "@dec-development/rimeweave/runtime";

function distance(a: Vector3, b: Vector3) {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
}

export function arrive(self: Entity, ...companions: (EntityRef | string)[]) {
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

export function onDeath({ entity, source, position, dimensionId, tags }: EntityDeathEvent) {
  if (!entity.typeId.startsWith("dec:")) return;
  const mob = world.getEntity(entity.id);
  const where = position ?? mob?.position;
  const dimension = dimensionId ? world.getDimension(dimensionId) : mob?.dimension;
  if (!where || !dimension) return;
  const spawn = (type: EntityRef | string) => dimension.spawnEntity(type, where, mob);
  switch (entity.typeId) {
    case "dec:ash_horse": spawn(entity_ash_horse_head); break;
    case "dec:ash_knight": spawn(entity_ash_knight_head); spawn(entity_ash_sword); break;
    case "dec:mushroom_zombie":
      for (let i = 0; i < 4; i++) spawn(entity_mushroom_monster);
      break;
    case "dec:everlasting_winter_ghast":
      spawn(entity_everlasting_winter_ghast_1);
      for (let i = 0; i < 3; i++) spawn(entity_ice_spirit);
      break;
    case "dec:escaped_soul_entity": {
      const candidates = dimension.getEntities({ typeId: "dec:escaped_soul_3", location: where, radius: 64 });
      candidates.sort((a, b) => distance(a.position, where) - distance(b.position, where));
      candidates[0]?.remove();
      break;
    }
    case "dec:soul_blaze":
    case "dec:soul_skeleton":
    case "dec:soul_zombie": {
      const soul = spawn(entity_soul);
      soul.addTag("dec_temporary_soul");
      if (entity.typeId === "dec:soul_blaze") soul.addTag("dec_blaze_soul");
      break;
    }
    case "dec:soul": {
      if (!(tags ?? mob?.tags)?.includes("dec_blaze_soul") || !source) break;
      const player = world.getPlayer(source.id);
      player?.giveLoot(l_entities_soul_blaze);
      player?.addExperience(12);
      break;
    }
  }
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

export function onMeleeHit({ entity, source, amount, cause }: EntityDamageEvent) {
  if (!source || amount <= 0 || !["melee", "mob", "mobAttack", "entityAttack", "entity_attack"].includes(cause)) return;
  const target = world.getEntity(entity.id);
  if (!target?.isAlive) return;
  switch (source.typeId) {
    case "dec:enchant_armor":
    case "dec:enchant_armor_by_boss":
      target.addEffect("minecraft:weakness", { duration: 400 });
      break;
    case "dec:enchant_diamond_armor":
      target.addEffect("minecraft:weakness", { duration: 800 });
      break;
    case "dec:end_stone_golem":
      target.addEffect("minecraft:levitation", { duration: 80 });
      break;
    case "dec:ender_witch_puppet":
    case "dec:player_ghost":
      target.addEffect("minecraft:blindness", { duration: 60 });
      break;
    case "dec:friendly_spider":
      target.addEffect("minecraft:poison", { duration: 140 });
      break;
    case "dec:frozen_man":
      target.addEffect("minecraft:slowness", { duration: 120 });
      break;
    case "dec:frozen_spider":
    case "dec:ice_zombie":
      target.addEffect("minecraft:slowness", { duration: 140 });
      break;
    case "dec:gargoyle":
      target.addEffect("minecraft:mining_fatigue", { duration: 6000 });
      break;
    case "dec:ghost_diamond_axe":
      target.addEffect("minecraft:slowness", { duration: 300 });
      break;
    case "dec:ghost_iron_axe":
      target.addEffect("minecraft:slowness", { duration: 200 });
      break;
    case "dec:ice_bat":
      target.addEffect("minecraft:slowness", { duration: 240 });
      break;
    case "dec:mummy":
      target.addEffect("minecraft:wither", { duration: 200 });
      break;
    case "dec:radiate_enderman":
      target.addEffect("minecraft:nausea", { duration: 400 });
      break;
    case "dec:radiate_skeleton":
      target.addEffect("minecraft:poison", { duration: 100 });
      break;
    case "dec:real_soul":
    case "dec:rumorer":
    case "dec:soul":
    case "dec:escaped_soul_entity":
      target.addEffect("minecraft:blindness", { duration: 20 });
      break;
    case "dec:sea_urchin":
      target.addEffect("minecraft:poison", { duration: 200 });
      break;
    case "dec:shadow_zombie_puppet":
    case "dec:vengeful_ghost":
      target.addEffect("minecraft:blindness", { duration: 100 });
      break;
    case "dec:skeleton_warrior":
      target.addEffect("minecraft:weakness", { duration: 100 });
      break;
    case "dec:son_of_chaos":
      target.addEffect("minecraft:wither", { duration: 100 });
      break;
    case "dec:soul_zombie":
      target.addEffect("minecraft:blindness", { duration: 40 });
      break;
    case "dec:warped_skeleton":
      target.addEffect("minecraft:wither", { duration: 120 });
      break;
    case "dec:obsidian_golem":
      target.addEffect("minecraft:slowness", { duration: 40 });
      break;
  }
}
