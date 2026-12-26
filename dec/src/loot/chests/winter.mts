import { block_chiseled_ice_brick } from "../../blocks/nature.mts";
import { item_ice_cream, item_magic_ice_cream } from "../../items/food/misc-food.mts";
import { item_snowball_magic_book } from "../../items/magic/magic-books.mts";
import { item_frozen_staff } from "../../items/magic/staffs.mts";
import { item_ice_sword } from "../../items/melee/sword.mts";
import {
  item_blue_gem_debris,
  item_frozen_power_debris,
  item_ice_heart,
  item_iron_key,
  item_red_gem_debris,
} from "../../items/supplies/decorations.mts";
import { item_ice_ingot } from "../../items/supplies/ingots.mts";
import { item_everlasting_winter_heart } from "../../items/supplies/night-event-items.mts";
import { item_ice_nugget } from "../../items/supplies/nuggets.mts";
import { item_ice_rod } from "../../items/supplies/sticks-and-rods.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_chests_everlasting_winter_city_outside: LootTableDefinition = defineLootTable({
  id: "l_chests_everlasting_winter_city_outside",
  pools: [
    {
      rolls: [5, 7],
      entries: [
        { item: item_frozen_power_debris },
        { item: item_everlasting_winter_heart },
        { weight: 2, item: item_blue_gem_debris, count: [1, 5] },
        { weight: 4, item: item_red_gem_debris, count: [1, 3] },
        { weight: 3, item: item_ice_nugget, count: [4, 16] },
        { weight: 2, item: item_ice_ingot, count: [2, 4] },
        { weight: 2, item: vanillaItems.enchanted_book, enchantLevels: { levels: 30, treasure: true } },
        { weight: 5, item: item_ice_cream, count: [3, 8] },
        { item: item_magic_ice_cream, count: [2, 4] },
        { item: vanillaItems.diamond, count: [3, 10] },
        { weight: 3, item: item_ice_rod, count: [4, 9] },
        { weight: 3, item: item_ice_heart, count: [1, 3] },
        { weight: 4, item: item_iron_key, count: [1, 2] },
      ],
    },
  ],
});
export const l_chests_everlasting_winter_city_tower: LootTableDefinition = defineLootTable({
  id: "l_chests_everlasting_winter_city_tower",
  pools: [
    { entries: [{ item: item_frozen_power_debris }] },
    {
      rolls: [6, 10],
      entries: [
        { item: item_everlasting_winter_heart },
        { item: item_blue_gem_debris, count: [1, 5] },
        { weight: 2, item: item_red_gem_debris, count: [1, 3] },
        { weight: 2, item: item_ice_nugget, count: [4, 16] },
        { weight: 2, item: item_ice_ingot, count: [2, 4] },
        { weight: 2, item: vanillaItems.enchanted_book, enchantLevels: { levels: 30, treasure: true } },
        { weight: 2, item: item_ice_cream, count: [3, 8] },
        { item: item_magic_ice_cream, count: [2, 4] },
        { item: vanillaItems.diamond, count: [3, 10] },
        { item: item_ice_rod, count: [4, 9] },
        { item: item_ice_heart, count: [1, 3] },
        { item: item_iron_key, count: [1, 2] },
      ],
    },
  ],
});
export const l_chests_everlasting_winter_city_tower_4: LootTableDefinition = defineLootTable({
  id: "l_chests_everlasting_winter_city_tower_4",
  pools: [
    { entries: [{ item: item_everlasting_winter_heart }, { item: item_frozen_power_debris }] },
    {
      rolls: [6, 10],
      entries: [
        { item: item_blue_gem_debris, count: [1, 5] },
        { weight: 2, item: item_red_gem_debris, count: [1, 3] },
        { weight: 2, item: item_ice_nugget, count: [4, 16] },
        { weight: 2, item: item_ice_ingot, count: [2, 4] },
        { weight: 2, item: vanillaItems.enchanted_book, enchantLevels: { levels: 30, treasure: true } },
        { weight: 2, item: item_ice_cream, count: [3, 8] },
        { item: item_magic_ice_cream, count: [2, 4] },
        { item: vanillaItems.diamond, count: [3, 10] },
        { item: item_ice_rod, count: [4, 9] },
        { item: item_ice_heart, count: [1, 3] },
        { item: item_iron_key, count: [1, 2] },
      ],
    },
  ],
});
export const l_chests_snow_altar: LootTableDefinition = defineLootTable({
  id: "l_chests_snow_altar",
  pools: [
    {
      rolls: [2, 7],
      entries: [
        { weight: 2, item: item_red_gem_debris, count: [1, 4] },
        { weight: 2, item: item_blue_gem_debris, count: [2, 7] },
        { item: item_magic_ice_cream },
        { item: item_everlasting_winter_heart },
        { item: item_frozen_staff },
        { item: item_snowball_magic_book },
        { item: item_ice_sword },
        { weight: 8, item: vanillaItems.snow, count: [4, 13] },
        { weight: 5, item: vanillaItems.ice, count: [3, 9] },
        { weight: 4, item: vanillaItems.packed_ice, count: [3, 9] },
        { weight: 2, item: vanillaItems.blue_ice, count: [2, 6] },
        { weight: 3, item: block_chiseled_ice_brick, count: [2, 6] },
        { item: item_ice_heart, count: [1, 2] },
        { item: item_ice_ingot, count: [1, 3] },
        { item: item_ice_rod, count: [2, 6] },
      ],
    },
  ],
});
export const l_chests_snowflake_kiosk: LootTableDefinition = defineLootTable({
  id: "l_chests_snowflake_kiosk",
  pools: [
    {
      rolls: [2, 5],
      entries: [
        { weight: 2, item: item_red_gem_debris, count: [1, 4] },
        { weight: 2, item: item_blue_gem_debris, count: [2, 7] },
        { item: item_frozen_staff },
        { item: item_snowball_magic_book },
        { weight: 8, item: vanillaItems.snow, count: [4, 13] },
        { weight: 5, item: vanillaItems.ice, count: [3, 9] },
        { weight: 4, item: vanillaItems.packed_ice, count: [3, 9] },
        { weight: 2, item: vanillaItems.blue_ice, count: [2, 6] },
        { weight: 3, item: block_chiseled_ice_brick, count: [2, 6] },
        { item: item_ice_ingot, count: [1, 3] },
        { item: item_ice_rod, count: [2, 6] },
      ],
    },
  ],
});
export const l_chests_snowflake_tower: LootTableDefinition = defineLootTable({
  id: "l_chests_snowflake_tower",
  pools: [
    {
      rolls: [2, 5],
      entries: [
        { weight: 2, item: item_red_gem_debris, count: [1, 4] },
        { weight: 2, item: item_blue_gem_debris, count: [2, 7] },
        { item: item_frozen_staff },
        { item: item_snowball_magic_book },
        { weight: 8, item: vanillaItems.snow, count: [4, 13] },
        { weight: 5, item: vanillaItems.ice, count: [3, 9] },
        { weight: 4, item: vanillaItems.packed_ice, count: [3, 9] },
        { weight: 2, item: vanillaItems.blue_ice, count: [2, 6] },
        { weight: 3, item: block_chiseled_ice_brick, count: [2, 6] },
        { item: item_ice_ingot, count: [1, 3] },
        { item: item_ice_rod, count: [2, 6] },
      ],
    },
  ],
});
