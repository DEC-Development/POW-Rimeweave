import { creative } from "@dec-development/rimeweave/creative";
import { entity } from "@dec-development/rimeweave/entity";
import { item } from "@dec-development/rimeweave/item";
import { defineParticle } from "@dec-development/rimeweave/particles";
import { entityRef, itemRef, projectileRef } from "@dec-development/rimeweave/resource";
import { vec, world, type Player } from "@dec-development/rimeweave/runtime";
import { vanillaBlocks, vanillaEffects } from "@dec-development/rimeweave/vanilla";

const mineral = {
  creative: "materials",
  handEquipped: false,
  glint: false,
  maxStackSize: 64,
  stackedByData: true,
  hoverTextColor: "light_purple",
} as const;

export const item_element_flame = item("element_flame", {
  ...mineral,
  name: "火之能量",
  texture: "textures/items/element_flame",
  creative: "nature",
  glint: true,
});

export const item_mineral_magic_equipment = item("mineral_magic_equipment", {
  ...mineral,
  name: "魔能锭§9§o[普通]",
  texture: "textures/items/mineral_magic_equipment",
});

export const item_mineral_magic_barrier = item("mineral_magic_barrier", {
  ...mineral,
  name: "结界精华§9§o[普通]",
  texture: "textures/items/mineral_magic_barrier",
});

export const item_mineral_energy_boundary = item("mineral_energy_boundary", {
  ...mineral,
  name: "朱红锭§9§o[普通]",
  texture: "textures/items/mineral_energy_boundary",
});

export const item_mineral_energy_water = item("mineral_energy_water", {
  ...mineral,
  name: "水源精华§9§o[普通]",
  texture: "textures/items/mineral_energy_water",
});

export const item_mineral_magic_forget = item("mineral_magic_forget", {
  ...mineral,
  name: "遗忘精华§9§o[普通]",
  texture: "textures/items/mineral_magic_forget",
});

export const item_mineral_magic_ink = item("mineral_magic_ink", {
  ...mineral,
  name: "魔墨锭§9§o[普通]",
  texture: "textures/items/mineral_magic_ink",
});

export const item_mineral_senior_boundary = item("mineral_senior_boundary", {
  ...mineral,
  name: "朱红锭§9§o[高级]",
  texture: "textures/items/mineral_senior_boundary",
});

export const item_mineral_senior_equipment = item("mineral_senior_equipment", {
  ...mineral,
  name: "魔能锭§9§o[高级]",
  texture: "textures/items/mineral_senior_equipment",
});

export const item_mineral_senior_forget = item("mineral_senior_forget", {
  ...mineral,
  name: "遗忘精华§9§o[高级]",
  texture: "textures/items/mineral_senior_forget",
});

export const item_mineral_senior_ink = item("mineral_senior_ink", {
  ...mineral,
  name: "魔墨锭§9§o[高级]",
  texture: "textures/items/mineral_senior_ink",
});

export const item_mineral_senior_water = item("mineral_senior_water", {
  ...mineral,
  name: "水源精华§9§o[高级]",
  texture: "textures/items/mineral_senior_water",
});

import { definePlayerAnimation, motion } from "@dec-development/rimeweave/entity";
import { defineProjectile } from "@dec-development/rimeweave/item";
import { vanillaDamageTypes } from "@dec-development/rimeweave/vanilla";

const sweep = defineParticle("wb:intension_sweep_a", {}, {
  texture: "textures/particle/intension_sweep_a",
  material: "particles_alpha",
  emitter: { rate: { kind: "instant", count: 1 }, duration: 1, shape: { kind: "point" } },
  particle: {
    lifetime: 0.3,
    speed: 0.1,
    collision: { radius: 0.001 },
    appearance: {
      size: [4, 3],
      facing: "lookat_xyz",
      color: [0.63922, 0.35686, 0.74118, 1],
      uv: {
        textureSize: [8, 1],
        origin: [0, 0],
        size: [2, 1],
        flipbook: { step: [2, 0], framesPerSecond: 16, frames: 4, stretchToLifetime: true },
      },
    },
  },
});

// 1cd25382 的主动横扫用 WPR/particles/player/sweep_a.json，和被动横扫共用贴图。
const releaseSweep = defineParticle("wb:sweep_a", {}, {
  ...sweep.definition,
  emitter: { ...sweep.definition.emitter, duration: 0.2 },
  particle: {
    ...sweep.definition.particle,
    motion: { acceleration: [0, 0.02, 0] },
    appearance: { size: [2, 1], facing: "lookat_xyz", uv: sweep.definition.particle.appearance.uv },
  },
});

// WPR 的 sweep_damage2 仅显示手持剑。将 animation.sweep.damagea 的右臂轨道绑定到持剑玩家。
const releaseMotion = definePlayerAnimation("intentions_sweep", motion.clip(0.36 * 20,
  motion.rotate("rightArm", motion.at(0.01 * 20, -105, -5, 120), motion.at(0.35 * 20, 40, -5, 120)),
));

// WPB/entities/wb/damage/damage_execute 是寿命 0.3 秒的无重力伤害源。
// 原 geometry.spell_fire 没有可见方块，投射物使用 WPR/textures/wb/damage/base.png 全透明贴图。
const execute = defineProjectile({
  id: "damage_execute",
  texture: "textures/entity/damage_execute",
  damage: 1,
  speed: 1.7,
  gravity: 0,
  inertia: 1,
  lifetimeTicks: 6,
});

// 念的落剑和二阶段远程幻影已由首领模块注册。该模块也会装备本剑，使用前向引用。
const fallingSword = projectileRef("intentions_sword");
const phantom = entityRef("intentions_guard");
const blast = entity("damage_blast1", {
  spawnable: false,
  health: 500,
  size: { width: 0.1, height: 0.1 },
  knockbackResistance: 1,
  appearance: { model: "layer", layer: "invisible" },
  fuse: { ticks: 0, explosion: { power: 1, fire: false, breaksBlocks: false } },
  behaviors: [],
});

// WPB/animation_controllers/wb/player/sweep.json（1cd25382）的十个局部坐标。
const rain = [
  [-0.18455780003001943, 6.488909668721896, 4.602024645750209],
  [0.5498492933172683, 5.0273625592857005, 3.4846523635656963],
  [-0.4593432153585226, 5.308916550640911, 5.236150165673667],
  [0.6587910630949874, 5.854682690694004, 4.432394577584391],
  [0.7904838499879479, 6.211050600847485, 3.027981198405578],
  [-0.898437705052382, 4.034087509049009, 5.387854858570765],
  [0.06027036712106182, 4.035573251767585, 2.8010612422820587],
  [-0.6143249482921247, 5.07277805247786, 4.387873218564797],
  [-0.831211061639292, 7.1475095283404695, 4.190453666641969],
  [-0.4438819283130857, 4.783120335708374, 2.24112298669245],
] as const;

function swordFrame(player: Player) {
  const origin = player.position;
  const forward = player.viewDirection;
  const yaw = player.rotation.yaw * Math.PI / 180;
  const left = vec.of(Math.cos(yaw), 0, Math.sin(yaw));
  const up = vec.of(forward.y * left.z, forward.z * left.x - forward.x * left.z, -forward.y * left.x);
  function at(x: number, y: number, z: number) {
    return vec.add(vec.add(origin, vec.scale(left, x)), vec.add(vec.scale(up, y), vec.scale(forward, z)));
  }
  return { origin, forward, up, at };
}

const intentions = itemRef("sword_intentions");
export const item_sword_intentions = item(intentions, {
  creative: creative.vanilla("swords"),
  name: "极念狂想§o§c[横扫][箭雨][爆破][极念狂想]§r",
  texture: "textures/items/sword_intentions",
  tags: ["comp:equipment_type:melee_weapon"],
  // WPB 的附加伤害为 20，SDK 的攻击力包含玩家基础 1 点。
  weapon: { attackDamage: 21 },
  handEquipped: true,
  canDestroyInCreative: false,
  maxStackSize: 1,
  enchantable: { slot: "sword", value: 10 },
  tool: {
    kind: "sword",
    miningSpeed: 1.5,
    useEfficiency: false,
    enchantability: 10,
    effectiveAgainst: [[vanillaBlocks.cobweb, 15], [vanillaBlocks.bamboo, 10]],
  },
  food: { nutrition: 5, alwaysEdible: true },
  use: { durationTicks: 3600 * 20, movementModifier: "default", animation: "none" },
  durability: 30000,
  durabilityDamageChance: "default",
  wear: { onHit: 1, onMine: 1 },
  repair: {
    items: [intentions],
    rates: [{ items: [intentions], fraction: 20000 / 30000 }],
  },
  onHitEntity(_self, player) {
    // SimpleItemUseFunc 的横扫在玩家视线坐标系中判定，左右各 90°、上下各 3 格。
    const { origin, forward, up, at } = swordFrame(player);
    const protectedTeam = player.tags.includes("wbmsyh");
    for (const target of player.nearbyEntities(8, { exclude: [player] })) {
      if (protectedTeam && target.tags.includes("wbmsyh")) continue;
      const offset = vec.subtract(target.position, origin);
      if (vec.length(offset) <= 5 && Math.abs(vec.dot(offset, up)) <= 3 && vec.dot(offset, forward) >= 0) {
        // SimpleItemUseFunc 使用 contact。Java 以接触伤害结算，避免带玩家来源的 generic 变成近战。
        target.damage(20, { source: player, cause: "generic", damageType: vanillaDamageTypes.cactus });
      }
    }
    world.spawnParticle(sweep, { dimension: player.dimension.id, ...at(0, 1, 3) });
  },
  // 普通剑没有松手事件，用 onUse 承接旧版 sweep.json 的释放分支。
  onUse(_self, player) {
    const energy = player.data.get<number>("wbnldx") ?? 0;
    const sneaking = player.movement.sneaking;
    if (sneaking && energy < 6) return;
    const { dimension } = player;
    const { origin, at } = swordFrame(player);
    if (sneaking && energy >= 20) {
      // shadow_intentions_second 的 8 秒寿命由 intentions_guard 自带的引信处理。
      for (const [x, z] of [[1, 1], [1, -1], [-1, -1], [-1, 1]]) {
        dimension.spawnEntity(phantom, vec.add(origin, vec.of(x, 0, z)));
      }
      player.addEffect(vanillaEffects.invisibility, { duration: 160, amplifier: 1, showParticles: false });
      player.data.set("wbnldx", energy - 20);
      return;
    }
    if (sneaking && energy < 12) {
      for (const [x, y, z] of rain) {
        const sword = dimension.spawnEntity(fallingSword, at(x, y, z));
        sword.velocity = vec.of(0, 0, 0);
      }
      player.data.set("wbnldx", energy - 6);
      return;
    }
    const center = at(0, 1, 4);
    if (!sneaking) {
      world.spawnParticle(releaseSweep, { dimension: dimension.id, ...center });
      dimension.spawnEntity(blast, center);
    }
    dimension.spawnEntity(execute, center).velocity = vec.of(0, 0, 0);
    // 原命令由玩家 5 格内的每个 damage_execute 向自身 3 格内结算，爆破逐目标引爆。
    for (const source of player.nearbyEntities(5, { typeId: execute })) {
      const area = { location: source.position, radius: 3 };
      for (const target of dimension.getEntities(area)) {
        if (target.health) target.damage(sneaking ? 60 : 20, {
          source, cause: "melee", damageType: vanillaDamageTypes.mob_attack,
        });
      }
      if (sneaking) {
        for (const target of dimension.getEntities(area)) dimension.spawnEntity(blast, target.position);
      }
    }
    player.data.set("wbnldx", sneaking ? energy - 12 : Math.min(20, energy + 1));
    if (!sneaking) player.playAnimation(releaseMotion);
  },
});
