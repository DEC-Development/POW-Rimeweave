import { defineProjectile } from "@dec-development/rimeweave/item";

const stone = "textures/items/small_stone_block";
const orb = "models/wb/geometry.energy_ball_v2.geo.json";

export const boulder = defineProjectile({
  id: "stone_guardians_boulder",
  texture: stone,
  damage: 0,
  speed: 0.8,
  gravity: 0,
  inertia: 1,
  lifetimeTicks: 120,
  impactExplosion: { power: 7, fire: true, breaksBlocks: false, mobGriefing: true },
});

export const shard = defineProjectile({
  id: "stone_guardians_shard",
  texture: stone,
  damage: 50,
  speed: 0.7,
  gravity: 0.01,
  inertia: 1,
  lifetimeTicks: 100,
});

export const cannonShot = defineProjectile({
  id: "stone_guardians_cannon_shot",
  texture: "textures/entity/golden_energy_ball",
  model: { geometry: orb, scale: 0.3 },
  damage: 40,
  speed: 3,
  gravity: 0,
  inertia: 1,
  lifetimeTicks: 30,
  hitEffect: { id: "minecraft:instant_damage", duration: [5, 7, 10], amplifier: 1 },
});

export const magma = defineProjectile({
  id: "stone_guardians_magma",
  texture: "textures/entity/ash_energy",
  model: { geometry: orb, scale: 0.5 },
  damage: 0,
  speed: 1.2,
  gravity: 0.04,
  inertia: 1,
  lifetimeTicks: 50,
  impactExplosion: { power: 5, fire: true, breaksBlocks: false, mobGriefing: true },
});

export const heavyShot = defineProjectile({
  id: "stone_guardians_heavy_shot",
  texture: "textures/entity/pure_energy_ball",
  model: { geometry: orb, scale: 0.8 },
  damage: 68,
  speed: 1.2,
  gravity: 0,
  inertia: 1,
  lifetimeTicks: 80,
});
