import * as digging from "../digging.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { combo, setScore } from "../../player.mts";
import { sustain, dash, nearby } from "../../combat.mts";
import { rapiers } from "../../creative.mts";
import * as gestures from "../../gestures.mts";

// ex_items/dead_wood_rapier.json
defineItem({
  creative: rapiers,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 10 },
  bedrockDamage: 4,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  repair: { items: [] },
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "dead_wood_rapier",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  fuelTicks: 100,
  cooldownCategory: "rapier",
  displayName: "枯木之握",
  texture: "textures/items/dead_wood_rapier",
  maxStackSize: 1,
  durability: 322,
  handEquipped: true,
  cooldown: 80,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 5,
  },
  wear: {
    onHit: 0,
    onMine: 1,
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    setScore(player, "skill_count", 0);
    sustain(player, "magic", 4, "dead_wood_rapier_skill");
    dash(player, 3.2);
    for (const enemy of nearby(player, 3, 1)) {
      enemy.addEffect("minecraft:wither", { duration: 40, amplifier: 0 });
      enemy.addEffect("minecraft:poison", { duration: 60, amplifier: 0 });
    }
  },
  onHitEntity(self, player) {
    if (combo(player) > 5) {
      player.playAnimation(gestures.sprint);
      setScore(player, "skill_count", 0);
      sustain(player, "magic", 7, "dead_wood_rapier_skill");
      dash(player, 3);
      for (const enemy of nearby(player, 3, 1)) {
        enemy.addEffect("minecraft:wither", { duration: 80, amplifier: 0 });
        enemy.addEffect("minecraft:poison", { duration: 120, amplifier: 0 });
      }
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (combo(player) < 6) {
      setScore(player, "skill_count", combo(player) + 1);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/rapier.json
defineItem({
  creative: rapiers,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 10 },
  bedrockDamage: 6,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "rapier",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "rapier",
  displayName: "刺剑",
  texture: "textures/items/rapier",
  maxStackSize: 1,
  durability: 512,
  handEquipped: true,
  cooldown: 66,
  tool: {
    kind: "sword",
    tier: "iron",
    miningSpeed: 1.5,
    enchantability: 10,
  },
  weapon: {
    attackDamage: 7,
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
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    setScore(player, "skill_count", 0);
    dash(player, 3);
  },
  onHitEntity(self, player) {
    if (combo(player) > 4) {
      player.playAnimation(gestures.sprint);
      setScore(player, "skill_count", 0);
      dash(player, 3);
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (combo(player) < 5) {
      setScore(player, "skill_count", combo(player) + 1);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/thunder_rapier.json
defineItem({
  creative: rapiers,
  tags: ["comp:equipment_type:melee_weapon_:sword:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 10 },
  bedrockDamage: 5,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "thunder_rapier",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "rapier",
  displayName: "破雷",
  texture: "textures/items/thunder_rapier",
  maxStackSize: 1,
  durability: 316,
  handEquipped: true,
  cooldown: 88,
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
      { items: ["dec:lightning_stone"], fraction: 0.3 },
    ],
    items: ["dec:lightning_stone"],
  },
  onUse(self, player) {
    player.playAnimation(gestures.sprint);
    setScore(player, "skill_count", 0);
    sustain(player, "lightning", 7, "thunder_rapier_skill");
    dash(player, 3.4);
  },
  onHitEntity(self, player) {
    if (combo(player) > 4) {
      player.playAnimation(gestures.sprint);
      setScore(player, "skill_count", 0);
      sustain(player, "lightning", 15, "thunder_rapier_skill");
      dash(player, 3);
      if (player.gameMode !== "creative") self.damage(1);
    }
    if (combo(player) < 5) {
      setScore(player, "skill_count", combo(player) + 1);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});
