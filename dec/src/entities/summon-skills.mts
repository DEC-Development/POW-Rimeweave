import { entityRef } from "@dec-development/rimeweave/resource";
import { events, system, vec, world, type Entity, type EntityResources, type Vector3 } from "@dec-development/rimeweave/runtime";
import { ashSwordPhantomParticle, batDustSpurtParticle, everlastingWinterExplodeParticle } from "../particles/bursts.mts";
import { entity_ash_sword_phantom } from "./creatures/nether-and-end.mts";
import { entity_elf_of_ash, entity_elf_of_chaos } from "./creatures/spirits.mts";
import * as winter from "./creatures/winter.mts";
import { entity_blackstone_thorn, entity_everlasting_winter_crystal, entity_frozen_laser_small, entity_ice_thorn } from "./devices.mts";
import { projectile_ice_block, projectile_ice_fallblock, projectile_blizzard_by_laser } from "./projectiles.mts";
import { distance, moveTo, nearbyPlayers } from "./lifecycle.mts";
import { entity_ash_bomb, entity_ash_knight, entity_frozen_heart } from "./references.mts";

// Bosses are declared after their skills. Use resource references for those forward links.
const ash = [entity_ash_knight, entityRef("ash_horse"), entityRef("ash_knight_head"), entityRef("ash_horse_head"),
  entityRef("ash_knight_head_tp_anchor"), entityRef("ash_horse_head_tp_anchor"), entityRef("ash_sword"),
  entity_ash_sword_phantom, entity_ash_bomb, entity_elf_of_ash, entity_elf_of_chaos, entity_blackstone_thorn];
const frozen = [entityRef("everlasting_winter_ghast"), entityRef("everlasting_winter_ghast_1"), entityRef("everlasting_winter_ghast_anchor"),
  entity_frozen_heart, entity_ice_thorn, entity_everlasting_winter_crystal, entity_frozen_laser_small,
  winter.entity_everlasting_winter_shadow, winter.entity_frozen_heart_sleeping, winter.entity_frozen_ghast, winter.entity_frozen_shadow,
  winter.entity_frozen_man, winter.entity_frozen_spider, winter.entity_ice_bat, winter.entity_ice_blaze, winter.entity_ice_creeper,
  winter.entity_ice_monster, winter.entity_ice_spirit, winter.entity_ice_wizard, winter.entity_ice_zombie,
  winter.entity_dark_snow_man, winter.entity_evil_snow_man, winter.entity_tnt_snow_man];

export function ashAlly(target: Entity) {
  return ash.some(type => world.matchesType(target, type));
}

export function winterAlly(target: Pick<Entity, "typeId">) {
  return frozen.some(type => world.matchesType(target, type));
}

// The horse head ignores damage from both frozen mobs and their frozen projectiles.
export function ashHorseHeadProtection(self: Entity, scope: EntityResources) {
  const before = events.entity.hurt.before;
  if (!before.supported) return;
  scope.own(before.subscribe(event => {
    const { entity, source } = event;
    if (entity.id !== self.id || !source) return;
    if (winterAlly(source) || world.matchesType(source, projectile_ice_block) ||
        world.matchesType(source, projectile_ice_fallblock) || world.matchesType(source, projectile_blizzard_by_laser)) event.cancel();
  }));
}

// Lifetimes belong to the summons and may outlast the action that created them.
export function expireSummon({ id }: Entity, ticks: number, particle?: `${string}:${string}`) {
  const timer = system.runInterval(() => {
    system.clearRun(timer);
    const child = world.getEntity(id);
    if (!child?.isAlive) return;
    if (particle) world.spawnParticle(particle, { ...child.position, dimension: child.dimension.id });
    child.remove();
  }, ticks);
}

export function combatPlayers(self: Entity, radius: number) {
  return nearbyPlayers(self, radius).filter(player => player.tags.includes("gaming"))
    .sort((a, b) => distance(a.position, self.position) - distance(b.position, self.position));
}

// The three server controllers alternate a tracking frame and an attack frame.
const charges = {
  sword: { step: 0.27, trigger: 2, radius: 2, damage: 11, particle: ashSwordPhantomParticle },
  bat: { step: 0.1, trigger: 2, radius: 5, damage: 30, particle: batDustSpurtParticle },
  shadow: { step: 0.1, trigger: 0.5, radius: 4, damage: 42, particle: everlastingWinterExplodeParticle },
};

export function chase({ id }: Entity, kind: keyof typeof charges) {
  const { step, trigger, radius, damage, particle } = charges[kind];
  let age = 0;
  const timer = system.runInterval(() => {
    const child = world.getEntity(id);
    age += 2;
    if (!child?.isAlive || age >= 600) { system.clearRun(timer); return; }
    const players = combatPlayers(child, 64);
    const target = players[0];
    if (!target) return;
    const delta = vec.subtract(target.position, child.position);
    if (vec.length(delta) > 0) {
      child.lookAt(target.position);
      const direction = vec.normalize(delta);
      if (!child.dimension.raycastBlock(child.position, direction, step)) moveTo(child, vec.add(child.position, vec.scale(direction, step)));
    }
    if (distance(child.position, target.position) > trigger) return;
    system.clearRun(timer);
    for (const victim of players) {
      if (distance(child.position, victim.position) <= radius) victim.damage(damage, { source: child, cause: kind === "sword" ? "melee" : "explosion" });
    }
    world.spawnParticle(particle.id, { ...child.position, y: child.position.y + (kind === "sword" ? 0 : 1), dimension: child.dimension.id });
    child.remove();
  }, 2);
}

export function swordPhantom(self: Entity, position: Vector3) {
  chase(self.dimension.spawnEntity(entity_ash_sword_phantom, position, self), "sword");
}

// A five-second thorn pulses twice. Share one clock per formation, and skip destroyed thorns.
export function spawnThorns(self: Entity, positions: readonly Vector3[], kind: "blackstone" | "ice") {
  const blackstone = kind === "blackstone";
  const type = blackstone ? entity_blackstone_thorn : entity_ice_thorn;
  const immune = blackstone ? ashAlly : winterAlly;
  const ids = positions.map(position => self.dimension.spawnEntity(type, position, self).id);
  let pulses = 0;
  const timer = system.runInterval(() => {
    if (++pulses === 2) system.clearRun(timer);
    for (const id of ids) {
      const thorn = world.getEntity(id);
      if (!thorn?.isAlive) continue;
      const location = thorn.position;
      for (const victim of thorn.dimension.getEntities({ location, radius: 3, exclude: [thorn] })) {
        if (!victim.isAlive || victim.health === undefined || victim.typeId === "minecraft:item") continue;
        const { x, y, z } = vec.subtract(victim.position, location);
        if (Math.abs(x) > 0.5 || Math.abs(z) > 0.5 || y < -0.5 || y > 2.5 || immune(victim)) continue;
        if (blackstone) victim.damage(15, { damageType: "minecraft:thorns", source: thorn });
        else victim.damage(10, { cause: "magic", source: thorn });
      }
    }
  }, 40);
}
