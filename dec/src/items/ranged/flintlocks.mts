import { item_lava_ingot } from "../supplies/ingots.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import {
  item_bomber_bullet,
  item_flintlock_bullet,
  projectile_bullet_by_echo_of_deep,
  projectile_bullet_by_everlasting_winter_flintlock,
  projectile_bullet_by_flintlock,
  projectile_bullet_by_flintlock_pro,
  projectile_bullet_by_ghost_flintlock,
  projectile_bullet_by_lava_flintlock,
  projectile_bullet_by_star_flintlock,
  projectile_bullet_by_storm_flintlock,
  projectile_fake_fireball,
} from "../../content.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { vec } from "@dec-development/rimeweave/runtime";
import { mana, setScore, sound, particle } from "../../player.mts";
import { shoot } from "../../ranged.mts";
import { flintlocks } from "../../creative.mts";
import * as gestures from "../../gestures.mts";

// ex_items/bomber.json
export const item_bomber = defineItem({
  creative: flintlocks,
  weaponClass: { family: "ranged" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 10 },
  durabilityDamageChance: "default",
  id: "bomber",
  cooldownCategory: "gun",
  displayName: "轰炸者",
  texture: "textures/items/bomber",
  maxStackSize: 1,
  durability: 352,
  handEquipped: true,
  cooldown: 40,
  repair: {
    rates: [
      { items: [item_lava_ingot], fraction: 0.6 },
    ],
    items: [item_lava_ingot],
  },
  onUse(self, player) {
    if (!player.inventory?.take(item_bomber_bullet, 1)) return;
    shoot(player, projectile_fake_fireball, 3, 5, 3);
    if (player.gameMode !== "creative") self.damage(1);
    sound(player.dimension, player.position, vanillaSounds["entity.generic.explode"]);
    player.playAnimation(gestures.shoot);
  },
});

// ex_items/catapult.json
export const item_catapult = defineItem({
  creative: flintlocks,
  weaponClass: { family: "ranged" },
  enchantable: { slot: "flintsteel", value: 10 },
  durabilityDamageChance: "default",
  id: "catapult",
  cooldownCategory: "catapult",
  displayName: "弹弓",
  texture: "textures/items/catapult",
  maxStackSize: 1,
  durability: 75,
  cooldown: 30,
  onUse(self, player) {
    const bag = player.inventory;
    if (!bag) return;
    const ammo = Array.from({ length: bag.size }, (_, i) => bag.get(i)?.typeId).find(
      (id) => id === "dec:small_stone" || id === "dec:exploding_pellets",
    );
    if (!ammo || !bag.take(ammo, 1)) return;
    const bullet =
      ammo === "dec:small_stone"
        ? "dec:bullet_by_catapult_normal"
        : "dec:bullet_by_catapult_explode";
    shoot(player, bullet, 0.9, 3, 1);
    if (player.gameMode !== "creative") self.damage(1);
    sound(player.dimension, player.position, vanillaSounds["entity.snow_golem.shoot"]);
    player.playAnimation(gestures.shoot);
  },
});

// ex_items/echo_of_deep.json
export const item_echo_of_deep = defineItem({
  creative: flintlocks,
  weaponClass: { family: "ranged" },
  movementBonus: { sneaking: -0.06 },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 18 },
  use: { durationTicks: 200, movementModifier: 0.7 },
  durabilityDamageChance: "default",
  id: "echo_of_deep",
  fuelTicks: 200,
  cooldownCategory: "gun",
  displayName: "深渊回影",
  texture: "textures/items/echo_of_deep",
  maxStackSize: 1,
  durability: 2012,
  handEquipped: true,
  cooldown: 20,
  onUse(self, player) {
    if (mana(player) > 15) {
      sound(player.dimension, player.position, vanillaSounds["block.conduit.activate"]);
      setScore(player, "magicpoint", mana(player) - 15);
      player.playAnimation(gestures.shoot);
      particle(
        player.dimension,
        vec.add(player.eyePosition, player.viewDirection),
        "dec:flintlock_smoke_particle",
      );
      shoot(player, projectile_bullet_by_echo_of_deep, 0.8, 0.1);
      shoot(player, projectile_bullet_by_echo_of_deep, 0.16, 0.1);
      if (player.gameMode !== "creative") self.damage(1);
    }
  },
});

// ex_items/everlasting_winter_flintlock.json
export const item_everlasting_winter_flintlock = defineItem({
  creative: flintlocks,
  weaponClass: { family: "ranged" },
  movementBonus: { sneaking: -0.06 },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 24 },
  durabilityDamageChance: "default",
  id: "everlasting_winter_flintlock",
  cooldownCategory: "gun",
  displayName: "永冬枪",
  texture: "textures/items/everlasting_winter_flintlock",
  maxStackSize: 1,
  durability: 1668,
  handEquipped: true,
  cooldown: 40,
  onUse(self, player) {
    if (!player.inventory?.take(item_flintlock_bullet, 1)) return;
    shoot(player, projectile_bullet_by_everlasting_winter_flintlock, 6, 0, 1);
    shoot(player, projectile_bullet_by_everlasting_winter_flintlock, 5, 0.5, 2);
    if (player.gameMode !== "creative") self.damage(1);
    sound(player.dimension, player.position, vanillaSounds["entity.generic.explode"]);
    player.playAnimation(gestures.shoot);
  },
});

// ex_items/flintlock.json
export const item_flintlock = defineItem({
  creative: flintlocks,
  weaponClass: { family: "ranged" },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 13 },
  durabilityDamageChance: "default",
  id: "flintlock",
  fuelTicks: 200,
  cooldownCategory: "gun",
  displayName: "燧发枪",
  texture: "textures/items/flintlock",
  maxStackSize: 1,
  durability: 230,
  handEquipped: true,
  cooldown: 60,
  onUse(self, player) {
    if (!player.inventory?.take(item_flintlock_bullet, 1)) return;
    shoot(player, projectile_bullet_by_flintlock, 5, 0.1, 1);
    shoot(player, projectile_bullet_by_flintlock, 4.3, 3, 2);
    if (player.gameMode !== "creative") self.damage(1);
    sound(player.dimension, player.position, vanillaSounds["entity.generic.explode"]);
    player.playAnimation(gestures.shoot);
  },
});

// ex_items/flintlock_pro.json
export const item_flintlock_pro = defineItem({
  creative: flintlocks,
  weaponClass: { family: "ranged" },
  movementBonus: { sneaking: -0.06 },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 14 },
  durabilityDamageChance: "default",
  id: "flintlock_pro",
  fuelTicks: 200,
  cooldownCategory: "gun",
  displayName: "强力燧发枪",
  texture: "textures/items/flintlock_pro",
  maxStackSize: 1,
  durability: 784,
  handEquipped: true,
  cooldown: 60,
  onUse(self, player) {
    if (!player.inventory?.take(item_flintlock_bullet, 1)) return;
    shoot(player, projectile_bullet_by_flintlock_pro, 5.4, 0, 1);
    shoot(player, projectile_bullet_by_flintlock_pro, 4.8, 3, 2);
    if (player.gameMode !== "creative") self.damage(1);
    sound(player.dimension, player.position, vanillaSounds["entity.generic.explode"]);
    player.playAnimation(gestures.shoot);
  },
});

// ex_items/ghost_flintlock.json
export const item_ghost_flintlock = defineItem({
  creative: flintlocks,
  weaponClass: { family: "ranged" },
  movementBonus: { sneaking: -0.06 },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 18 },
  durabilityDamageChance: "default",
  id: "ghost_flintlock",
  cooldownCategory: "gun",
  displayName: "幽魂猎杀者",
  texture: "textures/items/ghost_flintlock",
  maxStackSize: 1,
  durability: 3759,
  handEquipped: true,
  cooldown: 40,
  onUse(self, player) {
    if (!player.inventory?.take(item_flintlock_bullet, 1)) return;
    shoot(player, projectile_bullet_by_ghost_flintlock, 7.2, 0, 1);
    if (player.gameMode !== "creative") self.damage(1);
    sound(player.dimension, player.position, vanillaSounds["entity.generic.explode"]);
    player.playAnimation(gestures.shoot);
  },
});

// ex_items/lava_flintlock.json
export const item_lava_flintlock = defineItem({
  creative: flintlocks,
  weaponClass: { family: "ranged" },
  movementBonus: { sneaking: -0.06 },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 11 },
  durabilityDamageChance: "default",
  id: "lava_flintlock",
  cooldownCategory: "gun",
  displayName: "岩浆涌动",
  texture: "textures/items/lava_flintlock",
  maxStackSize: 1,
  durability: 968,
  handEquipped: true,
  cooldown: 20,
  onUse(self, player) {
    if (!player.inventory?.take(item_flintlock_bullet, 1)) return;
    shoot(player, projectile_bullet_by_lava_flintlock, 4.8, 6, 4);
    if (player.gameMode !== "creative") self.damage(1);
    sound(player.dimension, player.position, vanillaSounds["entity.generic.explode"]);
    player.playAnimation(gestures.shoot);
  },
});

// ex_items/short_flintlock.json
export const item_short_flintlock = defineItem({
  creative: flintlocks,
  weaponClass: { family: "ranged" },
  movementBonus: { walking: 0.01 },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 10 },
  durabilityDamageChance: "default",
  id: "short_flintlock",
  fuelTicks: 200,
  cooldownCategory: "gun",
  displayName: "短燧发枪",
  texture: "textures/items/short_flintlock",
  maxStackSize: 1,
  durability: 120,
  handEquipped: true,
  cooldown: 40,
  onUse(self, player) {
    if (!player.inventory?.take(item_flintlock_bullet, 1)) return;
    shoot(player, projectile_bullet_by_flintlock, 4.8, 10, 2);
    if (player.gameMode !== "creative") self.damage(1);
    sound(player.dimension, player.position, vanillaSounds["entity.generic.explode"]);
    player.playAnimation(gestures.shoot);
  },
});

// ex_items/star_flintlock.json
export const item_star_flintlock = defineItem({
  creative: flintlocks,
  weaponClass: { family: "ranged" },
  movementBonus: { sneaking: -0.06 },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 17 },
  durabilityDamageChance: "default",
  id: "star_flintlock",
  cooldownCategory: "gun",
  displayName: "星落",
  texture: "textures/items/star_flintlock",
  maxStackSize: 1,
  durability: 3855,
  handEquipped: true,
  cooldown: 24,
  onUse(self, player) {
    if (!player.inventory?.take(item_flintlock_bullet, 1)) return;
    shoot(player, projectile_bullet_by_star_flintlock, 5, 4, 5);
    if (player.gameMode !== "creative") self.damage(1);
    sound(player.dimension, player.position, vanillaSounds["entity.generic.explode"]);
    player.playAnimation(gestures.shoot);
  },
});

// ex_items/storm_flintlock.json
export const item_storm_flintlock = defineItem({
  creative: flintlocks,
  weaponClass: { family: "ranged" },
  movementBonus: { sneaking: -0.06 },
  stackedByData: false,
  enchantable: { slot: "flintsteel", value: 26 },
  durabilityDamageChance: "default",
  id: "storm_flintlock",
  cooldownCategory: "gun",
  displayName: "风暴之迁",
  texture: "textures/items/storm_flintlock",
  maxStackSize: 1,
  durability: 394,
  handEquipped: true,
  cooldown: 40,
  onUse(self, player) {
    if (!player.inventory?.take(item_flintlock_bullet, 1)) return;
    shoot(player, projectile_bullet_by_storm_flintlock, 4.2, 0, 1);
    shoot(player, projectile_bullet_by_storm_flintlock, 3, 3, 2);
    if (player.gameMode !== "creative") self.damage(1);
    sound(player.dimension, player.position, vanillaSounds["entity.generic.explode"]);
    player.playAnimation(gestures.shoot);
  },
});
