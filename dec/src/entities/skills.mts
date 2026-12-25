import { entity_bat_charger, entity_vampire_bat_by_boss } from "./creatures/summons.mts";
import type { ActionActor } from "@dec-development/rimeweave/entity";
import type { Entity } from "@dec-development/rimeweave/runtime";
import immunity from "./roar-immunity.json" with { type: "json" };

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

export function protectOnSpawn(self: Entity, resistance = 0, slowness = 0): boolean {
  if (self.data.get("dec_spawned")) return false;
  if (resistance) self.addEffect("minecraft:resistance", { duration: resistance, amplifier: 5, showParticles: false });
  if (slowness) self.addEffect("minecraft:slowness", { duration: slowness, amplifier: 50, showParticles: false });
  self.data.set("dec_spawned", true);
  return true;
}
