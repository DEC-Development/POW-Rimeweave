import { item } from "@dec-development/rimeweave/item";
import { world, type ItemType, type Player } from "@dec-development/rimeweave/runtime";
import { summon_items } from "../../creative.mts";

// 用实际主手格扣一件，扣除失败时不推进召唤台状态。
export function consumeSummonItem(player: Player, item: ItemType) {
  if (!world.matchesType(player.equipment.get("mainhand"), item)) return false;
  return player.gameMode === "creative" || player.inventory?.exchange([
    { slot: player.selectedSlot, consume: item, count: 1 },
  ]) === true;
}

export const item_ash_key = item("ash_key", {
  creative: summon_items,
  glint: false,
  name: "灰烬钥匙",
  texture: "textures/items/ash_key",
  maxStackSize: 64,
});

export const item_bat_bait = item("bat_bait", {
  creative: summon_items,
  stackedByData: false,
  glint: true,
  name: "蝙蝠诱饵",
  texture: "textures/items/bat_bait",
  maxStackSize: 64,
});

export const item_book_of_deep = item("book_of_deep", {
  creative: summon_items,
  glint: true,
  name: "深渊之书",
  texture: "textures/items/book_of_deep",
  maxStackSize: 64,
});

export const item_challenge_of_ash = item("challenge_of_ash", {
  creative: summon_items,
  glint: true,
  name: "灰烬挑战书",
  texture: "textures/items/challenge_of_ash",
  maxStackSize: 64,
});

export const item_dark_pearl = item("dark_pearl", {
  creative: summon_items,
  glint: true,
  name: "暗黑珍珠",
  texture: "textures/items/dark_pearl",
  maxStackSize: 64,
});

export const item_dark_stone = item("dark_stone", {
  creative: summon_items,
  stackedByData: false,
  glint: true,
  name: "黑暗石",
  texture: "textures/items/dark_stone",
  maxStackSize: 64,
});

export const item_entity_soul = item("entity_soul", {
  creative: summon_items,
  glint: true,
  name: "实体灵魂",
  texture: "textures/items/entity_soul",
  maxStackSize: 64,
});

export const item_frozen_power = item("frozen_power", {
  creative: summon_items,
  stackedByData: true,
  glint: true,
  name: "冰霜能量",
  texture: "textures/items/frozen_power",
  maxStackSize: 64,
  handEquipped: true,
});

export const item_magic_chest_debris = item("magic_chest_debris", {
  creative: summon_items,
  stackedByData: false,
  glint: true,
  name: "魔法箱子碎片",
  texture: "textures/items/magic_chest_debris",
  maxStackSize: 64,
});

export const item_mysterious_key = item("mysterious_key", {
  creative: summon_items,
  stackedByData: false,
  glint: true,
  name: "神秘钥匙",
  texture: "textures/items/mysterious_key",
  maxStackSize: 64,
});

export const item_nature_essence = item("nature_essence", {
  creative: summon_items,
  stackedByData: false,
  glint: true,
  name: "自然精华",
  texture: "textures/items/nature_essence",
  maxStackSize: 64,
});

export const item_soul_key = item("soul_key", {
  creative: summon_items,
  glint: false,
  name: "灵魂钥匙",
  texture: "textures/items/soul_key",
  maxStackSize: 64,
});
