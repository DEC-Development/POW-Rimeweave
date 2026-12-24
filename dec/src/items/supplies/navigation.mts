import { defineItem } from "@dec-development/rimeweave/item";
import { score, setScore, sound, place, consume } from "../../player.mts";
import { wall } from "../../terrain.mts";
import { navigation } from "../../creative.mts";
import { rollTasks, readTask, submit } from "./quests.mts";

// ex_items/fire_heart.json
defineItem({
  creative: navigation,
  id: "fire_heart",
  displayName: "烈火之心",
  texture: "textures/items/fire_heart",
  maxStackSize: 1,
  allowOffhand: true,
});

// ex_items/ghost_dirt_wall.json
defineItem({
  creative: navigation,
  use: { animation: "eat", bedrockDurationTicks: 200, movementModifier: 0.7 },
  id: "ghost_dirt_wall",
  cooldownCategory: "place_block",
  displayName: "鬼魂土墙",
  texture: "textures/items/ghost_dirt_wall",
  maxStackSize: 64,
  cooldown: 1200,
  onUse(self, player) {
    sound(player.dimension, player.position, "conduit.activate");
    wall(player.dimension, player.position, player.gameMode === "adventure");
    consume(player, self.typeId);
  },
});

// ex_items/hook_rope.json
defineItem({
  creative: navigation,
  id: "hook_rope",
  cooldownCategory: "hook_rope",
  displayName: "钩锁",
  texture: "textures/items/hook_rope",
  maxStackSize: 64,
  cooldown: 600,
  projectile: "hook_rope",
  throwable: {},
});

// ex_items/ice_hook_rope.json
defineItem({
  creative: navigation,
  id: "ice_hook_rope",
  cooldownCategory: "hook_rope",
  displayName: "极寒钩锁",
  texture: "textures/items/ice_hook_rope",
  maxStackSize: 64,
  cooldown: 400,
  projectile: "ice_hook_rope",
  throwable: {},
});

// ex_items/levitation_dirt_wall.json
defineItem({
  creative: navigation,
  id: "levitation_dirt_wall",
  cooldownCategory: "place_block",
  displayName: "飘浮土墙",
  texture: "textures/items/levitation_dirt_wall",
  maxStackSize: 64,
  cooldown: 1200,
  projectile: "levitation_dirt_wall",
  throwable: {},
});

// ex_items/magic_crystal.json
defineItem({
  creative: navigation,
  stackedByData: false,
  use: { animation: "eat", bedrockDurationTicks: 200, movementModifier: 0.7 },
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
defineItem({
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
defineItem({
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
defineItem({
  creative: navigation,
  stackedByData: false,
  entityPlacer: { entity: "dec:scarecrow" },
  id: "scarecrow",
  displayName: "稻草人",
  texture: "textures/items/scarecrow",
  maxStackSize: 1,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:scarecrow", [], true);
  },
});

// ex_items/simple_car.json
defineItem({
  creative: navigation,
  stackedByData: false,
  entityPlacer: { entity: "dec:simple_car" },
  id: "simple_car",
  displayName: "简单小车",
  texture: "textures/items/simple_car",
  maxStackSize: 1,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:simple_car", [], true);
  },
});

// ex_items/simple_glider.json
defineItem({
  creative: navigation,
  stackedByData: false,
  entityPlacer: { entity: "dec:simple_glider" },
  id: "simple_glider",
  displayName: "简单滑翔机",
  texture: "textures/items/simple_glider",
  maxStackSize: 1,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:simple_glider", [], true);
  },
});
