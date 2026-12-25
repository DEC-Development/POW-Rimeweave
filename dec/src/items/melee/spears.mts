import * as refs from "../references.mts";
import { projectile_angel_purification_blade } from "../../entities/projectiles.mts";
import { item_dandelion } from "../food/flower.mts";
import { item_flower_essence } from "../supplies/decorations.mts";
import { item_pure_ingot } from "../supplies/ingots.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { defineItem } from "@dec-development/rimeweave/item";
import { sound } from "../../effects.mts";
import { shoot } from "../../combat/ranged.mts";
import { spears } from "../../creative.mts";
import * as gestures from "../../player/gestures.mts";

export const item_angel_purification = defineItem({
  creative: spears,
  weaponClass: { family: "melee", style: "spear" },
  stackedByData: false,
  enchantable: { slot: "sword", value: 15 },
  canDestroyInCreative: false,
  durabilityDamageChance: "default",
  use: { durationTicks: 200, movementModifier: 0.7 },
  ...refs.item_angel_purification,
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
      { items: [item_dandelion], fraction: 0.1 },
      { items: [item_flower_essence], fraction: 0.5 },
      { items: [item_pure_ingot], fraction: 0.7 },
    ],
    items: [item_dandelion, item_flower_essence, item_pure_ingot],
  },
  onUse(self, player) {
    sound(player.dimension, player.position, vanillaSounds["entity.player.attack.strong"], 10);
    player.playAnimation(gestures.sprint);
    shoot(player, projectile_angel_purification_blade, 10, 2);
    if (player.gameMode !== "creative") self.damage(1);
  },
});
