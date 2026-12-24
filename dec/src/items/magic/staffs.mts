import { item_ghost_ingot, item_ice_brick, item_ice_ingot, item_lava_ingot } from "../supplies/ingots.mts";
import { item_emerald_nugget, item_ice_nugget } from "../supplies/nuggets.mts";
import { block_ash } from "../../blocks/construction.mts";
import { item_ghost_essence, item_stream_stone } from "../supplies/decorations.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import {
  entity_angry_chicken,
  entity_elf_of_dust,
  entity_fire_storm,
  entity_friendly_little_soul,
  entity_friendly_spider,
  entity_little_bat,
  entity_son_of_chaos,
  entity_son_of_nature,
  projectile_amethyst_energy_ball,
  projectile_amethyst_energy_ray,
  projectile_blizzard_energy,
  projectile_concentrated_soul_bullet,
  projectile_deep_energy,
  projectile_energy_ball,
  projectile_energy_ray,
  projectile_frozen_ray,
  projectile_golden_energy_ball,
  projectile_growing_energy_ray,
  projectile_jellyfish_by_jellyfish_staff,
  projectile_lapis_bullet,
  projectile_nightmare_ray,
  projectile_pure_energy_ball,
  projectile_radiate_cloud,
  projectile_storm_fuse,
  projectile_stream_energy_ball,
  projectile_sun_energy,
  projectile_thunder_ball,
  projectile_winter_energy,
} from "../../content.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { vec } from "@dec-development/rimeweave/runtime";
import { mana, combo, setScore, sound, particle } from "../../player.mts";
import { ahead } from "../../combat.mts";
import { shoot } from "../../ranged.mts";
import { staffs } from "../../creative.mts";
import * as gestures from "../../gestures.mts";

// ex_items/amethyst_ray_staff.json
export const item_amethyst_ray_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 20 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "amethyst_ray_staff",
  cooldownCategory: "staff",
  displayName: "紫水晶射线杖",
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
      shoot(player, projectile_amethyst_energy_ray, 1.4, 1.6);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/bat_staff.json
export const item_bat_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 10 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "bat_staff",
  cooldownCategory: "staff",
  displayName: "蝙蝠杖",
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
        "dec:summon_staff_spawn",
      );
      setScore(player, "magicpoint", mana(player) - 4);
      player.playAnimation(gestures.staff_use);
      shoot(player, entity_little_bat, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/blaze_staff.json
export const item_blaze_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 15 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "blaze_staff",
  cooldownCategory: "staff",
  displayName: "烈焰法杖",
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
        "dec:summon_staff_spawn",
      );
      setScore(player, "magicpoint", mana(player) - 6);
      player.playAnimation(gestures.staff_use);
      shoot(player, entity_fire_storm, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/blizzard_staff.json
export const item_blizzard_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 24 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "blizzard_staff",
  cooldownCategory: "staff",
  displayName: "暴风雪法杖",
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
      shoot(player, projectile_blizzard_energy, 0.05, 30, 7);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/chaos_staff.json
export const item_chaos_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 5 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "chaos_staff",
  cooldownCategory: "staff",
  displayName: "混沌召唤杖",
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
        "dec:summon_staff_spawn",
      );
      setScore(player, "magicpoint", mana(player) - 10);
      player.playAnimation(gestures.staff_use);
      shoot(player, entity_son_of_chaos, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/chicken_staff.json
export const item_chicken_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 5 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "chicken_staff",
  cooldownCategory: "staff",
  displayName: "小鸡法杖",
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
        "dec:summon_staff_spawn",
      );
      setScore(player, "magicpoint", mana(player) - 3);
      player.playAnimation(gestures.staff_use);
      shoot(player, entity_angry_chicken, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/deep_staff.json
export const item_deep_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 17 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "deep_staff",
  cooldownCategory: "staff",
  displayName: "深渊之魔",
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
      shoot(player, projectile_deep_energy, 1.9, 10);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/diamond_staff.json
export const item_diamond_staff = defineItem({
  creative: staffs,
  tags: ["use_skill_count"],
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "diamond_staff",
  displayName: "钻石法杖",
  texture: "textures/items/diamond_staff",
  maxStackSize: 1,
  durability: 1671,
  handEquipped: true,
  onUse(self, player) {
    if (mana(player) < 3) {
      setScore(player, "skill_count", 0);
    }
    if (mana(player) >= 3) {
      if (combo(player) < 6) {
        setScore(player, "skill_count", combo(player) + 1);
        if (player.gameMode !== "creative") self.damage(1);
      }
      if (combo(player) >= 5) {
        sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
        player.playAnimation(gestures.staff_use);
        setScore(player, "magicpoint", mana(player) - 3);
        shoot(player, projectile_stream_energy_ball, 1.45, 1.3);
        if (player.gameMode !== "creative") self.damage(1);
      }
      if (combo(player) >= 6) {
        setScore(player, "skill_count", 0);
      }
    }
  },
});

// ex_items/dust_staff.json
export const item_dust_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "summon", style: "summon_staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 19 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "dust_staff",
  cooldownCategory: "staff",
  displayName: "尘埃召唤杖",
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
        "dec:summon_staff_spawn",
      );
      setScore(player, "magicpoint", mana(player) - 6);
      player.playAnimation(gestures.staff_use);
      shoot(player, entity_elf_of_dust, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/emerald_staff.json
export const item_emerald_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 27 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "emerald_staff",
  cooldownCategory: "staff",
  displayName: "绿宝石法杖",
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
      shoot(player, projectile_pure_energy_ball, 1.7, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/energy_ray_staff.json
export const item_energy_ray_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 14 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "energy_ray_staff",
  cooldownCategory: "staff",
  displayName: "能量射线杖",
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
      shoot(player, projectile_energy_ray, 1.4, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/everlasting_winter_staff.json
export const item_everlasting_winter_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 27 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "everlasting_winter_staff",
  cooldownCategory: "staff",
  displayName: "永冬法杖",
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
      shoot(player, projectile_winter_energy, 1.6, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/frozen_ray_staff.json
export const item_frozen_ray_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 15 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "frozen_ray_staff",
  cooldownCategory: "staff",
  displayName: "冰能量射线杖",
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
      shoot(player, projectile_frozen_ray, 0.3, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/frozen_staff.json
export const item_frozen_staff = defineItem({
  creative: staffs,
  tags: ["use_skill_count"],
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "frozen_staff",
  displayName: "冰法杖",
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

// ex_items/ghost_summoner.json
export const item_ghost_summoner = defineItem({
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 27 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "ghost_summoner",
  cooldownCategory: "staff",
  displayName: "唤魂者",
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
        "dec:summon_staff_spawn",
      );
      setScore(player, "magicpoint", mana(player) - 10);
      shoot(player, entity_friendly_little_soul, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/giant_ivy.json
export const item_giant_ivy = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 25 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "giant_ivy",
  cooldownCategory: "staff",
  displayName: "巨藤",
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
      shoot(player, projectile_growing_energy_ray, 0.6, 4.3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/god_of_sun.json
export const item_god_of_sun = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 24 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "god_of_sun",
  cooldownCategory: "staff",
  displayName: "太阳神",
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
      shoot(player, projectile_sun_energy, 1, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/golden_staff.json
export const item_golden_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 35 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "golden_staff",
  cooldownCategory: "staff",
  displayName: "黄金法杖",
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
      shoot(player, projectile_golden_energy_ball, 1.3, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/iron_staff.json
export const item_iron_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 17 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "iron_staff",
  cooldownCategory: "staff",
  displayName: "铁法杖",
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
      shoot(player, projectile_amethyst_energy_ball, 1.2, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/jellyfish_staff.json
export const item_jellyfish_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 32 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "jellyfish_staff",
  cooldownCategory: "staff",
  displayName: "水母杖",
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
      shoot(player, projectile_jellyfish_by_jellyfish_staff, 0.6, 20);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/lapis_staff.json
export const item_lapis_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 40 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "lapis_staff",
  cooldownCategory: "staff",
  displayName: "青金石法杖",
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
      shoot(player, projectile_lapis_bullet, 0.3, 1.3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/natural_spear.json
export const item_natural_spear = defineItem({
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 15 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "natural_spear",
  fuelTicks: 300,
  cooldownCategory: "staff",
  displayName: "自然之矛",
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
        "dec:summon_staff_spawn",
      );
      setScore(player, "magicpoint", mana(player) - 9);
      player.playAnimation(gestures.staff_use);
      shoot(player, entity_son_of_nature, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/nightmare.json
export const item_nightmare = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 27 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "nightmare",
  cooldownCategory: "staff",
  displayName: "夜魔",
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
      shoot(player, projectile_nightmare_ray, 0.7, 1.3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/radiate_spreader.json
export const item_radiate_spreader = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 11 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "radiate_spreader",
  cooldownCategory: "staff",
  displayName: "堕落之神",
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
      shoot(player, projectile_radiate_cloud, 0.4, 2, 3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/soul_staff.json
export const item_soul_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 14 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "soul_staff",
  cooldownCategory: "staff",
  displayName: "灵魂之息",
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
      shoot(player, projectile_concentrated_soul_bullet, 0.9, 1.3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/spider_staff.json
export const item_spider_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 5 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "spider_staff",
  cooldownCategory: "staff",
  displayName: "蜘蛛法杖",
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
        "dec:summon_staff_spawn",
      );
      setScore(player, "magicpoint", mana(player) - 1);
      player.playAnimation(gestures.staff_use);
      shoot(player, entity_friendly_spider, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/storm_staff.json
export const item_storm_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 24 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "storm_staff",
  cooldownCategory: "staff",
  displayName: "暴风",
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
      shoot(player, projectile_storm_fuse, 3, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/thunder_staff.json
export const item_thunder_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 1 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "thunder_staff",
  cooldownCategory: "staff",
  displayName: "雷云之杖",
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
      shoot(player, projectile_thunder_ball, 1.2, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/wooden_staff.json
export const item_wooden_staff = defineItem({
  creative: staffs,
  weaponClass: { family: "magic", style: "staff" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 15 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "wooden_staff",
  fuelTicks: 200,
  cooldownCategory: "staff",
  displayName: "木法杖",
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
      shoot(player, projectile_energy_ball, 0.9, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});
