import {
  block_ash,
  block_flower_ghost_block,
  block_ghost_ice,
  block_nightmare_block,
} from "../blocks/references.mts";
import { entity_friendly_little_soul, projectile_snow_energy } from "../entities/references.mts";
import type { BlockRef } from "@dec-development/rimeweave/runtime";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import {
  world,
  system,
  vec,
  type Dimension,
  type Vector3,
} from "@dec-development/rimeweave/runtime";
import type { ProjectileEvent } from "@dec-development/rimeweave/item";
import snow from "./snow.json" with { type: "json" };
import { sound } from "../effects.mts";

// 命中地点来自原生碰撞结果。原包的范围指令没有排除射手，只有药水云会排除施法者。
function around(dim: Dimension, pos: Vector3, radius: number) {
  return dim
    .getEntities({ location: pos, radius })
    .filter((e) => e.health !== undefined && e.typeId !== "minecraft:item");
}
function burst(e: ProjectileEvent, radius: number, damage: number, magic = false) {
  const pos = e.location,
    dim = world.getDimension(pos.dimensionId);
  for (const entity of around(dim, pos, radius))
    entity.damage(damage, { cause: magic ? "magic" : "explosion" });
  if (!magic) sound(dim, pos, vanillaSounds["entity.generic.explode"]);
}
export function ghostBullet(e: ProjectileEvent) {
  if (Math.random() >= 0.7)
    world.getDimension(e.location.dimensionId).spawnEntity(entity_friendly_little_soul, e.location);
}
export function lavaBullet(e: ProjectileEvent) {
  if (Math.random() >= 0.7) burst(e, 3, 14);
}
export function starBullet(e: ProjectileEvent) {
  if (Math.random() >= 0.6) burst(e, 3.5, 16);
}
export function lavaDart(e: ProjectileEvent) {
  if (Math.random() >= 0.5) burst(e, 3, 12);
}
export function lapisBullet(e: ProjectileEvent) {
  burst(e, 2, 4, true);
}
export function stormBullet(e: ProjectileEvent) {
  const pos = e.location,
    dim = world.getDimension(pos.dimensionId);
  if (dim.isRainingAt?.(pos) || dim.getBlock(pos)?.typeId === "minecraft:water") {
    for (const entity of around(dim, pos, 3)) entity.damage(14, { cause: "explosion" });
    sound(dim, pos, vanillaSounds["block.conduit.activate"]);
  }
}
export function stormFuse(e: ProjectileEvent) {
  const pos = e.location,
    dim = world.getDimension(pos.dimensionId);
  for (const entity of around(dim, pos, 4)) {
    const d = vec.subtract(entity.position, pos);
    if (Math.abs(d.x) <= 2 && Math.abs(d.z) <= 2 && d.y >= -1.5 && d.y <= 2.5)
      entity.damage(6, { cause: "magic" });
  }
}
export function thunderBall(e: ProjectileEvent) {
  if (Math.random() < 0.25)
    world.getDimension(e.location.dimensionId).spawnEntity("minecraft:lightning_bolt", e.location);
}
export function smoke(e: ProjectileEvent) {
  sound(world.getDimension(e.location.dimensionId), e.location, vanillaSounds["entity.generic.explode"]);
}
export function gas(e: ProjectileEvent) {
  const dim = world.getDimension(e.location.dimensionId);
  for (const entity of around(dim, e.location, 4)) {
    entity.addEffect("minecraft:poison", { duration: 200, amplifier: 0 });
    entity.addEffect("minecraft:nausea", { duration: 200, amplifier: 0 });
  }
  smoke(e);
}

// fill 的两端都向下取整，负坐标和小于一格的范围也会跨越方块边界。
function fill(e: ProjectileEvent, radius: number, block: BlockRef, replace = "minecraft:air") {
  const pos = e.location,
    dim = world.getDimension(pos.dimensionId);
  for (let x = Math.floor(pos.x - radius); x <= Math.floor(pos.x + radius); x++)
    for (let y = Math.floor(pos.y - radius); y <= Math.floor(pos.y + radius); y++)
      for (let z = Math.floor(pos.z - radius); z <= Math.floor(pos.z + radius); z++) {
        const p = { x, y, z },
          current = dim.getBlock(p);
        if (current?.typeId !== replace) continue;
        if (replace === "minecraft:lava" && Number(current.states.level) !== 0) continue;
        dim.setBlock(p, block);
      }
}
export function ice(e: ProjectileEvent) {
  fill(e, 0.5, block_ghost_ice);
}
export function largeIce(e: ProjectileEvent) {
  fill(e, 2, block_ghost_ice);
}
export function blossom(e: ProjectileEvent) {
  fill(e, 0.5, block_flower_ghost_block);
}
export function nightmareRay(e: ProjectileEvent) {
  fill(e, 0.7, block_nightmare_block);
}
export function nightmareSpore(e: ProjectileEvent) {
  fill(e, 0.3, block_nightmare_block);
}
export function stickyAsh(e: ProjectileEvent) {
  fill(e, 2, block_ash, "minecraft:lava");
}

export function snowBullet(e: ProjectileEvent) {
  const pos = e.location;
  world.getDimension(pos.dimensionId).spawnEntity(projectile_snow_energy, vec.add(pos, vec.of(0, 5, 0)));
}
// 六种雪阵保留原始偏移。引信等待一刻后，每枚独立抽取高度，权重为 4、5、4、4、2。
function snowField(e: ProjectileEvent, pattern: number) {
  if (!pattern) return;
  const pos = e.location,
    dim = world.getDimension(pos.dimensionId);
  const task = system.runInterval(() => {
    system.clearRun(task);
    for (const [x, z] of snow[pattern - 1]) {
      const roll = Math.random() * 19;
      const y = roll < 4 ? 3 : roll < 9 ? 4 : roll < 13 ? 5 : roll < 17 ? 6 : 7;
      dim.spawnEntity(projectile_snow_energy, vec.add(pos, vec.of(x, y, z)));
    }
  }, 1);
}
export function winterDart(e: ProjectileEvent) {
  snowField(e, [0, 0, 0, 1, 2, 4][Math.floor(Math.random() * 6)]);
}
export function winterEnergy(e: ProjectileEvent) {
  snowField(e, [1, 1, 2, 2, 3, 4, 4, 5, 6][Math.floor(Math.random() * 9)]);
}

// 按每个目标上一次生效时间计算下一次命中。区域内途中新进入的生物也能受到效果。
function cloud(e: ProjectileEvent, ticks: number, delay: number, harmful: boolean) {
  const pos = e.location,
    dim = world.getDimension(pos.dimensionId);
  const next = new Map<string, number>();
  let age = 0;
  const task = system.runInterval(() => {
    if (++age >= ticks) system.clearRun(task);
    for (const entity of around(dim, pos, 4)) {
      if (entity.id === e.source?.id || (next.get(entity.id) ?? 0) > age) continue;
      next.set(entity.id, age + delay);
      if (harmful) entity.addEffect("minecraft:instant_damage", { duration: 1 });
      else entity.addEffect("minecraft:slowness", { duration: 480 });
    }
  }, 1);
}
export function dragonBreath(e: ProjectileEvent) {
  cloud(e, 200, 20, true);
}
export function deepCloud(e: ProjectileEvent) {
  cloud(e, 40, 10, false);
}
