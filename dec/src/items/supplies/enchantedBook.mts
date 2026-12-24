import { defineItem } from "@dec-development/rimeweave/item";
import { consume } from "../../player.mts";
import { enchantedBook } from "../../creative.mts";
import * as loot from "../../loot/index.mts";

// ex_items/experience_book.json
export const item_experience_book = defineItem({
  creative: enchantedBook,
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "experience_book",
  glint: true,
  fuelTicks: 400,
  cooldownCategory: "experience_book",
  displayName: "经验书",
  texture: "textures/items/experience_book",
  maxStackSize: 64,
  handEquipped: true,
  cooldown: 10,
  onUse(self, player) {
    player.addLevels(2);
    consume(player, self.typeId);
    if (player.experience.level >= 12) player.giveLoot(loot.l_items_experience_book_empty);
  },
});

// ex_items/experience_book_empty.json
export const item_experience_book_empty = defineItem({
  creative: enchantedBook,
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "experience_book_empty",
  fuelTicks: 200,
  cooldownCategory: "experience_book",
  displayName: "空的经验书",
  texture: "textures/items/experience_book",
  maxStackSize: 64,
  handEquipped: false,
  cooldown: 10,
  onUse(self, player) {
    if (player.experience.level <= 11) player.sendMessage("§a如此干涸的经验谁会渴望呢？");
    if (player.experience.level >= 12) consume(player, self.typeId);
    if (player.experience.level >= 12) player.giveLoot(loot.l_items_experience_book);
    if (player.experience.level >= 12) player.addLevels(-2);
  },
});

// ex_items/experience_book_pro_empty.json
export const item_experience_book_pro_empty = defineItem({
  creative: enchantedBook,
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "experience_book_pro_empty",
  fuelTicks: 200,
  cooldownCategory: "experience_book",
  displayName: "空的汲取之书",
  texture: "textures/items/experience_book_pro_empty",
  maxStackSize: 64,
  handEquipped: false,
  cooldown: 10,
  onUse(self, player) {
    if (player.experience.level >= 2) consume(player, self.typeId);
    if (player.experience.level >= 2) player.giveLoot(loot.l_items_experience_book);
    if (player.experience.level >= 2) player.addLevels(-2);
  },
});
