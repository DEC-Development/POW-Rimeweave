import { everlastingWinterSeepParticle } from "../../particles/trails.mts";
import * as projectiles from "../../entities/projectiles.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { triggerRing } from "../magic/rings.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { sound, particle } from "../../effects.mts";
import { consume } from "../use.mts";
import { shoot } from "../../combat/ranged.mts";
import { thrown_sundries } from "../../creative.mts";

export const item_ash_pufferfish = defineItem({
  creative: thrown_sundries,
  id: "ash_pufferfish",
  cooldownCategory: "missile",
  displayName: "红肿灰烬豚",
  texture: "textures/items/ash_pufferfish",
  maxStackSize: 16,
  cooldown: 60,
  projectile: projectiles.projectile_thrown_ash_pufferfish,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_dragon_fireball_by_player = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  id: "dragon_fireball_by_player",
  cooldownCategory: "missile",
  displayName: "龙息弹",
  texture: "textures/items/dragon_fireball_by_player",
  maxStackSize: 64,
  cooldown: 60,
  projectile: projectiles.projectile_dragon_fireball_by_player,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_frozen_ball = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  id: "frozen_ball",
  displayName: "冰霜魔法球",
  texture: "textures/items/frozen_ball",
  maxStackSize: 64,
  projectile: projectiles.projectile_frozen_ball,
  throwable: {},
});

export const item_gas_bomb = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  id: "gas_bomb",
  cooldownCategory: "missile",
  displayName: "毒气弹",
  texture: "textures/items/gas_bomb",
  maxStackSize: 64,
  cooldown: 80,
  projectile: projectiles.projectile_gas_bomb,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_grapeshot_frozen_ball = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "grapeshot_frozen_ball",
  cooldownCategory: "missile",
  displayName: "霰弹冰霜魔法球",
  texture: "textures/items/grapeshot_frozen_ball",
  maxStackSize: 64,
  cooldown: 20,
  onUse(self, player) {
    particle(player.dimension, player.position, everlastingWinterSeepParticle);
    sound(player.dimension, player.position, vanillaSounds["entity.snow_golem.shoot"]);
    consume(player, self.typeId);
    shoot(player, projectiles.projectile_frozen_ball, 1.9, 3);
    shoot(player, projectiles.projectile_frozen_ball_inaccurated, 1.8, 40, 5);
    triggerRing(player);
  },
});

export const item_leaves_knife = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  id: "leaves_knife",
  cooldownCategory: "missilemissile",
  displayName: "绿叶飞刀",
  texture: "textures/items/leaves_knife",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectiles.projectile_leaves_knife,
  throwable: {},
});

export const item_levitation_cloud = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  id: "levitation_cloud",
  cooldownCategory: "missile",
  displayName: "悬浮云",
  texture: "textures/items/levitation_cloud",
  maxStackSize: 64,
  cooldown: 40,
  projectile: projectiles.projectile_levitation_cloud,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_mind_controller = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  id: "mind_controller",
  displayName: "束缚者",
  texture: "textures/items/mind_controller",
  maxStackSize: 64,
  projectile: projectiles.projectile_mind_controller,
  throwable: {},
});

export const item_muddy_ball = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown" },
  id: "muddy_ball",
  cooldownCategory: "missile",
  displayName: "泥球",
  texture: "textures/items/muddy_ball",
  maxStackSize: 64,
  cooldown: 20,
  projectile: projectiles.projectile_muddy_ball,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_poison_bag = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown" },
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "poison_bag",
  cooldownCategory: "missile",
  displayName: "毒囊",
  texture: "textures/items/poison_bag",
  maxStackSize: 64,
  cooldown: 50,
  onUse(self, player) {
    sound(player.dimension, player.position, vanillaSounds["entity.snow_golem.shoot"]);
    consume(player, self.typeId);
    shoot(player, projectiles.projectile_poison_powder, 0.9, 20, 20);
    triggerRing(player);
  },
});

export const item_small_stone_block = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown" },
  id: "small_stone_block",
  cooldownCategory: "missile",
  displayName: "小石块",
  texture: "textures/items/small_stone_block",
  maxStackSize: 64,
  cooldown: 80,
  projectile: projectiles.projectile_throwing_stone,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_smoke_bomb = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown" },
  id: "smoke_bomb",
  cooldownCategory: "missile",
  displayName: "烟雾弹",
  texture: "textures/items/smoke_bomb",
  maxStackSize: 64,
  cooldown: 60,
  projectile: projectiles.projectile_smoke_bomb,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_soul_fireball = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  id: "soul_fireball",
  cooldownCategory: "missile",
  displayName: "灵魂烈焰弹",
  texture: "textures/items/soul_fireball",
  maxStackSize: 64,
  cooldown: 30,
  projectile: projectiles.projectile_soul_fireball,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_sticky_ash = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  id: "sticky_ash",
  fuelTicks: 400,
  cooldownCategory: "missile",
  displayName: "粘稠灰烬",
  texture: "textures/items/sticky_ash",
  maxStackSize: 64,
  cooldown: 20,
  projectile: projectiles.projectile_sticky_ash,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_throwable_bomb = defineItem({
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  id: "throwable_bomb",
  cooldownCategory: "missile",
  displayName: "炸药包",
  texture: "textures/items/throwable_bomb",
  maxStackSize: 64,
  handEquipped: false,
  cooldown: 24,
  projectile: projectiles.projectile_thrown_bomb,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});
