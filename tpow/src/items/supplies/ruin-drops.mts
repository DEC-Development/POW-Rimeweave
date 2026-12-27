import { creative } from "@dec-development/rimeweave/creative";
import { defineEntity } from "@dec-development/rimeweave/entity";
import { defineItem } from "@dec-development/rimeweave/item";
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

export const item_element_flame = defineItem({
  ...mineral,
  id: "element_flame",
  displayName: "火之能量",
  texture: "textures/items/element_flame",
  creative: "nature",
  glint: true,
});

export const item_mineral_magic_equipment = defineItem({
  ...mineral,
  id: "mineral_magic_equipment",
  displayName: "魔能锭§9§o[普通]",
  texture: "textures/items/mineral_magic_equipment",
});

export const item_mineral_magic_barrier = defineItem({
  ...mineral,
  id: "mineral_magic_barrier",
  displayName: "结界精华§9§o[普通]",
  texture: "textures/items/mineral_magic_barrier",
});

export const item_mineral_energy_boundary = defineItem({
  ...mineral,
  id: "mineral_energy_boundary",
  displayName: "朱红锭§9§o[普通]",
  texture: "textures/items/mineral_energy_boundary",
});

export const item_mineral_energy_water = defineItem({
  ...mineral,
  id: "mineral_energy_water",
  displayName: "水源精华§9§o[普通]",
  texture: "textures/items/mineral_energy_water",
});

export const item_mineral_magic_forget = defineItem({
  ...mineral,
  id: "mineral_magic_forget",
  displayName: "遗忘精华§9§o[普通]",
  texture: "textures/items/mineral_magic_forget",
});

export const item_mineral_magic_ink = defineItem({
  ...mineral,
  id: "mineral_magic_ink",
  displayName: "魔墨锭§9§o[普通]",
  texture: "textures/items/mineral_magic_ink",
});

export const item_mineral_senior_boundary = defineItem({
  ...mineral,
  id: "mineral_senior_boundary",
  displayName: "朱红锭§9§o[高级]",
  texture: "textures/items/mineral_senior_boundary",
});

export const item_mineral_senior_equipment = defineItem({
  ...mineral,
  id: "mineral_senior_equipment",
  displayName: "魔能锭§9§o[高级]",
  texture: "textures/items/mineral_senior_equipment",
});

export const item_mineral_senior_forget = defineItem({
  ...mineral,
  id: "mineral_senior_forget",
  displayName: "遗忘精华§9§o[高级]",
  texture: "textures/items/mineral_senior_forget",
});

export const item_mineral_senior_ink = defineItem({
  ...mineral,
  id: "mineral_senior_ink",
  displayName: "魔墨锭§9§o[高级]",
  texture: "textures/items/mineral_senior_ink",
});

export const item_mineral_senior_water = defineItem({
  ...mineral,
  id: "mineral_senior_water",
  displayName: "水源精华§9§o[高级]",
  texture: "textures/items/mineral_senior_water",
});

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

// 念的落剑和二阶段远程幻影已由首领模块注册。该模块也会装备本剑，使用前向引用。
const fallingSword = projectileRef("intentions_sword");
const phantom = entityRef("intentions_guard");
const blast = defineEntity({
  id: "damage_blast1",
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
export const item_sword_intentions = defineItem({
  ...intentions,
  creative: creative.vanilla("swords"),
  displayName: "极念狂想§o§c[横扫][箭雨][爆破][极念狂想]§r",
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
        target.damage(20, { source: player, cause: "generic" });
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
      for (const [x, z] of [[1, 1], [1, -1], [-1, -1], [-1, 1]]) {
        const shadow = dimension.spawnEntity(phantom, vec.add(origin, vec.of(x, 0, z)), player);
        shadow.run(async actor => {
          await actor.waitTicks(160);
          if (actor.isAlive) actor.remove();
        });
      }
      player.addEffect(vanillaEffects.invisibility, { duration: 160, amplifier: 1, showParticles: false });
      player.data.set("wbnldx", energy - 20);
      return;
    }
    if (sneaking && energy < 12) {
      for (const [x, y, z] of rain) {
        const sword = dimension.spawnEntity(fallingSword, at(x, y, z), player);
        sword.velocity = vec.of(0, 0, 0);
      }
      player.data.set("wbnldx", energy - 6);
      return;
    }
    // 原控制器在前方 4 格、上方 1 格处判定，普通横扫引爆中心，爆破引爆每个目标。
    const center = at(0, 1, 4);
    const targets = dimension.getEntities({ location: center, radius: 3 });
    if (!sneaking) {
      world.spawnParticle(sweep, { dimension: dimension.id, ...center });
      dimension.spawnEntity(blast, center, player);
    }
    for (const target of targets) {
      const position = target.position;
      target.damage(sneaking ? 60 : 20, { source: player, cause: "melee" });
      if (sneaking) dimension.spawnEntity(blast, position, player);
    }
    player.data.set("wbnldx", sneaking ? energy - 12 : Math.min(20, energy + 1));
  },
});
