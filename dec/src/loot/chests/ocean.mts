import * as content from "../../content.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_chests_buriedtreasure: LootTableDefinition = defineLootTable({
  id: "l_chests_buriedtreasure",
  pools: () => [
    { entries: [{ item: vanillaItems.heart_of_the_sea }] },
    {
      rolls: [5, 12],
      entries: [
        { weight: 8, item: content.item_red_gem_debris, count: [1, 3] },
        { weight: 6, item: content.item_blue_gem_debris, count: [2, 5] },
        { weight: 5, item: vanillaItems.prismarine_crystals, count: [1, 5] },
        { weight: 20, item: vanillaItems.iron_ingot, count: [3, 5] },
        { weight: 30, item: content.item_coral_ingot, count: [2, 8] },
        { weight: 5, item: content.item_lapis_apple },
        { weight: 10, item: vanillaItems.gold_ingot, count: [1, 5] },
        { weight: 10, item: vanillaItems.tnt, count: [1, 2] },
        { weight: 15, item: vanillaItems.diamond },
        { weight: 5, item: vanillaItems.music_disc_wait },
        { weight: 5, item: vanillaItems.music_disc_mellohi },
        { weight: 10, item: vanillaItems.name_tag },
        { weight: 20, item: vanillaItems.chainmail_chestplate },
        { weight: 20, item: vanillaItems.chainmail_helmet },
        { weight: 20, item: vanillaItems.chainmail_leggings },
        { weight: 20, item: vanillaItems.chainmail_boots },
        { weight: 5, item: vanillaItems.writable_book, count: [1, 2] },
        { weight: 10, item: vanillaItems.lead, count: [1, 3] },
        { weight: 3, item: vanillaItems.experience_bottle },
        { weight: 15, item: vanillaItems.potion },
        { weight: 10, item: vanillaItems.potion },
        { item: vanillaItems.cake },
        { weight: 3, item: content.item_blue_gem_hat },
      ],
    },
  ],
});
export const l_chests_pirate_fleet_dark_oak_ship_normal: LootTableDefinition = defineLootTable({
  id: "l_chests_pirate_fleet_dark_oak_ship_normal",
  pools: () => [
    {
      rolls: 5,
      entries: [
        { weight: 2, item: content.item_red_gem_debris, count: [2, 5] },
        { weight: 4, item: content.item_blue_gem_debris, count: [3, 7] },
        { item: content.item_diamond_nugget, count: [11, 27] },
        { item: vanillaItems.compass },
        { item: content.item_lapis_apple },
        { item: vanillaItems.filled_map },
        { item: vanillaItems.clock },
        { item: content.item_flintlock },
        { item: content.item_scimitar },
        { item: content.item_short_flintlock },
        { weight: 2, item: vanillaItems.gunpowder, count: [3, 7] },
        { weight: 3, item: content.item_flintlock_bullet, count: [7, 24] },
        { weight: 3, item: content.item_coral_ingot, count: [1, 8] },
        { weight: 5, item: vanillaItems.iron_ingot, count: [1, 5] },
        { item: vanillaItems.diamond, count: [1, 3] },
        { weight: 2, item: vanillaItems.gold_ingot, count: [1, 2] },
        { weight: 10, item: vanillaItems.cod, count: [4, 8] },
        { weight: 4, item: vanillaItems.carrot, count: [3, 8] },
        { weight: 10, item: vanillaItems.salmon, count: [3, 8] },
        { weight: 4, item: vanillaItems.apple, count: [1, 3] },
      ],
    },
  ],
});
export const l_chests_pirate_fleet_oak_ship_normal: LootTableDefinition = defineLootTable({
  id: "l_chests_pirate_fleet_oak_ship_normal",
  pools: () => [
    { entries: [{ item: vanillaItems.filled_map }] },
    {
      rolls: 5,
      entries: [
        { weight: 2, item: content.item_red_gem_debris, count: [2, 5] },
        { weight: 4, item: content.item_blue_gem_debris, count: [3, 7] },
        { item: content.item_diamond_nugget, count: [11, 27] },
        { item: vanillaItems.compass },
        { item: content.item_lapis_apple },
        { item: vanillaItems.filled_map },
        { item: vanillaItems.clock },
        { item: content.item_flintlock },
        { item: content.item_scimitar },
        { item: content.item_short_flintlock },
        { weight: 2, item: vanillaItems.gunpowder, count: [3, 7] },
        { weight: 3, item: content.item_flintlock_bullet, count: [7, 24] },
        { weight: 15, item: content.item_coral_ingot, count: [1, 8] },
        { weight: 2, item: vanillaItems.iron_ingot, count: [1, 5] },
        { item: vanillaItems.diamond, count: [1, 3] },
        { weight: 2, item: vanillaItems.gold_ingot, count: [1, 5] },
      ],
    },
  ],
});
export const l_chests_pirate_fleet_spruce_ship_normal: LootTableDefinition = defineLootTable({
  id: "l_chests_pirate_fleet_spruce_ship_normal",
  pools: () => [
    {
      rolls: 5,
      entries: [
        { item: vanillaItems.filled_map },
        { weight: 4, item: content.item_blue_gem_debris, count: [2, 4] },
        { item: content.item_diamond_nugget, count: [8, 19] },
        { item: vanillaItems.compass },
        { item: content.item_emerald_apple },
        { item: vanillaItems.filled_map },
        { item: vanillaItems.clock },
        { item: content.item_flintlock },
        { item: content.item_village_guardian },
        { item: content.item_short_flintlock },
        { weight: 2, item: vanillaItems.gunpowder, count: [3, 7] },
        { weight: 3, item: content.item_flintlock_bullet, count: [7, 24] },
        { item: content.item_coral_ingot, count: [1, 3] },
        { weight: 2, item: vanillaItems.iron_ingot, count: [1, 5] },
        { item: vanillaItems.diamond, count: [1, 3] },
        { weight: 2, item: vanillaItems.gold_ingot, count: [1, 5] },
        { weight: 5, item: vanillaItems.emerald, count: [2, 5] },
      ],
    },
  ],
});
export const l_chests_shipwreck: LootTableDefinition = defineLootTable({
  id: "l_chests_shipwreck",
  pools: () => [
    { entries: [{ item: vanillaItems.filled_map }] },
    {
      rolls: 3,
      entries: [
        { weight: 2, item: content.item_red_gem_debris, count: [2, 5] },
        { weight: 4, item: content.item_blue_gem_debris, count: [3, 7] },
        { item: vanillaItems.compass },
        { item: content.item_lapis_apple },
        { item: vanillaItems.filled_map },
        { item: vanillaItems.clock },
        { weight: 20, item: vanillaItems.paper, count: [1, 10] },
        { weight: 10, item: vanillaItems.feather, count: [1, 5] },
        { weight: 25, item: content.item_coral_ingot, count: [1, 8] },
        { weight: 5, item: vanillaItems.book, count: [1, 5] },
        { item: content.item_stones_bag },
      ],
    },
    {
      entries: [{ weight: 5, empty: true }, { item: vanillaItems.coast_armor_trim_smithing_template, count: 2 }],
    },
  ],
});
export const l_chests_shipwrecksupply: LootTableDefinition = defineLootTable({
  id: "l_chests_shipwrecksupply",
  pools: () => [
    {
      rolls: [3, 10],
      entries: [
        { weight: 2, item: content.item_red_gem_debris, count: [2, 5] },
        { weight: 4, item: content.item_blue_gem_debris, count: [3, 7] },
        { weight: 8, item: vanillaItems.paper, count: [1, 12] },
        { weight: 7, item: vanillaItems.potato, count: [2, 6] },
        { weight: 7, item: content.item_coral_ingot, count: [1, 8] },
        { weight: 7, item: vanillaItems.poisonous_potato, count: [2, 6] },
        { weight: 7, item: vanillaItems.carrot, count: [4, 8] },
        { weight: 7, item: vanillaItems.wheat, count: [8, 21] },
        { weight: 6, item: vanillaItems.coal, count: [2, 8] },
        { weight: 5, item: vanillaItems.rotten_flesh, count: [5, 24] },
        { weight: 2, item: vanillaItems.bamboo, count: [1, 3] },
        { weight: 2, item: vanillaItems.pumpkin, count: [1, 3] },
        { weight: 3, item: vanillaItems.gunpowder, count: [1, 5] },
        { item: vanillaItems.tnt, count: [1, 2] },
        { weight: 3, item: vanillaItems.leather_helmet },
        { weight: 3, item: vanillaItems.leather_chestplate },
        { weight: 3, item: vanillaItems.leather_leggings },
        { weight: 3, item: vanillaItems.leather_boots },
        { weight: 10, item: vanillaItems.suspicious_stew },
        { item: content.item_lapis_apple },
        { item: content.item_stones_bag },
      ],
    },
    {
      entries: [{ weight: 5, empty: true }, { item: vanillaItems.coast_armor_trim_smithing_template, count: 2 }],
    },
  ],
});
export const l_chests_shipwrecktreasure: LootTableDefinition = defineLootTable({
  id: "l_chests_shipwrecktreasure",
  pools: () => [
    {
      rolls: [3, 6],
      entries: [
        { weight: 10, item: content.item_unknow_book },
        { weight: 90, item: vanillaItems.iron_ingot, count: [1, 5] },
        { weight: 10, item: vanillaItems.gold_ingot, count: [1, 5] },
        { weight: 40, item: vanillaItems.emerald, count: [1, 5] },
        { weight: 60, item: content.item_coral_ingot, count: [1, 8] },
        { weight: 5, item: vanillaItems.diamond },
        { weight: 5, item: vanillaItems.experience_bottle },
      ],
    },
    {
      rolls: [2, 5],
      entries: [
        { weight: 50, item: vanillaItems.iron_nugget, count: [1, 10] },
        { weight: 10, item: vanillaItems.gold_nugget, count: [1, 10] },
        { item: content.item_lapis_apple },
        { weight: 20, item: vanillaItems.lapis_lazuli, count: [1, 10] },
        { weight: 7, item: content.item_red_gem_debris, count: [2, 5] },
        { weight: 10, item: content.item_blue_gem_debris, count: [3, 7] },
        { item: content.item_stones_bag },
      ],
    },
    {
      entries: [{ weight: 5, empty: true }, { item: vanillaItems.coast_armor_trim_smithing_template, count: 2 }],
    },
  ],
});
export const l_chests_underwater_ruin_big: LootTableDefinition = defineLootTable({
  id: "l_chests_underwater_ruin_big",
  pools: () => [
    {
      rolls: [2, 4],
      entries: [
        { weight: 3, item: content.item_red_gem_debris, count: [2, 5] },
        { weight: 5, item: content.item_blue_gem_debris, count: [3, 7] },
        { weight: 10, item: vanillaItems.coal, count: [1, 4] },
        { weight: 10, item: vanillaItems.gold_nugget, count: [1, 3] },
        { weight: 15, item: content.item_coral_ingot, count: [1, 8] },
        { item: vanillaItems.emerald },
        { weight: 10, item: vanillaItems.wheat, count: [2, 3] },
      ],
    },
    {
      rolls: [1, 2],
      entries: [
        { weight: 2, item: content.item_unknow_book },
        { item: vanillaItems.golden_apple },
        { weight: 5, item: vanillaItems.book },
        { item: vanillaItems.leather_chestplate },
        { item: vanillaItems.golden_helmet },
        { weight: 5, item: vanillaItems.fishing_rod },
        { weight: 10, item: vanillaItems.filled_map },
        { item: content.item_lapis_apple },
      ],
    },
  ],
});
export const l_chests_underwater_ruin_small: LootTableDefinition = defineLootTable({
  id: "l_chests_underwater_ruin_small",
  pools: () => [
    {
      rolls: [2, 8],
      entries: [
        { weight: 3, item: content.item_red_gem_debris, count: [2, 5] },
        { weight: 5, item: content.item_blue_gem_debris, count: [3, 7] },
        { weight: 10, item: vanillaItems.coal, count: [1, 4] },
        { weight: 10, item: content.item_coral_ingot, count: [1, 8] },
        { weight: 2, item: vanillaItems.stone_axe },
        { weight: 5, item: vanillaItems.rotten_flesh },
        { item: vanillaItems.emerald },
        { weight: 10, item: vanillaItems.wheat, count: [2, 3] },
      ],
    },
    {
      entries: [
        { item: vanillaItems.leather_chestplate },
        { item: vanillaItems.golden_helmet },
        { weight: 5, item: vanillaItems.fishing_rod },
        { weight: 5, item: vanillaItems.filled_map },
        { item: content.item_lapis_apple },
      ],
    },
  ],
});
