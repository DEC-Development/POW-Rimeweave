import { vec, type Entity, type EntityType, type Vector3 } from "@dec-development/rimeweave/runtime";

export const otherMobFamilies = [
  "player", "villager", "zombie", "skeleton", "creeper", "wolf", "pig", "cow", "rabbit", "spider", "witch", "slime",
] as const;

export function moveTo(self: Entity, position: Vector3) {
  self.teleport({ ...position, dimension: self.dimension.id });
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

export function knockbackRoar(self: Entity, radius: number, damage: number, horizontal: number, vertical: number, immune: (target: Entity) => boolean) {
  for (const target of self.dimension.getEntities({ location: self.position, radius, exclude: [self] })) {
    if (!target.isAlive || target.health === undefined || immune(target)) continue;
    const dx = target.position.x - self.position.x, dz = target.position.z - self.position.z;
    const length = Math.hypot(dx, dz) || 1;
    target.damage(damage, { cause: "melee", source: self });
    if (target.isAlive) target.applyImpulse({ x: dx * horizontal / length, y: vertical, z: dz * horizontal / length });
  }
}
