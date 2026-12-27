import { defineParticle } from "@dec-development/rimeweave/particles";
import {
  items,
  particles,
  vec,
  type ItemSnapshot,
  type Player,
  type ScriptItem,
} from "@dec-development/rimeweave/runtime";
import { vanillaEffects, vanillaItems, vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { blazingSun, canHit, hinder, isMarked, sunDamage } from "./sunlight-blazing-sun.mts";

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
    material: "cutout",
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
    material: "cutout",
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

// EPIC/weapon/sun_worshipping_sword 的 attack1、attack2。每对伤害依次为普通、耀阳标记。
// 各档判定区域嵌套，同一目标只结算命中区域的最高档，避免把低档伤害重复相加。
const levels = [
  { min: 250, reach: 2, radius: 2.4, hit: [20, 32], edge: [25, 40], core: [75, 120] },
  { min: 200, reach: 2, radius: 2.4, hit: [17, 27], edge: [22, 35], core: [65, 104] },
  { min: 150, reach: 1.8, radius: 2.2, hit: [14, 22], edge: [19, 30], core: [55, 88] },
  { min: 100, reach: 1.8, radius: 2.2, hit: [11, 18], edge: [16, 26], core: [45, 72] },
  { min: 50, reach: 1.6, radius: 2, hit: [8, 13], edge: [13, 21], core: [35, 56] },
  // 最低档的 16 点标记伤害原本也只选中内圈，外圈仍为 10。
  { min: 1, reach: 1.6, radius: 2, hit: [5, 8], edge: [10, 10], core: [25, 40] },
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

export function brandish(item: ScriptItem, player: Player) {
  const level = levels.find(({ min }) => (item.durability?.remaining ?? 0) >= min);
  if (!level) return;
  if (player.isBusy("sunlight_hit") || player.isBusy("sunlight_retry")) {
    player.run((self) => self.waitTicks(8), { channel: "sunlight_retry", interrupt: true });
    return;
  }
  const empowered = player.nearbyEntities(6, { typeId: blazingSun }).length > 0;
  player.run((self) => self.waitTicks(empowered ? 7 : 14), { channel: "sunlight_hit" });
  const point = aim(player);
  const location = point(level.reach),
    inner = point(1.6);
  particles.spawn(sweep, { dimension: player.dimension.id, ...point(1.25, 0.2) });
  for (const target of player.dimension.getEntities({
    location,
    radius: level.radius,
    exclude: [player],
    predicate: canHit,
  })) {
    const distance = vec.distance(inner, target.position);
    if (distance <= 2)
      target.addEffect(vanillaEffects.slowness, {
        duration: 20,
        amplifier: 1,
        showParticles: false,
      });
    const marked = isMarked(target) && (level.min > 1 || distance <= 1.8);
    sunDamage(target, level.hit[marked ? 1 : 0], player);
  }
  item.damage(1);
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
  const level = levels.find(({ min }) => remaining >= min)!;
  const point = aim(player);
  particles.spawn(wave, { dimension: player.dimension.id, ...point(1.25, 0.2) });
  for (const target of player.nearbyEntities(12, { exclude: [player], predicate: canHit })) {
    const position = target.position;
    const inside = ([distance, radius]: readonly [number, number]) =>
      vec.distance(position, point(distance)) <= radius;
    const inCore = center.some(inside);
    if (!inCore && !outer.some(inside)) continue;
    const marked = isMarked(target);
    hinder(target, marked ? 40 : 20);
    sunDamage(target, (inCore ? level.core : level.edge)[marked ? 1 : 0], player);
  }
  item.damage(5);
}

export function chargedUse(item: ItemSnapshot, player: Player) {
  if (!player.movement.sneaking || items.getHeld(player)?.typeId !== item.typeId) return;
  const offhand = player.equipment.get("offhand");
  if (offhand?.typeId === vanillaItems.arrow) {
    // 原 clear 优先消耗背包中的一支箭，只有副手有箭时从该叠扣除。
    if (!player.inventory?.take(vanillaItems.arrow, 1)) {
      const rest =
        offhand.count > 1 ? { typeId: offhand.typeId, count: offhand.count - 1 } : undefined;
      if (!player.equipment.set("offhand", rest)) return;
    }
    items.repairHeld(player, 50);
  } else {
    if ((item.durability?.remaining ?? 0) < 40) return;
    const sun = player.dimension.spawnEntity(blazingSun, aim(player)(2.5));
    sun.lookAt(player.position);
    player.addEffect(vanillaEffects.invisibility, {
      duration: 100,
      amplifier: 255,
      showParticles: false,
    });
    items.damageHeld(player, 40);
  }
  player.playSound(vanillaSounds["entity.blaze.shoot"]);
}
