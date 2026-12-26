import { ai } from "@dec-development/rimeweave/entity";
import type { Entity, EntityResources } from "@dec-development/rimeweave/runtime";
import type { EntityRef } from "@dec-development/rimeweave/resource";
import { distance } from "./lifecycle.mts";

export const hostilePatrol = [
  ai.float(0),
  ai.retaliate(1),
  ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
  ai.wander(7, { speedMultiplier: 1 }),
  ai.randomLook(8),
  ai.lookAtPlayer(9, { distance: 8 }),
];

export const meleeHunter = [
  ai.retaliate(1),
  ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
  ai.meleeAttack(3, { speedMultiplier: 1, trackTarget: false }),
  ai.wander(6, { speedMultiplier: 1 }),
  ai.randomLook(7),
  ai.lookAtPlayer(8, { distance: 6, probability: 0.02 }),
];

export const evasiveCaster = [
  ai.float(0),
  ai.retaliate(1),
  ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
  ai.avoid(5, { targets: ["player"], distance: 8 }),
  ai.wander(8, { speedMultiplier: 0.6 }),
  ai.lookAtPlayer(9, { distance: 3, probability: 1 }),
];

export const wanderingCaster = [
  ai.float(0),
  ai.retaliate(1),
  ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
  ai.wander(8, { speedMultiplier: 0.6 }),
  ai.lookAtPlayer(9, { distance: 3, probability: 1 }),
];

export const golemPursuit = [
  ai.meleeAttack(1, { trackTarget: true }),
  ai.nearestTarget(2, { targets: ["player", "villager"], mustSee: true }),
  ai.moveTowardsTarget(3, { speedMultiplier: 0.9 }),
  ai.wander(6, { speedMultiplier: 1 }),
  ai.lookAtPlayer(7, { distance: 6, probability: 0.02 }),
  ai.randomLook(8),
];

export function seekMount(self: Entity, scope: EntityResources, mounts: readonly EntityRef[]) {
  let attempts = 0;
  const cancel = scope.interval(() => {
    if (!self.isAlive || self.vehicle) {
      cancel();
      return;
    }
    // Let native movement bring the rider within reach of a free seat.
    const candidates = mounts.flatMap(typeId => self.dimension.getEntities({
      typeId,
      location: self.position,
      radius: 1.5,
      exclude: [self],
    }));
    candidates.sort((a, b) => distance(self.position, a.position) - distance(self.position, b.position));
    for (const mount of candidates) {
      if (mount.isAlive && !mount.vehicle && !mount.passengers.length && self.ride(mount)) {
        cancel();
        return;
      }
    }
    if (++attempts >= 20) cancel();
  }, 15);
}
