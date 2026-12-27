import { defineEntity } from "@dec-development/rimeweave/entity";
import { events, world, type EntityDeathEvent } from "@dec-development/rimeweave/runtime";
import { guardLoot } from "../loot/ruin-bosses.mts";
import { guardVisual, guardShadowVisual } from "./ruin-visuals.mts";
import { arenaCenter, blast, fight } from "./guard-god-skills.mts";

const body = {
  health: 1000,
  size: { width: 0.9, height: 1.8 },
  followRange: 64,
  knockbackResistance: 1,
  damageResistance: { fire: 1, fall: 1 },
  spawnable: false,
  behaviors: [],
};
const bossBar = { name: "守卫战神", range: 128, darkenSky: true };
const attacks = {
  idle: { play: "stance" },
  cast: { play: "shoot", duration: 20 },
  slash: { play: "melee_attack", duration: 29 },
};
const heavy = { play: "melee_skill_all", duration: 94 };

export const entity_god_of_guard_shadow = defineEntity({
  ...body,
  ...guardShadowVisual,
  id: "god_of_guard_shadow",
  health: 3000,
  actions: { ...attacks, rush: { play: "shadow_melee_skill", duration: 35 } },
});

export const entity_god_of_guard_first = defineEntity({
  ...body,
  ...guardVisual,
  id: "god_of_guard_first",
  bossBar,
  attackDamage: 50,
  actions: attacks,
  on: { load(self, scope) { fight(self, scope, 1); } },
});

export const entity_god_of_guard_second = defineEntity({
  ...body,
  ...guardVisual,
  id: "god_of_guard_second",
  bossBar,
  actions: { ...attacks, heavy },
  on: { load(self, scope) { fight(self, scope, 2, entity_god_of_guard_shadow); } },
});

export const entity_god_of_guard_third = defineEntity({
  ...body,
  ...guardVisual,
  id: "god_of_guard_third",
  bossBar,
  attackDamage: 50,
  loot: guardLoot,
  actions: { ...attacks, heavy, rush: { play: "sword", duration: 35 } },
  on: { load(self, scope) { fight(self, scope, 3); } },
});

// Death snapshots survive removal of the old actor. Despawning a lost battle never advances it.
function onDeath({ entity, cause, position, dimensionId, tags }: EntityDeathEvent) {
  if (cause === "selfDestruct") return;
  const next = world.matchesType(entity, entity_god_of_guard_first) ? entity_god_of_guard_second
    : world.matchesType(entity, entity_god_of_guard_second) ? entity_god_of_guard_third : undefined;
  if (!next) return;
  const old = world.getEntity(entity.id);
  const dimension = dimensionId ? world.getDimension(dimensionId) : old?.dimension;
  const where = position ?? old?.position;
  if (!dimension || !where) return;
  const snapshot = tags ?? old?.tags ?? [];
  const center = arenaCenter(snapshot, where);
  if (next === entity_god_of_guard_third) {
    const copyId = snapshot.find(tag => tag.startsWith("guard_shadow="))?.slice(13);
    const copy = copyId && world.getEntity(copyId);
    if (copy && copy.isAlive && world.matchesType(copy, entity_god_of_guard_shadow)) {
      blast(copy);
      copy.remove();
    }
  }
  // A killing blow can land mid-dive. Return to the original arena floor for the next form.
  const inside = Math.abs(where.x - center.x) <= 32 && Math.abs(where.z - center.z) <= 32;
  const successor = dimension.spawnEntity(next, inside ? { ...where, y: center.y } : center);
  successor.addTag(`guard_center=${center.x},${center.y},${center.z}`);
}
if (events.entity.death.supported) events.entity.death.subscribe(onDeath);
