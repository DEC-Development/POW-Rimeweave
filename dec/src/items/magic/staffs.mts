import { summonStaffSpawn } from "../../particles/bursts.mts";
import { item_ghost_essence, item_stream_stone } from "../references.mts";
import { block_ash } from "../../blocks/references.mts";
import * as projectiles from "../../entities/projectiles.mts";
import * as entitiesRefs from "../../entities/references.mts";
import { item_ghost_ingot, item_ice_brick, item_ice_ingot, item_lava_ingot } from "../supplies/ingots.mts";
import { item_emerald_nugget, item_ice_nugget } from "../supplies/nuggets.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { item } from "@dec-development/rimeweave/item";
import { vec } from "@dec-development/rimeweave/runtime";
import { mana, combo, setScore } from "../../player/stats.mts";
import { sound, particle } from "../../effects.mts";
import { ahead } from "../../combat/melee.mts";
import { shoot } from "../../combat/ranged.mts";
import { staffs } from "../../creative.mts";
import * as gestures from "../../player/gestures.mts";

export const item_amethyst_ray_staff = item("amethyst_ray_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 20 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "紫水晶射线杖",
  texture: "textures/items/amethyst_ray_staff",
  maxStackSize: 1,
  durability: 354,
  handEquipped: true,
  cooldown: 20,
  repair: {
    rates: [
      { items: ["minecraft:iron_ingot"], fraction: 0.3 },
      { items: ["minecraft:iron_nugget"], fraction: 0.03 },
      { items: ["minecraft:amethyst_shard"], fraction: 0.3 },
    ],
    items: ["minecraft:iron_ingot", "minecraft:iron_nugget", "minecraft:amethyst_shard"],
  },
  onUse(self, player) {
    if (mana(player) > 5) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      setScore(player, "magicpoint", mana(player) - 5);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_amethyst_energy_ray, 1.4, 1.6);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_bat_staff = item("bat_staff", {
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 10 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "蝙蝠杖",
  texture: "textures/items/bat_staff",
  maxStackSize: 1,
  durability: 98,
  handEquipped: true,
  cooldown: 18,
  repair: {
    rates: [
      { items: ["minecraft:planks"], fraction: 0.25 },
    ],
    items: ["minecraft:oak_planks"],
  },
  onUse(self, player) {
    if (mana(player) > 4) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      particle(
        player.dimension,
        vec.add(ahead(player, 1.3), vec.of(0, 1.6, 0)),
        summonStaffSpawn,
      );
      setScore(player, "magicpoint", mana(player) - 4);
      player.playAnimation(gestures.staff_use);
      shoot(player, entitiesRefs.entity_little_bat, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_blaze_staff = item("blaze_staff", {
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 15 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "烈焰法杖",
  texture: "textures/items/blaze_staff",
  maxStackSize: 1,
  durability: 346,
  handEquipped: true,
  cooldown: 18,
  repair: {
    rates: [
      { items: [item_lava_ingot], fraction: 0.6 },
    ],
    items: [item_lava_ingot],
  },
  onUse(self, player) {
    if (mana(player) > 6) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      particle(
        player.dimension,
        vec.add(ahead(player, 1.3), vec.of(0, 1.6, 0)),
        summonStaffSpawn,
      );
      setScore(player, "magicpoint", mana(player) - 6);
      player.playAnimation(gestures.staff_use);
      shoot(player, entitiesRefs.entity_fire_storm, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_blizzard_staff = item("blizzard_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 24 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "暴风雪法杖",
  texture: "textures/items/blizzard_staff",
  maxStackSize: 1,
  durability: 855,
  handEquipped: true,
  cooldown: 14,
  repair: {
    rates: [
      { items: [item_ice_brick], fraction: 0.05 },
      { items: [item_ice_nugget], fraction: 0.1 },
      { items: [item_ice_ingot], fraction: 0.6 },
    ],
    items: [item_ice_brick, item_ice_nugget, item_ice_ingot],
  },
  onUse(self, player) {
    if (mana(player) > 6) {
      sound(player.dimension, player.position, vanillaSounds["block.snow.break"]);
      setScore(player, "magicpoint", mana(player) - 7);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_blizzard_energy, 0.05, 30, 7);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_chaos_staff = item("chaos_staff", {
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 5 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "混沌召唤杖",
  texture: "textures/items/chaos_staff",
  maxStackSize: 1,
  durability: 268,
  handEquipped: true,
  cooldown: 40,
  repair: {
    rates: [
      { items: [block_ash], fraction: 0.05 },
    ],
    items: [block_ash],
  },
  onUse(self, player) {
    if (mana(player) > 10) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      particle(
        player.dimension,
        vec.add(ahead(player, 1.3), vec.of(0, 1.6, 0)),
        summonStaffSpawn,
      );
      setScore(player, "magicpoint", mana(player) - 10);
      player.playAnimation(gestures.staff_use);
      shoot(player, entitiesRefs.entity_son_of_chaos, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_chicken_staff = item("chicken_staff", {
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 5 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "小鸡法杖",
  texture: "textures/items/chicken_staff",
  maxStackSize: 1,
  durability: 34,
  handEquipped: true,
  cooldown: 18,
  repair: {
    rates: [
      { items: ["minecraft:bamboo"], fraction: 0.6 },
    ],
    items: ["minecraft:bamboo"],
  },
  onUse(self, player) {
    if (mana(player) > 3) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      particle(
        player.dimension,
        vec.add(ahead(player, 1.3), vec.of(0, 1.6, 0)),
        summonStaffSpawn,
      );
      setScore(player, "magicpoint", mana(player) - 3);
      player.playAnimation(gestures.staff_use);
      shoot(player, entitiesRefs.entity_angry_chicken, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_deep_staff = item("deep_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 17 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "深渊之魔",
  texture: "textures/items/deep_staff",
  maxStackSize: 1,
  durability: 1045,
  handEquipped: true,
  cooldown: 20,
  onUse(self, player) {
    if (mana(player) > 7) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      setScore(player, "magicpoint", mana(player) - 7);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_deep_energy, 1.9, 10);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// 按住每 5 刻推进一次，松手保留进度。这个状态只在当前玩家会话中有效。
const diamondStaffSteps = new Map<string, number>();
export function resetDiamondStaff(id: string) {
  diamondStaffSteps.delete(id);
}

export const item_diamond_staff = item("diamond_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  use: { durationTicks: 200, movementModifier: 0.7, repeatTicks: 5 },
  durabilityDamageChance: "default",
  name: "钻石法杖",
  texture: "textures/items/diamond_staff",
  maxStackSize: 1,
  durability: 1671,
  handEquipped: true,
  onUse(self, player) {
    const available = mana(player);
    if (available < 3) {
      resetDiamondStaff(player.id);
      return;
    }
    const step = (diamondStaffSteps.get(player.id) ?? 0) + 1;
    if (step === 6) resetDiamondStaff(player.id);
    else diamondStaffSteps.set(player.id, step);
    if (step >= 5) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      player.playAnimation(gestures.staff_use);
      setScore(player, "magicpoint", available - 3);
      shoot(player, projectiles.projectile_stream_energy_ball, 1.45, 1.3);
    }
    if (player.gameMode !== "creative") self.damage(step >= 5 ? 2 : 1);
  },
});

export const item_dust_staff = item("dust_staff", {
  creative: staffs,
  weaponClass: { family: "summon", style: "summon_staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 19 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "尘埃召唤杖",
  texture: "textures/items/dust_staff",
  maxStackSize: 1,
  durability: 268,
  handEquipped: true,
  cooldown: 20,
  repair: {
    rates: [
      { items: [block_ash], fraction: 0.05 },
    ],
    items: [block_ash],
  },
  onUse(self, player) {
    if (mana(player) > 6) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      particle(
        player.dimension,
        vec.add(ahead(player, 1.3), vec.of(0, 1.6, 0)),
        summonStaffSpawn,
      );
      setScore(player, "magicpoint", mana(player) - 6);
      player.playAnimation(gestures.staff_use);
      shoot(player, entitiesRefs.entity_elf_of_dust, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_emerald_staff = item("emerald_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 27 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "绿宝石法杖",
  texture: "textures/items/emerald_staff",
  maxStackSize: 1,
  durability: 326,
  handEquipped: true,
  cooldown: 10,
  repair: {
    rates: [
      { items: ["minecraft:emerald"], fraction: 0.3 },
      { items: [item_emerald_nugget], fraction: 0.03 },
    ],
    items: ["minecraft:emerald", item_emerald_nugget],
  },
  onUse(self, player) {
    if (mana(player) > 7) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      setScore(player, "magicpoint", mana(player) - 8);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_pure_energy_ball, 1.7, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_energy_ray_staff = item("energy_ray_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 14 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "能量射线杖",
  texture: "textures/items/energy_ray_staff",
  maxStackSize: 1,
  durability: 75,
  handEquipped: true,
  cooldown: 14,
  repair: {
    rates: [
      { items: ["minecraft:planks"], fraction: 0.25 },
    ],
    items: ["minecraft:oak_planks"],
  },
  onUse(self, player) {
    if (mana(player) > 3) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      setScore(player, "magicpoint", mana(player) - 3);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_energy_ray, 1.4, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_everlasting_winter_staff = item("everlasting_winter_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 27 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "永冬法杖",
  texture: "textures/items/everlasting_winter_staff",
  maxStackSize: 1,
  durability: 1700,
  handEquipped: true,
  cooldown: 20,
  repair: {
    rates: [
      { items: [item_ice_brick], fraction: 0.05 },
      { items: [item_ice_nugget], fraction: 0.1 },
      { items: [item_ice_ingot], fraction: 0.6 },
    ],
    items: [item_ice_brick, item_ice_nugget, item_ice_ingot],
  },
  onUse(self, player) {
    if (mana(player) > 10) {
      sound(player.dimension, player.position, vanillaSounds["block.snow.break"]);
      setScore(player, "magicpoint", mana(player) - 10);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_winter_energy, 1.6, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_frozen_ray_staff = item("frozen_ray_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 15 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "冰能量射线杖",
  texture: "textures/items/frozen_ray_staff",
  maxStackSize: 1,
  durability: 476,
  handEquipped: true,
  cooldown: 12,
  repair: {
    rates: [
      { items: [item_ice_brick], fraction: 0.05 },
      { items: [item_ice_nugget], fraction: 0.1 },
      { items: [item_ice_ingot], fraction: 0.6 },
    ],
    items: [item_ice_brick, item_ice_nugget, item_ice_ingot],
  },
  onUse(self, player) {
    if (mana(player) > 4) {
      sound(player.dimension, player.position, vanillaSounds["block.snow.break"]);
      setScore(player, "magicpoint", mana(player) - 4);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_frozen_ray, 0.3, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_frozen_staff = item("frozen_staff", {
  creative: staffs,
  tags: ["use_skill_count"],
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  name: "冰法杖",
  texture: "textures/items/frozen_staff",
  maxStackSize: 1,
  durability: 436,
  handEquipped: true,
  repair: {
    rates: [
      { items: [item_ice_brick], fraction: 0.05 },
      { items: [item_ice_nugget], fraction: 0.1 },
      { items: [item_ice_ingot], fraction: 0.6 },
    ],
    items: [item_ice_brick, item_ice_nugget, item_ice_ingot],
  },
  onUse(self, player) {
    if (mana(player) < 1) {
      setScore(player, "skill_count", 0);
    }
    if (mana(player) >= 1) {
      if (combo(player) < 6) {
        setScore(player, "skill_count", combo(player) + 1);
      }
      if (combo(player) >= 4) {
        sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
        player.playAnimation(gestures.staff_use);
        setScore(player, "magicpoint", mana(player) - 3);
        shoot(player, "minecraft:snowball", 1, 0);
        if (player.gameMode !== "creative") self.damage(1);
      }
      if (combo(player) >= 6) {
        setScore(player, "skill_count", 0);
      }
    }
  },
});

export const item_ghost_summoner = item("ghost_summoner", {
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 27 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "唤魂者",
  texture: "textures/items/ghost_summoner",
  maxStackSize: 1,
  durability: 2144,
  handEquipped: true,
  cooldown: 4,
  repair: {
    rates: [
      { items: [item_ghost_ingot], fraction: 0.4 },
      { items: [item_ghost_essence], fraction: 0.3 },
    ],
    items: [item_ghost_ingot, item_ghost_essence],
  },
  onUse(self, player) {
    if (mana(player) > 10) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      particle(
        player.dimension,
        vec.add(ahead(player, 1.3), vec.of(0, 1.6, 0)),
        summonStaffSpawn,
      );
      setScore(player, "magicpoint", mana(player) - 10);
      shoot(player, entitiesRefs.entity_friendly_little_soul, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_giant_ivy = item("giant_ivy", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 25 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "巨藤",
  texture: "textures/items/giant_ivy",
  maxStackSize: 1,
  durability: 288,
  handEquipped: true,
  cooldown: 4,
  onUse(self, player) {
    if (mana(player) > 2) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      setScore(player, "magicpoint", mana(player) - 2);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_growing_energy_ray, 0.6, 4.3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_god_of_sun = item("god_of_sun", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 24 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "太阳神",
  texture: "textures/items/god_of_sun",
  maxStackSize: 1,
  durability: 356,
  handEquipped: true,
  cooldown: 30,
  repair: {
    rates: [
      { items: [item_lava_ingot], fraction: 0.6 },
    ],
    items: [item_lava_ingot],
  },
  onUse(self, player) {
    if (mana(player) > 7) {
      sound(player.dimension, player.position, vanillaSounds["block.fire.ambient"]);
      setScore(player, "magicpoint", mana(player) - 7);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_sun_energy, 1, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_golden_staff = item("golden_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 35 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "黄金法杖",
  texture: "textures/items/golden_staff",
  maxStackSize: 1,
  durability: 33,
  handEquipped: true,
  cooldown: 12,
  onUse(self, player) {
    if (mana(player) > 5) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      setScore(player, "magicpoint", mana(player) - 6);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_golden_energy_ball, 1.3, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_iron_staff = item("iron_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 17 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "铁法杖",
  texture: "textures/items/iron_staff",
  maxStackSize: 1,
  durability: 251,
  handEquipped: true,
  cooldown: 25,
  repair: {
    rates: [
      { items: ["minecraft:iron_ingot"], fraction: 0.3 },
      { items: ["minecraft:iron_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:iron_ingot", "minecraft:iron_nugget"],
  },
  onUse(self, player) {
    if (mana(player) > 4) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      setScore(player, "magicpoint", mana(player) - 5);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_amethyst_energy_ball, 1.2, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_jellyfish_staff = item("jellyfish_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 32 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "水母杖",
  texture: "textures/items/jellyfish_staff",
  maxStackSize: 1,
  durability: 275,
  handEquipped: true,
  cooldown: 6,
  onUse(self, player) {
    if (mana(player) > 2) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      setScore(player, "magicpoint", mana(player) - 2);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_jellyfish_by_jellyfish_staff, 0.6, 20);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_lapis_staff = item("lapis_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 40 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "青金石法杖",
  texture: "textures/items/lapis_staff",
  maxStackSize: 1,
  durability: 121,
  handEquipped: true,
  cooldown: 10,
  onUse(self, player) {
    if (mana(player) > 3) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      setScore(player, "magicpoint", mana(player) - 3);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_lapis_bullet, 0.3, 1.3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_natural_spear = item("natural_spear", {
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 15 },
  durabilityDamageChance: "default",
  fuelTicks: 300,
  cooldownCategory: "staff",
  name: "自然之矛",
  texture: "textures/items/natural_spear",
  maxStackSize: 1,
  durability: 103,
  handEquipped: true,
  cooldown: 22,
  repair: {
    rates: [
      { items: ["minecraft:leaves"], fraction: 0.01 },
      { items: ["minecraft:leaves2"], fraction: 0.01 },
      { items: ["minecraft:log"], fraction: 0.03 },
      { items: ["minecraft:log2"], fraction: 0.03 },
      { items: ["minecraft:azalea_leaves"], fraction: 0.01 },
      { items: ["minecraft:azalea_leaves_flowered"], fraction: 0.01 },
    ],
    items: [
      "minecraft:oak_leaves",
      "minecraft:acacia_leaves",
      "minecraft:oak_log",
      "minecraft:acacia_log",
      "minecraft:azalea_leaves",
      "minecraft:flowering_azalea_leaves",
    ],
  },
  onUse(self, player) {
    if (mana(player) > 9) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      particle(
        player.dimension,
        vec.add(ahead(player, 1.3), vec.of(0, 1.6, 0)),
        summonStaffSpawn,
      );
      setScore(player, "magicpoint", mana(player) - 9);
      player.playAnimation(gestures.staff_use);
      shoot(player, entitiesRefs.entity_son_of_nature, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_nightmare = item("nightmare", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 27 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "夜魔",
  texture: "textures/items/nightmare",
  maxStackSize: 1,
  durability: 3442,
  handEquipped: true,
  cooldown: 10,
  onUse(self, player) {
    if (mana(player) > 10) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      setScore(player, "magicpoint", mana(player) - 10);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_nightmare_ray, 0.7, 1.3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_radiate_spreader = item("radiate_spreader", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 11 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "堕落之神",
  texture: "textures/items/radiate_spreader",
  maxStackSize: 1,
  durability: 647,
  handEquipped: true,
  cooldown: 30,
  onUse(self, player) {
    if (mana(player) > 8) {
      sound(player.dimension, player.position, vanillaSounds["block.water.ambient"]);
      setScore(player, "magicpoint", mana(player) - 8);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_radiate_cloud, 0.4, 2, 3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_soul_staff = item("soul_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 14 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "灵魂之息",
  texture: "textures/items/soul_staff",
  maxStackSize: 1,
  durability: 189,
  handEquipped: true,
  cooldown: 18,
  onUse(self, player) {
    if (mana(player) > 3) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      setScore(player, "magicpoint", mana(player) - 3);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_concentrated_soul_bullet, 0.9, 1.3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_spider_staff = item("spider_staff", {
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 5 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "蜘蛛法杖",
  texture: "textures/items/spider_staff",
  maxStackSize: 1,
  durability: 34,
  handEquipped: true,
  cooldown: 8,
  repair: {
    rates: [
      { items: ["minecraft:planks"], fraction: 0.25 },
    ],
    items: ["minecraft:oak_planks"],
  },
  onUse(self, player) {
    if (mana(player) > 1) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      particle(
        player.dimension,
        vec.add(ahead(player, 1.3), vec.of(0, 1.6, 0)),
        summonStaffSpawn,
      );
      setScore(player, "magicpoint", mana(player) - 1);
      player.playAnimation(gestures.staff_use);
      shoot(player, entitiesRefs.entity_friendly_spider, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_storm_staff = item("storm_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 24 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "暴风",
  texture: "textures/items/storm_staff",
  maxStackSize: 1,
  durability: 434,
  handEquipped: true,
  cooldown: 16,
  repair: {
    rates: [
      { items: [item_stream_stone], fraction: 0.3 },
    ],
    items: [item_stream_stone],
  },
  onUse(self, player) {
    if (mana(player) > 9) {
      sound(player.dimension, player.position, vanillaSounds["block.conduit.activate"]);
      setScore(player, "magicpoint", mana(player) - 9);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_storm_fuse, 3, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_thunder_staff = item("thunder_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 1 },
  durabilityDamageChance: "default",
  cooldownCategory: "staff",
  name: "雷云之杖",
  texture: "textures/items/thunder_staff",
  maxStackSize: 1,
  durability: 34,
  handEquipped: true,
  cooldown: 30,
  onUse(self, player) {
    if (mana(player) > 15) {
      sound(player.dimension, player.position, vanillaSounds["block.fire.ambient"]);
      setScore(player, "magicpoint", mana(player) - 15);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_thunder_ball, 1.2, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

export const item_wooden_staff = item("wooden_staff", {
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 15 },
  durabilityDamageChance: "default",
  fuelTicks: 200,
  cooldownCategory: "staff",
  name: "木法杖",
  texture: "textures/items/wooden_staff",
  maxStackSize: 1,
  durability: 60,
  handEquipped: true,
  cooldown: 16,
  repair: {
    rates: [
      { items: ["minecraft:planks"], fraction: 0.25 },
    ],
    items: ["minecraft:oak_planks"],
  },
  onUse(self, player) {
    if (mana(player) > 2) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      setScore(player, "magicpoint", mana(player) - 2);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectiles.projectile_energy_ball, 0.9, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});
