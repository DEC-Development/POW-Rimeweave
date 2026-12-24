import {
  projectile_amethyst_dart,
  projectile_copper_dart,
  projectile_coral_dart,
  projectile_diamond_dart,
  projectile_emerald_dart,
  projectile_everlasting_winter_dart,
  projectile_frozen_dart,
  projectile_gold_dart,
  projectile_iron_dart,
  projectile_lava_dart,
  projectile_netherite_dart,
  projectile_poison_dart,
  projectile_steel_dart,
  projectile_stone_dart,
  projectile_stream_dart,
  projectile_wood_dart,
} from "../../content.mts";
import { triggerRing } from "../magic/rings.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { darts } from "../../creative.mts";

// ex_items/amethyst_dart.json
export const item_amethyst_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "amethyst_dart",
  cooldownCategory: "missile",
  displayName: "紫水晶手里剑",
  texture: "textures/items/amethyst_dart",
  maxStackSize: 64,
  cooldown: 4,
  projectile: projectile_amethyst_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/copper_dart.json
export const item_copper_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "copper_dart",
  cooldownCategory: "missile",
  displayName: "铜手里剑",
  texture: "textures/items/copper_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectile_copper_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/coral_dart.json
export const item_coral_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "coral_dart",
  cooldownCategory: "missile",
  displayName: "珊瑚手里剑",
  texture: "textures/items/coral_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectile_coral_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/diamond_dart.json
export const item_diamond_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "diamond_dart",
  cooldownCategory: "missile",
  displayName: "钻石手里剑",
  texture: "textures/items/diamond_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectile_diamond_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/emerald_dart.json
export const item_emerald_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "emerald_dart",
  cooldownCategory: "missile",
  displayName: "绿宝石手里剑",
  texture: "textures/items/emerald_dart",
  maxStackSize: 64,
  cooldown: 4,
  projectile: projectile_emerald_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/everlasting_winter_dart.json
export const item_everlasting_winter_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "everlasting_winter_dart",
  cooldownCategory: "missile",
  displayName: "永冬手里剑",
  texture: "textures/items/everlasting_winter_dart",
  maxStackSize: 64,
  cooldown: 20,
  projectile: projectile_everlasting_winter_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/frozen_dart.json
export const item_frozen_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "frozen_dart",
  cooldownCategory: "missile",
  displayName: "霜冻手里剑",
  texture: "textures/items/frozen_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectile_frozen_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/gold_dart.json
export const item_gold_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "gold_dart",
  cooldownCategory: "missile",
  displayName: "金手里剑",
  texture: "textures/items/gold_dart",
  maxStackSize: 64,
  cooldown: 6,
  projectile: projectile_gold_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/iron_dart.json
export const item_iron_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "iron_dart",
  cooldownCategory: "dart",
  displayName: "铁手里剑",
  texture: "textures/items/iron_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectile_iron_dart,
  throwable: {},
});

// ex_items/lava_dart.json
export const item_lava_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "lava_dart",
  cooldownCategory: "missile",
  displayName: "炙热手里剑",
  texture: "textures/items/lava_dart",
  maxStackSize: 64,
  cooldown: 12,
  projectile: projectile_lava_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/netherite_dart.json
export const item_netherite_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "netherite_dart",
  cooldownCategory: "dart",
  displayName: "下界合金手里剑",
  texture: "textures/items/netherite_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectile_netherite_dart,
  throwable: {},
});

// ex_items/poison_dart.json
export const item_poison_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "poison_dart",
  cooldownCategory: "missile",
  displayName: "剧毒手里剑",
  texture: "textures/items/poison_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectile_poison_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/steel_dart.json
export const item_steel_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "steel_dart",
  cooldownCategory: "missile",
  displayName: "钢手里剑",
  texture: "textures/items/steel_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectile_steel_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/stone_dart.json
export const item_stone_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "stone_dart",
  cooldownCategory: "missile",
  displayName: "石手里剑",
  texture: "textures/items/stone_dart",
  maxStackSize: 64,
  cooldown: 12,
  projectile: projectile_stone_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/stream_dart.json
export const item_stream_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  id: "stream_dart",
  cooldownCategory: "missile",
  displayName: "涌动手里剑",
  texture: "textures/items/stream_dart",
  maxStackSize: 64,
  cooldown: 22,
  projectile: projectile_stream_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/wood_dart.json
export const item_wood_dart = defineItem({
  creative: darts,
  weaponClass: { family: "thrown", style: "darts" },
  id: "wood_dart",
  fuelTicks: 200,
  cooldownCategory: "missile",
  displayName: "木手里剑",
  texture: "textures/items/wood_dart",
  maxStackSize: 64,
  cooldown: 12,
  projectile: projectile_wood_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});
