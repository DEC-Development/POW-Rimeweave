import * as refs from "../references.mts";
import { l_items_experience_book, l_items_experience_book_empty } from "../../loot/items.mts";
import { item } from "@dec-development/rimeweave/item";
import { consume } from "../use.mts";
import { enchantedBook } from "../../creative.mts";

export const item_experience_book = item(refs.item_experience_book, {
  creative: enchantedBook,
  use: { durationTicks: 200, movementModifier: 0.7 },
  glint: true,
  fuelTicks: 400,
  cooldownCategory: "experience_book",
  name: "经验书",
  texture: "textures/items/experience_book",
  maxStackSize: 64,
  handEquipped: true,
  cooldown: 10,
  onUse(self, player) {
    player.addLevels(2);
    consume(player, self.typeId);
    if (player.experience.level >= 12) player.giveLoot(l_items_experience_book_empty);
  },
});

export const item_experience_book_empty = item(refs.item_experience_book_empty, {
  creative: enchantedBook,
  use: { durationTicks: 200, movementModifier: 0.7 },
  fuelTicks: 200,
  cooldownCategory: "experience_book",
  name: "空的经验书",
  texture: "textures/items/experience_book",
  maxStackSize: 64,
  handEquipped: false,
  cooldown: 10,
  onUse(self, player) {
    if (player.experience.level <= 11) player.sendMessage("§a如此干涸的经验谁会渴望呢？");
    if (player.experience.level >= 12) consume(player, self.typeId);
    if (player.experience.level >= 12) player.giveLoot(l_items_experience_book);
    if (player.experience.level >= 12) player.addLevels(-2);
  },
});

export const item_experience_book_pro_empty = item("experience_book_pro_empty", {
  creative: enchantedBook,
  use: { durationTicks: 200, movementModifier: 0.7 },
  fuelTicks: 200,
  cooldownCategory: "experience_book",
  name: "空的汲取之书",
  texture: "textures/items/experience_book_pro_empty",
  maxStackSize: 64,
  handEquipped: false,
  cooldown: 10,
  onUse(self, player) {
    if (player.experience.level >= 2) consume(player, self.typeId);
    if (player.experience.level >= 2) player.giveLoot(l_items_experience_book);
    if (player.experience.level >= 2) player.addLevels(-2);
  },
});
