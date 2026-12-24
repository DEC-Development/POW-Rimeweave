import { triggerRing } from "../magic/rings.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { sound, particle, consume } from "../../player.mts";
import { shoot } from "../../ranged.mts";
import { thrown_sundries } from "../../creative.mts";

// ex_items/ash_pufferfish.json
defineItem({
  creative: thrown_sundries,
  id: "ash_pufferfish",
  cooldownCategory: "missile",
  displayName: "红肿灰烬豚",
  texture: "textures/items/ash_pufferfish",
  maxStackSize: 16,
  cooldown: 60,
  projectile: "thrown_ash_pufferfish",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/dragon_fireball_by_player.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon_:sundries:_"],
  id: "dragon_fireball_by_player",
  cooldownCategory: "missile",
  displayName: "龙息弹",
  texture: "textures/items/dragon_fireball_by_player",
  maxStackSize: 64,
  cooldown: 60,
  projectile: "dragon_fireball_by_player",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/frozen_ball.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon_:sundries:_"],
  id: "frozen_ball",
  displayName: "冰霜魔法球",
  texture: "textures/items/frozen_ball",
  maxStackSize: 64,
  projectile: "frozen_ball",
  throwable: {},
});

// ex_items/gas_bomb.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon_:sundries:_"],
  id: "gas_bomb",
  cooldownCategory: "missile",
  displayName: "毒气弹",
  texture: "textures/items/gas_bomb",
  maxStackSize: 64,
  cooldown: 80,
  projectile: "gas_bomb",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/grapeshot_frozen_ball.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon_:sundries:_"],
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  id: "grapeshot_frozen_ball",
  cooldownCategory: "missile",
  displayName: "霰弹冰霜魔法球",
  texture: "textures/items/grapeshot_frozen_ball",
  maxStackSize: 64,
  cooldown: 20,
  onUse(self, player) {
    particle(player.dimension, player.position, "dec:everlasting_winter_seep_particle");
    sound(player.dimension, player.position, "mob.snowgolem.shoot");
    consume(player, self.typeId);
    shoot(player, "dec:frozen_ball", 1.9, 3);
    shoot(player, "dec:frozen_ball_inaccurated", 1.8, 40, 5);
    triggerRing(player);
  },
});

// ex_items/leaves_knife.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon_:sundries:_"],
  id: "leaves_knife",
  cooldownCategory: "missilemissile",
  displayName: "绿叶飞刀",
  texture: "textures/items/leaves_knife",
  maxStackSize: 64,
  cooldown: 10,
  projectile: "leaves_knife",
  throwable: {},
});

// ex_items/levitation_cloud.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon_:sundries:_"],
  id: "levitation_cloud",
  cooldownCategory: "missile",
  displayName: "悬浮云",
  texture: "textures/items/levitation_cloud",
  maxStackSize: 64,
  cooldown: 40,
  projectile: "levitation_cloud",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/mind_controller.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon_:sundries:_"],
  id: "mind_controller",
  displayName: "束缚者",
  texture: "textures/items/mind_controller",
  maxStackSize: 64,
  projectile: "mind_controller",
  throwable: {},
});

// ex_items/muddy_ball.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon"],
  id: "muddy_ball",
  cooldownCategory: "missile",
  displayName: "泥球",
  texture: "textures/items/muddy_ball",
  maxStackSize: 64,
  cooldown: 20,
  projectile: "muddy_ball",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/poison_bag.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon"],
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  id: "poison_bag",
  cooldownCategory: "missile",
  displayName: "毒囊",
  texture: "textures/items/poison_bag",
  maxStackSize: 64,
  cooldown: 50,
  onUse(self, player) {
    sound(player.dimension, player.position, "mob.snowgolem.shoot");
    consume(player, self.typeId);
    shoot(player, "dec:poison_powder", 0.9, 20, 20);
    triggerRing(player);
  },
});

// ex_items/small_stone_block.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon"],
  id: "small_stone_block",
  cooldownCategory: "missile",
  displayName: "小石块",
  texture: "textures/items/small_stone_block",
  maxStackSize: 64,
  cooldown: 80,
  projectile: "throwing_stone",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/smoke_bomb.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon_::thrown_weapon_"],
  id: "smoke_bomb",
  cooldownCategory: "missile",
  displayName: "烟雾弹",
  texture: "textures/items/smoke_bomb",
  maxStackSize: 64,
  cooldown: 60,
  projectile: "smoke_bomb",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/soul_fireball.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon_:sundries:_"],
  id: "soul_fireball",
  cooldownCategory: "missile",
  displayName: "灵魂烈焰弹",
  texture: "textures/items/soul_fireball",
  maxStackSize: 64,
  cooldown: 30,
  projectile: "soul_fireball",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/sticky_ash.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon_:sundries:_"],
  id: "sticky_ash",
  fuelTicks: 400,
  cooldownCategory: "missile",
  displayName: "粘稠灰烬",
  texture: "textures/items/sticky_ash",
  maxStackSize: 64,
  cooldown: 20,
  projectile: "sticky_ash",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});

// ex_items/throwable_bomb.json
defineItem({
  creative: thrown_sundries,
  tags: ["comp:equipment_type:thrown_weapon_:sundries:_"],
  id: "throwable_bomb",
  cooldownCategory: "missile",
  displayName: "炸药包",
  texture: "textures/items/throwable_bomb",
  maxStackSize: 64,
  handEquipped: false,
  cooldown: 24,
  projectile: "thrown_bomb",
  throwable: {},
  onUse(self, player) {
    triggerRing(player);
  },
});
