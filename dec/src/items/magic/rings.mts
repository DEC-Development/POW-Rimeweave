import {
  projectile_golden_energy_ball,
  projectile_pure_energy_ball,
  projectile_stream_energy_ball,
} from "../../content.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { rings } from "../../creative.mts";
import type { Player } from "@dec-development/rimeweave/runtime";
import { shoot } from "../../combat/ranged.mts";
import { particle } from "../../effects.mts";

// 四种戒指共享副手触发冷却，切换戒指不能绕过等待时间。
const cooldowns = new Map<string, number>();
export function tickRing(id: string) {
  const left = cooldowns.get(id);
  if (left === undefined) return;
  if (left <= 1) cooldowns.delete(id);
  else cooldowns.set(id, left - 1);
}
export function forgetRing(id: string) {
  cooldowns.delete(id);
}
export function triggerRing(player: Player) {
  if (cooldowns.has(player.id)) return;
  let duration: number;
  switch (player.equipment.get("offhand")?.typeId) {
    case "dec:gold_ring":
      if (Math.random() >= 0.4) return;
      shoot(player, projectile_golden_energy_ball, 0.8, 0);
      duration = 20;
      break;
    case "dec:diamond_ring":
      if (Math.random() >= 0.3) return;
      shoot(player, projectile_stream_energy_ball, 0.8, 0);
      shoot(player, projectile_stream_energy_ball, 0.8, 0, 1, 4);
      duration = 24;
      break;
    case "dec:emerald_ring":
      if (Math.random() >= 0.2) return;
      shoot(player, projectile_pure_energy_ball, 0.8, 0);
      duration = 10;
      break;
    case "dec:heart_ring":
      if (Math.random() >= 0.2) return;
      player.health = Math.min(player.maxHealth ?? 20, (player.health ?? 0) + 4);
      if (Math.random() < 0.5)
        player.addEffect("minecraft:strength", { duration: 100, amplifier: 0 });
      particle(player.dimension, player.position, "dec:blood_spore_sweep_particle");
      duration = 100;
      break;
    default:
      return;
  }
  cooldowns.set(player.id, duration);
  player.equipment.damage("offhand", 1);
}

// ex_items/diamond_ring.json
export const item_diamond_ring = defineItem({
  creative: rings,
  durabilityDamageChance: "default",
  id: "diamond_ring",
  displayName: "钻石戒",
  texture: "textures/items/diamond_ring",
  maxStackSize: 1,
  durability: 1652,
  allowOffhand: true,
});

// ex_items/dust_ring.json
export const item_dust_ring = defineItem({
  creative: rings,
  id: "dust_ring",
  displayName: "尘埃戒",
  texture: "textures/items/dust_ring",
  maxStackSize: 1,
  allowOffhand: true,
});

// ex_items/emerald_ring.json
export const item_emerald_ring = defineItem({
  creative: rings,
  durabilityDamageChance: "default",
  id: "emerald_ring",
  displayName: "绿宝石戒",
  texture: "textures/items/emerald_ring",
  maxStackSize: 1,
  durability: 395,
  allowOffhand: true,
});

// ex_items/ender_ring.json
export const item_ender_ring = defineItem({
  creative: rings,
  id: "ender_ring",
  displayName: "末影戒",
  texture: "textures/items/ender_ring",
  maxStackSize: 1,
  allowOffhand: true,
});

// ex_items/fire_ring.json
export const item_fire_ring = defineItem({
  creative: rings,
  id: "fire_ring",
  displayName: "烈焰戒",
  texture: "textures/items/fire_ring",
  maxStackSize: 1,
  allowOffhand: true,
});

// ex_items/gold_ring.json
export const item_gold_ring = defineItem({
  creative: rings,
  durabilityDamageChance: "default",
  id: "gold_ring",
  displayName: "金戒",
  texture: "textures/items/gold_ring",
  maxStackSize: 1,
  durability: 152,
  allowOffhand: true,
});

// ex_items/heart_ring.json
export const item_heart_ring = defineItem({
  creative: rings,
  durabilityDamageChance: "default",
  id: "heart_ring",
  displayName: "生命戒",
  texture: "textures/items/heart_ring",
  maxStackSize: 1,
  durability: 394,
  allowOffhand: true,
});

// ex_items/natural_ring.json
export const item_natural_ring = defineItem({
  creative: rings,
  id: "natural_ring",
  displayName: "自然戒",
  texture: "textures/items/natural_ring",
  maxStackSize: 1,
  allowOffhand: true,
});
