import { item_iron_apple, item_iron_apple_enchanted, item_lapis_apple } from "../../items/food/crop.mts";
import { item_zombie_brain } from "../../items/food/raw-food.mts";
import { item_bizarre_chilli_seeds } from "../../items/food/seed.mts";
import { item_soul_staff } from "../../items/magic/staffs.mts";
import { item_stones_bag } from "../../items/ranged/bullet-bags.mts";
import * as decorations from "../../items/supplies/decorations.mts";
import { item_diamond_nugget, item_steel_nugget } from "../../items/supplies/nuggets.mts";
import { item_soul_key } from "../../items/supplies/summon-items.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_chests_abandoned_mineshaft: LootTableDefinition = defineLootTable({
  id: "l_chests_abandoned_mineshaft",
  pools: [
    {
      entries: [
        { weight: 5, item: decorations.item_red_gem_debris, count: [2, 4] },
        { weight: 10, item: decorations.item_blue_gem_debris, count: [2, 6] },
        { weight: 20, item: vanillaItems.golden_apple },
        { weight: 5, item: item_lapis_apple },
        { weight: 10, item: decorations.item_stream_stone, count: [1, 3] },
        { item: vanillaItems.enchanted_golden_apple },
        { weight: 30, item: vanillaItems.name_tag },
        { weight: 10, item: vanillaItems.book },
        { weight: 5, item: vanillaItems.iron_pickaxe },
        { weight: 5, empty: true },
      ],
    },
    {
      rolls: [3, 5],
      entries: [
        { weight: 10, item: decorations.item_unknow_book, count: [1, 2] },
        { weight: 10, item: vanillaItems.iron_ingot, count: [1, 5] },
        { weight: 10, item: vanillaItems.amethyst_shard, count: [1, 3] },
        { weight: 5, item: vanillaItems.gold_ingot, count: [1, 3] },
        { weight: 5, item: vanillaItems.redstone, count: [4, 9] },
        { weight: 5, item: vanillaItems.lapis_lazuli, count: [4, 9] },
        { weight: 3, item: vanillaItems.diamond, count: [1, 2] },
        { weight: 10, item: vanillaItems.coal, count: [3, 8] },
        { weight: 15, item: vanillaItems.bread, count: [1, 3] },
        { weight: 10, item: vanillaItems.melon_seeds, count: [2, 4] },
        { weight: 10, item: vanillaItems.pumpkin_seeds, count: [2, 4] },
        { weight: 10, item: vanillaItems.beetroot_seeds, count: [2, 4] },
      ],
    },
    {
      rolls: 3,
      entries: [
        { weight: 20, item: vanillaItems.rail, count: [4, 8] },
        { weight: 5, item: vanillaItems.powered_rail, count: [1, 4] },
        { weight: 5, item: vanillaItems.detector_rail, count: [1, 4] },
        { weight: 5, item: vanillaItems.activator_rail, count: [1, 4] },
        { weight: 15, item: vanillaItems.torch, count: [1, 16] },
      ],
    },
  ],
});
export const l_chests_monster_room: LootTableDefinition = defineLootTable({
  id: "l_chests_monster_room",
  pools: [
    {
      entries: [
        { weight: 2, item: item_iron_apple_enchanted },
        { weight: 7, item: decorations.item_red_gem_debris, count: [2, 5] },
        { weight: 10, item: decorations.item_blue_gem_debris, count: [3, 8] },
        { weight: 5, item: decorations.item_unknow_book, count: [1, 2] },
        { weight: 10, item: vanillaItems.iron_ingot, count: [1, 5] },
        { item: item_lapis_apple },
        { weight: 10, item: vanillaItems.redstone, count: [1, 4] },
        { weight: 10, item: vanillaItems.redstone, count: [1, 4] },
        { weight: 3, item: vanillaItems.amethyst_shard, count: [1, 2] },
        { weight: 10, item: vanillaItems.bread },
        { weight: 10, item: vanillaItems.golden_apple },
        { weight: 10, item: vanillaItems.wheat, count: [1, 4] },
        { weight: 10, item: vanillaItems.gunpowder, count: [1, 4] },
        { weight: 10, item: vanillaItems.string, count: [1, 4] },
        { weight: 10, item: vanillaItems.name_tag },
        { weight: 5, item: vanillaItems.bucket },
        { weight: 5, item: vanillaItems.iron_horse_armor },
        { weight: 2, item: vanillaItems.golden_horse_armor },
        { item: vanillaItems.book },
      ],
    },
  ],
});
export const l_chests_simple_dungeon: LootTableDefinition = defineLootTable({
  id: "l_chests_simple_dungeon",
  pools: [
    {
      rolls: [1, 3],
      entries: [
        { weight: 10, item: decorations.item_unknow_book, count: [1, 2] },
        { weight: 20, item: vanillaItems.saddle },
        { weight: 15, item: vanillaItems.golden_apple },
        { weight: 2, item: vanillaItems.enchanted_golden_apple },
        { weight: 15, item: vanillaItems.music_disc_13 },
        { weight: 15, item: vanillaItems.music_disc_cat },
        { weight: 20, item: vanillaItems.name_tag },
        { weight: 10, item: vanillaItems.golden_horse_armor },
        { weight: 15, item: vanillaItems.iron_horse_armor },
        { weight: 5, item: vanillaItems.diamond_horse_armor },
        { weight: 10, item: vanillaItems.book, functions: [{ kind: "enchantRandomly" }] },
      ],
    },
    {
      rolls: [1, 4],
      entries: [
        { weight: 7, item: decorations.item_red_gem_debris, count: [2, 5] },
        { weight: 10, item: decorations.item_blue_gem_debris, count: [3, 7] },
        { weight: 10, item: vanillaItems.iron_ingot, count: [1, 4] },
        { weight: 5, item: vanillaItems.gold_ingot, count: [1, 4] },
        { weight: 20, item: vanillaItems.bread },
        { weight: 20, item: vanillaItems.wheat, count: [1, 4] },
        { weight: 10, item: vanillaItems.bucket },
        { weight: 15, item: vanillaItems.redstone, count: [1, 4] },
        { weight: 15, item: vanillaItems.coal, count: [1, 4] },
        { weight: 10, item: vanillaItems.melon_seeds, count: [2, 4] },
        { weight: 10, item: vanillaItems.pumpkin_seeds, count: [2, 4] },
        { weight: 10, item: vanillaItems.beetroot_seeds, count: [2, 4] },
        { weight: 10, item: vanillaItems.wheat_seeds, count: [2, 4] },
      ],
    },
    {
      rolls: 3,
      entries: [
        { weight: 10, item: vanillaItems.bone, count: [1, 8] },
        { weight: 10, item: vanillaItems.gunpowder, count: [1, 8] },
        { weight: 10, item: vanillaItems.rotten_flesh, count: [1, 8] },
        { weight: 10, item: item_zombie_brain, count: [1, 3] },
        { item: item_lapis_apple },
        { weight: 10, item: vanillaItems.string, count: [1, 8] },
      ],
    },
  ],
});
export const l_chests_soul_room_room_boss: LootTableDefinition = defineLootTable({
  id: "l_chests_soul_room_room_boss",
  pools: [
    {
      rolls: [1, 3],
      entries: [
        { weight: 2, item: decorations.item_red_gem_debris, count: [2, 5] },
        { weight: 4, item: decorations.item_blue_gem_debris, count: [3, 7] },
        { weight: 5, item: decorations.item_unknow_book, count: [1, 3] },
        { weight: 5, item: vanillaItems.iron_ingot, count: [1, 5] },
        { item: decorations.item_soul, count: [1, 2] },
        { weight: 3, item: vanillaItems.soul_torch, count: [3, 7] },
        { weight: 3, item: vanillaItems.soul_sand, count: [3, 8] },
        { weight: 3, item: vanillaItems.soul_soil, count: [3, 8] },
        { weight: 2, item: vanillaItems.soul_lantern, count: [1, 4] },
        { item: item_soul_staff, damageFraction: [0, 0.5] },
        { weight: 2, item: vanillaItems.experience_bottle, count: [1, 4] },
        { item: item_diamond_nugget, count: [3, 12] },
        { item: decorations.item_magic_powder, count: [2, 8] },
        { item: item_bizarre_chilli_seeds, count: [1, 3] },
      ],
    },
  ],
});
export const l_chests_soul_room_room_har: LootTableDefinition = defineLootTable({
  id: "l_chests_soul_room_room_har",
  pools: [
    { rolls: [1, 4], entries: [{ item: item_soul_key }, { item: decorations.item_iron_key }] },
    {
      rolls: [1, 4],
      entries: [
        { weight: 2, item: decorations.item_red_gem_debris, count: [2, 5] },
        { weight: 4, item: decorations.item_blue_gem_debris, count: [3, 7] },
        { weight: 5, item: decorations.item_unknow_book, count: [1, 3] },
        { weight: 5, item: vanillaItems.iron_ingot, count: [1, 5] },
        { item: decorations.item_soul, count: [1, 2] },
        { weight: 3, item: vanillaItems.soul_torch, count: [3, 7] },
        { weight: 3, item: vanillaItems.soul_sand, count: [3, 8] },
        { weight: 3, item: vanillaItems.soul_soil, count: [3, 8] },
        { weight: 2, item: vanillaItems.soul_lantern, count: [1, 4] },
        { item: item_soul_staff, damageFraction: [0, 0.5] },
        { weight: 2, item: vanillaItems.experience_bottle, count: [1, 4] },
        { item: item_diamond_nugget, count: [3, 12] },
        { item: decorations.item_magic_powder, count: [2, 8] },
        { item: item_bizarre_chilli_seeds, count: [1, 3] },
      ],
    },
  ],
});
export const l_chests_soul_room_room_nor: LootTableDefinition = defineLootTable({
  id: "l_chests_soul_room_room_nor",
  pools: [
    { rolls: [1, 4], entries: [{ item: item_soul_key }, { weight: 49, item: decorations.item_iron_key }] },
    {
      rolls: [1, 4],
      entries: [
        { weight: 2, item: decorations.item_red_gem_debris, count: [2, 5] },
        { weight: 4, item: decorations.item_blue_gem_debris, count: [3, 7] },
        { weight: 5, item: decorations.item_unknow_book, count: [1, 3] },
        { weight: 5, item: vanillaItems.iron_ingot, count: [1, 5] },
        { weight: 10, item: vanillaItems.gold_ingot, count: [2, 3] },
        { weight: 5, item: decorations.item_waste, count: [1, 3] },
        { item: decorations.item_soul, count: [1, 2] },
        { weight: 3, item: vanillaItems.soul_torch, count: [3, 7] },
        { weight: 3, item: vanillaItems.soul_sand, count: [3, 8] },
        { weight: 3, item: vanillaItems.soul_soil, count: [3, 8] },
        { weight: 2, item: vanillaItems.soul_lantern, count: [1, 4] },
        { item: item_soul_staff, damageFraction: [0, 0.5] },
        { weight: 2, item: vanillaItems.experience_bottle, count: [1, 4] },
        { item: item_diamond_nugget, count: [3, 12] },
        { weight: 2, item: item_steel_nugget, count: [4, 15] },
        { item: decorations.item_magic_powder, count: [2, 8] },
        { item: item_iron_apple, count: [1, 2] },
        { item: item_bizarre_chilli_seeds, count: [1, 3] },
        { weight: 3, item: vanillaItems.quartz, count: [1, 5] },
        { weight: 3, item: vanillaItems.bone, count: [2, 6] },
        { weight: 2, item: vanillaItems.red_mushroom, count: [1, 3] },
        { weight: 2, item: vanillaItems.brown_mushroom, count: [1, 3] },
      ],
    },
  ],
});
export const l_chests_soul_room_room_small: LootTableDefinition = defineLootTable({
  id: "l_chests_soul_room_room_small",
  pools: [
    {
      rolls: [1, 4],
      entries: [
        { weight: 2, item: decorations.item_red_gem_debris, count: [1, 2] },
        { weight: 4, item: decorations.item_blue_gem_debris, count: [1, 2] },
        { weight: 5, item: decorations.item_unknow_book },
        { weight: 5, item: vanillaItems.iron_ingot, count: [1, 2] },
        { weight: 10, item: vanillaItems.gold_ingot, count: [1, 2] },
        { weight: 5, item: decorations.item_waste, count: [2, 7] },
        { item: decorations.item_soul, count: [1, 2] },
        { weight: 3, item: vanillaItems.soul_torch, count: [3, 7] },
        { weight: 3, item: vanillaItems.soul_sand, count: [3, 8] },
        { weight: 3, item: vanillaItems.soul_soil, count: [3, 8] },
        { weight: 2, item: vanillaItems.soul_lantern, count: [1, 4] },
        { item: item_soul_staff, damageFraction: [0, 0.5] },
        { weight: 2, item: vanillaItems.experience_bottle, count: [2, 5] },
        { item: item_diamond_nugget, count: [1, 8] },
        { weight: 2, item: item_steel_nugget, count: [4, 12] },
        { item: decorations.item_magic_powder, count: [2, 10] },
        { item: item_iron_apple, count: [1, 2] },
        { weight: 4, item: item_bizarre_chilli_seeds, count: [1, 3] },
        { weight: 3, item: vanillaItems.quartz, count: [1, 5] },
        { weight: 3, item: vanillaItems.bone, count: [2, 6] },
        { weight: 2, item: vanillaItems.red_mushroom, count: [1, 3] },
        { weight: 2, item: vanillaItems.brown_mushroom, count: [1, 3] },
      ],
    },
  ],
});
export const l_chests_stronghold_corridor: LootTableDefinition = defineLootTable({
  id: "l_chests_stronghold_corridor",
  pools: [
    {
      rolls: [2, 3],
      entries: [
        { weight: 7, item: decorations.item_red_gem_debris, count: [2, 5] },
        { weight: 10, item: decorations.item_blue_gem_debris, count: [3, 7] },
        { weight: 50, item: vanillaItems.ender_pearl },
        { weight: 15, item: vanillaItems.emerald, count: [1, 3] },
        { weight: 15, item: vanillaItems.diamond, count: [1, 3] },
        { weight: 50, item: vanillaItems.iron_ingot, count: [1, 5] },
        { weight: 25, item: vanillaItems.gold_ingot, count: [1, 3] },
        { weight: 25, item: vanillaItems.redstone, count: [4, 9] },
        { weight: 75, item: vanillaItems.bread, count: [1, 3] },
        { weight: 75, item: vanillaItems.apple, count: [1, 3] },
        { weight: 25, item: vanillaItems.iron_pickaxe },
        { weight: 25, item: vanillaItems.iron_sword },
        { weight: 25, item: vanillaItems.iron_chestplate },
        { weight: 25, item: vanillaItems.iron_helmet },
        { weight: 25, item: vanillaItems.iron_leggings },
        { weight: 25, item: vanillaItems.iron_boots },
        { weight: 5, item: vanillaItems.golden_apple },
        { weight: 5, item: vanillaItems.saddle },
        { weight: 5, item: vanillaItems.iron_horse_armor },
        { weight: 5, item: vanillaItems.golden_horse_armor },
        { weight: 5, item: vanillaItems.diamond_horse_armor },
        { weight: 6, item: vanillaItems.book },
        { item: item_lapis_apple },
        { item: item_stones_bag },
      ],
    },
    { entries: [{ weight: 9, empty: true }, { item: vanillaItems.eye_armor_trim_smithing_template }] },
  ],
});
export const l_chests_stronghold_crossing: LootTableDefinition = defineLootTable({
  id: "l_chests_stronghold_crossing",
  pools: [
    {
      rolls: [1, 4],
      entries: [
        { weight: 7, item: decorations.item_red_gem_debris, count: [2, 5] },
        { weight: 10, item: decorations.item_blue_gem_debris, count: [3, 7] },
        { weight: 50, item: vanillaItems.iron_ingot, count: [1, 5] },
        { weight: 25, item: vanillaItems.gold_ingot, count: [1, 3] },
        { weight: 25, item: vanillaItems.redstone, count: [4, 9] },
        { weight: 50, item: vanillaItems.coal, count: [3, 8] },
        { weight: 75, item: vanillaItems.bread, count: [1, 3] },
        { weight: 75, item: vanillaItems.apple, count: [1, 3] },
        { weight: 5, item: vanillaItems.iron_pickaxe },
        { weight: 6, item: vanillaItems.book },
        { item: item_lapis_apple },
        { weight: 75, item: vanillaItems.ink_sac, count: [1, 3] },
        { item: item_stones_bag },
      ],
    },
  ],
});
export const l_chests_stronghold_library: LootTableDefinition = defineLootTable({
  id: "l_chests_stronghold_library",
  pools: [
    {
      rolls: [2, 10],
      entries: [
        { weight: 7, item: decorations.item_red_gem_debris, count: [2, 5] },
        { weight: 10, item: decorations.item_blue_gem_debris, count: [3, 7] },
        { weight: 50, item: decorations.item_unknow_book, count: [2, 3] },
        { weight: 100, item: vanillaItems.book, count: [2, 4] },
        { weight: 100, item: vanillaItems.paper, count: [2, 7] },
        { weight: 5, item: vanillaItems.filled_map },
        { weight: 5, item: vanillaItems.compass },
        { weight: 60, item: vanillaItems.book },
        { item: item_lapis_apple },
      ],
    },
    { entries: [{ item: vanillaItems.eye_armor_trim_smithing_template }] },
  ],
});
