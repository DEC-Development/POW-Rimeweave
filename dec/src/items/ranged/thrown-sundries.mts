import { everlastingWinterSeepParticle } from "../../particles/trails.mts";
import * as projectiles from "../../entities/projectiles.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { triggerRing } from "../magic/rings.mts";
import { item } from "@dec-development/rimeweave/item";
import { sound, particle } from "../../effects.mts";
import { consume } from "../use.mts";
import { shoot } from "../../combat/ranged.mts";
import { thrown_sundries } from "../../creative.mts";

export const item_ash_pufferfish = item("ash_pufferfish", {
  creative: thrown_sundries,
  cooldownCategory: "missile",
  name: "红肿灰烬豚",
  texture: "textures/items/ash_pufferfish",
  maxStackSize: 16,
  cooldown: 60,
  projectile: projectiles.projectile_thrown_ash_pufferfish,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_dragon_fireball_by_player = item("dragon_fireball_by_player", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  cooldownCategory: "missile",
  name: "龙息弹",
  texture: "textures/items/dragon_fireball_by_player",
  maxStackSize: 64,
  cooldown: 60,
  projectile: projectiles.projectile_dragon_fireball_by_player,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_frozen_ball = item("frozen_ball", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  name: "冰霜魔法球",
  texture: "textures/items/frozen_ball",
  maxStackSize: 64,
  projectile: projectiles.projectile_frozen_ball,
  throwable: {},
});

export const item_gas_bomb = item("gas_bomb", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  cooldownCategory: "missile",
  name: "毒气弹",
  texture: "textures/items/gas_bomb",
  maxStackSize: 64,
  cooldown: 80,
  projectile: projectiles.projectile_gas_bomb,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_grapeshot_frozen_ball = item("grapeshot_frozen_ball", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  use: { durationTicks: 200, movementModifier: 0.7 },
  cooldownCategory: "missile",
  name: "霰弹冰霜魔法球",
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

export const item_leaves_knife = item("leaves_knife", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  cooldownCategory: "missilemissile",
  name: "绿叶飞刀",
  texture: "textures/items/leaves_knife",
  maxStackSize: 64,
  cooldown: 10,
  projectile: projectiles.projectile_leaves_knife,
  throwable: {},
});

export const item_levitation_cloud = item("levitation_cloud", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  cooldownCategory: "missile",
  name: "悬浮云",
  texture: "textures/items/levitation_cloud",
  maxStackSize: 64,
  cooldown: 40,
  projectile: projectiles.projectile_levitation_cloud,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_mind_controller = item("mind_controller", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  name: "束缚者",
  texture: "textures/items/mind_controller",
  maxStackSize: 64,
  projectile: projectiles.projectile_mind_controller,
  throwable: {},
});

export const item_muddy_ball = item("muddy_ball", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown" },
  cooldownCategory: "missile",
  name: "泥球",
  texture: "textures/items/muddy_ball",
  maxStackSize: 64,
  cooldown: 20,
  projectile: projectiles.projectile_muddy_ball,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_poison_bag = item("poison_bag", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown" },
  use: { durationTicks: 200, movementModifier: 0.7 },
  cooldownCategory: "missile",
  name: "毒囊",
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

export const item_small_stone_block = item("small_stone_block", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown" },
  cooldownCategory: "missile",
  name: "小石块",
  texture: "textures/items/small_stone_block",
  maxStackSize: 64,
  cooldown: 80,
  projectile: projectiles.projectile_throwing_stone,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_smoke_bomb = item("smoke_bomb", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown" },
  cooldownCategory: "missile",
  name: "烟雾弹",
  texture: "textures/items/smoke_bomb",
  maxStackSize: 64,
  cooldown: 60,
  projectile: projectiles.projectile_smoke_bomb,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_soul_fireball = item("soul_fireball", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  cooldownCategory: "missile",
  name: "灵魂烈焰弹",
  texture: "textures/items/soul_fireball",
  maxStackSize: 64,
  cooldown: 30,
  projectile: projectiles.projectile_soul_fireball,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_sticky_ash = item("sticky_ash", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  fuelTicks: 400,
  cooldownCategory: "missile",
  name: "粘稠灰烬",
  texture: "textures/items/sticky_ash",
  maxStackSize: 64,
  cooldown: 20,
  projectile: projectiles.projectile_sticky_ash,
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

export const item_throwable_bomb = item("throwable_bomb", {
  creative: thrown_sundries,
  weaponClass: { family: "thrown", style: "sundries" },
  cooldownCategory: "missile",
  name: "炸药包",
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
