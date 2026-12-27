import * as projectiles from "../../entities/projectiles.mts";
import { triggerRing } from "../magic/rings.mts";
import { item } from "@dec-development/rimeweave/item";
import { darts } from "../../creative.mts";

export const item_amethyst_dart = item("amethyst_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "missile",
  name: "紫水晶手里剑",
  texture: "textures/items/amethyst_dart",
  maxStackSize: 64,
  cooldown: 4,
  projectile: projectiles.projectile_amethyst_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_copper_dart = item("copper_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "missile",
  name: "铜手里剑",
  texture: "textures/items/copper_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectiles.projectile_copper_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_coral_dart = item("coral_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "missile",
  name: "珊瑚手里剑",
  texture: "textures/items/coral_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectiles.projectile_coral_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_diamond_dart = item("diamond_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "missile",
  name: "钻石手里剑",
  texture: "textures/items/diamond_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectiles.projectile_diamond_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_emerald_dart = item("emerald_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "missile",
  name: "绿宝石手里剑",
  texture: "textures/items/emerald_dart",
  maxStackSize: 64,
  cooldown: 4,
  projectile: projectiles.projectile_emerald_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_everlasting_winter_dart = item("everlasting_winter_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "missile",
  name: "永冬手里剑",
  texture: "textures/items/everlasting_winter_dart",
  maxStackSize: 64,
  cooldown: 20,
  projectile: projectiles.projectile_everlasting_winter_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_frozen_dart = item("frozen_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "missile",
  name: "霜冻手里剑",
  texture: "textures/items/frozen_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectiles.projectile_frozen_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_gold_dart = item("gold_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "missile",
  name: "金手里剑",
  texture: "textures/items/gold_dart",
  maxStackSize: 64,
  cooldown: 6,
  projectile: projectiles.projectile_gold_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_iron_dart = item("iron_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "dart",
  name: "铁手里剑",
  texture: "textures/items/iron_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectiles.projectile_iron_dart,
  throwable: {},
});

export const item_lava_dart = item("lava_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "missile",
  name: "炙热手里剑",
  texture: "textures/items/lava_dart",
  maxStackSize: 64,
  cooldown: 12,
  projectile: projectiles.projectile_lava_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_netherite_dart = item("netherite_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "dart",
  name: "下界合金手里剑",
  texture: "textures/items/netherite_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectiles.projectile_netherite_dart,
  throwable: {},
});

export const item_poison_dart = item("poison_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "missile",
  name: "剧毒手里剑",
  texture: "textures/items/poison_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectiles.projectile_poison_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_steel_dart = item("steel_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "missile",
  name: "钢手里剑",
  texture: "textures/items/steel_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectiles.projectile_steel_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_stone_dart = item("stone_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "missile",
  name: "石手里剑",
  texture: "textures/items/stone_dart",
  maxStackSize: 64,
  cooldown: 12,
  projectile: projectiles.projectile_stone_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_stream_dart = item("stream_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "dart" },
  cooldownCategory: "missile",
  name: "涌动手里剑",
  texture: "textures/items/stream_dart",
  maxStackSize: 64,
  cooldown: 22,
  projectile: projectiles.projectile_stream_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_wood_dart = item("wood_dart", {
  creative: darts,
  weaponClass: { family: "thrown", style: "darts" },
  fuelTicks: 200,
  cooldownCategory: "missile",
  name: "木手里剑",
  texture: "textures/items/wood_dart",
  maxStackSize: 64,
  cooldown: 12,
  projectile: projectiles.projectile_wood_dart,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});
