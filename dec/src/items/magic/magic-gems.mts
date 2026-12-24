import { defineItem } from "@dec-development/rimeweave/item";
import { score, setScore } from "../../player/stats.mts";
import { consume } from "../use.mts";
import { magic_gems } from "../../creative.mts";

// ex_items/blue_gem.json
export const item_blue_gem = defineItem({
  creative: magic_gems,
  stackedByData: false,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
  id: "blue_gem",
  glint: true,
  cooldownCategory: "blue_gem",
  displayName: "蓝宝石",
  texture: "textures/items/blue_gem",
  maxStackSize: 64,
  cooldown: 6,
  onUse(self, player) {
    const max = score(player, "maxmagic");
    if (max > 38) {
      player.sendMessage(max >= 60 ? "§a最大魔法值已满" : "§a需用红宝石进一步提升最大魔法值");
      return;
    }
    setScore(player, "maxmagic", max + 2);
    player.sendMessage("§a最大魔法已被提升至:" + (max + 2));
    consume(player, self.typeId);
  },
});

// ex_items/red_gem.json
export const item_red_gem = defineItem({
  creative: magic_gems,
  stackedByData: false,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
  id: "red_gem",
  glint: true,
  cooldownCategory: "red_gem",
  displayName: "红宝石",
  texture: "textures/items/red_gem",
  maxStackSize: 64,
  cooldown: 6,
  onUse(self, player) {
    const max = score(player, "maxmagic");
    if (max < 40 || max > 58) {
      player.sendMessage(
        max < 40 ? "§a魔法值不足40，需用蓝宝石提升魔法值至40才能使用红宝石" : "§a最大魔法值已满",
      );
      return;
    }
    setScore(player, "maxmagic", max + 2);
    player.sendMessage("§a最大魔法已被提升至:" + (max + 2));
    consume(player, self.typeId);
  },
});
