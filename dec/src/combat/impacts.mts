import { amethystEnergyBallHitParticle, energyBallHitParticle, ghostSpurtParticle, lavaSpurtParticle, starSpurtParticle, lapisBulletBoomParticle, bubbleSpurtSmallParticle, bubbleSpurtParticle, smokeBombParticle, gasBombParticle, flowerGhostBlockParticle, nightmareBlockSpawnParticle, nightmareSporeParticle, stickyAshParticle, winterEnergyHitParticle, deepEnergyHitParticle } from "../particles/bursts.mts";
import { everlastingWinterWakeParticle } from "../particles/trails.mts";
import type { Effect } from "../effects.mts";
import { entity_friendly_little_soul, projectile_snow_energy } from "../entities/references.mts";
import {
  block_ash,
  block_thin_rope_block,
  block_ice_rope_block,
  block_flower_ghost_block,
  block_ghost_ice,
  block_nightmare_block,
} from "../blocks/references.mts";
import type { BlockRef, BlockType, Entity, WorldBlock } from "@dec-development/rimeweave/runtime";
import { vanillaBlocks, vanillaParticles, vanillaSounds } from "@dec-development/rimeweave/vanilla";
import {
  world,
  system,
  vec,
  type Dimension,
  type Vector3,
} from "@dec-development/rimeweave/runtime";
import type { ProjectileEvent } from "@dec-development/rimeweave/item";
import snow from "./snow.json" with { type: "json" };
import { particle, sound } from "../effects.mts";

function localParticle(e: ProjectileEvent, effect: Effect, y = 0) {
  const pos = e.location;
  particle(world.getDimension(pos.dimensionId), vec.add(pos, vec.of(0, y, 0)), effect);
}

const hitSounds = {
  "bullet.hit": vanillaSounds["entity.arrow.hit"],
  "item.trident.hit": vanillaSounds["item.trident.hit"],
  "random.glass": vanillaSounds["block.glass.break"],
  "dig.leaves": vanillaSounds["block.grass.break"],
  "block.mud.break": vanillaSounds["block.mud.break"],
  "lava.pop": vanillaSounds["block.lava.pop"],
  "dig.stone": vanillaSounds["block.stone.break"],
};

function projectileSound(dim: Dimension, pos: Vector3, id: keyof typeof hitSounds) {
  try {
    sound(dim, pos, id);
  } catch {
    sound(dim, pos, hitSounds[id]);
  }
}

export function hitVisuals(e: ProjectileEvent, options: {
  sound?: keyof typeof hitSounds;
  particle?: Effect;
  poof?: number;
  lava?: number;
}) {
  const { location: pos } = e;
  const dim = world.getDimension(pos.dimensionId);
  if (options.particle) localParticle(e, options.particle);
  for (let i = 0; i < (options.poof ?? 0); i++) particle(dim, pos, "minecraft:snowballpoof");
  for (let i = 0; i < (options.lava ?? 0); i++) particle(dim, pos, "minecraft:lava_particle");
  if (options.sound) projectileSound(dim, pos, options.sound);
}

export function amethystEnergyHit(e: ProjectileEvent) {
  hitVisuals(e, { particle: amethystEnergyBallHitParticle, sound: "bullet.hit" });
}

export function bulletHit(e: ProjectileEvent) {
  hitVisuals(e, { sound: "bullet.hit" });
}

export function icyBulletHit(e: ProjectileEvent) {
  hitVisuals(e, { sound: "bullet.hit", poof: 6 });
}

export function energyHit(e: ProjectileEvent) {
  hitVisuals(e, { particle: energyBallHitParticle, sound: "bullet.hit" });
}

export function frozenBallHit(e: ProjectileEvent) {
  hitVisuals(e, { poof: 6 });
}

function inFlight(e: ProjectileEvent, ticks: number, action: (projectile: Entity) => void) {
  const task = system.runInterval(() => {
    const projectile = world.getEntity(e.projectile.id);
    if (projectile) action(projectile);
    else system.clearRun(task);
  }, ticks);
}

export function bambooFuse(e: ProjectileEvent) {
  // 旧引信在 0.5 至 2 秒之间取值。
  const ticks = Math.ceil(10 + Math.random() * 30);
  const task = system.runInterval(() => {
    system.clearRun(task);
    world.getEntity(e.projectile.id)?.remove();
  }, ticks);
}

export function winterTrail(e: ProjectileEvent, ticks: number) {
  inFlight(e, ticks, (projectile) => {
    const dim = projectile.dimension;
    localParticle({ ...e, location: { ...projectile.position, dimensionId: dim.id } },
      everlastingWinterWakeParticle);
  });
}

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
  if (Math.random() < 0.7) return;
  world.getDimension(e.location.dimensionId).spawnEntity(entity_friendly_little_soul, e.location);
  localParticle(e, ghostSpurtParticle, 1);
}
export function lavaBullet(e: ProjectileEvent) {
  if (Math.random() < 0.7) return;
  burst(e, 3, 14);
  localParticle(e, lavaSpurtParticle);
}
export function starBullet(e: ProjectileEvent) {
  if (Math.random() < 0.6) return;
  burst(e, 3.5, 16);
  localParticle(e, lavaSpurtParticle);
  localParticle(e, starSpurtParticle);
}
export function lavaDart(e: ProjectileEvent) {
  if (Math.random() < 0.5) return;
  burst(e, 3, 12);
  localParticle(e, lavaSpurtParticle);
}
export function lapisBullet(e: ProjectileEvent) {
  burst(e, 2, 4, true);
  localParticle(e, lapisBulletBoomParticle);
}
export function stormBullet(e: ProjectileEvent) {
  const pos = e.location,
    dim = world.getDimension(pos.dimensionId);
  const projectile = world.getEntity(e.projectile.id);
  const at = projectile?.position ?? pos;
  if (dim.isRainingAt?.(at) || dim.getBlock(at)?.typeId === vanillaBlocks.water) {
    for (const entity of around(dim, pos, 3)) entity.damage(14, { cause: "explosion" });
    localParticle(e, bubbleSpurtSmallParticle);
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
  localParticle(e, bubbleSpurtParticle);
  localParticle(e, bubbleSpurtParticle, -0.5);
}
export function thunderBall(e: ProjectileEvent) {
  if (Math.random() < 0.25)
    world.getDimension(e.location.dimensionId).spawnEntity("minecraft:lightning_bolt", e.location);
}
export function smoke(e: ProjectileEvent) {
  localParticle(e, smokeBombParticle, 0.5);
  sound(world.getDimension(e.location.dimensionId), e.location, vanillaSounds["entity.generic.explode"]);
}
export function gas(e: ProjectileEvent) {
  const dim = world.getDimension(e.location.dimensionId);
  for (const entity of around(dim, e.location, 4)) {
    if (entity.typeId === "minecraft:painting") continue;
    entity.addEffect("minecraft:poison", { duration: 200, amplifier: 0 });
    entity.addEffect("minecraft:nausea", { duration: 200, amplifier: 0 });
  }
  for (const entity of dim.getEntities({ location: e.location, radius: 6, typeId: "minecraft:player" })) {
    if (!entity.tags.includes("gaming")) continue;
    const player = world.getPlayer(entity.id);
    try {
      player?.runCommand("camerashake add @s 0.1 15 rotational");
      if (vec.distance(entity.position, e.location) <= 4)
        player?.runCommand("camerashake add @s 1 1 rotational");
    } catch {
      // 镜头震动是基岩命令。
    }
  }
  localParticle(e, gasBombParticle, 0.5);
  sound(dim, e.location, vanillaSounds["entity.generic.explode"]);
}

// fill 的两端都向下取整，负坐标和小于一格的范围也会跨越方块边界。
function fillBlocks(
  dim: Dimension,
  min: Vector3,
  max: Vector3,
  block: BlockType,
  matches: (current: WorldBlock) => boolean,
) {
  for (let x = Math.floor(min.x); x <= Math.floor(max.x); x++)
    for (let y = Math.floor(min.y); y <= Math.floor(max.y); y++)
      for (let z = Math.floor(min.z); z <= Math.floor(max.z); z++) {
        const pos = { x, y, z };
        const current = dim.getBlock(pos);
        if (current && matches(current)) dim.setBlock(pos, block);
      }
}

function fill(e: ProjectileEvent, radius: number, block: BlockType,
  matches: (current: WorldBlock) => boolean = (current) => current.typeId === vanillaBlocks.air) {
  const pos = e.location;
  const extent = vec.of(radius, radius, radius);
  fillBlocks(world.getDimension(pos.dimensionId), vec.subtract(pos, extent), vec.add(pos, extent), block, matches);
}

function rope(e: ProjectileEvent, block: BlockRef) {
  inFlight(e, 1, (projectile) => {
    const pos = projectile.position;
    fillBlocks(projectile.dimension, vec.add(pos, vec.of(-1, -2, -1)),
      vec.add(pos, vec.of(1, -2, 1)), block, (current) => current.typeId === vanillaBlocks.air);
  });
}

export function hookRope(e: ProjectileEvent) {
  rope(e, block_thin_rope_block);
}

export function iceHookRope(e: ProjectileEvent) {
  rope(e, block_ice_rope_block);
}

export function fireflyBottle(e: ProjectileEvent) {
  fill(e, 2, vanillaBlocks.firefly_bush, (block) =>
    block.typeId === vanillaBlocks.dead_bush || block.typeId === "minecraft:deadbush" ||
    block.typeId === vanillaBlocks.bush);
  const dim = world.getDimension(e.location.dimensionId);
  for (let i = 0; i < 21; i++) particle(dim, e.location, "minecraft:firefly_particle");
  hitVisuals(e, { sound: "random.glass" });
}

export function ice(e: ProjectileEvent) {
  fill(e, 0.5, block_ghost_ice);
  hitVisuals(e, { sound: "bullet.hit" });
}
export function largeIce(e: ProjectileEvent) {
  fill(e, 2, block_ghost_ice);
  hitVisuals(e, { sound: "bullet.hit" });
}
export function blossom(e: ProjectileEvent) {
  fill(e, 0.5, block_flower_ghost_block);
  localParticle(e, flowerGhostBlockParticle);
  hitVisuals(e, { sound: "bullet.hit" });
}
export function nightmareRay(e: ProjectileEvent) {
  fill(e, 0.7, block_nightmare_block);
  localParticle(e, nightmareBlockSpawnParticle);
  hitVisuals(e, { sound: "bullet.hit" });
}
export function nightmareSporeTrail(e: ProjectileEvent) {
  // 旧动画每 0.6 秒循环，在第 0.5 秒发射一粒。
  let age = 0;
  inFlight(e, 1, (projectile) => {
    if (++age % 12 === 10) particle(projectile.dimension, projectile.position, nightmareSporeParticle);
  });
}
export function nightmareSpore(e: ProjectileEvent) {
  fill(e, 0.3, block_nightmare_block);
  localParticle(e, nightmareBlockSpawnParticle);
  hitVisuals(e, { sound: "bullet.hit" });
}
export function stickyAsh(e: ProjectileEvent) {
  fill(e, 2, block_ash, (block) => block.typeId === vanillaBlocks.lava &&
    Number(block.states.liquid_depth ?? block.states["minecraft:liquid_depth"] ?? block.states.level) === 0);
  localParticle(e, stickyAshParticle);
  hitVisuals(e, { sound: "lava.pop" });
}

export function snowBullet(e: ProjectileEvent) {
  const pos = e.location;
  const dim = world.getDimension(pos.dimensionId);
  dim.spawnEntity(projectile_snow_energy, vec.add(pos, vec.of(0, 5, 0)));
  localParticle(e, everlastingWinterWakeParticle);
  projectileSound(dim, pos, "random.glass");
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
  hitVisuals(e, { poof: 6 });
}
export function winterEnergy(e: ProjectileEvent) {
  snowField(e, [1, 1, 2, 2, 3, 4, 4, 5, 6][Math.floor(Math.random() * 9)]);
  localParticle(e, winterEnergyHitParticle);
  hitVisuals(e, { sound: "bullet.hit", poof: 6 });
}

// 按每个目标上一次生效时间计算下一次命中。区域内途中新进入的生物也能受到效果。
function cloud(e: ProjectileEvent, ticks: number, delay: number, harmful: boolean) {
  const pos = e.location,
    dim = world.getDimension(pos.dimensionId);
  const radius = 4;
  const next = new Map<string, number>();
  let age = 0;
  const task = system.runInterval(() => {
    if (++age >= ticks) system.clearRun(task);
    if (harmful) {
      const angle = Math.random() * 2 * Math.PI;
      const r = radius * Math.sqrt(Math.random());
      particle(dim, vec.add(pos, vec.of(r * Math.cos(angle), 0, r * Math.sin(angle))), vanillaParticles.dragon_breath);
    }
    for (const entity of around(dim, pos, radius)) {
      if (entity.id === e.source?.id || (next.get(entity.id) ?? 0) > age) continue;
      next.set(entity.id, age + delay);
      if (harmful) entity.addEffect("minecraft:instant_damage", { duration: 1 });
      else entity.addEffect("minecraft:slowness", { duration: 480 });
    }
  }, 1);
}
export function dragonBreath(e: ProjectileEvent) {
  cloud(e, 200, 20, true);
  sound(world.getDimension(e.location.dimensionId), e.location, vanillaSounds["entity.generic.explode"]);
}
export function deepCloud(e: ProjectileEvent) {
  cloud(e, 40, 10, false);
  localParticle(e, deepEnergyHitParticle);
  sound(world.getDimension(e.location.dimensionId), e.location, vanillaSounds["entity.generic.explode"]);
}
