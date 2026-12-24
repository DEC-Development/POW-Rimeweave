import { item_magic_powder, item_star_debris, item_stream_stone } from "../supplies/decorations.mts";
import { item_ice_nugget, item_lapis_nugget } from "../supplies/nuggets.mts";
import { item_ice_brick, item_ice_ingot } from "../supplies/ingots.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import {
  entity_ghost_wooden_sword,
  projectile_frozen_energy_ball,
  projectile_spots_by_book,
  projectile_spots_overflow,
  projectile_wave_energy,
} from "../../content.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { vec } from "@dec-development/rimeweave/runtime";
import { mana, combo, setScore } from "../../player/stats.mts";
import { sound, particle } from "../../effects.mts";
import { ahead } from "../../combat/melee.mts";
import { shoot } from "../../combat/ranged.mts";
import { magic_books } from "../../creative.mts";
import * as gestures from "../../player/gestures.mts";

// ex_items/flare_magic_book.json
export const item_flare_magic_book = defineItem({
  creative: magic_books,
  tags: ["use_skill_count"],
  weaponClass: { family: "magic", style: "magic_book" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 20 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "flare_magic_book",
  fuelTicks: 400,
  displayName: "耀斑魔法书",
  texture: "textures/items/flare_magic_book",
  maxStackSize: 1,
  durability: 4096,
  handEquipped: false,
  repair: {
    rates: [
      { items: [item_star_debris], fraction: 0.6 },
    ],
    items: [item_star_debris],
  },
  onUse(self, player) {
    if (mana(player) > 6 && combo(player) > 4) {
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, 0.5, 0)),
        "dec:fire_powering_particle",
      );
      sound(player.dimension, player.position, vanillaSounds["block.fire.ambient"]);
      sound(player.dimension, player.position, vanillaSounds["entity.blaze.shoot"]);
      setScore(player, "magicpoint", mana(player) - 6);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectile_spots_by_book, 1.5, 1.3);
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (combo(player) >= 10) {
      setScore(player, "skill_count", 0);
    }
    if (combo(player) <= 12) {
      setScore(player, "skill_count", combo(player) + 1);
      const roll1 = Math.random() * 16;
      if (roll1 < 4) {
        shoot(player, projectile_spots_overflow, 0.7, 30);
      }
      if (roll1 >= 4 && roll1 < 6) {
        shoot(player, projectile_spots_overflow, 0.7, 30);
        shoot(player, projectile_spots_overflow, 0.7, 30, 1, 10);
      }
      if (roll1 >= 6 && roll1 < 7) {
        shoot(player, projectile_spots_overflow, 0.7, 30);
        shoot(player, projectile_spots_overflow, 0.7, 30, 1, 10);
        shoot(player, projectile_spots_overflow, 0.7, 30, 1, 20);
      }
    }
    if (combo(player) === 2 || combo(player) === 4) {
      sound(player.dimension, player.position, vanillaSounds["block.fire.ambient"]);
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, 0.5, 0)),
        "dec:fire_powering_particle",
      );
      player.playAnimation(gestures.sword_charge);
    }
  },
});

// ex_items/lapis_magic_book.json
export const item_lapis_magic_book = defineItem({
  creative: magic_books,
  stackedByData: false,
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "lapis_magic_book",
  fuelTicks: 200,
  cooldownCategory: "lapis_magic_book",
  displayName: "青金石魔法书",
  texture: "textures/items/lapis_magic_book",
  maxStackSize: 1,
  durability: 156,
  handEquipped: false,
  cooldown: 1,
  repair: {
    rates: [
      { items: ["minecraft:lapis_lazuli"], fraction: 0.3 },
      { items: [item_lapis_nugget], fraction: 0.03 },
      { items: [item_magic_powder], fraction: 0.4 },
    ],
    items: ["minecraft:lapis_lazuli", item_lapis_nugget, item_magic_powder],
  },
  onUse(self, player) {
    if (mana(player) <= 59) {
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, 1, 0)),
        "dec:white_star_particle",
      );
      setScore(player, "magicpoint", mana(player) + 1);
    }
  },
});

// ex_items/snowball_magic_book.json
export const item_snowball_magic_book = defineItem({
  creative: magic_books,
  weaponClass: { family: "magic", style: "magic_book" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 5 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "snowball_magic_book",
  fuelTicks: 200,
  cooldownCategory: "magic_book",
  displayName: "冰冻能量书",
  texture: "textures/items/snowball_magic_book",
  maxStackSize: 1,
  durability: 436,
  handEquipped: false,
  cooldown: 10,
  repair: {
    rates: [
      { items: [item_ice_brick], fraction: 0.05 },
      { items: [item_ice_nugget], fraction: 0.1 },
      { items: [item_ice_ingot], fraction: 0.6 },
    ],
    items: [item_ice_brick, item_ice_nugget, item_ice_ingot],
  },
  onUse(self, player) {
    if (mana(player) > 2) {
      sound(player.dimension, player.position, vanillaSounds["block.snow.break"]);
      setScore(player, "magicpoint", mana(player) - 2);
      player.playAnimation(gestures.staff_use);
      shoot(player, projectile_frozen_energy_ball, 0.8, 6);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/wave_magic_book.json
export const item_wave_magic_book = defineItem({
  creative: magic_books,
  weaponClass: { family: "magic", style: "magic_book" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 18 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "wave_magic_book",
  fuelTicks: 200,
  cooldownCategory: "magic_book",
  displayName: "波涌魔法书",
  texture: "textures/items/wave_magic_book",
  maxStackSize: 1,
  durability: 533,
  handEquipped: false,
  cooldown: 12,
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
      shoot(player, projectile_wave_energy, 0.6, 2, 3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/wooden_enchant_book.json
export const item_wooden_enchant_book = defineItem({
  creative: magic_books,
  weaponClass: { family: "summon" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 33 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "wooden_enchant_book",
  fuelTicks: 200,
  cooldownCategory: "magic_book",
  displayName: "木制附魔书",
  texture: "textures/items/wooden_enchant_book",
  maxStackSize: 1,
  durability: 189,
  handEquipped: false,
  cooldown: 20,
  repair: {
    rates: [
      { items: ["minecraft:planks"], fraction: 0.25 },
    ],
    items: ["minecraft:oak_planks"],
  },
  onUse(self, player) {
    if (mana(player) > 5) {
      sound(player.dimension, player.position, vanillaSounds["block.amethyst_block.break"]);
      particle(
        player.dimension,
        vec.add(ahead(player, 1.3), vec.of(0, 1.6, 0)),
        "dec:summon_staff_spawn",
      );
      setScore(player, "magicpoint", mana(player) - 5);
      player.playAnimation(gestures.staff_use);
      shoot(player, entity_ghost_wooden_sword, 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});
