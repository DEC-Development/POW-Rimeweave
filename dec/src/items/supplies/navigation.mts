import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import {
  entity_scarecrow,
  entity_simple_car,
  entity_simple_glider,
  projectile_hook_rope,
  projectile_ice_hook_rope,
  projectile_levitation_dirt_wall,
} from "../../content.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { score, setScore } from "../../player/stats.mts";
import { sound } from "../../effects.mts";
import { place, consume } from "../use.mts";
import { wall } from "../../blocks/terrain.mts";
import { navigation } from "../../creative.mts";
import { rollTasks, readTask, submit } from "../../quests/scroll.mts";

// ex_items/fire_heart.json
export const item_fire_heart = defineItem({
  creative: navigation,
  id: "fire_heart",
  displayName: "烈火之心",
  texture: "textures/items/fire_heart",
  maxStackSize: 1,
  allowOffhand: true,
});

// ex_items/ghost_dirt_wall.json
export const item_ghost_dirt_wall = defineItem({
  creative: navigation,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
  id: "ghost_dirt_wall",
  cooldownCategory: "place_block",
  displayName: "鬼魂土墙",
  texture: "textures/items/ghost_dirt_wall",
  maxStackSize: 64,
  cooldown: 1200,
  onUse(self, player) {
    sound(player.dimension, player.position, vanillaSounds["block.conduit.activate"]);
    wall(player.dimension, player.position, player.gameMode === "adventure");
    consume(player, self.typeId);
  },
});

// ex_items/hook_rope.json
export const item_hook_rope = defineItem({
  creative: navigation,
  id: "hook_rope",
  cooldownCategory: "hook_rope",
  displayName: "钩锁",
  texture: "textures/items/hook_rope",
  maxStackSize: 64,
  cooldown: 600,
  projectile: projectile_hook_rope,
  throwable: {},
});

// ex_items/ice_hook_rope.json
export const item_ice_hook_rope = defineItem({
  creative: navigation,
  id: "ice_hook_rope",
  cooldownCategory: "hook_rope",
  displayName: "极寒钩锁",
  texture: "textures/items/ice_hook_rope",
  maxStackSize: 64,
  cooldown: 400,
  projectile: projectile_ice_hook_rope,
  throwable: {},
});

// ex_items/levitation_dirt_wall.json
export const item_levitation_dirt_wall = defineItem({
  creative: navigation,
  id: "levitation_dirt_wall",
  cooldownCategory: "place_block",
  displayName: "飘浮土墙",
  texture: "textures/items/levitation_dirt_wall",
  maxStackSize: 64,
  cooldown: 1200,
  projectile: projectile_levitation_dirt_wall,
  throwable: {},
});

// ex_items/magic_crystal.json
export const item_magic_crystal = defineItem({
  creative: navigation,
  stackedByData: false,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
  id: "magic_crystal",
  glint: true,
  cooldownCategory: "magic_nucleus",
  displayName: "魔法水晶",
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

// ex_items/magic_scroll_blue.json
export const item_magic_scroll_blue = defineItem({
  creative: navigation,
  stackedByData: false,
  id: "magic_scroll_blue",
  glint: false,
  displayName: "蓝魔法卷轴",
  texture: "textures/items/magic_scroll_blue",
  maxStackSize: 1,
  data: { orders: "", page: 0 },
  onUse(self, player) {
    // 首次使用只展示，防止潜行时意外提交。再次普通使用翻页，潜行使用确认。
    const first = !self.data.orders;
    if (first) self.data.orders = rollTasks();
    const pages = self.data.orders;
    const size = pages.split(",").length;
    if (!first && !player.movement.sneaking) self.data.page = (self.data.page + 1) % size;
    const index = self.data.page;
    const { task } = readTask(pages, index);
    if (!first && player.movement.sneaking) {
      if (!submit(player, task)) player.sendMessage("§c未满足任务条件，请检查装备、等级和材料。");
      return;
    }
    player.sendMessage(
      "§b蓝魔法卷轴 " +
        (index + 1) +
        "/" +
        size +
        " · " +
        task.lore +
        " §f" +
        task.title +
        "\n" +
        task.text +
        "\n§e使用翻页，潜行使用提交。完成一项后消耗卷轴。",
    );
  },
});

// ex_items/paraffin_bucket.json
export const item_paraffin_bucket = defineItem({
  creative: navigation,
  stackedByData: false,
  durabilityDamageChance: "default",
  id: "paraffin_bucket",
  fuelTicks: 2000,
  displayName: "煤油桶",
  texture: "textures/items/paraffin_bucket",
  maxStackSize: 1,
  durability: 20,
  handEquipped: false,
});

// ex_items/scarecrow.json
export const item_scarecrow = defineItem({
  creative: navigation,
  stackedByData: false,
  entityPlacer: { entity: entity_scarecrow },
  id: "scarecrow",
  displayName: "稻草人",
  texture: "textures/items/scarecrow",
  maxStackSize: 1,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { entity: entity_scarecrow }, []);
  },
});

// ex_items/simple_car.json
export const item_simple_car = defineItem({
  creative: navigation,
  stackedByData: false,
  entityPlacer: { entity: entity_simple_car },
  id: "simple_car",
  displayName: "简单小车",
  texture: "textures/items/simple_car",
  maxStackSize: 1,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { entity: entity_simple_car }, []);
  },
});

// ex_items/simple_glider.json
export const item_simple_glider = defineItem({
  creative: navigation,
  stackedByData: false,
  entityPlacer: { entity: entity_simple_glider },
  id: "simple_glider",
  displayName: "简单滑翔机",
  texture: "textures/items/simple_glider",
  maxStackSize: 1,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { entity: entity_simple_glider }, []);
  },
});
