import { definePlayerAnimation, motion } from "@dec-development/rimeweave/entity";
import { defineParticle } from "@dec-development/rimeweave/particles";
import {
  items,
  particles,
  vec,
  type Entity,
  type ItemSnapshot,
  type Player,
  type ScriptItem,
  type Vector3,
} from "@dec-development/rimeweave/runtime";
import { vanillaEffects, vanillaItems, vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { blazingSun, canHit, hinder, sunDamage, withSkillUser } from "./sunlight-blazing-sun.mts";

// attack1 指定的 WPR/animations/dec/humanoid.animation.json 中的 animation.humanoid.brandish。
const brandishMotion = definePlayerAnimation(
  "brandish",
  motion.clip(
    0.58333 * 20,
    motion.rotate(
      "root",
      motion.at(0, 0, 0, 0),
      motion.at(0.0833 * 20, 2.7071, 42.66808, -3.38797),
      motion.at(0.2083 * 20, 2.7071, 42.66808, -3.38797),
      motion.at(0.375 * 20, 0, -30, 0),
      motion.at(0.5833 * 20, 0, 0, 0),
    ),
    motion.rotate(
      "waist",
      motion.at(0, 0, 0, 0),
      motion.at(0.0833 * 20, 10, 17.5, 0),
      motion.at(0.2083 * 20, 10, 17.5, 0),
      motion.at(0.375 * 20, 0, -25, 0),
      motion.at(0.5833 * 20, 0, 0, 0),
    ),
    motion.rotate(
      "head",
      motion.at(0, 0, 0, 0),
      motion.at(0.0833 * 20, -7.15324, 31.21512, -8.99968),
      motion.at(0.2083 * 20, -7.15324, 31.21512, -8.99968),
      motion.at(0.375 * 20, -10.19383, -14.92267, 0.89744),
      motion.at(0.5833 * 20, 0, 0, 0),
    ),
    motion.rotate(
      "rightLeg",
      motion.at(0, 0, 0, 0),
      motion.at(0.0833 * 20, 12.2127, -2.68507, 12.2127),
      motion.at(0.2083 * 20, 12.2127, -2.68507, 12.2127),
      motion.at(0.375 * 20, 12.5, 0, 7.5),
      motion.at(0.5833 * 20, 0, 0, 0),
    ),
    motion.rotate(
      "leftLeg",
      motion.at(0, 0, 0, 0),
      motion.at(0.0833 * 20, -7.47178, -0.65182, -4.95744),
      motion.at(0.2083 * 20, -7.47178, -0.65182, -4.95744),
      motion.at(0.375 * 20, -17.51893, 0.43523, -4.98107),
      motion.at(0.5833 * 20, 0, 0, 0),
    ),
    motion.rotate(
      "leftArm",
      motion.at(0, 0, 0, 0),
      motion.at(0.0833 * 20, 0, 0, 0),
      motion.at(0.2083 * 20, 0, 0, 0),
      motion.at(0.375 * 20, 22.5, 0, 0),
      motion.at(0.5833 * 20, 0, 0, 0),
    ),
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.at(0.0833 * 20, 4.88206, -1.08089, 39.95392),
      motion.at(0.2083 * 20, 4.88206, -1.08089, 39.95392),
      motion.at(0.375 * 20, -110.7019, -17.9934, 50.377),
      motion.at(0.5833 * 20, 0, 0, 0),
    ),
    motion.rotate(
      "rightItem",
      motion.at(0, 0, 0, 0),
      motion.at(0.0833 * 20, 80, 0, 0),
      motion.at(0.2083 * 20, 80, 0, 0),
      motion.at(0.375 * 20, 80, 0, 0),
      motion.at(0.5833 * 20, 0, 0, 0),
    ),
  ),
);

const emitter = { rate: { kind: "instant", count: 1 }, duration: 1 } as const;
const flipbook = {
  step: [0, 16],
  framesPerSecond: 10,
  frames: 10,
  stretchToLifetime: true,
} as const;
const sweep = defineParticle(
  "epic:sun_worshipping_sword_particle1",
  {},
  {
    texture: "textures/particle/sun_worshipping_sword_particle1",
    material: "particles_alpha",
    emitter,
    particle: {
      lifetime: 0.3,
      speed: 0,
      appearance: {
        size: [1, 1],
        facing: "rotate_xyz",
        uv: { textureSize: [16, 160], origin: [0, 0], size: [16, 16], flipbook },
      },
    },
  },
);
const wave = defineParticle(
  "epic:sun_worshipping_sword_particle2",
  {},
  {
    texture: "textures/particle/sun_worshipping_sword_particle2",
    material: "particles_alpha",
    emitter,
    particle: {
      lifetime: 0.35,
      speed: 0,
      appearance: {
        size: [1.2, 1.2],
        facing: "rotate_xyz",
        uv: { textureSize: [16, 224], origin: [0, 0], size: [16, 16], flipbook },
      },
    },
  },
);

// ex_items/EPIC/weapon/sun_worshipping_sword 的各档是独立的 >= 条件。
// 依原序分别发出普通、标记伤害，同刻受伤保护交给游戏判定。
const levels = [
  { min: 250, reach: 2, radius: 2.4, hit: [20, 32], edge: [25, 40], core: [75, 120] },
  { min: 200, reach: 2, radius: 2.4, hit: [17, 27], edge: [22, 35], core: [65, 104] },
  { min: 150, reach: 1.8, radius: 2.2, hit: [14, 22], edge: [19, 30], core: [55, 88] },
  { min: 100, reach: 1.8, radius: 2.2, hit: [11, 18], edge: [16, 26], core: [45, 72] },
  { min: 50, reach: 1.6, radius: 2, hit: [8, 13], edge: [13, 21], core: [35, 56] },
  // attack2 最低档的标记 16 选中 select2，普通 10 仍选中 select1。
  { min: 1, reach: 1.6, radius: 2, hit: [5, 8], edge: [10, 16], core: [25, 40] },
] as const;

// 原技能的前向和下移均以视线为轴，包括抬头、低头时的偏移。
function aim(player: Player) {
  const { yaw, pitch } = player.rotation;
  const y = (yaw * Math.PI) / 180,
    p = (pitch * Math.PI) / 180;
  const down = vec.of(Math.sin(y) * Math.sin(p), -Math.cos(p), -Math.cos(y) * Math.sin(p));
  const eye = player.eyePosition,
    forward = player.viewDirection;
  return (distance: number, drop = 0.35) =>
    vec.add(vec.add(eye, vec.scale(forward, distance)), vec.scale(down, drop));
}

function critical(player: Player, position: Vector3) {
  try {
    particles.spawn("minecraft:critical_hit_emitter", {
      dimension: player.dimension.id,
      ...vec.add(position, vec.of(0, 1.8, 0)),
    });
  } catch {
    // Java 的粒子接口只接受包内注册的粒子。
  }
}

function strike(player: Player, targets: Entity[], amount: number, markedOnly = false) {
  for (const target of targets) {
    if (!target.isAlive || (markedOnly && !target.tags.includes("blazing_sun_target"))) continue;
    sunDamage(target, amount, player);
  }
}

function clearMarks(targets: Entity[]) {
  for (const target of targets) {
    if (target.isAlive && target.tags.includes("blazing_sun_target"))
      target.removeTag("blazing_sun_target");
  }
}

export function brandish(item: ScriptItem, player: Player) {
  const remaining = item.durability?.remaining ?? 0;
  if (remaining < 1) return;
  if (player.isBusy("sunlight_hit") || player.isBusy("sunlight_retry")) {
    player.run((self) => self.waitTicks(8), { channel: "sunlight_retry", interrupt: true });
    return;
  }
  const empowered = player.tags.includes("blazing_sun");
  player.run((self) => self.waitTicks(empowered ? 7 : 14), { channel: "sunlight_hit" });
  const point = aim(player);
  particles.spawn(sweep, { dimension: player.dimension.id, ...point(1.25, 0.2) });
  player.playAnimation(brandishMotion);
  const targets = player.dimension.getEntities({
    location: point(2),
    radius: 2.5,
    exclude: [player],
    predicate: canHit,
  });
  withSkillUser(player, () => {
    for (const level of levels) {
      if (remaining < level.min) continue;
      const origin = point(level.reach);
      const hits = targets.filter((t) => t.isAlive && vec.distance(origin, t.position) <= level.radius);
      if (level.min === 1) {
        for (const target of hits)
          target.addEffect(vanillaEffects.slowness, { duration: 20, amplifier: 1, showParticles: false });
      }
      strike(player, hits, level.hit[0]);
      const marked = level.min === 1
        ? hits.filter((t) => t.isAlive && vec.distance(origin, t.position) <= 1.8)
        : hits;
      strike(player, marked, level.hit[1], true);
      for (const target of hits) if (target.isAlive) critical(player, target.position);
    }
  });
  clearMarks(targets);
  if (empowered) player.removeTag("blazing_sun");
  if (player.gameMode !== "creative") item.damage(1);
}

const outer = [
  [8.75, 2.25],
  [6.25, 2.5],
  [3.5, 2.75],
  [0.5, 3],
] as const;
const center = [
  [1, 1.6],
  [2, 1.5],
  [3, 1.4],
  [4, 1.3],
  [5, 1.2],
] as const;

export function slash(item: ScriptItem, player: Player) {
  const remaining = item.durability?.remaining ?? 0;
  if (player.movement.sneaking || remaining < 5 || player.isBusy("sunlight_slash")) return;
  // 长按的原生冷却可能在完成时才开始，短按也受同一冷却限制。
  player.run((self) => self.waitTicks(55), { channel: "sunlight_slash" });
  const point = aim(player);
  particles.spawn(wave, { dimension: player.dimension.id, ...point(1.25, 0.2) });
  const edge: Entity[] = [], core: Entity[] = [];
  for (const target of player.nearbyEntities(12, { exclude: [player], predicate: canHit })) {
    const position = target.position;
    const inside = ([distance, radius]: readonly [number, number]) =>
      vec.distance(position, point(distance)) <= radius;
    if (outer.some(inside)) edge.push(target);
    if (center.some(inside)) core.push(target);
  }
  withSkillUser(player, () => {
    for (const level of levels) {
      if (remaining < level.min) continue;
      for (const target of edge) {
        if (!target.isAlive) continue;
        if (level.min === 1) hinder(target, target.tags.includes("blazing_sun_target") ? 40 : 20);
        critical(player, target.position);
      }
      strike(player, edge, level.edge[0]);
      strike(player, level.min === 1 ? core : edge, level.edge[1], true);
      strike(player, core, level.core[0]);
      strike(player, core, level.core[1], true);
    }
  });
  clearMarks(edge);
  clearMarks(core);
  if (player.gameMode !== "creative") item.damage(5);
}

export function chargedUse(item: ItemSnapshot, player: Player) {
  const held = items.getHeld(player);
  if (!player.movement.sneaking || held?.typeId !== item.typeId) return;
  const offhand = player.equipment.get("offhand");
  if (offhand?.typeId === vanillaItems.arrow) {
    // 原 clear 优先消耗背包中的一支箭，只有副手有箭时从该叠扣除。
    if (!player.inventory?.take(vanillaItems.arrow, 1)) {
      const rest =
        offhand.count > 1 ? { typeId: offhand.typeId, count: offhand.count - 1 } : undefined;
      if (!player.equipment.set("offhand", rest)) return;
    }
    if (player.gameMode !== "creative") items.repairHeld(player, 50);
  } else {
    if ((held.durability?.remaining ?? 0) < 40) return;
    const sun = player.dimension.spawnEntity(blazingSun, aim(player)(2.5));
    sun.lookAt(player.position);
    player.addEffect(vanillaEffects.invisibility, {
      duration: 100,
      amplifier: 255,
      showParticles: false,
    });
    if (player.gameMode !== "creative") items.damageHeld(player, 40);
  }
  player.playSound(vanillaSounds["entity.blaze.shoot"]);
  try {
    player.runCommand("camerashake add @s 0.01 0.05 rotational");
    player.runCommand("camerashake add @s 0.2 0.1 positional");
  } catch {
    // camerashake 是基岩版命令。
  }
}
