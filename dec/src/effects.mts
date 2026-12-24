import { world, type Dimension, type Vector3 } from "@dec-development/rimeweave/runtime";

export function sound(dim: Dimension, pos: Vector3, id: string, volume = 1) {
  dim.playSound(id, pos, { volume });
}
export function particle(dim: Dimension, pos: Vector3, id: `${string}:${string}`) {
  // Java 端可能没有基岩资源包中的发射器。缺失特效不能中断扣费和命中结算。
  try {
    world.spawnParticle(id, { ...pos, dimension: dim.id });
  } catch {
    /* 资源由客户端提供，玩法可独立执行。 */
  }
}
