import * as refs from "../references.mts";
import { block_dirt_ghost_block } from "../../blocks/devices.mts";
import { entity_simple_car, entity_simple_glider } from "../../entities/creatures/devices.mts";
import { entity_scarecrow } from "../../entities/devices.mts";
import {
  projectile_hook_rope,
  projectile_ice_hook_rope,
  projectile_levitation_dirt_wall,
} from "../../entities/projectiles.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { item } from "@dec-development/rimeweave/item";
import { score, setScore } from "../../player/stats.mts";
import { sound } from "../../effects.mts";
import { place, consume } from "../use.mts";
import { wall } from "../../blocks/terrain.mts";
import { navigation } from "../../creative.mts";
import { useScroll } from "../../quests/scroll-menu.mts";

export const item_fire_heart = item(refs.item_fire_heart, {
  creative: navigation,
  name: "烈火之心",
  texture: "textures/items/fire_heart",
  maxStackSize: 1,
  allowOffhand: true,
});

export const item_ghost_dirt_wall = item(refs.item_ghost_dirt_wall, {
  creative: navigation,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
  cooldownCategory: "place_block",
  name: "鬼魂土墙",
  texture: "textures/items/ghost_dirt_wall",
  maxStackSize: 64,
  cooldown: 1200,
  onUse(self, player) {
    sound(player.dimension, player.position, vanillaSounds["block.conduit.activate"]);
    wall(player.dimension, player.position, player.gameMode === "adventure", block_dirt_ghost_block);
    consume(player, self.typeId);
  },
});

export const item_hook_rope = item(refs.item_hook_rope, {
  creative: navigation,
  cooldownCategory: "hook_rope",
  name: "钩锁",
  texture: "textures/items/hook_rope",
  maxStackSize: 64,
  cooldown: 600,
  projectile: projectile_hook_rope,
  throwable: {},
});

export const item_ice_hook_rope = item(refs.item_ice_hook_rope, {
  creative: navigation,
  cooldownCategory: "hook_rope",
  name: "极寒钩锁",
  texture: "textures/items/ice_hook_rope",
  maxStackSize: 64,
  cooldown: 400,
  projectile: projectile_ice_hook_rope,
  throwable: {},
});

export const item_levitation_dirt_wall = item("levitation_dirt_wall", {
  creative: navigation,
  cooldownCategory: "place_block",
  name: "飘浮土墙",
  texture: "textures/items/levitation_dirt_wall",
  maxStackSize: 64,
  cooldown: 1200,
  projectile: projectile_levitation_dirt_wall,
  throwable: {},
});

export const item_magic_crystal = item("magic_crystal", {
  creative: navigation,
  stackedByData: false,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
  glint: true,
  cooldownCategory: "magic_nucleus",
  name: "魔法水晶",
  texture: "textures/items/magic_crystal",
  maxStackSize: 64,
  cooldown: 6,
  onUse(self, player) {
    const gain = score(player, "magicgain");
    if (gain >= 20) {
      player.sendMessage("§a魔法恢复速度已达到极限");
      return;
    }
    setScore(player, "magicgain", gain + 1);
    player.sendMessage("§a魔法恢复速度已提升至:" + (gain + 1));
    consume(player, self.typeId);
  },
});

export const item_magic_scroll_blue = item(refs.item_magic_scroll_blue, {
  creative: navigation,
  stackedByData: false,
  glint: false,
  name: "蓝魔法卷轴",
  texture: "textures/items/magic_scroll_blue",
  maxStackSize: 1,
  data: { orders: "", page: 0 },
  onUse(self, player) {
    return useScroll(self, player);
  },
});

export const item_paraffin_bucket = item("paraffin_bucket", {
  creative: navigation,
  stackedByData: false,
  durabilityDamageChance: "default",
  fuelTicks: 2000,
  name: "煤油桶",
  texture: "textures/items/paraffin_bucket",
  maxStackSize: 1,
  durability: 20,
  handEquipped: false,
});

export const item_scarecrow = item("scarecrow", {
  creative: navigation,
  stackedByData: false,
  entityPlacer: { entity: entity_scarecrow },
  name: "稻草人",
  texture: "textures/items/scarecrow",
  maxStackSize: 1,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { entity: entity_scarecrow }, []);
  },
});

export const item_simple_car = item(refs.item_simple_car, {
  creative: navigation,
  stackedByData: false,
  entityPlacer: { entity: entity_simple_car },
  name: "简单小车",
  texture: "textures/items/simple_car",
  maxStackSize: 1,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { entity: entity_simple_car }, []);
  },
});

export const item_simple_glider = item(refs.item_simple_glider, {
  creative: navigation,
  stackedByData: false,
  entityPlacer: { entity: entity_simple_glider },
  name: "简单滑翔机",
  texture: "textures/items/simple_glider",
  maxStackSize: 1,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { entity: entity_simple_glider }, []);
  },
});
