import { triggerRing } from "../magic/rings.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { darts } from "../../creative.mts";

// ex_items/amethyst_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "amethyst_dart",
  cooldownCategory: "missile",
  displayName: "紫水晶手里剑",
  texture: "textures/items/amethyst_dart",
  maxStackSize: 64,
  cooldown: 4,
  projectile: "amethyst_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/copper_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "copper_dart",
  cooldownCategory: "missile",
  displayName: "铜手里剑",
  texture: "textures/items/copper_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: "copper_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/coral_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "coral_dart",
  cooldownCategory: "missile",
  displayName: "珊瑚手里剑",
  texture: "textures/items/coral_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: "coral_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/diamond_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "diamond_dart",
  cooldownCategory: "missile",
  displayName: "钻石手里剑",
  texture: "textures/items/diamond_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: "diamond_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/emerald_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "emerald_dart",
  cooldownCategory: "missile",
  displayName: "绿宝石手里剑",
  texture: "textures/items/emerald_dart",
  maxStackSize: 64,
  cooldown: 4,
  projectile: "emerald_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/everlasting_winter_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "everlasting_winter_dart",
  cooldownCategory: "missile",
  displayName: "永冬手里剑",
  texture: "textures/items/everlasting_winter_dart",
  maxStackSize: 64,
  cooldown: 20,
  projectile: "everlasting_winter_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/frozen_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "frozen_dart",
  cooldownCategory: "missile",
  displayName: "霜冻手里剑",
  texture: "textures/items/frozen_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: "frozen_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/gold_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "gold_dart",
  cooldownCategory: "missile",
  displayName: "金手里剑",
  texture: "textures/items/gold_dart",
  maxStackSize: 64,
  cooldown: 6,
  projectile: "gold_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/iron_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "iron_dart",
  cooldownCategory: "dart",
  displayName: "铁手里剑",
  texture: "textures/items/iron_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: "iron_dart",
  throwable: {},
});

// ex_items/lava_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "lava_dart",
  cooldownCategory: "missile",
  displayName: "炙热手里剑",
  texture: "textures/items/lava_dart",
  maxStackSize: 64,
  cooldown: 12,
  projectile: "lava_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/netherite_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "netherite_dart",
  cooldownCategory: "dart",
  displayName: "下界合金手里剑",
  texture: "textures/items/netherite_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: "netherite_dart",
  throwable: {},
});

// ex_items/poison_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "poison_dart",
  cooldownCategory: "missile",
  displayName: "剧毒手里剑",
  texture: "textures/items/poison_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: "poison_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/steel_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "steel_dart",
  cooldownCategory: "missile",
  displayName: "钢手里剑",
  texture: "textures/items/steel_dart",
  maxStackSize: 64,
  cooldown: 10,
  projectile: "steel_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/stone_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "stone_dart",
  cooldownCategory: "missile",
  displayName: "石手里剑",
  texture: "textures/items/stone_dart",
  maxStackSize: 64,
  cooldown: 12,
  projectile: "stone_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/stream_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:dart:_"],
  id: "stream_dart",
  cooldownCategory: "missile",
  displayName: "涌动手里剑",
  texture: "textures/items/stream_dart",
  maxStackSize: 64,
  cooldown: 22,
  projectile: "stream_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/wood_dart.json
defineItem({
  creative: darts,
  tags: ["comp:equipment_type:thrown_weapon_:darts:_"],
  id: "wood_dart",
  fuelTicks: 200,
  cooldownCategory: "missile",
  displayName: "木手里剑",
  texture: "textures/items/wood_dart",
  maxStackSize: 64,
  cooldown: 12,
  projectile: "wood_dart",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});
