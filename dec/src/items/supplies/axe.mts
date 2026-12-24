import * as digging from "../digging.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { vec } from "@dec-development/rimeweave/runtime";
import { combo, setScore, particle } from "../../player.mts";
import { spin } from "../../combat.mts";
import { axe } from "../../creative.mts";
import * as gestures from "../../gestures.mts";

// ex_items/amethyst_axe.json
defineItem({
  creative: axe,
  tags: ["minecraft:is_axe","comp:equipment_type:melee_weapon_:axe:_"],
  enchantable: { slot: "axe", value: 30 },
  bedrockDamage: 4,
  durabilityDamageChance: "default",
  bedrockDigging: digging.axe_12,
  bedrockToolDefaults: false,
  id: "amethyst_axe",
  displayName: "紫水晶斧",
  texture: "textures/items/amethyst_axe",
  maxStackSize: 1,
  durability: 56,
  handEquipped: true,
  tool: {
    kind: "axe",
    tier: "gold",
    miningSpeed: 12,
    enchantability: 30,
  },
  weapon: {
    attackDamage: 5,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:amethyst_shard"], fraction: 0.3 },
      { items: ["minecraft:amethyst_cluster"], fraction: 0.3 },
      { items: ["minecraft:amethyst_block"], fraction: 0.2 },
      { items: ["minecraft:budding_amethyst"], fraction: 0.2 },
    ],
    items: [
      "minecraft:amethyst_shard",
      "minecraft:amethyst_cluster",
      "minecraft:amethyst_block",
      "minecraft:budding_amethyst",
    ],
  },
});

// ex_items/copper_battleaxe.json
defineItem({
  creative: axe,
  tags: ["minecraft:is_axe","comp:equipment_type:melee_weapon_:axe:_"],
  enchantable: { slot: "axe", value: 14 },
  bedrockDamage: 6,
  durabilityDamageChance: "default",
  bedrockDigging: digging.axe_7,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "copper_battleaxe",
  cooldownCategory: "weapon",
  displayName: "黄铜战斧",
  texture: "textures/items/copper_battleaxe",
  maxStackSize: 1,
  durability: 212,
  handEquipped: true,
  cooldown: 160,
  tool: {
    kind: "axe",
    tier: "iron",
    miningSpeed: 7,
    enchantability: 14,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 0,
    onMine: 2,
  },
  repair: {
    rates: [
      { items: ["minecraft:copper_ingot"], fraction: 0.3 },
      { items: ["minecraft:copper_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:copper_ingot", "minecraft:copper_nugget"],
  },
  onUse(self, player) {
    particle(
      player.dimension,
      vec.add(player.position, vec.of(0, 0.5, 0)),
      "dec:copper_battleaxe_ring_particle",
    );
    particle(
      player.dimension,
      vec.add(player.position, vec.of(0, 0.5, 0)),
      "dec:copper_battleaxe_ring_particle",
    );
    particle(
      player.dimension,
      vec.add(player.position, vec.of(0, 0.5, 0)),
      "dec:copper_battleaxe_ring_particle",
    );
    player.playAnimation(gestures.rolling);
    setScore(player, "skill_count", 0);
    spin(player, 6);
  },
  onHitEntity(self, player) {
    if (combo(player) > 4) {
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, 0.5, 0)),
        "dec:copper_battleaxe_ring_particle",
      );
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, 0.5, 0)),
        "dec:copper_battleaxe_ring_particle",
      );
      player.playAnimation(gestures.rolling);
      setScore(player, "skill_count", 0);
      spin(player, 3);
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (combo(player) < 5) {
      setScore(player, "skill_count", combo(player) + 1);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/coral_axe.json
defineItem({
  creative: axe,
  tags: ["minecraft:is_axe","comp:equipment_type:melee_weapon_:axe:_"],
  enchantable: { slot: "axe", value: 16 },
  bedrockDamage: 5,
  durabilityDamageChance: "default",
  bedrockDigging: digging.axe_6,
  bedrockToolDefaults: false,
  id: "coral_axe",
  displayName: "珊瑚斧",
  texture: "textures/items/coral_axe",
  maxStackSize: 1,
  durability: 280,
  handEquipped: true,
  tool: {
    kind: "axe",
    tier: "iron",
    miningSpeed: 6,
    enchantability: 16,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 1,
    onMine: 2,
  },
  repair: {
    rates: [
      { items: ["dec:sharp_coral"], fraction: 1 },
      { items: ["dec:coral_ingot"], fraction: 0.3 },
    ],
    items: ["dec:sharp_coral", "dec:coral_ingot"],
  },
});

// ex_items/emerald_axe.json
defineItem({
  creative: axe,
  tags: ["minecraft:is_axe","comp:equipment_type:melee_weapon_:axe:_"],
  enchantable: { slot: "axe", value: 26 },
  bedrockDamage: 5,
  durabilityDamageChance: "default",
  bedrockDigging: digging.axe_7,
  bedrockToolDefaults: false,
  id: "emerald_axe",
  displayName: "绿宝石斧",
  texture: "textures/items/emerald_axe",
  maxStackSize: 1,
  durability: 648,
  handEquipped: true,
  tool: {
    kind: "axe",
    tier: "gold",
    miningSpeed: 7,
    enchantability: 26,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 1,
    onMine: 2,
  },
  repair: {
    rates: [
      { items: ["minecraft:emerald"], fraction: 0.3 },
      { items: ["dec:emerald_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:emerald", "dec:emerald_nugget"],
  },
});

// ex_items/glass_axe.json
defineItem({
  creative: axe,
  tags: ["minecraft:is_axe","comp:equipment_type:melee_weapon_:axe:_"],
  enchantable: { slot: "axe", value: 30 },
  bedrockDamage: 7,
  durabilityDamageChance: "default",
  bedrockDigging: digging.axe_16,
  bedrockToolDefaults: false,
  id: "glass_axe",
  displayName: "玻璃斧",
  texture: "textures/items/glass_axe",
  maxStackSize: 1,
  durability: 64,
  handEquipped: true,
  tool: {
    kind: "axe",
    tier: "gold",
    miningSpeed: 16,
    enchantability: 30,
  },
  weapon: {
    attackDamage: 8,
  },
  wear: {
    onHit: 1,
    onMine: 2,
  },
  repair: {
    rates: [
      { items: ["minecraft:glass"], fraction: 0.7 },
      { items: ["minecraft:glass_pane"], fraction: 0.5 },
      { items: ["minecraft:stained_glass"], fraction: 0.7 },
      { items: ["minecraft:stained_glass_pane"], fraction: 0.5 },
      { items: ["dec:glass_ingot"], fraction: 1 },
    ],
    items: [
      "minecraft:glass",
      "minecraft:glass_pane",
      "minecraft:white_stained_glass",
      "minecraft:white_stained_glass_pane",
      "dec:glass_ingot",
    ],
  },
});

// ex_items/slime_axe.json
defineItem({
  creative: axe,
  tags: ["minecraft:is_axe","comp:equipment_type:melee_weapon_:axe:_"],
  enchantable: { slot: "axe", value: 50 },
  bedrockDamage: 1,
  durabilityDamageChance: "default",
  bedrockDigging: digging.axe_2,
  bedrockToolDefaults: false,
  id: "slime_axe",
  displayName: "史莱姆斧",
  texture: "textures/items/slime_axe",
  maxStackSize: 1,
  durability: 537,
  handEquipped: true,
  tool: {
    kind: "axe",
    tier: "gold",
    miningSpeed: 2,
    enchantability: 50,
  },
  weapon: {
    attackDamage: 2,
  },
  wear: {
    onHit: 1,
    onMine: 2,
  },
  repair: {
    rates: [
      { items: ["minecraft:slime_ball"], fraction: 0.1 },
      { items: ["minecraft:slime"], fraction: 1 },
    ],
    items: ["minecraft:slime_ball", "minecraft:slime_block"],
  },
});

// ex_items/steel_battleaxe.json
defineItem({
  creative: axe,
  tags: ["minecraft:is_axe","comp:equipment_type:melee_weapon_:axe:_"],
  enchantable: { slot: "axe", value: 15 },
  bedrockDamage: 8,
  durabilityDamageChance: "default",
  bedrockDigging: digging.axe_7,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "steel_battleaxe",
  cooldownCategory: "weapon",
  displayName: "钢战斧",
  texture: "textures/items/steel_battleaxe",
  maxStackSize: 1,
  durability: 452,
  handEquipped: true,
  cooldown: 140,
  tool: {
    kind: "axe",
    tier: "iron",
    miningSpeed: 7,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 9,
  },
  wear: {
    onHit: 0,
    onMine: 2,
  },
  repair: {
    rates: [
      { items: ["dec:steel_ingot"], fraction: 0.3 },
      { items: ["dec:steel_nugget"], fraction: 0.03 },
    ],
    items: ["dec:steel_ingot", "dec:steel_nugget"],
  },
  onUse(self, player) {
    particle(
      player.dimension,
      vec.add(player.position, vec.of(0, 0.5, 0)),
      "dec:steel_battleaxe_ring_particle",
    );
    particle(
      player.dimension,
      vec.add(player.position, vec.of(0, 0.5, 0)),
      "dec:steel_battleaxe_ring_particle",
    );
    particle(
      player.dimension,
      vec.add(player.position, vec.of(0, 0.5, 0)),
      "dec:steel_battleaxe_ring_particle",
    );
    player.playAnimation(gestures.rolling);
    setScore(player, "skill_count", 0);
    spin(player, 8);
  },
  onHitEntity(self, player) {
    if (combo(player) > 3) {
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, 0.5, 0)),
        "dec:steel_battleaxe_ring_particle",
      );
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, 0.5, 0)),
        "dec:steel_battleaxe_ring_particle",
      );
      player.playAnimation(gestures.rolling);
      setScore(player, "skill_count", 0);
      spin(player, 5);
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (combo(player) < 4) {
      setScore(player, "skill_count", combo(player) + 1);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/storm_battleaxe.json
defineItem({
  creative: axe,
  tags: ["minecraft:is_axe","comp:equipment_type:melee_weapon_:axe:_"],
  enchantable: { slot: "axe", value: 10 },
  bedrockDamage: 7,
  durabilityDamageChance: "default",
  bedrockDigging: digging.axe_6,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "storm_battleaxe",
  cooldownCategory: "weapon",
  displayName: "暴风眼",
  texture: "textures/items/storm_battleaxe",
  maxStackSize: 1,
  durability: 487,
  handEquipped: true,
  cooldown: 120,
  tool: {
    kind: "axe",
    tier: "iron",
    miningSpeed: 6,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 8,
  },
  wear: {
    onHit: 0,
    onMine: 2,
  },
  repair: {
    rates: [
      { items: ["dec:stream_stone"], fraction: 0.3 },
    ],
    items: ["dec:stream_stone"],
  },
  onUse(self, player) {
    particle(
      player.dimension,
      vec.add(player.position, vec.of(0, 0.5, 0)),
      "dec:bubble_ring_particle",
    );
    particle(
      player.dimension,
      vec.add(player.position, vec.of(0, 0.5, 0)),
      "dec:bubble_ring_particle",
    );
    particle(
      player.dimension,
      vec.add(player.position, vec.of(0, 0.5, 0)),
      "dec:bubble_ring_particle",
    );
    particle(
      player.dimension,
      vec.add(player.position, vec.of(0, 0.5, 0)),
      "dec:bubble_ring_particle",
    );
    particle(
      player.dimension,
      vec.add(player.position, vec.of(0, 0.5, 0)),
      "dec:bubble_ring_particle",
    );
    particle(
      player.dimension,
      vec.add(player.position, vec.of(0, 0.5, 0)),
      "dec:bubble_ring_particle",
    );
    player.playAnimation(gestures.rolling);
    setScore(player, "skill_count", 0);
    spin(player, 10, true);
  },
  onHitEntity(self, player) {
    if (combo(player) > 2) {
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, 0.5, 0)),
        "dec:bubble_ring_particle",
      );
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, 0.5, 0)),
        "dec:bubble_ring_particle",
      );
      player.playAnimation(gestures.rolling);
      setScore(player, "skill_count", 0);
      spin(player, 4, true);
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (combo(player) < 3) {
      setScore(player, "skill_count", combo(player) + 1);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});
