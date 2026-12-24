import { l_items_hunter_book } from "../../loot/items.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { other_books } from "../../creative.mts";
import { world } from "@dec-development/rimeweave/runtime";

// ex_items/guide_book.json
export const item_guide_book = defineItem({
  creative: other_books,
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "guide_book",
  glint: true,
  cooldownCategory: "guide_book",
  displayName: "指引之书",
  texture: "textures/items/guide_book",
  maxStackSize: 64,
  handEquipped: true,
  cooldown: 200,
  onUse(self, player) {
    player.sendMessage("§a指导书");
    player.sendMessage(
      "§a你很虚弱，所以请不要让它们轻易的靠近你。在夜间需额外消息，否则怪物能轻易将你撕成碎片。如果雾气在夜间聚集，为了你的安全，请不要出门。",
    );
    player.sendMessage("§a");
    player.sendMessage("§a");
  },
});

// ex_items/hunter_book.json
export const item_hunter_book = defineItem({
  creative: other_books,
  stackedByData: false,
  id: "hunter_book",
  glint: false,
  displayName: "猎人之书",
  texture: "textures/items/hunter_book",
  maxStackSize: 1,
  onUse(self, player) {
    // 所有玩家共享目标。先轮换坐标再发奖，同一目标只会结算一次。
    const key = "dec.hunter";
    const target = world.data.get<{ x: number; z: number }>(key);
    const { x, z } = player.position;
    if (target && (Math.abs(x - target.x) > 3 || Math.abs(z - target.z) > 3)) {
      player.sendMessage("§a你还没有到达任务地点\n任务地点 " + target.x + ", " + target.z);
      return;
    }
    // 原脚本判断 Math.random() > 0，几乎总取正向 5000 格，保留其实际分布。
    const next = {
      x: Math.floor(x + 5000 + (Math.random() - 0.5) * 2000),
      z: Math.floor(z + 5000 + (Math.random() - 0.5) * 2000),
    };
    world.data.set(key, next);
    if (target) {
      player.giveLoot(l_items_hunter_book);
      player.addExperience(5000 + Math.floor(Math.random() * 4000));
      world.sendMessage("§a" + player.name + " 已到达任务地点");
    }
    world.sendMessage("§a新任务地点已发布");
    player.sendMessage("§a任务地点 " + next.x + ", " + next.z);
  },
});
