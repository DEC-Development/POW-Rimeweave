import { nukeBlast } from "../particles/bursts.mts";
import {
  system,
  world,
  type Dimension,
  type Entity,
  type EntityResources,
  type Vector3,
} from "@dec-development/rimeweave/runtime";
import rings from "./nuke.json" with { type: "json" };

// 按原包坐标及镜像顺序迭代，重复坐标也保留。任务跨刻运行，避免一次阻塞服务器。
export function* offsets() {
  for (const ring of rings)
    for (const packed of ring) {
      const a = packed & 255,
        b = (packed >> 8) & 255,
        c = (packed >> 16) & 255;
      for (const y of [b, -b])
        for (const [x, z] of [
          [a, c],
          [-a, c],
          [a, -c],
          [-a, -c],
          [c, a],
          [-c, a],
          [c, -a],
          [-c, -a],
        ])
          yield { x, y, z };
    }
}

// 作业独立于实体寿命。原实体在第 15 秒爆炸，方块清除在第 13 秒开始并继续执行。
export function blast(dimension: Dimension, center: Vector3) {
  const points = offsets();
  const base = { x: Math.floor(center.x), y: Math.floor(center.y), z: Math.floor(center.z) };
  const job = system.runInterval(() => {
    for (let i = 0; i < 128; i++) {
      const next = points.next();
      if (next.done) {
        system.clearRun(job);
        return;
      }
      const p = { x: base.x + next.value.x, y: base.y + next.value.y, z: base.z + next.value.z };
      try {
        dimension.setBlock(p, "minecraft:air");
      } catch {
        /* 原脚本忽略未加载区块及世界高度之外的方块。 */
      }
    }
  }, 1);
  try {
    world.spawnParticle(nukeBlast, { ...center, dimension: dimension.id });
  } catch {
    /* 客户端缺少粒子时继续执行方块清除。 */
  }
  return job;
}

export function schedule(entity: Entity, resources: EntityResources) {
  let age = 0;
  const stop = resources.interval(() => {
    if (++age < 260) return;
    stop();
    blast(entity.dimension, entity.position);
  }, 1);
}
