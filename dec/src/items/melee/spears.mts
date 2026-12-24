import * as digging from "../digging.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { sound } from "../../player.mts";
import { shoot } from "../../ranged.mts";
import { spears } from "../../creative.mts";
import * as gestures from "../../gestures.mts";

// ex_items/angel_purification.json
defineItem({
  creative: spears,
  tags: ["comp:equipment_type:melee_weapon:spear:_"],
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  bedrockDamage: 7,
  bedrockMiningSpeed: 1.5,
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  bedrockDigging: digging.sword,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  bedrockToolDefaults: false,
  id: "angel_purification",
  destroySpeeds: { "minecraft:cobweb": 15, "minecraft:bamboo": 10 },
  cooldownCategory: "spear",
  displayName: "净化使者",
  texture: "textures/items/angel_purification",
  maxStackSize: 1,
  durability: 502,
  handEquipped: true,
  cooldown: 60,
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
      { items: ["dec:dandelion"], fraction: 0.1 },
      { items: ["dec:flower_essence"], fraction: 0.5 },
      { items: ["dec:pure_ingot"], fraction: 0.7 },
    ],
    items: ["dec:dandelion", "dec:flower_essence", "dec:pure_ingot"],
  },
  onUse(self, player) {
    sound(player.dimension, player.position, "game.player.attack.strong", 10);
    player.playAnimation(gestures.sprint);
    shoot(player, "dec:angel_purification_blade", 10, 2);
    if (player.gameMode !== "creative") self.damage(1);
  },
});
