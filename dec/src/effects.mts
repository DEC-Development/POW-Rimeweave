import { world, type Dimension, type Vector3 } from "@dec-development/rimeweave/runtime";
import type { ParticleEffect, ParticleId, ParticleVariables } from "@dec-development/rimeweave/particles";
export type Effect = ParticleEffect<ParticleId, ParticleVariables>;

export function sound(dim: Dimension, pos: Vector3, id: string, volume = 1) {
  dim.playSound(id, pos, { volume });
}

export function particle(dim: Dimension, pos: Vector3, effect: ParticleId | Effect) {
  const location = { ...pos, dimension: dim.id };
  try {
    if (typeof effect === "string") world.spawnParticle(effect, location);
    else world.spawnParticle(effect, location);
  } catch {
    /* 特效播放失败时继续结算玩法。 */
  }
}
