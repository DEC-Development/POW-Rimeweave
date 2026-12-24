import { defineItem } from "@dec-development/rimeweave/item";
import { vec } from "@dec-development/rimeweave/runtime";
import { mana, combo, setScore, sound, particle } from "../../player.mts";
import { ahead } from "../../combat.mts";
import { shoot } from "../../ranged.mts";
import { magic_books } from "../../creative.mts";
import * as gestures from "../../gestures.mts";

// ex_items/flare_magic_book.json
defineItem({
  creative: magic_books,
  tags: ["use_skill_count","comp:equipment_type:magic_weapon_:magic_book:_"],
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 20 },
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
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
      { items: ["dec:star_debris"], fraction: 0.6 },
    ],
    items: ["dec:star_debris"],
  },
  onUse(self, player) {
    if (mana(player) > 6 && combo(player) > 4) {
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, 0.5, 0)),
        "dec:fire_powering_particle",
      );
      sound(player.dimension, player.position, "fire.fire");
      sound(player.dimension, player.position, "mob.blaze.shoot");
      setScore(player, "magicpoint", mana(player) - 6);
      player.playAnimation(gestures.staff_use);
      shoot(player, "dec:spots_by_book", 1.5, 1.3);
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (combo(player) >= 10) {
      setScore(player, "skill_count", 0);
    }
    if (combo(player) <= 12) {
      setScore(player, "skill_count", combo(player) + 1);
      const roll1 = Math.random() * 16;
      if (roll1 < 4) {
        shoot(player, "dec:spots_overflow", 0.7, 30);
      }
      if (roll1 >= 4 && roll1 < 6) {
        shoot(player, "dec:spots_overflow", 0.7, 30);
        shoot(player, "dec:spots_overflow", 0.7, 30, 1, 10);
      }
      if (roll1 >= 6 && roll1 < 7) {
        shoot(player, "dec:spots_overflow", 0.7, 30);
        shoot(player, "dec:spots_overflow", 0.7, 30, 1, 10);
        shoot(player, "dec:spots_overflow", 0.7, 30, 1, 20);
      }
    }
    if (combo(player) === 2 || combo(player) === 4) {
      sound(player.dimension, player.position, "fire.fire");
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
defineItem({
  creative: magic_books,
  stackedByData: false,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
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
      { items: ["dec:lapis_nugget"], fraction: 0.03 },
      { items: ["dec:magic_powder"], fraction: 0.4 },
    ],
    items: ["minecraft:lapis_lazuli", "dec:lapis_nugget", "dec:magic_powder"],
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
defineItem({
  creative: magic_books,
  tags: ["comp:equipment_type:magic_weapon_:magic_book:_"],
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 5 },
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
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
      { items: ["dec:ice_brick"], fraction: 0.05 },
      { items: ["dec:ice_nugget"], fraction: 0.1 },
      { items: ["dec:ice_ingot"], fraction: 0.6 },
    ],
    items: ["dec:ice_brick", "dec:ice_nugget", "dec:ice_ingot"],
  },
  onUse(self, player) {
    if (mana(player) > 2) {
      sound(player.dimension, player.position, "dig.snow");
      setScore(player, "magicpoint", mana(player) - 2);
      player.playAnimation(gestures.staff_use);
      shoot(player, "dec:frozen_energy_ball", 0.8, 6);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/wave_magic_book.json
defineItem({
  creative: magic_books,
  tags: ["comp:equipment_type:magic_weapon_:magic_book:_"],
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 18 },
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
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
      { items: ["dec:stream_stone"], fraction: 0.3 },
    ],
    items: ["dec:stream_stone"],
  },
  onUse(self, player) {
    if (mana(player) > 9) {
      sound(player.dimension, player.position, "conduit.activate");
      setScore(player, "magicpoint", mana(player) - 9);
      player.playAnimation(gestures.staff_use);
      shoot(player, "dec:wave_energy", 0.6, 2, 3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/wooden_enchant_book.json
defineItem({
  creative: magic_books,
  tags: ["comp:equipment_type:summon_weapon"],
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 33 },
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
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
      sound(player.dimension, player.position, "break.amethyst_block");
      particle(
        player.dimension,
        vec.add(ahead(player, 1.3), vec.of(0, 1.6, 0)),
        "dec:summon_staff_spawn",
      );
      setScore(player, "magicpoint", mana(player) - 5);
      player.playAnimation(gestures.staff_use);
      shoot(player, "dec:ghost_wooden_sword", 1, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});
