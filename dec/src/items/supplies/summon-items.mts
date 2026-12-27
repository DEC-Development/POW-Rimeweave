import { defineItem } from "@dec-development/rimeweave/item";
import { world, type ItemType, type Player } from "@dec-development/rimeweave/runtime";
import { summon_items } from "../../creative.mts";

// 用实际主手格扣一件，扣除失败时不推进召唤台状态。
export function consumeSummonItem(player: Player, item: ItemType) {
  if (!world.matchesType(player.equipment.get("mainhand"), item)) return false;
  return player.gameMode === "creative" || player.inventory?.exchange([
    { slot: player.selectedSlot, consume: item, count: 1 },
  ]) === true;
}

export const item_ash_key = defineItem({
  creative: summon_items,
  id: "ash_key",
  glint: false,
  displayName: "灰烬钥匙",
  texture: "textures/items/ash_key",
  maxStackSize: 64,
});

export const item_bat_bait = defineItem({
  creative: summon_items,
  stackedByData: false,
  id: "bat_bait",
  glint: true,
  displayName: "蝙蝠诱饵",
  texture: "textures/items/bat_bait",
  maxStackSize: 64,
});

export const item_book_of_deep = defineItem({
  creative: summon_items,
  id: "book_of_deep",
  glint: true,
  displayName: "深渊之书",
  texture: "textures/items/book_of_deep",
  maxStackSize: 64,
});

export const item_challenge_of_ash = defineItem({
  creative: summon_items,
  id: "challenge_of_ash",
  glint: true,
  displayName: "灰烬挑战书",
  texture: "textures/items/challenge_of_ash",
  maxStackSize: 64,
});

export const item_dark_pearl = defineItem({
  creative: summon_items,
  id: "dark_pearl",
  glint: true,
  displayName: "暗黑珍珠",
  texture: "textures/items/dark_pearl",
  maxStackSize: 64,
});

export const item_dark_stone = defineItem({
  creative: summon_items,
  stackedByData: false,
  id: "dark_stone",
  glint: true,
  displayName: "黑暗石",
  texture: "textures/items/dark_stone",
  maxStackSize: 64,
});

export const item_entity_soul = defineItem({
  creative: summon_items,
  id: "entity_soul",
  glint: true,
  displayName: "实体灵魂",
  texture: "textures/items/entity_soul",
  maxStackSize: 64,
});

export const item_frozen_power = defineItem({
  creative: summon_items,
  stackedByData: true,
  id: "frozen_power",
  glint: true,
  displayName: "冰霜能量",
  texture: "textures/items/frozen_power",
  maxStackSize: 64,
  handEquipped: true,
});

export const item_magic_chest_debris = defineItem({
  creative: summon_items,
  stackedByData: false,
  id: "magic_chest_debris",
  glint: true,
  displayName: "魔法箱子碎片",
  texture: "textures/items/magic_chest_debris",
  maxStackSize: 64,
});

export const item_mysterious_key = defineItem({
  creative: summon_items,
  stackedByData: false,
  id: "mysterious_key",
  glint: true,
  displayName: "神秘钥匙",
  texture: "textures/items/mysterious_key",
  maxStackSize: 64,
});

export const item_nature_essence = defineItem({
  creative: summon_items,
  stackedByData: false,
  id: "nature_essence",
  glint: true,
  displayName: "自然精华",
  texture: "textures/items/nature_essence",
  maxStackSize: 64,
});

export const item_soul_key = defineItem({
  creative: summon_items,
  id: "soul_key",
  glint: false,
  displayName: "灵魂钥匙",
  texture: "textures/items/soul_key",
  maxStackSize: 64,
});
