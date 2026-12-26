import { entity_bat_charger, entity_vampire_bat_by_boss } from "./creatures/summons.mts";
import { vec, world, type Entity, type EntityType, type EntityResources } from "@dec-development/rimeweave/runtime";
import * as winter from "./creatures/winter.mts";
import { entity_dragon_head } from "./creatures/devices.mts";
import { item_everlasting_winter_sword } from "../items/melee/sword.mts";
import { entity_ash_sword_phantom } from "./creatures/nether-and-end.mts";
import { entity_blackstone_thorn, entity_everlasting_winter_crystal } from "./devices.mts";
import { projectile_blizzard_energy, projectile_poison_powder } from "./projectiles.mts";
import { distance, markerCleanup, moveTo, nearbyPlayers, ownedSpawn } from "./lifecycle.mts";
import { winterFormation, winterSpreadFormation } from "./winter-ghast-formations.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import type { ActionActor } from "@dec-development/rimeweave/entity";

type Actor = ActionActor & { waitTicks(ticks: number): Promise<void> };

export async function roar(self: Actor, immune: ReadonlySet<string>) {
  while (!self.attackTarget) await self.waitTicks(1);
  await self.waitTicks(10);
  const location = self.position;
  for (const target of self.dimension.getEntities({ location, radius: 4, exclude: [self] })) {
    if (target.health === undefined || target.isHostile || immune.has(target.typeId)) continue;
    const { x, z } = target.position;
    const dx = x - location.x, dz = z - location.z;
    const distance = Math.hypot(dx, dz);
    target.damage(6, { cause: "melee", source: self });
    if (distance && target.isAlive) target.applyImpulse({ x: 3 * dx / distance, y: 0.4, z: 3 * dz / distance });
  }
  await self.waitTicks(14);
  self.actions.start("normal", { interrupt: true });
}

type Phase = "idle" | "summon" | "attack";

// Selecting the current action again starts a new cycle without interrupting it.
export async function pillager(self: Actor, phase: Phase, duration: number) {
  let next: Phase;
  do {
    await self.waitTicks(duration);
    next = Math.random() < 5 / 8 ? "summon" : "attack";
  } while (next === phase);
  self.actions.start(next, { interrupt: true });
}

export async function predator(self: Actor, phase: Phase, duration: number) {
  const cues = phase === "summon" ? [40, 70, 86, 98] : phase === "attack" ? [20] : [];
  const type = phase === "summon" ? entity_vampire_bat_by_boss : entity_bat_charger;
  let next: Phase;
  do {
    for (let elapsed = 0; elapsed < duration; elapsed += 100) {
      let last = 0;
      for (const tick of cues) {
        await self.waitTicks(tick - last);
        self.dimension.spawnEntity(type, self.position);
        last = tick;
      }
      await self.waitTicks(100 - last);
    }
    next = Math.random() < 0.5 ? "summon" : "attack";
  } while (next === phase);
  self.actions.start(next, { interrupt: true });
}


export async function choose<Name extends string>(self: ActionActor<Name> & Actor, current: Name, ticks: number, pick: () => Name) {
  let next: Name;
  do {
    await self.waitTicks(ticks);
    next = pick();
  } while (next === current);
  self.actions.start(next, { interrupt: true });
}

export function ashSwordVolley(self: Entity) {
  const { x, y, z } = self.position;
  const side = vec.normalize({ x: self.viewDirection.z, y: 0, z: -self.viewDirection.x });
  for (const [offset, height] of [[3, 1], [-3, 1], [1.7, 2.2], [-1.7, 2.2]]) {
    self.dimension.spawnEntity(entity_ash_sword_phantom, { x: x + side.x * offset, y: y + height, z: z + side.z * offset }, self);
  }
}

export function ashThorn(self: Entity) {
  const target = self.attackTarget;
  if (target?.isAlive) thornLines(self, entity_blackstone_thorn, target.position);
}

export async function ashHorseAttack(self: Actor) {
  let next: Phase;
  do {
    let elapsed = 0;
    for (const tick of [10, 15, 20, 25, 30, 35, 40, 45, 50, 210, 215, 220, 225, 230, 235]) {
      await self.waitTicks(tick - elapsed);
      elapsed = tick;
      if (!self.attackTarget?.isAlive) continue;
      if (tick === 10 || tick === 210) self.addEffect("minecraft:speed", { duration: 40, amplifier: 3 });
      self.dimension.spawnEntity(entity_blackstone_thorn, self.position, self);
    }
    await self.waitTicks(240 - elapsed);
    next = Math.random() < 5 / 8 ? "summon" : "attack";
  } while (next === "attack");
  self.actions.start(next, { interrupt: true });
}

export function dragonHeads(self: Entity) {
  const { x, y, z } = self.position;
  const side = vec.normalize({ x: self.viewDirection.z, y: 0, z: -self.viewDirection.x });
  for (const [offset, height] of [[0, 2], [0, -2], [2, 0], [-2, 0]]) {
    self.dimension.spawnEntity(entity_dragon_head, { x: x + side.x * offset, y: y + height, z: z + side.z * offset }, self);
  }
}

export function scatterProjectiles(self: Entity, type: EntityType, count: number, speed: number, spread: number) {
  const aim = self.attackTarget ? vec.normalize(vec.subtract(self.attackTarget.eyePosition, self.eyePosition)) : self.viewDirection;
  const jitter = () => (Math.random() - 0.5) * spread;
  for (let i = 0; i < count; i++) {
    const direction = vec.normalize(vec.add(aim, { x: jitter(), y: jitter(), z: jitter() }));
    const projectile = self.dimension.spawnEntity(type, vec.add(self.eyePosition, direction), self);
    projectile.velocity = vec.scale(direction, speed);
  }
}

export function poisonBurst(self: Entity) {
  scatterProjectiles(self, projectile_poison_powder, 20, 0.9, 0.7);
}

export function knockbackRoar(self: Entity, radius: number, damage: number, horizontal: number, vertical: number, immune: (target: Entity) => boolean) {
  for (const target of self.dimension.getEntities({ location: self.position, radius, exclude: [self] })) {
    if (!target.isAlive || target.health === undefined || immune(target)) continue;
    const direction = vec.normalize({ x: target.position.x - self.position.x, y: 0, z: target.position.z - self.position.z });
    target.damage(damage, { cause: "melee", source: self });
    if (target.isAlive) target.applyImpulse({ x: direction.x * horizontal, y: vertical, z: direction.z * horizontal });
  }
}

export function winterRoar(self: Entity) {
  knockbackRoar(self, 5, 8, 4, 3, target => winterAlly(target));
}

function winterAlly(target: Entity) {
  return [winter.entity_frozen_ghast, winter.entity_frozen_shadow, winter.entity_everlasting_winter_shadow,
    winter.entity_frozen_man, winter.entity_frozen_spider, winter.entity_ice_spirit].some(type => world.matchesType(target, type));
}

export function winterDash(self: Entity) {
  const target = self.attackTarget;
  if (!target?.isAlive) return;
  const { x, z } = vec.normalize({ x: target.position.x - self.position.x, y: 0, z: target.position.z - self.position.z });
  ownedSpawn(self, winter.entity_everlasting_winter_shadow);
  self.velocity = { x: x * 5, y: self.velocity.y, z: z * 5 };
  for (const victim of self.dimension.raycastEntities(self.position, { x, y: 0, z }, 10)) {
    if (victim.entity.id !== self.id && !winterAlly(victim.entity)) victim.entity.damage(12, { damageType: "minecraft:freeze", source: self });
  }
}

const winterGhastSummonOffsets = [[20, 0], [-20, 0], [0, 20], [0, -20], [13, 13], [-13, 13], [-13, -13], [13, -13]] as const;

export function winterBlizzard(self: Entity) {
  if (self.attackTarget?.isAlive) scatterProjectiles(self, projectile_blizzard_energy, 7, 0.05, 0.6);
}

export function winterAvoidSkill(self: Entity) {
  self.dimension.playSound(vanillaSounds["block.conduit.activate"], self.position);
  const choice = Math.floor(Math.random() * 3);
  if (choice === 0) {
    const laser = Math.random() >= 4 / 5;
    winterFormation(self, self.position, laser, 1 + Math.floor(Math.random() * 8));
  } else if (choice === 1) {
    const [x, z] = winterGhastSummonOffsets[Math.floor(Math.random() * winterGhastSummonOffsets.length)];
    ownedSpawn(self, winter.entity_frozen_ghast, vec.add(self.position, vec.of(x, 6, z)));
  } else ownedSpawn(self, entity_everlasting_winter_crystal);
}

export function winterShadowStep(self: Entity) {
  const shadows = self.dimension.getEntities({ typeId: winter.entity_everlasting_winter_shadow, location: self.position, radius: 64,
    predicate: shadow => shadow.data.get("dec_boss_owner") === self.id && shadow.isAlive });
  const shadow = shadows[Math.floor(Math.random() * shadows.length)];
  if (shadow && distance(shadow.position, self.position) > 1) moveTo(self, shadow.position);
}


type WinterApproach = "melee" | "roar" | "sprint";

type WinterAction = WinterApproach | "idle" | "avoid" | "blizzard";

export async function winterApproach(
  self: ActionActor<WinterAction> & Pick<Actor, "waitTicks">,
  approach: WinterApproach,
  pick: () => WinterAction,
) {
  self.equip("mainhand", { item: item_everlasting_winter_sword, count: 1 });
  let next: WinterAction;
  do {
    winterShadowStep(self);
    if (approach === "roar") {
      self.dimension.playSound(vanillaSounds["entity.warden.roar"], self.position);
      await self.waitTicks(10);
      if (self.attackTarget?.isAlive) winterRoar(self);
      await self.waitTicks(10);
    } else if (approach === "sprint") {
      await self.waitTicks(20);
      winterDash(self);
      await self.waitTicks(20);
      winterDash(self);
      await self.waitTicks(20);
    } else await self.waitTicks(100);
    if (!self.attackTarget?.isAlive) return;
    next = pick();
  } while (next === approach);
  self.actions.start(next, { interrupt: true });
}


export function thornLines(self: Entity, type: EntityType, origin: Entity["position"]) {
  const heading = Math.floor(Math.random() * 8) * Math.PI / 4;
  for (let line = 0; line < 3; line++) {
    const offset = vec.of((Math.random() - 0.5) * 16, 0, (Math.random() - 0.5) * 16);
    const start = vec.add(origin, offset);
    for (let step = 0; step < 4; step++) {
      const p = vec.add(start, vec.of(Math.cos(heading) * step * 2, 0, Math.sin(heading) * step * 2));
      self.dimension.spawnEntity(type, p, self);
    }
  }
}

export function winterSecondSummons(self: Entity) {
  const forward = self.viewDirection;
  const left = vec.normalize(vec.of(forward.z, 0, -forward.x));
  const up = vec.of(-forward.y * left.z, forward.z * left.x - forward.x * left.z, forward.y * left.x);
  const offsets = [vec.scale(left, 6), vec.scale(left, -6), vec.scale(up, 6), vec.scale(up, -6)];
  for (let i = 0; i < 3; i++) {
    const roll = Math.floor(Math.random() * 8);
    const type = roll < 4 ? winter.entity_frozen_shadow : winter.entity_frozen_ghast;
    ownedSpawn(self, type, vec.add(self.position, offsets[roll % 4]));
  }
}

export function winterSecondFormation(self: Entity, marker: Entity, laser: boolean) {
  const player = nearbyPlayers(marker, 64)
    .filter(candidate => candidate.tags.includes("gaming"))
    .sort((a, b) => distance(a.position, marker.position) - distance(b.position, marker.position))[0];
  if (player) winterSpreadFormation(self, player.position, laser);
}

export function ashHeadSkills(self: Entity, scope: EntityResources, anchor: EntityType, firstTeleport: number, period: number, knight: boolean) {
  scope.interval(() => {
    if (knight) {
      const target = self.attackTarget;
      if (!target?.isAlive) return;
      self.dimension.spawnEntity(entity_ash_sword_phantom, vec.add(self.position, { x: 0, y: 2, z: 0 }), self);
      thornLines(self, entity_blackstone_thorn, target.position);
    } else self.dimension.spawnEntity(entity_blackstone_thorn, vec.add(self.position, { x: 0, y: -1, z: 0 }), self);
  }, knight ? 140 : 40);
  function teleport() {
    const players = nearbyPlayers(self, 70);
    const target = players[Math.floor(Math.random() * players.length)];
    if (!target) return;
    const marker = ownedSpawn(self, anchor, vec.add(target.position, { x: 0, y: 1, z: 0 }));
    const stop = scope.interval(() => {
      stop();
      if (!marker.isAlive) return;
      moveTo(self, marker.position);
      release();
      if (knight) knockbackRoar(self, 7, 13, 2, 0.4, victim => victim.isHostile);
    }, knight ? 40 : 60);
    const release = markerCleanup(scope, marker);
  }
  const stop = scope.interval(() => { stop(); teleport(); scope.interval(teleport, period); }, firstTeleport);
}
