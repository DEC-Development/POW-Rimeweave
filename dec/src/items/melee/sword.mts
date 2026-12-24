import * as digging from "../digging.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { world, vec, items, type Player, type Vector3 } from "@dec-development/rimeweave/runtime";
import { mana, combo, setScore, sound, particle, wet } from "../../player.mts";
import { nearby, ahead, bosses } from "../../combat.mts";
import { shoot } from "../../ranged.mts";
import { sword } from "../../creative.mts";
import * as gestures from "../../gestures.mts";

// ex_items/amethyst_sword.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 20 },
  bedrockDamage: 5,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "amethyst_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "紫水晶剑",
  texture: "textures/items/amethyst_sword",
  maxStackSize: 1,
  durability: 66,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "gold",
    miningSpeed: 1.5,
    enchantability: 20,
  },
  weapon: {
    attackDamage: 6,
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

// ex_items/bamboo_yataghan.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  bedrockDamage: 6,
  bedrockMiningSpeed: 1,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.swordNoEfficiency,
  bedrockToolDefaults: false,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  id: "bamboo_yataghan",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  fuelTicks: 100,
  cooldownCategory: "sword",
  displayName: "竹长剑",
  texture: "textures/items/bamboo_yataghan",
  maxStackSize: 1,
  durability: 60,
  handEquipped: true,
  cooldown: 30,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:bamboo"], fraction: 0.6 },
    ],
    items: ["minecraft:bamboo"],
  },
  onUse(self, player) {
    if ((self.durability?.remaining ?? 0) > 7) {
      if (player.gameMode !== "creative") self.damage(7);
      shoot(player, "dec:bamboo_yataghan", 3, 3);
    }
  },
});

// ex_items/blizzard_sword.json
defineItem({
  creative: sword,
  tags: ["comp:movement_addition:0.02","comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 10 },
  bedrockDamage: 11,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.swordNoEfficiency,
  bedrockToolDefaults: false,
  id: "blizzard_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "暴雪之剑",
  texture: "textures/items/blizzard_sword",
  maxStackSize: 1,
  durability: 965,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 12,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:ice_brick"], fraction: 0.05 },
      { items: ["dec:ice_nugget"], fraction: 0.1 },
      { items: ["dec:ice_ingot"], fraction: 0.6 },
    ],
    items: ["dec:ice_brick", "dec:ice_nugget", "dec:ice_ingot"],
  },
});

// ex_items/blue_of_the_sea.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 6,
  bedrockMiningSpeed: 1,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "blue_of_the_sea",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "sword",
  displayName: "海之忧伤",
  texture: "textures/items/blue_of_the_sea",
  maxStackSize: 1,
  durability: 412,
  handEquipped: true,
  cooldown: 14,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:gold_ingot"], fraction: 0.3 },
      { items: ["dec:stream_stone"], fraction: 0.6 },
    ],
    items: ["minecraft:gold_ingot", "dec:stream_stone"],
  },
  onUse(self, player) {
    if (mana(player) > 3) {
      sound(player.dimension, player.position, "conduit.activate");
      setScore(player, "magicpoint", mana(player) - 3);
      player.playAnimation(gestures.staff_use);
      shoot(player, "dec:hard_bubble", 0.9, 12);
      shoot(player, "dec:hard_bubble", 0.3, 12);
      shoot(player, "dec:hard_bubble", 0.18, 12, 2);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/bone_sword.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 10 },
  bedrockDamage: 5,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "bone_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "骨刃",
  texture: "textures/items/bone_sword",
  maxStackSize: 1,
  durability: 128,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 0,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:bone"], fraction: 0.25 },
    ],
    items: ["minecraft:bone"],
  },
  onHitEntity(self, player, { target }) {
    if (player.gameMode !== "creative") self.damage(1);
    world.getEntity(target.id)?.addEffect("minecraft:weakness", { duration: 100, amplifier: 0 });
  },
});

// ex_items/cactus_sword.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 6,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "cactus_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "仙人掌巨剑",
  texture: "textures/items/cactus_sword",
  maxStackSize: 1,
  durability: 23,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:cactus"], fraction: 0.4 },
    ],
    items: ["minecraft:cactus"],
  },
});

// ex_items/candy_cane.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 25 },
  bedrockDamage: 5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockToolDefaults: false,
  id: "candy_cane",
  displayName: "拐棍糖",
  texture: "textures/items/candy_cane",
  maxStackSize: 1,
  durability: 85,
  handEquipped: true,
  food: {
    nutrition: 5,
    saturationModifier: 0.8,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 64,
    animation: "eat",
  },
  tool: {
    kind: "sword",
    tier: "gold",
    enchantability: 25,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:candy"], fraction: 0.3 },
    ],
    items: ["dec:candy"],
  },
  onConsume(self, player) {
    player.addEffect("minecraft:regeneration", { duration: 140, amplifier: 1 });
  },
});

// ex_items/coral_sword.json
defineItem({
  creative: sword,
  tags: ["comp:underwater_movement_addition:0.02","comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 6,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "coral_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "珊瑚剑",
  texture: "textures/items/coral_sword",
  maxStackSize: 1,
  durability: 256,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:sharp_coral"], fraction: 1 },
      { items: ["dec:coral_ingot"], fraction: 0.3 },
    ],
    items: ["dec:sharp_coral", "dec:coral_ingot"],
  },
});

// ex_items/corrupted_sword.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 30 },
  bedrockDamage: 6,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  repair: { items: [] },
  use: { bedrockDurationTicks: 72000, movementModifier: "default" },
  bedrockToolDefaults: false,
  id: "corrupted_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "堕落之剑",
  texture: "textures/items/corrupted_sword",
  maxStackSize: 1,
  durability: 34,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "gold",
    miningSpeed: 1.5,
    enchantability: 30,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
});

// ex_items/cudgel.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 10 },
  bedrockDamage: 5,
  bedrockMiningSpeed: 1,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  repair: { items: [] },
  use: { bedrockDurationTicks: 72000, movementModifier: "default" },
  bedrockToolDefaults: false,
  id: "cudgel",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "木棒",
  texture: "textures/items/cudgel",
  maxStackSize: 1,
  durability: 85,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
});

// ex_items/decrepit_atlantis.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 6,
  bedrockToolDefaults: false,
  id: "decrepit_atlantis",
  displayName: "破旧的亚特兰蒂斯",
  texture: "textures/items/decrepit_atlantis",
  maxStackSize: 1,
  handEquipped: true,
  tool: {
    kind: "sword",
    // 原包没有耐久组件，攻击事件中的磨损不会损坏这把剑。
    unbreakable: true,
    tier: "iron",
    enchantability: 15,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
});

// ex_items/dust_destroyer.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 14,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "dust_destroyer",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "dust_destroyer",
  displayName: "尘灭者",
  texture: "textures/items/dust_destroyer",
  maxStackSize: 1,
  durability: 2045,
  handEquipped: true,
  cooldown: 10,
  tool: {
    kind: "sword",
    tier: "diamond",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 15,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:ash"], fraction: 0.05 },
    ],
    items: ["dec:ash"],
  },
  onUse(self, player) {
    if (mana(player) > 1) {
      setScore(player, "magicpoint", mana(player) - 1);
      if (mana(player) >= 1)
        for (const distance of [5, 3])
          player.dimension.spawnEntity("dec:wither_cloud", ahead(player, distance));
      player.playAnimation(gestures.staff_use);
    }
  },
});

// ex_items/emerald_sword.json
defineItem({
  creative: sword,
  tags: ["comp:movement_addition:0.005","comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 20 },
  bedrockDamage: 6,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "emerald_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "绿宝石剑",
  texture: "textures/items/emerald_sword",
  maxStackSize: 1,
  durability: 326,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "gold",
    miningSpeed: 1.5,
    enchantability: 20,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:emerald"], fraction: 0.3 },
      { items: ["dec:emerald_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:emerald", "dec:emerald_nugget"],
  },
});

// ex_items/everlasting_winter_sword.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 5 },
  bedrockDamage: 8,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.swordNoEfficiency,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "everlasting_winter_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "sword",
  displayName: "永冬长剑",
  texture: "textures/items/everlasting_winter_sword",
  maxStackSize: 1,
  durability: 1712,
  handEquipped: true,
  cooldown: 20,
  tool: {
    kind: "sword",
    tier: "diamond",
    miningSpeed: 1.5,
    enchantability: 5,
  },
  weapon: {
    attackDamage: 9,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:ice_brick"], fraction: 0.05 },
      { items: ["dec:ice_nugget"], fraction: 0.1 },
      { items: ["dec:ice_ingot"], fraction: 0.6 },
    ],
    items: ["dec:ice_brick", "dec:ice_nugget", "dec:ice_ingot"],
  },
  onUse(self, player) {
    if (mana(player) > 1) {
      particle(player.dimension, player.position, "dec:everlasting_winter_seep_particle");
      for (const enemy of nearby(player, 4, 2))
        enemy.addEffect("minecraft:slowness", { duration: 60, amplifier: 1 });
      setScore(player, "magicpoint", mana(player) - 1);
    }
  },
});

// ex_items/fang_mace.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 10 },
  bedrockDamage: 7,
  bedrockMiningSpeed: 1,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  repair: { items: [] },
  use: { bedrockDurationTicks: 72000, movementModifier: "default" },
  bedrockToolDefaults: false,
  id: "fang_mace",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "狼牙棒",
  texture: "textures/items/fang_mace",
  maxStackSize: 1,
  durability: 94,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 8,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
});

// ex_items/ghost_sword.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 12,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "ghost_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "灵魂吸收者",
  texture: "textures/items/ghost_sword",
  maxStackSize: 1,
  durability: 4095,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "diamond",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 13,
  },
  wear: {
    onHit: 0,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:ghost_ingot"], fraction: 0.4 },
      { items: ["dec:ghost_essence"], fraction: 0.3 },
    ],
    items: ["dec:ghost_ingot", "dec:ghost_essence"],
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 6) {
      {
        const victim = world.getEntity(target.id);
        if (victim) {
          particle(player.dimension, victim.position, "dec:ghost_sickle_particle");
        }
      }
      world
        .getEntity(target.id)
        ?.addEffect("minecraft:invisibility", { duration: 60, amplifier: 0 });
      if (player.gameMode !== "creative") self.damage(1);
    } else {
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/gingerbread_sword.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 30 },
  bedrockDamage: 5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockToolDefaults: false,
  id: "gingerbread_sword",
  displayName: "姜饼剑",
  texture: "textures/items/gingerbread_sword",
  maxStackSize: 1,
  durability: 123,
  handEquipped: true,
  food: {
    nutrition: 5,
    saturationModifier: 0.8,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 64,
    animation: "eat",
  },
  tool: {
    kind: "sword",
    tier: "gold",
    enchantability: 30,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:gingerbread_man"], fraction: 0.4 },
    ],
    items: ["dec:gingerbread_man"],
  },
  onConsume(self, player) {
    player.addEffect("minecraft:regeneration", { duration: 200, amplifier: 1 });
  },
});

// ex_items/growth.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 7,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "growth",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "sword",
  displayName: "生长者",
  texture: "textures/items/growth",
  maxStackSize: 1,
  durability: 502,
  handEquipped: true,
  cooldown: 20,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 8,
  },
  wear: {
    onHit: 0,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:dandelion"], fraction: 0.1 },
      { items: ["dec:flower_essence"], fraction: 0.5 },
      { items: ["dec:pure_ingot"], fraction: 0.7 },
    ],
    items: ["dec:dandelion", "dec:flower_essence", "dec:pure_ingot"],
  },
  onUse(self, player) {
    if (mana(player) > 5) {
      sound(player.dimension, player.position, "break.amethyst_block");
      setScore(player, "magicpoint", mana(player) - 5);
      shoot(player, "dec:growing_energy_ray", 0.42, 4.3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
  onHitEntity(self, player) {
    if (mana(player) > 4) {
      sound(player.dimension, player.position, "break.amethyst_block");
      setScore(player, "magicpoint", mana(player) - 4);
      player.playAnimation(gestures.staff_use);
      shoot(player, "dec:growing_energy_ray", 0.12, 4.3);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/hard_lollipop.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  bedrockDamage: 6,
  durabilityDamageChance: "default",
  bedrockToolDefaults: false,
  id: "hard_lollipop",
  displayName: "硬化棒棒糖",
  texture: "textures/items/hard_lollipop",
  maxStackSize: 1,
  durability: 256,
  handEquipped: true,
  food: {
    nutrition: 14,
    saturationModifier: 0.8,
    alwaysEdible: false,
    convertsTo: "minecraft:stick",
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 80,
    animation: "eat",
  },
  tool: {
    kind: "sword",
    tier: "iron",
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:candy"], fraction: 0.3 },
    ],
    items: ["dec:candy"],
  },
});

// ex_items/ice_sword.json
defineItem({
  creative: sword,
  tags: ["comp:movement_addition:0.01","comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 10 },
  bedrockDamage: 9,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.swordNoEfficiency,
  bedrockToolDefaults: false,
  id: "ice_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "冰棱",
  texture: "textures/items/ice_sword",
  maxStackSize: 1,
  durability: 436,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 10,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:ice_brick"], fraction: 0.05 },
      { items: ["dec:ice_nugget"], fraction: 0.1 },
      { items: ["dec:ice_ingot"], fraction: 0.6 },
    ],
    items: ["dec:ice_brick", "dec:ice_nugget", "dec:ice_ingot"],
  },
});

// ex_items/lapis_sword.json
defineItem({
  creative: sword,
  tags: ["comp:movement_addition:0.005","comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 30 },
  bedrockDamage: 5,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "lapis_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "青金石剑",
  texture: "textures/items/lapis_sword",
  maxStackSize: 1,
  durability: 125,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "gold",
    miningSpeed: 1.5,
    enchantability: 30,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:lapis_lazuli"], fraction: 0.3 },
      { items: ["dec:lapis_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:lapis_lazuli", "dec:lapis_nugget"],
  },
});

// ex_items/lava_sword.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 10 },
  bedrockDamage: 9,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "lava_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "岩浆之剑",
  texture: "textures/items/lava_sword",
  maxStackSize: 1,
  durability: 1024,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 10,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:lava_ingot"], fraction: 0.4 },
      { items: ["dec:lava_nugget"], fraction: 0.04 },
      { items: ["minecraft:lava_bucket"], fraction: 0.03 },
    ],
    items: ["dec:lava_ingot", "dec:lava_nugget", "minecraft:lava_bucket"],
  },
});

// ex_items/lollipop.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  bedrockDamage: 4,
  durabilityDamageChance: "default",
  bedrockToolDefaults: false,
  id: "lollipop",
  displayName: "棒棒糖",
  texture: "textures/items/lollipop",
  maxStackSize: 1,
  durability: 64,
  handEquipped: true,
  food: {
    nutrition: 8,
    saturationModifier: 0.8,
    alwaysEdible: false,
    convertsTo: "minecraft:stick",
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 40,
    animation: "eat",
  },
  tool: {
    kind: "sword",
    tier: "iron",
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
      { items: ["dec:candy"], fraction: 0.3 },
    ],
    items: ["dec:candy"],
  },
});

// ex_items/long_bread.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 3,
  durabilityDamageChance: "default",
  bedrockToolDefaults: false,
  id: "long_bread",
  displayName: "长面包",
  texture: "textures/items/long_bread",
  maxStackSize: 1,
  durability: 64,
  handEquipped: true,
  food: {
    nutrition: 17,
    saturationModifier: 0.8,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 40,
    animation: "eat",
  },
  tool: {
    kind: "sword",
    tier: "iron",
    enchantability: 15,
  },
  weapon: {
    attackDamage: 4,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:bread"], fraction: 0.4 },
    ],
    items: ["minecraft:bread"],
  },
});

// ex_items/night_sword.json
defineItem({
  creative: sword,
  tags: ["comp:movement_addition:0.01","comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 14,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "night_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "sword",
  displayName: "夜之刃",
  texture: "textures/items/night_sword",
  maxStackSize: 1,
  durability: 4320,
  handEquipped: true,
  cooldown: 40,
  tool: {
    kind: "sword",
    tier: "diamond",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 15,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:dark_debris"], fraction: 0.4 },
    ],
    items: ["dec:dark_debris"],
  },
  onUse(self, player) {
    const time = (player.dimension.getTimeOfDay?.() ?? 0) / 24000;
    if (mana(player) > 25 && time > 0.25 && time < 0.75) {
      sound(player.dimension, player.position, "break.amethyst_block");
      player.playAnimation(gestures.brandish);
      setScore(player, "magicpoint", mana(player) - 25);
      shoot(player, "dec:nightmare_spore", 3.2, 70, 3);
      shoot(player, "dec:nightmare_spore", 4, 70, 7);
      shoot(player, "dec:nightmare_spore", 4.8, 70, 5);
      if (player.gameMode !== "creative") self.damage(2);
    }
    if (mana(player) > 14 && (time <= 0.25 || time >= 0.75)) {
      sound(player.dimension, player.position, "break.amethyst_block");
      player.playAnimation(gestures.brandish);
      setScore(player, "magicpoint", mana(player) - 14);
      player.addEffect("minecraft:invisibility", { duration: 60, amplifier: 0 });
      shoot(player, "dec:nightmare_spore", 0.4, 70, 3);
      shoot(player, "dec:nightmare_spore", 0.8, 70, 7);
      shoot(player, "dec:nightmare_spore", 1.2, 70, 5);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/radiate_sword.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 10,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "radiate_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "sword",
  displayName: "堕落圣刃",
  texture: "textures/items/radiate_sword",
  maxStackSize: 1,
  durability: 1024,
  handEquipped: true,
  cooldown: 4,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 11,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:uranium"], fraction: 0.1 },
      { items: ["dec:high_concentration_uranium"], fraction: 0.3 },
      { items: ["dec:enriched_uranium"], fraction: 0.3 },
    ],
    items: ["dec:uranium", "dec:high_concentration_uranium", "dec:enriched_uranium"],
  },
  onUse(self, player) {
    if (mana(player) > 2) {
      sound(player.dimension, player.position, "liquid.water");
      setScore(player, "magicpoint", mana(player) - 2);
      shoot(player, "dec:radiate_fog", 0.4, 15);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/scale_sword.json
defineItem({
  creative: sword,
  tags: ["comp:underwater_movement_addition:0.04","comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 8,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "scale_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "sword",
  displayName: "鳞之刃",
  texture: "textures/items/scale_sword",
  maxStackSize: 1,
  durability: 1024,
  handEquipped: true,
  cooldown: 10,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 9,
  },
  wear: {
    onHit: 0,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:coral_ingot"], fraction: 0.2 },
      { items: ["dec:sharp_coral"], fraction: 0.3 },
      { items: ["dec:scale_block"], fraction: 0.7 },
    ],
    items: ["dec:coral_ingot", "dec:sharp_coral", "dec:scale_block"],
  },
  onUse(self, player) {
    if (mana(player) > 6 && wet(player)) {
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      player.playAnimation(gestures.sword_charge);
      player.addEffect("minecraft:conduit_power", { duration: 200, amplifier: 0 });
      for (const enemy of nearby(player, 3)) {
        enemy.addEffect("minecraft:poison", { duration: 140, amplifier: 0 });
        enemy.damage(12, { source: player, damageType: "minecraft:drown" });
      }
      sound(player.dimension, player.position, "conduit.activate");
      setScore(player, "magicpoint", mana(player) - 6);
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (mana(player) > 10 && !wet(player)) {
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      player.playAnimation(gestures.sword_charge);
      for (const enemy of nearby(player, 3)) {
        enemy.addEffect("minecraft:poison", { duration: 60, amplifier: 0 });
        enemy.damage(8, { source: player, damageType: "minecraft:drown" });
      }
      sound(player.dimension, player.position, "conduit.activate");
      setScore(player, "magicpoint", mana(player) - 10);
      if (player.gameMode !== "creative") self.damage(2);
    }
  },
  onHitEntity(self, player, { target }) {
    if (wet(player)) {
      if (Math.random() < 1 / 2) {
        {
          const victim = world.getEntity(target.id);
          if (victim) {
            for (const enemy of nearby(player, 3, 0, victim.position))
              enemy.damage(10, { source: player, damageType: "minecraft:drown" });
            particle(player.dimension, victim.position, "dec:bubble_spurt_middle_particle");
          }
        }
        player.addEffect("minecraft:conduit_power", { duration: 200, amplifier: 0 });
      }
    }
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/scimitar.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 6,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 72000, movementModifier: "default" },
  bedrockToolDefaults: false,
  id: "scimitar",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "弯刀",
  texture: "textures/items/scimitar",
  maxStackSize: 1,
  durability: 231,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:iron_ingot"], fraction: 0.3 },
      { items: ["minecraft:iron_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:iron_ingot", "minecraft:iron_nugget"],
  },
});

// ex_items/sharp_coral.json
defineItem({
  creative: sword,
  tags: ["comp:underwater_movement_addition:0.01","comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 4,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "sharp_coral",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "尖锐珊瑚",
  texture: "textures/items/sharp_coral",
  maxStackSize: 1,
  durability: 64,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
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
      { items: ["dec:coral_ingot"], fraction: 0.3 },
    ],
    items: ["dec:coral_ingot"],
  },
});

// ex_items/star_sword.json
defineItem({
  creative: sword,
  tags: ["use_skill_count","comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 10 },
  bedrockDamage: 12,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "star_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "迸发之星",
  texture: "textures/items/star_sword",
  maxStackSize: 1,
  durability: 4096,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "diamond",
    miningSpeed: 1.5,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 13,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:star_debris"], fraction: 0.6 },
    ],
    items: ["dec:star_debris"],
  },
  onUse(self, player) {
    if (mana(player) < 15) {
      setScore(player, "skill_count", 0);
    }
    if (mana(player) >= 15) {
      if (combo(player) < 12) {
        setScore(player, "skill_count", combo(player) + 1);
      }
      if (combo(player) === 4 || combo(player) === 8) {
        particle(
          player.dimension,
          vec.add(player.position, vec.of(0, 0.5, 0)),
          "dec:fire_powering_particle",
        );
        player.playAnimation(gestures.sword_charge);
        sound(player.dimension, player.position, "fire.fire", 0.3);
      }
      if (combo(player) === 12) {
        particle(
          player.dimension,
          vec.add(player.position, vec.of(0, 0.5, 0)),
          "dec:fire_powering_particle",
        );
        player.playAnimation(gestures.sword_use);
        sound(player.dimension, player.position, "fire.fire", 1.4);
        sound(player.dimension, player.position, "mob.blaze.shoot");
        setScore(player, "magicpoint", mana(player) - 15);
        shoot(player, "dec:spots_by_sword", 0.3, 1.7);
        shoot(player, "dec:spots_by_sword", 0.6, 1.7);
        shoot(player, "dec:spots_by_sword", 0.75, 1.7);
        shoot(player, "dec:spots_by_sword", 1.35, 1.7);
        shoot(player, "dec:spots_by_sword", 2.1, 1.7);
        shoot(player, "dec:spots_by_sword", 3, 1.7);
        if (player.gameMode !== "creative") self.damage(1);
      }
      if (combo(player) >= 12) {
        setScore(player, "skill_count", 0);
      }
    }
  },
});

// ex_items/steel_sword.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 7,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "steel_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "钢剑",
  texture: "textures/items/steel_sword",
  maxStackSize: 1,
  durability: 851,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 8,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:steel_ingot"], fraction: 0.3 },
      { items: ["dec:steel_nugget"], fraction: 0.03 },
    ],
    items: ["dec:steel_ingot", "dec:steel_nugget"],
  },
});

// ex_items/storm_giant_sword.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 6,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 600000, movementModifier: "default" },
  bedrockToolDefaults: false,
  id: "storm_giant_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "sword",
  displayName: "风暴巨剑",
  texture: "textures/items/storm_giant_sword",
  maxStackSize: 1,
  durability: 533,
  handEquipped: true,
  cooldown: 40,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:stream_stone"], fraction: 0.3 },
    ],
    items: ["dec:stream_stone"],
  },
  onUse(self, player) {
    if (mana(player) > 3) {
      sound(player.dimension, player.position, "break.amethyst_block");
      setScore(player, "magicpoint", mana(player) - 3);
      player.playAnimation(gestures.staff_use);
      shoot(player, "dec:storm_energy_a", 0.08, 0);
      shoot(player, "dec:storm_energy_b", 0.1, 0);
      shoot(player, "dec:storm_energy", 0.2, 0);
      shoot(player, "dec:storm_energy_d", 0.3, 0);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/sword_fish.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  bedrockDamage: 6,
  durabilityDamageChance: "default",
  repair: { items: [] },
  bedrockToolDefaults: false,
  id: "sword_fish",
  displayName: "剑鱼",
  texture: "textures/items/sword_fish",
  maxStackSize: 1,
  durability: 256,
  handEquipped: true,
  food: {
    nutrition: 6,
    saturationModifier: 0.8,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 64,
    animation: "eat",
  },
  tool: {
    kind: "sword",
    tier: "iron",
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  onConsume(self, player) {
    player.addEffect("minecraft:strength", { duration: 3000, amplifier: 1 });
  },
});

// ex_items/sword_of_deep.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 13,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "sword_of_deep",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "sword",
  displayName: "黑域",
  texture: "textures/items/sword_of_deep",
  maxStackSize: 1,
  durability: 1023,
  handEquipped: true,
  cooldown: 40,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 14,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:wither_rose"], fraction: 0.25 },
      { items: ["dec:wither_substance"], fraction: 0.4 },
    ],
    items: ["minecraft:wither_rose", "dec:wither_substance"],
  },
  onUse(self, player) {
    if (mana(player) > 4) {
      particle(player.dimension, player.position, "dec:deep_range_particle");
      for (const enemy of nearby(player, 4, 0, player.position))
        enemy.addEffect("minecraft:wither", { duration: 200, amplifier: 1 });
      setScore(player, "magicpoint", mana(player) - 4);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/sword_of_guard.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 6,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "sword_of_guard",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "sword",
  displayName: "侍卫之灵",
  texture: "textures/items/sword_of_guard",
  maxStackSize: 1,
  durability: 231,
  handEquipped: true,
  cooldown: 20,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:iron_ingot"], fraction: 0.3 },
      { items: ["minecraft:iron_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:iron_ingot", "minecraft:iron_nugget"],
  },
  onUse(self, player) {
    if (mana(player) > 1) {
      setScore(player, "magicpoint", mana(player) - 1);
      player.addEffect("minecraft:resistance", { duration: 100, amplifier: 0 });
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/sword_of_halloween.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 5,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "sword_of_halloween",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "万圣之刃",
  texture: "textures/items/sword_of_halloween",
  maxStackSize: 1,
  durability: 513,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 0,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:iron_ingot"], fraction: 0.3 },
      { items: ["minecraft:iron_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:iron_ingot", "minecraft:iron_nugget"],
  },
  onHitEntity(self, player, { target }) {
    if (Math.random() < 1 / 5) {
      {
        const victim = world.getEntity(target.id);
        if (victim) {
          player.dimension.spawnEntity("dec:pumpkin_bomb", victim.position);
          particle(
            player.dimension,
            vec.add(victim.position, vec.of(0, 0.5, 0)),
            "dec:bat_spurt_particle",
          );
        }
      }
    }
  },
});

// ex_items/the_imperial_sword.json
defineItem({
  creative: sword,
  tags: ["use_skill_count","comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 20 },
  bedrockDamage: 8,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.swordNoEfficiency,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "the_imperial_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "尚方宝剑",
  texture: "textures/items/the_imperial_sword",
  maxStackSize: 1,
  durability: 564,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "gold",
    miningSpeed: 1.5,
    enchantability: 20,
  },
  weapon: {
    attackDamage: 9,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:ice_brick"], fraction: 0.05 },
      { items: ["dec:ice_nugget"], fraction: 0.1 },
      { items: ["dec:ice_ingot"], fraction: 0.6 },
    ],
    items: ["dec:ice_brick", "dec:ice_nugget", "dec:ice_ingot"],
  },
  onUse(self, player) {
    if (mana(player) < 15) {
      setScore(player, "skill_count", 0);
    }
    if (mana(player) >= 15) {
      if (combo(player) < 16) {
        setScore(player, "skill_count", combo(player) + 1);
      }
      if (combo(player) === 8) {
        player.addEffect("minecraft:strength", { duration: 100, amplifier: 1 });
        player.addEffect("minecraft:resistance", { duration: 40, amplifier: 2 });
        for (const enemy of nearby(player, 5, 2, player.position))
          enemy.addEffect("minecraft:slowness", { duration: 20, amplifier: 255 });
        particle(player.dimension, player.position, "dec:frozen_shield_particle");
        setScore(player, "magicpoint", mana(player) - 15);
        player.playAnimation(gestures.sword_use);
        if (player.gameMode !== "creative") self.damage(1);
      }
      if (combo(player) === 16) {
        player.addEffect("minecraft:strength", { duration: 100, amplifier: 2 });
        player.addEffect("minecraft:resistance", { duration: 40, amplifier: 3 });
        for (const enemy of nearby(player, 5, 2, player.position))
          enemy.addEffect("minecraft:slowness", { duration: 40, amplifier: 255 });
        particle(player.dimension, player.position, "dec:frozen_shield_particle");
        particle(player.dimension, player.position, "dec:frozen_shield_particle");
        setScore(player, "magicpoint", mana(player) - 15);
        player.playAnimation(gestures.sword_use);
        if (player.gameMode !== "creative") self.damage(1);
      }
      if (combo(player) >= 16) {
        setScore(player, "skill_count", 0);
      }
    }
  },
});

// ex_items/turtle_sword.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 2 },
  bedrockDamage: 8,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.swordNoEfficiency,
  use: { bedrockDurationTicks: 72000, movementModifier: "default" },
  bedrockToolDefaults: false,
  id: "turtle_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  displayName: "龟刃剑",
  texture: "textures/items/turtle_sword",
  maxStackSize: 1,
  durability: 712,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 2,
  },
  weapon: {
    attackDamage: 9,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:turtle_scute"], fraction: 0.3 },
    ],
    items: ["minecraft:turtle_scute"],
  },
});

// ex_items/village_guardian.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 6,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "village_guardian",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "village_portal",
  displayName: "村庄守卫",
  texture: "textures/items/village_guardian",
  maxStackSize: 1,
  durability: 513,
  handEquipped: true,
  cooldown: 1200,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 0,
    onMine: 0,
  },
  repair: {
    rates: [
      { items: ["minecraft:emerald"], fraction: 0.09 },
      { items: ["minecraft:iron_ingot"], fraction: 0.01 },
      { items: ["minecraft:iron_nugget"], fraction: 0.001 },
    ],
    items: ["minecraft:emerald", "minecraft:iron_ingot", "minecraft:iron_nugget"],
  },
  onUse(self, player) {
    if ((self.durability?.remaining ?? 0) > 100 && mana(player) > 19) {
      if (player.gameMode !== "creative") self.damage(70);
      if (
        player.dimension
          .getEntities({ location: player.position, radius: 64 })
          .some((e) => bosses.has(e.typeId))
      ) {
        player.sendMessage("§a力量被压制了");
        return;
      }
      if (player.rotation.pitch > -80) {
        player.sendMessage("§a此剑之力量源于天空");
        return;
      }
      player.dimension.spawnEntity("dec:village_portal", player.position);
      setScore(player, "magicpoint", mana(player) - 19);
    }
  },
  onHitEntity(self, player, { target }) {
    if (player.gameMode !== "creative") self.damage(1);
    const victim = world.getEntity(target.id);
    if (victim) protectVillage(player, victim.position);
  },
  onMineBlock(self, player, { block }) {
    if (player.gameMode !== "creative") self.damage(1);
    protectVillage(player, vec.of(block.x, block.y, block.z));
  },
});

// ex_items/vortex.json
defineItem({
  creative: sword,
  tags: ["comp:underwater_movement_addition:0.03","comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 8,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "vortex",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "sword",
  displayName: "旋涡",
  texture: "textures/items/vortex",
  maxStackSize: 1,
  durability: 832,
  handEquipped: true,
  cooldown: 10,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 9,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:coral_ingot"], fraction: 0.3 },
      { items: ["dec:sharp_coral"], fraction: 0.4 },
    ],
    items: ["dec:coral_ingot", "dec:sharp_coral"],
  },
  onUse(self, player) {
    if (mana(player) > 7 && wet(player)) {
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      player.playAnimation(gestures.sword_charge);
      player.addEffect("minecraft:conduit_power", { duration: 100, amplifier: 0 });
      for (const enemy of nearby(player, 3)) {
        enemy.addEffect("minecraft:poison", { duration: 100, amplifier: 0 });
        enemy.damage(10, { source: player, damageType: "minecraft:drown" });
      }
      sound(player.dimension, player.position, "conduit.activate");
      setScore(player, "magicpoint", mana(player) - 7);
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (mana(player) > 11 && !wet(player)) {
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      particle(
        player.dimension,
        vec.add(player.position, vec.of(0, -0.1, 0)),
        "dec:bubble_vortex_particle",
      );
      player.playAnimation(gestures.sword_charge);
      for (const enemy of nearby(player, 3)) {
        enemy.addEffect("minecraft:poison", { duration: 40, amplifier: 0 });
        enemy.damage(7, { source: player, damageType: "minecraft:drown" });
      }
      sound(player.dimension, player.position, "conduit.activate");
      setScore(player, "magicpoint", mana(player) - 11);
      if (player.gameMode !== "creative") self.damage(2);
    }
  },
});

// ex_items/warden_sword.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 7 },
  bedrockDamage: 6,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.swordNoEfficiency,
  bedrockToolDefaults: false,
  id: "warden_sword",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "sword",
  // 持续使用 1.5 秒才结算。魔力不足时不会扣耐久。
  use: {
    movementModifier: 1, durationTicks: 30, animation: "block" },
  onUseComplete(self, player) {
    if (mana(player) < 20) return;
    sound(player.dimension, player.position, "mob.warden.roar");
    player.addEffect("minecraft:blindness", { duration: 200, amplifier: 0 });
    player.addEffect("minecraft:darkness", { duration: 600, amplifier: 0 });
    player.addEffect("minecraft:strength", { duration: 160, amplifier: 0 });
    player.addEffect("minecraft:speed", { duration: 160, amplifier: 1 });
    player.addEffect("minecraft:resistance", { duration: 160, amplifier: 1 });
    setScore(player, "magicpoint", mana(player) - 20);
    if (player.gameMode !== "creative" && player.equipment.get("mainhand")?.typeId === self.typeId)
      items.damageHeld(player, 1);
  },
  displayName: "匿潜刃",
  texture: "textures/items/warden_sword",
  maxStackSize: 1,
  durability: 563,
  handEquipped: true,
  cooldown: 300,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 7,
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:sculk"], fraction: 0.02 },
      { items: ["minecraft:sculk_vein"], fraction: 0.01 },
    ],
    items: ["minecraft:sculk", "minecraft:sculk_vein"],
  },
});

// ex_items/wind_of_shadow.json
defineItem({
  creative: sword,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 8,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  bedrockToolDefaults: false,
  id: "wind_of_shadow",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "sword",
  // 起手隐身和蓄力完成后的爆发分别扣一次耐久。
  use: {
    movementModifier: 1, durationTicks: 60, animation: "block" },
  onUseComplete(self, player) {
    particle(player.dimension, player.position, "dec:ender_bomb_particle");
    for (const enemy of nearby(player, 4)) enemy.damage(11, { source: player, cause: "magic" });
    player.playAnimation(gestures.sword_use);
    sound(player.dimension, player.position, "random.explode");
    if (player.gameMode !== "creative" && player.equipment.get("mainhand")?.typeId === self.typeId)
      items.damageHeld(player, 1);
  },
  displayName: "暗影之风",
  texture: "textures/items/wind_of_shadow",
  maxStackSize: 1,
  durability: 524,
  handEquipped: true,
  cooldown: 80,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 15,
  },
  weapon: {
    attackDamage: 9,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["dec:ender_core"], fraction: 0.4 },
      { items: ["dec:ender_breath"], fraction: 0.3 },
      { items: ["dec:ender_powder"], fraction: 0.1 },
      { items: ["dec:ender_stone"], fraction: 0.2 },
    ],
    items: ["dec:ender_core", "dec:ender_breath", "dec:ender_powder", "dec:ender_stone"],
  },
  onUse(self, player) {
    if (mana(player) > 10) {
      player.addEffect("minecraft:invisibility", {
        duration: 60,
        amplifier: 0,
        showParticles: false,
      });
      player.addEffect("minecraft:speed", { duration: 60, amplifier: 2, showParticles: false });
      particle(player.dimension, player.position, "dec:ender_spurt_particle");
      setScore(player, "magicpoint", mana(player) - 10);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

function protectVillage(player: Player, center: Vector3) {
  for (const entity of nearby(player, 4, 0, center)) {
    if (entity.typeId.includes("villager"))
      entity.addEffect("minecraft:regeneration", { duration: 200, amplifier: 0 });
  }
  particle(player.dimension, center, "dec:village_portal_seep_particle");
}
