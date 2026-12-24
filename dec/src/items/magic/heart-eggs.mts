import { setHeartLevel } from "../../player/hearts.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { consume } from "../use.mts";
import { heart_eggs } from "../../creative.mts";

// ex_items/ender_egg.json
export const item_ender_egg = defineItem({
  creative: heart_eggs,
  stackedByData: false,
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "ender_egg",
  glint: true,
  cooldownCategory: "ender_egg",
  displayName: "末影蛋",
  texture: "textures/items/ender_egg",
  maxStackSize: 64,
  cooldown: 6,
  onUse(self, player) {
    // 每次使用只升一级，不能跳过上一阶段。
    if (player.tags.includes("hpl6")) {
      setHeartLevel(player, 7);
      player.sendMessage("§a生命值10->11");
      consume(player, self.typeId);
      return;
    }
    if (player.tags.includes("hpl7")) {
      setHeartLevel(player, 8);
      player.sendMessage("§a生命值11->12，生命值已满");
      consume(player, self.typeId);
      return;
    }
  },
});

// ex_items/heart_egg.json
export const item_heart_egg = defineItem({
  creative: heart_eggs,
  stackedByData: false,
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "heart_egg",
  glint: true,
  cooldownCategory: "heart_egg",
  displayName: "活力蛋",
  texture: "textures/items/heart_egg",
  maxStackSize: 64,
  cooldown: 6,
  onUse(self, player) {
    // 每次使用只升一级，不能跳过上一阶段。
    if (player.tags.includes("hpl1")) {
      setHeartLevel(player, 2);
      player.sendMessage("§a生命值5->6");
      consume(player, self.typeId);
      return;
    }
    if (player.tags.includes("hpl2")) {
      setHeartLevel(player, 3);
      player.sendMessage("§a生命值6->7");
      consume(player, self.typeId);
      return;
    }
    if (player.tags.includes("hpl3")) {
      setHeartLevel(player, 4);
      player.sendMessage("§a生命值7->8，需用迸发蛋进一步提升生命值");
      consume(player, self.typeId);
      return;
    }
  },
});

// ex_items/spurt_egg.json
export const item_spurt_egg = defineItem({
  creative: heart_eggs,
  stackedByData: false,
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "spurt_egg",
  glint: true,
  cooldownCategory: "spurt_egg",
  displayName: "迸发蛋",
  texture: "textures/items/spurt_egg",
  maxStackSize: 64,
  cooldown: 6,
  onUse(self, player) {
    // 每次使用只升一级，不能跳过上一阶段。
    if (player.tags.includes("hpl4")) {
      setHeartLevel(player, 5);
      player.sendMessage("§a生命值8->9");
      consume(player, self.typeId);
      return;
    }
    if (player.tags.includes("hpl5")) {
      setHeartLevel(player, 6);
      player.sendMessage("§a生命值9->10，需用末影蛋进一步提升生命值");
      consume(player, self.typeId);
      return;
    }
  },
});
