import { ai } from "@dec-development/rimeweave/entity";
import { vec, type Entity } from "@dec-development/rimeweave/runtime";

// 炸弹人和熔岩蜥蜴的排除式选敌只取 SDK 能明确区分的族，避免 monster 命中同类。
export const otherMobFamilies = [
  "player", "villager", "zombie", "skeleton", "creeper", "wolf", "pig", "cow", "rabbit", "spider", "witch", "slime",
] as const;

export function visibleTargetWithin(self: Entity, range: number) {
  const target = self.attackTarget;
  if (!target?.isAlive || vec.distance(self.position, target.position) > range) return false;
  const origin = self.eyePosition;
  const sight = vec.subtract(target.eyePosition, origin);
  const length = vec.length(sight);
  return length === 0 || !self.dimension.raycastBlock(origin, vec.normalize(sight), length);
}

export function explodeWithoutFire(self: Entity) {
  self.explode({ power: 3, fire: false, mobGriefing: true });
  if (self.isAlive) self.remove();
}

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

const mountSearch = { startDelay: 15, maxFailedAttempts: 20 };
export const illusionZombieMount = ai.findMount(1, { ...mountSearch, distance: 5 });
export const skeletonKnightMount = ai.findMount(1, { ...mountSearch, distance: 16 });
