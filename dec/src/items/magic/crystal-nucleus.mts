import { item_lapis_nugget } from "../supplies/nuggets.mts";
import { item_magic_powder } from "../supplies/decorations.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { vec } from "@dec-development/rimeweave/runtime";
import { mana, setScore } from "../../player/stats.mts";
import { particle } from "../../effects.mts";
import { consume } from "../use.mts";
import { crystal_nucleus } from "../../creative.mts";

// ex_items/crystal_nucleus.json
export const item_crystal_nucleus = defineItem({
  creative: crystal_nucleus,
  stackedByData: false,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
  id: "crystal_nucleus",
  glint: true,
  cooldownCategory: "magic_nucleus",
  displayName: "魔法晶核",
  texture: "textures/items/crystal_nucleus",
  maxStackSize: 64,
  cooldown: 60,
  onUse(self, player) {
    if (mana(player) <= 60) {
      const center = vec.add(player.position, vec.of(0, 1, 0));
      for (let i = 0; i < 5; i++) particle(player.dimension, center, "dec:white_star_particle");
      setScore(player, "magicpoint", mana(player) + 20);
      consume(player, self.typeId);
    }
  },
});

// ex_items/diamond_crystal_nucleus.json
export const item_diamond_crystal_nucleus = defineItem({
  creative: crystal_nucleus,
  stackedByData: false,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
  id: "diamond_crystal_nucleus",
  glint: true,
  cooldownCategory: "magic_nucleus",
  displayName: "钻石晶核",
  texture: "textures/items/diamond_crystal_nucleus",
  maxStackSize: 64,
  cooldown: 60,
  onUse(self, player) {
    if (mana(player) <= 60) {
      const center = vec.add(player.position, vec.of(0, 1, 0));
      for (let i = 0; i < 5; i++) particle(player.dimension, center, "dec:white_star_particle");
      setScore(player, "magicpoint", mana(player) + 30);
      consume(player, self.typeId);
    }
  },
});

// ex_items/ender_crystal_nucleus.json
export const item_ender_crystal_nucleus = defineItem({
  creative: crystal_nucleus,
  stackedByData: false,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
  id: "ender_crystal_nucleus",
  glint: true,
  cooldownCategory: "magic_nucleus",
  displayName: "末影晶核",
  texture: "textures/items/ender_crystal_nucleus",
  maxStackSize: 64,
  cooldown: 60,
  onUse(self, player) {
    if (mana(player) <= 60) {
      const center = vec.add(player.position, vec.of(0, 1, 0));
      for (let i = 0; i < 5; i++) particle(player.dimension, center, "dec:white_star_particle");
      setScore(player, "magicpoint", mana(player) + 40);
      consume(player, self.typeId);
    }
  },
});

// ex_items/final_crystal_nucleus.json
export const item_final_crystal_nucleus = defineItem({
  creative: crystal_nucleus,
  stackedByData: false,
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "final_crystal_nucleus",
  glint: true,
  cooldownCategory: "final_crystal_nucleus",
  displayName: "终极晶核",
  texture: "textures/items/final_crystal_nucleus",
  maxStackSize: 1,
  durability: 2340,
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
    if (mana(player) <= 69) {
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, 1, 0)),
        "dec:white_star_particle",
      );
      setScore(player, "magicpoint", mana(player) + 1);
    }
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/infinite_crystal_nucleus_1.json
export const item_infinite_crystal_nucleus_1 = defineItem({
  creative: crystal_nucleus,
  stackedByData: false,
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "infinite_crystal_nucleus_1",
  glint: true,
  cooldownCategory: "infinite_crystal_nucleus",
  displayName: "无限晶核I",
  texture: "textures/items/infinite_crystal_nucleus_1",
  maxStackSize: 1,
  durability: 942,
  cooldown: 4,
  repair: {
    rates: [
      { items: ["minecraft:lapis_lazuli"], fraction: 0.3 },
      { items: [item_lapis_nugget], fraction: 0.03 },
      { items: [item_magic_powder], fraction: 0.4 },
    ],
    items: ["minecraft:lapis_lazuli", item_lapis_nugget, item_magic_powder],
  },
  onUse(self, player) {
    if (mana(player) <= 39) {
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, 1, 0)),
        "dec:white_star_particle",
      );
      setScore(player, "magicpoint", mana(player) + 1);
    }
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/infinite_crystal_nucleus_2.json
export const item_infinite_crystal_nucleus_2 = defineItem({
  creative: crystal_nucleus,
  stackedByData: false,
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "infinite_crystal_nucleus_2",
  glint: true,
  cooldownCategory: "infinite_crystal_nucleus",
  displayName: "无限晶核II",
  texture: "textures/items/infinite_crystal_nucleus_2",
  maxStackSize: 1,
  durability: 1245,
  cooldown: 3,
  repair: {
    rates: [
      { items: ["minecraft:lapis_lazuli"], fraction: 0.3 },
      { items: [item_lapis_nugget], fraction: 0.03 },
      { items: [item_magic_powder], fraction: 0.4 },
    ],
    items: ["minecraft:lapis_lazuli", item_lapis_nugget, item_magic_powder],
  },
  onUse(self, player) {
    if (mana(player) <= 49) {
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, 1, 0)),
        "dec:white_star_particle",
      );
      setScore(player, "magicpoint", mana(player) + 1);
    }
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/infinite_crystal_nucleus_3.json
export const item_infinite_crystal_nucleus_3 = defineItem({
  creative: crystal_nucleus,
  stackedByData: false,
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "infinite_crystal_nucleus_3",
  glint: true,
  cooldownCategory: "infinite_crystal_nucleus",
  displayName: "无限晶核III",
  texture: "textures/items/infinite_crystal_nucleus_3",
  maxStackSize: 1,
  durability: 1672,
  cooldown: 2,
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
    if (player.gameMode !== "creative") self.damage(1);
  },
});
