import {
  amethystEnergyBallWakeParticle,
  amethystEnergyWakeParticle,
  ashEnergyWakeParticle,
  blizzardWakeParticle,
  concentratedSoulBulletWakeParticle,
  deepEnergyWakeParticle,
  deepWakeParticle,
  energyBallWakeParticle,
  energyWakeParticle,
  everlastingWinterWakeParticle,
  fireWakeParticle,
  frozenWakeParticle,
  goldenEnergyBallWakeParticle,
  pureEnergyBallWakeParticle,
  radiateWakeBigParticle,
  radiateWakeParticle,
  saucerRayWakeParticle,
  smallFireWakeParticle,
  streamEnergyBallWakeParticle,
  thunderWakeParticle,
  waveWakeParticle,
  witherCloudWakeParticle,
} from "../particles/trails.mts";
import {
  ashEnergyHitParticle,
  fireSpurtSmallParticle,
  flowerGhostBlockParticle,
  goldenEnergyBallHitParticle,
  nightmareRayParticle,
  poisonSpitParticle,
  pureEnergyBallHitParticle,
  streamEnergyBallHitParticle,
} from "../particles/bursts.mts";
import { enderBreathFireballParticle } from "../particles/ambient.mts";
import * as refs from "./references.mts";
import { defineProjectile } from "@dec-development/rimeweave/item";
import * as impacts from "../combat/impacts.mts";

const bulletModel = { geometry: "models/dec/geometry.bullet.geo.json", scale: 1 } as const;
const spotsModel = { geometry: "models/dec/geometry.spots.geo.json", scale: 1 } as const;
const energyBallModel = { geometry: "models/dec/geometry.energy_ball_v2.geo.json", scale: 0.8 } as const;

export const projectile_amethyst_dart = defineProjectile({
  id: "amethyst_dart",
  texture: "textures/items/amethyst_dart",
  damage: 5.5,
  speed: 2.5,
  gravity: 0.022,
  inertia: 1.23,
});

export const projectile_amethyst_energy_ball = defineProjectile({
  id: "amethyst_energy_ball",
  texture: "textures/entity/amethyst_energy_ball",
  model: energyBallModel,
  trailParticle: amethystEnergyBallWakeParticle.id,
  damage: 7,
  speed: 1.2,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 60,
  onHitEntity(event) {
    impacts.amethystEnergyHit(event);
  },
  onHitBlock(event) {
    impacts.amethystEnergyHit(event);
  },
});

export const projectile_amethyst_energy_ray = defineProjectile({
  id: "amethyst_energy_ray",
  texture: "textures/entity/empty",
  trailParticle: amethystEnergyWakeParticle.id,
  damage: 9,
  speed: 1.4,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 60,
  onHitEntity(event) {
    impacts.amethystEnergyHit(event);
  },
  onHitBlock(event) {
    impacts.amethystEnergyHit(event);
  },
});

export const projectile_angel_purification_blade = defineProjectile({
  id: "angel_purification_blade",
  texture: "textures/items/ice_ingot",
  damage: 7,
  speed: 10,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 1,
  onHitEntity(event) {
    impacts.bulletHit(event);
  },
  onHitBlock(event) {
    impacts.bulletHit(event);
  },
});

export const projectile_ash_energy = defineProjectile({
  id: "ash_energy",
  texture: "textures/entity/ash_energy",
  model: { ...energyBallModel, scale: 0.3 },
  trailParticle: ashEnergyWakeParticle.id,
  damage: 5,
  speed: 0.02,
  gravity: 0,
  inertia: 1.2,
  liquidInertia: 1.2,
  lifetimeTicks: 200,
  hitEffect: {
    id: "minecraft:wither",
    duration: [0, 100, 100],
    amplifier: 1,
  },
  damageMax: 8,
  onHitEntity(event) {
    impacts.hitVisuals(event, { particle: ashEnergyHitParticle, lava: 10 });
  },
  onHitBlock(event) {
    impacts.hitVisuals(event, { particle: ashEnergyHitParticle, lava: 10 });
  },
});

export const projectile_bamboo_yataghan = defineProjectile({
  id: "bamboo_yataghan",
  texture: "textures/items/bamboo_yataghan",
  damage: 7,
  speed: 3,
  gravity: 0.1,
  onHitEntity(event) {
    impacts.hitVisuals(event, { sound: "item.trident.hit" });
  },
  onHitBlock(event) {
    impacts.hitVisuals(event, { sound: "item.trident.hit" });
  },
  lifetimeTicks: 40,
  onLaunch(event) {
    impacts.bambooFuse(event);
  },
});

export const projectile_blizzard_by_laser = defineProjectile({
  id: "blizzard_by_laser",
  texture: "textures/entity/empty",
  trailParticle: blizzardWakeParticle.id,
  damage: 9,
  speed: 0.1,
  gravity: 0.002,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 200,
  hitEffect: {
    id: "minecraft:slowness",
    duration: [200, 200, 200],
    amplifier: 0,
  },
  onHitEntity(event) {
    impacts.icyBulletHit(event);
  },
  onHitBlock(event) {
    impacts.icyBulletHit(event);
  },
});

export const projectile_blizzard_energy = defineProjectile({
  id: "blizzard_energy",
  texture: "textures/entity/empty",
  trailParticle: blizzardWakeParticle.id,
  damage: 9,
  speed: 0.05,
  gravity: 0,
  inertia: 1.3,
  liquidInertia: 1,
  lifetimeTicks: 60,
  hitEffect: {
    id: "minecraft:slowness",
    duration: [200, 200, 200],
    amplifier: 0,
  },
  onHitEntity(event) {
    impacts.icyBulletHit(event);
  },
  onHitBlock(event) {
    impacts.icyBulletHit(event);
  },
});

export const projectile_bullet_by_catapult_explode = defineProjectile({
  id: "bullet_by_catapult_explode",
  texture: "textures/entity/bullet_by_flintlock",
  model: bulletModel,
  damage: 7,
  speed: 2.1,
  gravity: 0.02,
  inertia: 1.1,
  liquidInertia: 0.95,
  impactExplosion: {
    power: 1,
    fire: false,
    breaksBlocks: true,
    mobGriefing: true,
  },
});

export const projectile_bullet_by_catapult_normal = defineProjectile({
  id: "bullet_by_catapult_normal",
  texture: "textures/entity/bullet_by_flintlock",
  model: bulletModel,
  damage: 7,
  speed: 2.1,
  gravity: 0.02,
  inertia: 1.1,
  liquidInertia: 0.95,
});

export const projectile_bullet_by_echo_of_deep = defineProjectile({
  id: "bullet_by_echo_of_deep",
  texture: "textures/entity/bullet_by_echo_of_deep",
  model: bulletModel,
  trailParticle: deepWakeParticle.id,
  damage: 18,
  speed: 0.8,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 100,
});

export const projectile_bullet_by_everlasting_winter_flintlock = defineProjectile({
  id: "bullet_by_everlasting_winter_flintlock",
  texture: "textures/entity/bullet_by_everlasting_winter_flintlock",
  model: bulletModel,
  damage: 16,
  speed: 2.78,
  gravity: 0.03,
  inertia: 1,
  liquidInertia: 1,
  onHitEntity(event) {
    impacts.snowBullet(event);
  },
  onHitBlock(event) {
    impacts.snowBullet(event);
  },
});

export const projectile_bullet_by_flintlock = defineProjectile({
  id: "bullet_by_flintlock",
  texture: "textures/entity/bullet_by_flintlock",
  model: bulletModel,
  damage: 13,
  speed: 2.5,
  gravity: 0.02,
  inertia: 1.1,
  liquidInertia: 0.95,
});

export const projectile_bullet_by_flintlock_pro = defineProjectile({
  id: "bullet_by_flintlock_pro",
  texture: "textures/entity/bullet_by_flintlock",
  model: bulletModel,
  damage: 15,
  speed: 2.7,
  gravity: 0.02,
  inertia: 1.15,
  liquidInertia: 0.95,
});

export const projectile_bullet_by_ghost_flintlock = defineProjectile({
  id: "bullet_by_ghost_flintlock",
  texture: "textures/entity/bullet_by_ghost_flintlock",
  model: bulletModel,
  damage: 19,
  speed: 3.6,
  gravity: 0.01,
  inertia: 1,
  liquidInertia: 0.9,
  onHitEntity(event) {
    impacts.ghostBullet(event);
  },
  onHitBlock(event) {
    impacts.ghostBullet(event);
  },
});

export const projectile_bullet_by_lava_flintlock = defineProjectile({
  id: "bullet_by_lava_flintlock",
  texture: "textures/entity/bullet_by_lava_flintlock",
  model: bulletModel,
  damage: 10,
  speed: 2.4,
  gravity: 0.07,
  inertia: 1.05,
  liquidInertia: 0.9,
  onHitEntity(event) {
    impacts.lavaBullet(event);
  },
  onHitBlock(event) {
    impacts.lavaBullet(event);
  },
});

export const projectile_bullet_by_short_flintlock = defineProjectile({
  id: "bullet_by_short_flintlock",
  texture: "textures/entity/bullet_by_flintlock",
  model: bulletModel,
  damage: 9,
  speed: 2.4,
  gravity: 0.018,
  inertia: 1.08,
  liquidInertia: 0.95,
});

export const projectile_bullet_by_star_flintlock = defineProjectile({
  id: "bullet_by_star_flintlock",
  texture: "textures/entity/bullet_by_star_flintlock",
  model: bulletModel,
  damage: 12,
  speed: 2.5,
  gravity: 0.05,
  inertia: 1.1,
  liquidInertia: 0.8,
  onHitEntity(event) {
    impacts.starBullet(event);
  },
  onHitBlock(event) {
    impacts.starBullet(event);
  },
});

export const projectile_bullet_by_storm_flintlock = defineProjectile({
  id: "bullet_by_storm_flintlock",
  texture: "textures/entity/bullet_by_storm_flintlock",
  model: bulletModel,
  damage: 15,
  speed: 2.1,
  gravity: 0.01,
  inertia: 1,
  liquidInertia: 1.1,
  onHitEntity(event) {
    impacts.stormBullet(event);
  },
  onHitBlock(event) {
    impacts.stormBullet(event);
  },
});

export const projectile_concentrated_ice = defineProjectile({
  id: "concentrated_ice",
  texture: "textures/entity/concentrated_ice",
  model: spotsModel,
  damage: 6,
  speed: 0.3,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 200,
  onHitEntity(event) {
    impacts.ice(event);
  },
  onHitBlock(event) {
    impacts.ice(event);
  },
});

export const projectile_concentrated_ice_big = defineProjectile({
  id: "concentrated_ice_big",
  texture: "textures/entity/concentrated_ice",
  model: { ...spotsModel, scale: 2 },
  damage: 14,
  speed: 0.25,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 200,
  onHitEntity(event) {
    impacts.largeIce(event);
  },
  onHitBlock(event) {
    impacts.largeIce(event);
  },
});

export const projectile_concentrated_soul_bullet = defineProjectile({
  id: "concentrated_soul_bullet",
  texture: "textures/entity/concentrated_soul_bullet",
  model: energyBallModel,
  trailParticle: concentratedSoulBulletWakeParticle.id,
  damage: 8,
  speed: 0.9,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 140,
  hitEffect: {
    id: "minecraft:blindness",
    duration: [40, 40, 40],
    amplifier: 1,
  },
});

export const projectile_copper_dart = defineProjectile({
  id: "copper_dart",
  texture: "textures/items/copper_dart",
  damage: 5.5,
  speed: 2.05,
  gravity: 0.032,
  inertia: 1.05,
});

export const projectile_coral_dart = defineProjectile({
  id: "coral_dart",
  texture: "textures/items/coral_dart",
  damage: 5,
  speed: 2.1,
  gravity: 0.03,
  inertia: 1.1,
  liquidInertia: 1.1,
});

export const projectile_deep_cloud = defineProjectile({
  id: "deep_cloud",
  texture: "textures/entity/empty",
  trailParticle: deepWakeParticle.id,
  damage: 46,
  speed: 0.22,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 100,
  hitEffect: {
    id: "minecraft:blindness",
    duration: [50, 50, 50],
    amplifier: 1,
  },
});

export const projectile_deep_energy = defineProjectile({
  id: "deep_energy",
  texture: "textures/entity/deep_energy",
  model: energyBallModel,
  trailParticle: deepEnergyWakeParticle.id,
  damage: 10,
  speed: 1.9,
  gravity: 0,
  inertia: 1.1,
  lifetimeTicks: 60,
  onHitEntity(event) {
    impacts.deepCloud(event);
  },
  onHitBlock(event) {
    impacts.deepCloud(event);
  },
});

export const projectile_diamond_dart = defineProjectile({
  id: "diamond_dart",
  texture: "textures/items/diamond_dart",
  damage: 7,
  speed: 2.1,
  gravity: 0.03,
  inertia: 1.1,
});

export const projectile_dragon_fireball_by_player = defineProjectile({
  id: "dragon_fireball_by_player",
  texture: "textures/items/dragon_fireball_by_player",
  damage: 0,
  speed: 1.3,
  gravity: 0,
  inertia: 1,
  lifetimeTicks: 60,
  onHitEntity(event) {
    impacts.dragonBreath(event);
  },
  onHitBlock(event) {
    impacts.dragonBreath(event);
  },
});

export const projectile_emerald_dart = defineProjectile({
  id: "emerald_dart",
  texture: "textures/items/emerald_dart",
  damage: 6.5,
  speed: 2.51,
  gravity: 0.021,
  inertia: 1.24,
});

export const projectile_ender_breath = defineProjectile({
  id: "ender_breath",
  texture: "textures/entity/empty",
  trailParticle: enderBreathFireballParticle.id,
  damage: 28,
  speed: 0.2,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 100,
});

export const projectile_ender_snake_ball = defineProjectile({
  id: "ender_snake_ball",
  texture: "textures/entity/ender_snake_ball",
  trailParticle: enderBreathFireballParticle.id,
  damage: 0,
  speed: 0.5,
  gravity: 0.05,
  inertia: 1,
  liquidInertia: 1,
  impactExplosion: {
    power: 1,
    fire: false,
    breaksBlocks: true,
    mobGriefing: false,
  },
});

export const projectile_energy_ball = defineProjectile({
  id: "energy_ball",
  texture: "textures/entity/energy_ball",
  model: energyBallModel,
  trailParticle: energyBallWakeParticle.id,
  damage: 5,
  speed: 0.9,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 60,
  onHitEntity(event) {
    impacts.energyHit(event);
  },
  onHitBlock(event) {
    impacts.energyHit(event);
  },
});

export const projectile_energy_ray = defineProjectile({
  id: "energy_ray",
  texture: "textures/entity/empty",
  trailParticle: energyWakeParticle.id,
  damage: 7,
  speed: 1.4,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 60,
  onHitEntity(event) {
    impacts.energyHit(event);
  },
  onHitBlock(event) {
    impacts.energyHit(event);
  },
});

export const projectile_everlasting_winter_dart = defineProjectile({
  id: "everlasting_winter_dart",
  texture: "textures/items/everlasting_winter_dart",
  damage: 7,
  speed: 2.1,
  gravity: 0.03,
  inertia: 1.1,
  hitEffect: {
    id: "minecraft:slowness",
    duration: [200, 200, 200],
    amplifier: 1,
  },
  onHitEntity(event) {
    impacts.winterDart(event);
  },
  onHitBlock(event) {
    impacts.winterDart(event);
  },
});

export const projectile_fake_fireball = defineProjectile({
  id: "fake_fireball",
  texture: "textures/items/ice_ingot",
  damage: 0,
  speed: 1.6,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  igniteTicks: 100,
  impactExplosion: {
    power: 1,
    fire: true,
    breaksBlocks: true,
    mobGriefing: true,
  },
});

export const projectile_firefly_bottle = defineProjectile({
  id: "firefly_bottle",
  texture: "textures/items/firefly_bottle",
  damage: 1,
  speed: 0.5,
  gravity: 0.05,
  impactExperience: [6, 18],
  onHitEntity(event) {
    impacts.fireflyBottle(event);
  },
  onHitBlock(event) {
    impacts.fireflyBottle(event);
  },
});

export const projectile_flame_ball = defineProjectile({
  id: "flame_ball",
  texture: "textures/entity/empty",
  trailParticle: fireSpurtSmallParticle.id,
  damage: 3,
  speed: 1.3,
  gravity: 0.035,
  inertia: 1.01,
  liquidInertia: 1,
  igniteTicks: 100,
  onHitEntity(event) {
    impacts.hitVisuals(event, { lava: 6 });
  },
  onHitBlock(event) {
    impacts.hitVisuals(event, { lava: 6 });
  },
});

export const projectile_frozen_ball = defineProjectile({
  id: "frozen_ball",
  texture: "textures/items/frozen_ball",
  trailParticle: everlastingWinterWakeParticle.id,
  damage: 5,
  speed: 1.9,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 60,
  onHitEntity(event) {
    impacts.frozenBallHit(event);
  },
  onHitBlock(event) {
    impacts.frozenBallHit(event);
  },
});

export const projectile_frozen_ball_inaccurated = defineProjectile({
  id: "frozen_ball_inaccurated",
  texture: "textures/items/frozen_ball",
  damage: 5,
  speed: 1.8,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 60,
  onHitEntity(event) {
    impacts.frozenBallHit(event);
  },
  onHitBlock(event) {
    impacts.frozenBallHit(event);
  },
  onLaunch(event) {
    impacts.winterTrail(event, 6);
  },
});

export const projectile_frozen_dart = defineProjectile({
  id: "frozen_dart",
  texture: "textures/items/frozen_dart",
  damage: 6,
  speed: 2.1,
  gravity: 0.03,
  inertia: 1.1,
  hitEffect: {
    id: "minecraft:slowness",
    duration: [100, 100, 100],
    amplifier: 0,
  },
});

export const projectile_frozen_energy_ball = defineProjectile({
  id: "frozen_energy_ball",
  texture: "textures/entity/frozen_energy_ball",
  model: { ...energyBallModel, scale: 0.6 },
  damage: 3,
  speed: 0.8,
  gravity: 0.04,
  inertia: 1.3,
  liquidInertia: 1,
  hitEffect: {
    id: "minecraft:slowness",
    duration: [200, 200, 200],
    amplifier: 1,
  },
  onHitEntity(event) {
    impacts.icyBulletHit(event);
  },
  onHitBlock(event) {
    impacts.icyBulletHit(event);
  },
});

export const projectile_frozen_ray = defineProjectile({
  id: "frozen_ray",
  texture: "textures/entity/empty",
  trailParticle: frozenWakeParticle.id,
  damage: 8,
  speed: 0.3,
  gravity: 0,
  inertia: 1.3,
  liquidInertia: 0.7,
  lifetimeTicks: 60,
  hitEffect: {
    id: "minecraft:slowness",
    duration: [200, 200, 200],
    amplifier: 0,
  },
  onHitEntity(event) {
    impacts.icyBulletHit(event);
  },
  onHitBlock(event) {
    impacts.icyBulletHit(event);
  },
});

export const projectile_gas_bomb = defineProjectile({
  id: "gas_bomb",
  texture: "textures/items/gas_bomb",
  damage: 6,
  speed: 1.1,
  gravity: 0.05,
  inertia: 1.1,
  onHitEntity(event) {
    impacts.gas(event);
  },
  onHitBlock(event) {
    impacts.gas(event);
  },
});

export const projectile_gold_dart = defineProjectile({
  id: "gold_dart",
  texture: "textures/items/gold_dart",
  damage: 5,
  speed: 2.4,
  gravity: 0.025,
  inertia: 1.2,
});

export const projectile_golden_energy_ball = defineProjectile({
  id: "golden_energy_ball",
  texture: "textures/entity/golden_energy_ball",
  model: energyBallModel,
  trailParticle: goldenEnergyBallWakeParticle.id,
  damage: 8,
  speed: 1.3,
  gravity: 0,
  inertia: 1.01,
  liquidInertia: 1,
  lifetimeTicks: 60,
  onHitEntity(event) {
    impacts.hitVisuals(event, { particle: goldenEnergyBallHitParticle, sound: "bullet.hit" });
  },
  onHitBlock(event) {
    impacts.hitVisuals(event, { particle: goldenEnergyBallHitParticle, sound: "bullet.hit" });
  },
});

export const projectile_growing_energy_ray = defineProjectile({
  id: "growing_energy_ray",
  texture: "textures/entity/empty",
  trailParticle: flowerGhostBlockParticle.id,
  damage: 6,
  speed: 0.6,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 60,
  onHitEntity(event) {
    impacts.blossom(event);
  },
  onHitBlock(event) {
    impacts.blossom(event);
  },
});

export const projectile_hard_bubble = defineProjectile({
  id: "hard_bubble",
  texture: "textures/entity/hard_bubble",
  damage: 4,
  speed: 0.3,
  gravity: 0,
  inertia: 1.01,
  liquidInertia: 1.01,
  lifetimeTicks: 100,
});

export const projectile_hook_rope = defineProjectile({
  id: "hook_rope",
  texture: "textures/items/hook_rope",
  damage: 8,
  speed: 1.8,
  gravity: 0.035,
  inertia: 1,
  onLaunch(event) {
    impacts.hookRope(event);
  },
});

export const projectile_ice_block = defineProjectile({
  id: "ice_block",
  texture: "textures/items/ice_ingot",
  damage: 15,
  speed: 1,
  gravity: 0.05,
  inertia: 1,
  lifetimeTicks: 240,
  expiryExplosion: {
    power: 4,
    fire: true,
    breaksBlocks: true,
    mobGriefing: true,
  },
  onHitEntity(event) {
    impacts.hitVisuals(event, { sound: "random.glass", poof: 12 });
  },
  onHitBlock(event) {
    impacts.hitVisuals(event, { sound: "random.glass", poof: 12 });
  },
});

export const projectile_ice_fallblock = defineProjectile({
  id: "ice_fallblock",
  texture: "textures/entity/ice_snow",
  damage: 0,
  speed: 0.8,
  gravity: 0.05,
  inertia: 1,
  lifetimeTicks: 240,
  igniteTicks: 100,
  impactExplosion: {
    power: 6,
    fire: true,
    breaksBlocks: false,
    mobGriefing: true,
  },
  expiryExplosion: {
    power: 3,
    fire: true,
    breaksBlocks: true,
    mobGriefing: true,
  },
});

export const projectile_ice_hook_rope = defineProjectile({
  id: "ice_hook_rope",
  texture: "textures/items/ice_hook_rope",
  damage: 8,
  speed: 1.8,
  gravity: 0.035,
  inertia: 1,
  hitEffect: {
    id: "minecraft:slowness",
    duration: [200, 200, 200],
    amplifier: 1,
  },
  onLaunch(event) {
    impacts.iceHookRope(event);
  },
});

export const projectile_iron_dart = defineProjectile({
  id: "iron_dart",
  texture: "textures/items/iron_dart",
  damage: 6,
  speed: 2.1,
  gravity: 0.03,
  inertia: 1.1,
});

export const projectile_jellyfish_by_jellyfish_staff = defineProjectile({
  id: "jellyfish_by_jellyfish_staff",
  texture: "textures/entity/jellyfish_by_jellyfish_staff",
  damage: 12,
  speed: 0.6,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1.1,
  lifetimeTicks: 60,
});

export const projectile_lapis_bullet = defineProjectile({
  id: "lapis_bullet",
  texture: "textures/entity/lapis_bullet",
  damage: 5,
  speed: 0.3,
  gravity: 0,
  inertia: 1.1,
  liquidInertia: 1,
  lifetimeTicks: 60,
  onHitEntity(event) {
    impacts.lapisBullet(event);
  },
  onHitBlock(event) {
    impacts.lapisBullet(event);
  },
});

export const projectile_lava_dart = defineProjectile({
  id: "lava_dart",
  texture: "textures/items/lava_dart",
  damage: 8,
  speed: 2.1,
  gravity: 0.03,
  inertia: 1.1,
  igniteTicks: 100,
  onHitEntity(event) {
    impacts.lavaDart(event);
  },
  onHitBlock(event) {
    impacts.lavaDart(event);
  },
});

export const projectile_leaves_knife = defineProjectile({
  id: "leaves_knife",
  texture: "textures/items/leaves_knife",
  damage: 6,
  speed: 1.9,
  gravity: 0.03,
  inertia: 1.1,
  onHitEntity(event) {
    impacts.hitVisuals(event, { sound: "dig.leaves" });
  },
  onHitBlock(event) {
    impacts.hitVisuals(event, { sound: "dig.leaves" });
  },
});

export const projectile_levitation_cloud = defineProjectile({
  id: "levitation_cloud",
  texture: "textures/items/levitation_cloud",
  damage: 4,
  speed: 0.75,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 60,
  hitEffect: {
    id: "minecraft:levitation",
    duration: [100, 100, 100],
    amplifier: 1,
  },
  onHitEntity(event) {
    impacts.bulletHit(event);
  },
  onHitBlock(event) {
    impacts.bulletHit(event);
  },
});

export const projectile_levitation_dirt_wall = defineProjectile({
  id: "levitation_dirt_wall",
  texture: "textures/items/levitation_dirt_wall",
  damage: 4,
  speed: 0.07,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 200,
  onHitEntity(event) {
    impacts.bulletHit(event);
  },
  onHitBlock(event) {
    impacts.bulletHit(event);
  },
});

export const projectile_mind_controller = defineProjectile({
  id: "mind_controller",
  texture: "textures/items/mind_controller",
  damage: 3,
  speed: 2,
  gravity: 0.03,
  inertia: 1.2,
  hitEffect: {
    id: "minecraft:blindness",
    duration: [24, 24, 24],
    amplifier: 0,
  },
});

export const projectile_muddy_ball = defineProjectile({
  id: "muddy_ball",
  texture: "textures/items/muddy_ball",
  damage: 2,
  speed: 1.6,
  gravity: 0.04,
  hitEffect: {
    id: "minecraft:blindness",
    duration: [150, 150, 150],
    amplifier: 0,
  },
  onHitEntity(event) {
    impacts.hitVisuals(event, { sound: "block.mud.break" });
  },
  onHitBlock(event) {
    impacts.hitVisuals(event, { sound: "block.mud.break" });
  },
});

export const projectile_netherite_dart = defineProjectile({
  id: "netherite_dart",
  texture: "textures/items/netherite_dart",
  damage: 8,
  speed: 2.1,
  gravity: 0.03,
  inertia: 1.1,
});

export const projectile_nightmare_ray = defineProjectile({
  id: "nightmare_ray",
  texture: "textures/entity/empty",
  trailParticle: nightmareRayParticle.id,
  damage: 15,
  speed: 0.7,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 60,
  igniteTicks: 100,
  onHitEntity(event) {
    impacts.nightmareRay(event);
  },
  onHitBlock(event) {
    impacts.nightmareRay(event);
  },
});

export const projectile_nightmare_spore = defineProjectile({
  id: "nightmare_spore",
  texture: "textures/entity/empty",
  damage: 13,
  speed: 4,
  gravity: 0,
  inertia: 0.15,
  liquidInertia: 0.1,
  lifetimeTicks: 160,
  igniteTicks: 100,
  onLaunch(event) {
    impacts.nightmareSporeTrail(event);
  },
  onHitEntity(event) {
    impacts.nightmareSpore(event);
  },
  onHitBlock(event) {
    impacts.nightmareSpore(event);
  },
});

export const projectile_poison_dart = defineProjectile({
  id: "poison_dart",
  texture: "textures/items/poison_dart",
  damage: 6,
  speed: 2.1,
  gravity: 0.03,
  inertia: 1.1,
  hitEffect: {
    id: "minecraft:poison",
    duration: [200, 200, 200],
    amplifier: 0,
  },
});

export const projectile_poison_powder = defineProjectile({
  id: "poison_powder",
  texture: "textures/entity/empty",
  trailParticle: poisonSpitParticle.id,
  damage: 3,
  speed: 0.9,
  gravity: 0.1,
  inertia: 1.01,
  hitEffect: {
    id: "minecraft:poison",
    duration: [100, 100, 100],
    amplifier: 0,
  },
});

export const projectile_poison_spit = defineProjectile({
  id: "poison_spit",
  texture: "textures/entity/poison_spit",
  damage: 3,
  speed: 0.8,
  gravity: 0.06,
  inertia: 1.1,
  liquidInertia: 1.1,
  hitEffect: {
    id: "minecraft:poison",
    duration: [100, 100, 100],
    amplifier: 0,
  },
});

export const projectile_pure_energy_ball = defineProjectile({
  id: "pure_energy_ball",
  texture: "textures/entity/pure_energy_ball",
  model: energyBallModel,
  trailParticle: pureEnergyBallWakeParticle.id,
  damage: 9,
  speed: 1.7,
  gravity: 0,
  inertia: 1.02,
  liquidInertia: 1,
  lifetimeTicks: 40,
  onHitEntity(event) {
    impacts.hitVisuals(event, { particle: pureEnergyBallHitParticle, sound: "bullet.hit" });
  },
  onHitBlock(event) {
    impacts.hitVisuals(event, { particle: pureEnergyBallHitParticle, sound: "bullet.hit" });
  },
});

export const projectile_radiate_cloud = defineProjectile({
  id: "radiate_cloud",
  texture: "textures/entity/empty",
  trailParticle: radiateWakeBigParticle.id,
  damage: 19,
  speed: 0.4,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 100,
  hitEffect: {
    id: "minecraft:poison",
    duration: [200, 200, 200],
    amplifier: 2,
  },
});

export const projectile_radiate_fog = defineProjectile({
  id: "radiate_fog",
  texture: "textures/entity/empty",
  trailParticle: radiateWakeParticle.id,
  damage: 1,
  speed: 0.4,
  gravity: 0,
  inertia: 1.1,
  liquidInertia: 1.1,
  lifetimeTicks: 20,
  hitEffect: {
    id: "minecraft:poison",
    duration: [100, 100, 100],
    amplifier: 2,
  },
});

export const projectile_saucer_ray = defineProjectile({
  id: "saucer_ray",
  texture: "textures/entity/empty",
  trailParticle: saucerRayWakeParticle.id,
  damage: 16,
  speed: 0.1,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 160,
});

export const projectile_smoke_bomb = defineProjectile({
  id: "smoke_bomb",
  texture: "textures/items/smoke_bomb",
  damage: 4,
  speed: 1.1,
  gravity: 0.05,
  inertia: 1.1,
  onHitEntity(event) {
    impacts.smoke(event);
  },
  onHitBlock(event) {
    impacts.smoke(event);
  },
});

export const projectile_snow_energy = defineProjectile({
  ...refs.projectile_snow_energy,
  texture: "textures/items/ice_ingot",
  damage: 4,
  speed: 0,
  gravity: 0.03,
  inertia: 1.01,
  liquidInertia: 1.01,
  hitEffect: {
    id: "minecraft:slowness",
    duration: [200, 200, 200],
    amplifier: 1,
  },
  onHitEntity(event) {
    impacts.hitVisuals(event, { poof: 3 });
  },
  onHitBlock(event) {
    impacts.hitVisuals(event, { poof: 3 });
  },
  onLaunch(event) {
    impacts.winterTrail(event, 4);
  },
});

export const projectile_soul_fireball = defineProjectile({
  id: "soul_fireball",
  texture: "textures/items/soul_fireball",
  damage: 6,
  speed: 1.3,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 60,
  igniteTicks: 100,
  igniteBlocks: true,
  respectMobGriefing: true,
  expiryExplosion: {
    power: 2,
    fire: false,
    breaksBlocks: true,
    mobGriefing: true,
  },
});

export const projectile_soul_wake_bullet = defineProjectile({
  id: "soul_wake_bullet",
  texture: "textures/entity/soul_wake_bullet",
  damage: 0,
  speed: 0,
  gravity: 0,
  inertia: 1.1,
  liquidInertia: 1,
  lifetimeTicks: 100,
  hitEffect: {
    id: "minecraft:blindness",
    duration: [40, 40, 40],
    amplifier: 0,
  },
});

export const projectile_spots = defineProjectile({
  id: "spots",
  texture: "textures/entity/spots",
  model: spotsModel,
  trailParticle: fireWakeParticle.id,
  damage: 8,
  speed: 1.8,
  gravity: 0,
  inertia: 1.05,
  liquidInertia: 0.5,
  lifetimeTicks: 60,
  igniteTicks: 100,
  igniteBlocks: true,
  respectMobGriefing: true,
});

export const projectile_spots_by_book = defineProjectile({
  id: "spots_by_book",
  texture: "textures/entity/spots",
  model: spotsModel,
  trailParticle: fireWakeParticle.id,
  damage: 10,
  speed: 1.5,
  gravity: 0,
  inertia: 1.05,
  liquidInertia: 0.95,
  lifetimeTicks: 60,
  igniteTicks: 100,
  igniteBlocks: true,
  respectMobGriefing: true,
});

export const projectile_spots_by_sword = defineProjectile({
  id: "spots_by_sword",
  texture: "textures/entity/spots",
  model: spotsModel,
  trailParticle: fireWakeParticle.id,
  damage: 14,
  speed: 1.5,
  gravity: 0,
  inertia: 1.05,
  liquidInertia: 0.95,
  lifetimeTicks: 60,
  igniteTicks: 100,
  igniteBlocks: true,
  respectMobGriefing: true,
});

export const projectile_spots_overflow = defineProjectile({
  id: "spots_overflow",
  texture: "textures/entity/empty",
  trailParticle: smallFireWakeParticle.id,
  damage: 5,
  speed: 0.7,
  gravity: 0,
  inertia: 0.95,
  liquidInertia: 0.8,
  lifetimeTicks: 80,
  igniteTicks: 100,
});

export const projectile_steel_dart = defineProjectile({
  id: "steel_dart",
  texture: "textures/items/steel_dart",
  damage: 6.5,
  speed: 2.1,
  gravity: 0.03,
  inertia: 1.1,
});

export const projectile_sticky_ash = defineProjectile({
  id: "sticky_ash",
  texture: "textures/items/sticky_ash",
  damage: 6,
  speed: 1.5,
  gravity: 0.03,
  inertia: 1.1,
  igniteTicks: 100,
  hitEffect: {
    id: "minecraft:wither",
    duration: [200, 200, 200],
    amplifier: 1,
  },
  onHitEntity(event) {
    impacts.stickyAsh(event);
  },
  onHitBlock(event) {
    impacts.stickyAsh(event);
  },
});

export const projectile_stone_dart = defineProjectile({
  id: "stone_dart",
  texture: "textures/items/stone_dart",
  damage: 5,
  speed: 2,
  gravity: 0.035,
  inertia: 1.1,
});

export const projectile_storm_energy = defineProjectile({
  id: "storm_energy",
  texture: "textures/entity/empty",
  trailParticle: waveWakeParticle.id,
  damage: 4,
  speed: 0.2,
  gravity: 0.01,
  inertia: 1,
  liquidInertia: 1.3,
  lifetimeTicks: 100,
});

export const projectile_storm_fuse = defineProjectile({
  id: "storm_fuse",
  texture: "textures/items/ice_ingot",
  damage: 12,
  speed: 3,
  gravity: 0,
  inertia: 0.9,
  liquidInertia: 1.4,
  lifetimeTicks: 10,
  onHitEntity(event) {
    impacts.stormFuse(event);
  },
  onHitBlock(event) {
    impacts.stormFuse(event);
  },
});

export const projectile_stream_dart = defineProjectile({
  id: "stream_dart",
  texture: "textures/items/stream_dart",
  damage: 10,
  speed: 2.3,
  gravity: 0.03,
  inertia: 1.1,
  hitEffect: {
    id: "minecraft:invisibility",
    duration: [200, 200, 200],
    amplifier: 0,
  },
});

export const projectile_stream_energy_ball = defineProjectile({
  id: "stream_energy_ball",
  texture: "textures/entity/stream_energy_ball",
  model: energyBallModel,
  trailParticle: streamEnergyBallWakeParticle.id,
  damage: 8,
  speed: 1.45,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 60,
  onHitEntity(event) {
    impacts.hitVisuals(event, { particle: streamEnergyBallHitParticle, sound: "bullet.hit" });
  },
  onHitBlock(event) {
    impacts.hitVisuals(event, { particle: streamEnergyBallHitParticle, sound: "bullet.hit" });
  },
});

export const projectile_sun_energy = defineProjectile({
  id: "sun_energy",
  texture: "textures/entity/sun_energy",
  model: { ...energyBallModel, scale: 1 },
  trailParticle: fireWakeParticle.id,
  damage: 8,
  speed: 1,
  gravity: 0,
  inertia: 0.95,
  liquidInertia: 0.8,
  lifetimeTicks: 100,
  igniteTicks: 100,
  impactExplosion: {
    power: 1,
    fire: false,
    breaksBlocks: true,
    mobGriefing: true,
  },
  expiryExplosion: {
    power: 1,
    fire: false,
    breaksBlocks: true,
    mobGriefing: true,
  },
});

export const projectile_throwing_stone = defineProjectile({
  id: "throwing_stone",
  texture: "textures/items/small_stone_block",
  damage: 4,
  speed: 1.5,
  gravity: 0.035,
  onHitEntity(event) {
    impacts.hitVisuals(event, { sound: "dig.stone" });
  },
  onHitBlock(event) {
    impacts.hitVisuals(event, { sound: "dig.stone" });
  },
});

export const projectile_thrown_ash_pufferfish = defineProjectile({
  id: "thrown_ash_pufferfish",
  texture: "textures/items/ash_pufferfish",
  damage: 4,
  speed: 0.9,
  gravity: 0.04,
  inertia: 0.99,
  liquidInertia: 0.99,
  impactExplosion: {
    power: 2,
    fire: true,
    breaksBlocks: true,
    mobGriefing: true,
  },
});

export const projectile_thrown_bomb = defineProjectile({
  id: "thrown_bomb",
  texture: "textures/items/throwable_bomb",
  damage: 7,
  speed: 0.7,
  gravity: 0.05,
  inertia: 1.2,
  liquidInertia: 1,
  impactExplosion: {
    power: 2,
    fire: true,
    breaksBlocks: true,
    mobGriefing: true,
  },
});

export const projectile_thunder_ball = defineProjectile({
  id: "thunder_ball",
  texture: "textures/entity/thunder_ball",
  model: { ...energyBallModel, scale: 0.9 },
  trailParticle: thunderWakeParticle.id,
  damage: 12,
  speed: 1.2,
  gravity: 0,
  inertia: 0.8,
  liquidInertia: 0.5,
  lifetimeTicks: 60,
  igniteTicks: 100,
  expiryExplosion: {
    power: 1,
    fire: true,
    breaksBlocks: true,
    mobGriefing: true,
  },
  onHitEntity(event) {
    impacts.thunderBall(event);
  },
  onHitBlock(event) {
    impacts.thunderBall(event);
  },
});

export const projectile_void_whispering_dagger = defineProjectile({
  id: "void_whispering_dagger",
  texture: "textures/items/void_whispering_dagger",
  damage: 10,
  speed: 1.5,
  gravity: 0.035,
  igniteTicks: 100,
  impactExplosion: {
    power: 1,
    fire: false,
    breaksBlocks: false,
    mobGriefing: true,
  },
});

export const projectile_wave_energy = defineProjectile({
  id: "wave_energy",
  texture: "textures/entity/empty",
  trailParticle: waveWakeParticle.id,
  damage: 14,
  speed: 0.6,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1.2,
  lifetimeTicks: 100,
});

export const projectile_wave_energy_inaccurated = defineProjectile({
  id: "wave_energy_inaccurated",
  texture: "textures/entity/empty",
  trailParticle: waveWakeParticle.id,
  damage: 14,
  speed: 0.2,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1.2,
  lifetimeTicks: 100,
});

export const projectile_winter_energy = defineProjectile({
  id: "winter_energy",
  texture: "textures/entity/winter_energy",
  model: energyBallModel,
  trailParticle: everlastingWinterWakeParticle.id,
  damage: 12,
  speed: 1.6,
  gravity: 0.03,
  inertia: 1.01,
  liquidInertia: 1,
  onHitEntity(event) {
    impacts.winterEnergy(event);
  },
  onHitBlock(event) {
    impacts.winterEnergy(event);
  },
});

export const projectile_wither_cloud = defineProjectile({
  id: "wither_cloud",
  texture: "textures/entity/empty",
  trailParticle: witherCloudWakeParticle.id,
  damage: 2,
  speed: 0,
  gravity: 0,
  inertia: 1,
  liquidInertia: 1,
  lifetimeTicks: 100,
  hitEffect: {
    id: "minecraft:wither",
    duration: [200, 200, 200],
    amplifier: 2,
  },
});

export const projectile_wood_dart = defineProjectile({
  id: "wood_dart",
  texture: "textures/items/wood_dart",
  damage: 4,
  speed: 1.8,
  gravity: 0.035,
  inertia: 1,
});

export const projectile_storm_energy_a = defineProjectile({
  id: "storm_energy_a",
  texture: "textures/entity/empty",
  trailParticle: waveWakeParticle.id,
  damage: 4,
  speed: 0.08,
  gravity: 0.01,
  inertia: 1.01,
  liquidInertia: 1.3,
  lifetimeTicks: 100,
});

export const projectile_storm_energy_b = defineProjectile({
  id: "storm_energy_b",
  texture: "textures/entity/empty",
  trailParticle: waveWakeParticle.id,
  damage: 4,
  speed: 0.1,
  gravity: 0.01,
  inertia: 1,
  liquidInertia: 1.3,
  lifetimeTicks: 100,
});

export const projectile_storm_energy_d = defineProjectile({
  id: "storm_energy_d",
  texture: "textures/entity/empty",
  trailParticle: waveWakeParticle.id,
  damage: 4,
  speed: 0.3,
  gravity: 0.01,
  inertia: 1,
  liquidInertia: 1.3,
  lifetimeTicks: 100,
});

export const projectile_storm_energy_e = defineProjectile({
  id: "storm_energy_e",
  texture: "textures/entity/empty",
  trailParticle: waveWakeParticle.id,
  damage: 4,
  speed: 0.4,
  gravity: 0.01,
  inertia: 1,
  liquidInertia: 1.3,
  lifetimeTicks: 100,
});
