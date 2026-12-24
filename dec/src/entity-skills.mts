import {
  entity_bat_charger,
  entity_vampire_bat_by_boss,
} from "./content.mts";
import type { EntityRef } from "@dec-development/rimeweave/runtime";
import type { ActionActor } from "@dec-development/rimeweave/entity";
import { world, type Entity } from "@dec-development/rimeweave/runtime";
import { spells } from "./generated/summons.mts";
import immunity from "./generated/roar-immunity.json" with { type: "json" };

type Actor = ActionActor & { waitTicks(ticks: number): Promise<void> };
const immune = new Set(immunity);

export async function roar(self: Actor) {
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

interface Wave {
  count: number; size: number; delay: number; interval: number;
  shape: string; target: boolean; lifetime?: number;
}
interface Spell extends Wave {
  entity: EntityRef | string; weight: number; cooldown: number; cast: number;
  min: number; max: number; cap: number; capRadius: number; followUp?: Wave[];
}
interface Profile {
  summons?: Spell[]; summonState?: string; spawnProtection?: number; spawnSlowness?: number;
}
interface Caster {
  profile: Profile;
  age: number;
  ready: number;
  active?: { spell: Spell; wave: number; index: number };
  expiry: Map<string, number>;
}
const casters = new Map<string, Caster>();

export function attach(self: Entity) {
  const profile: Profile = spells[self.typeId.slice(4) as keyof typeof spells];
  const first = !self.data.get("dec_spawned");
  if (first) {
    if (profile.spawnProtection) self.addEffect("minecraft:resistance", { duration: profile.spawnProtection, amplifier: 5, showParticles: false });
    if (profile.spawnSlowness) self.addEffect("minecraft:slowness", { duration: profile.spawnSlowness, amplifier: 50, showParticles: false });
    self.data.set("dec_spawned", true);
  }
  if (profile.summons) casters.set(self.id, { profile, age: 0, ready: first ? profile.spawnProtection ?? 0 : 0, expiry: new Map() });
}

export function detach(self: Entity) {
  casters.delete(self.id);
}

function atLimit(self: Entity, spell: Spell) {
  return spell.cap < 2147483647 && self.dimension.getEntities({
    location: self.position, radius: spell.capRadius, typeId: spell.entity, exclude: [self],
  }).length >= spell.cap;
}

export function tick(self: Entity) {
  const caster = casters.get(self.id);
  if (!caster) return;
  const age = ++caster.age;
  for (const [id, expires] of caster.expiry) {
    if (age < expires) continue;
    caster.expiry.delete(id);
    world.getEntity(id)?.remove();
  }
  const { profile } = caster;
  if (profile.summonState && self.state !== profile.summonState) {
    caster.active = undefined;
    caster.ready = 0;
    return;
  }
  if (age < caster.ready) return;
  const target = self.attackTarget;
  if (!target?.isAlive) { caster.active = undefined; return; }
  const here = self.position, there = target.position;
  const dx = there.x - here.x, dz = there.z - here.z;
  if (!caster.active) {
    const distance = Math.hypot(dx, there.y - here.y, dz);
    let total = 0;
    let chosen: Spell | undefined;
    for (const spell of profile.summons!) {
      if (distance < spell.min || distance > spell.max || atLimit(self, spell)) continue;
      total += spell.weight;
      if (Math.random() * total < spell.weight) chosen = spell;
    }
    if (chosen) {
      caster.active = { spell: chosen, wave: 0, index: 0 };
      caster.ready = age + chosen.cast + chosen.delay;
    }
    return;
  }
  const cast = caster.active, spell = cast.spell;
  const wave = cast.wave === 0 ? spell : spell.followUp![cast.wave - 1];
  const origin = wave.target ? there : here;
  while (cast.index < wave.count && !atLimit(self, spell)) {
    const line = wave.shape === "line";
    const angle = line ? Math.atan2(dz, dx) : Math.PI * 2 * cast.index / wave.count;
    const radius = line ? wave.size * (cast.index + 1) / wave.count : wave.size;
    const child = self.dimension.spawnEntity(spell.entity, {
      x: origin.x + Math.cos(angle) * radius, y: origin.y, z: origin.z + Math.sin(angle) * radius,
    }, self);
    if (wave.lifetime) caster.expiry.set(child.id, age + wave.lifetime);
    if (++cast.index < wave.count && wave.interval > 0) { caster.ready = age + wave.interval; return; }
  }
  const next = spell.followUp?.[cast.wave];
  if (next) {
    cast.wave++;
    cast.index = 0;
    caster.ready = age + next.delay;
  } else {
    caster.active = undefined;
    caster.ready = age + spell.cooldown;
  }
}
