import * as content from "../../content.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_chests_everlasting_winter_city_outside: LootTableDefinition = defineLootTable({
  id: "l_chests_everlasting_winter_city_outside",
  pools: () => [
    {
      rolls: [5, 7],
      entries: [
        { item: content.item_frozen_power_debris },
        { item: content.item_everlasting_winter_heart },
        { weight: 2, item: content.item_blue_gem_debris, count: [1, 5] },
        { weight: 4, item: content.item_red_gem_debris, count: [1, 3] },
        { weight: 3, item: content.item_ice_nugget, count: [4, 16] },
        { weight: 2, item: content.item_ice_ingot, count: [2, 4] },
        { weight: 2, item: vanillaItems.enchanted_book },
        { weight: 5, item: content.item_ice_cream, count: [3, 8] },
        { item: content.item_magic_ice_cream, count: [2, 4] },
        { item: vanillaItems.diamond, count: [3, 10] },
        { weight: 3, item: content.item_ice_rod, count: [4, 9] },
        { weight: 3, item: content.item_ice_heart, count: [1, 3] },
        { weight: 4, item: content.item_iron_key, count: [1, 2] },
      ],
    },
  ],
});
export const l_chests_everlasting_winter_city_tower: LootTableDefinition = defineLootTable({
  id: "l_chests_everlasting_winter_city_tower",
  pools: () => [
    { entries: [{ item: content.item_frozen_power_debris }] },
    {
      rolls: [6, 10],
      entries: [
        { item: content.item_everlasting_winter_heart },
        { item: content.item_blue_gem_debris, count: [1, 5] },
        { weight: 2, item: content.item_red_gem_debris, count: [1, 3] },
        { weight: 2, item: content.item_ice_nugget, count: [4, 16] },
        { weight: 2, item: content.item_ice_ingot, count: [2, 4] },
        { weight: 2, item: vanillaItems.enchanted_book },
        { weight: 2, item: content.item_ice_cream, count: [3, 8] },
        { item: content.item_magic_ice_cream, count: [2, 4] },
        { item: vanillaItems.diamond, count: [3, 10] },
        { item: content.item_ice_rod, count: [4, 9] },
        { item: content.item_ice_heart, count: [1, 3] },
        { item: content.item_iron_key, count: [1, 2] },
      ],
    },
  ],
});
export const l_chests_everlasting_winter_city_tower_4: LootTableDefinition = defineLootTable({
  id: "l_chests_everlasting_winter_city_tower_4",
  pools: () => [
    { entries: [{ item: content.item_everlasting_winter_heart }, { item: content.item_frozen_power_debris }] },
    {
      rolls: [6, 10],
      entries: [
        { item: content.item_blue_gem_debris, count: [1, 5] },
        { weight: 2, item: content.item_red_gem_debris, count: [1, 3] },
        { weight: 2, item: content.item_ice_nugget, count: [4, 16] },
        { weight: 2, item: content.item_ice_ingot, count: [2, 4] },
        { weight: 2, item: vanillaItems.enchanted_book },
        { weight: 2, item: content.item_ice_cream, count: [3, 8] },
        { item: content.item_magic_ice_cream, count: [2, 4] },
        { item: vanillaItems.diamond, count: [3, 10] },
        { item: content.item_ice_rod, count: [4, 9] },
        { item: content.item_ice_heart, count: [1, 3] },
        { item: content.item_iron_key, count: [1, 2] },
      ],
    },
  ],
});
export const l_chests_snow_altar: LootTableDefinition = defineLootTable({
  id: "l_chests_snow_altar",
  pools: () => [
    {
      rolls: [2, 7],
      entries: [
        { weight: 2, item: content.item_red_gem_debris, count: [1, 4] },
        { weight: 2, item: content.item_blue_gem_debris, count: [2, 7] },
        { item: content.item_magic_ice_cream },
        { item: content.item_everlasting_winter_heart },
        { item: content.item_frozen_staff },
        { item: content.item_snowball_magic_book },
        { item: content.item_ice_sword },
        { weight: 8, item: vanillaItems.snow, count: [4, 13] },
        { weight: 5, item: vanillaItems.ice, count: [3, 9] },
        { weight: 4, item: vanillaItems.packed_ice, count: [3, 9] },
        { weight: 2, item: vanillaItems.blue_ice, count: [2, 6] },
        { weight: 3, item: content.block_chiseled_ice_brick, count: [2, 6] },
        { item: content.item_ice_heart, count: [1, 2] },
        { item: content.item_ice_ingot, count: [1, 3] },
        { item: content.item_ice_rod, count: [2, 6] },
      ],
    },
  ],
});
export const l_chests_snowflake_kiosk: LootTableDefinition = defineLootTable({
  id: "l_chests_snowflake_kiosk",
  pools: () => [
    {
      rolls: [2, 5],
      entries: [
        { weight: 2, item: content.item_red_gem_debris, count: [1, 4] },
        { weight: 2, item: content.item_blue_gem_debris, count: [2, 7] },
        { item: content.item_frozen_staff },
        { item: content.item_snowball_magic_book },
        { weight: 8, item: vanillaItems.snow, count: [4, 13] },
        { weight: 5, item: vanillaItems.ice, count: [3, 9] },
        { weight: 4, item: vanillaItems.packed_ice, count: [3, 9] },
        { weight: 2, item: vanillaItems.blue_ice, count: [2, 6] },
        { weight: 3, item: content.block_chiseled_ice_brick, count: [2, 6] },
        { item: content.item_ice_ingot, count: [1, 3] },
        { item: content.item_ice_rod, count: [2, 6] },
      ],
    },
  ],
});
export const l_chests_snowflake_tower: LootTableDefinition = defineLootTable({
  id: "l_chests_snowflake_tower",
  pools: () => [
    {
      rolls: [2, 5],
      entries: [
        { weight: 2, item: content.item_red_gem_debris, count: [1, 4] },
        { weight: 2, item: content.item_blue_gem_debris, count: [2, 7] },
        { item: content.item_frozen_staff },
        { item: content.item_snowball_magic_book },
        { weight: 8, item: vanillaItems.snow, count: [4, 13] },
        { weight: 5, item: vanillaItems.ice, count: [3, 9] },
        { weight: 4, item: vanillaItems.packed_ice, count: [3, 9] },
        { weight: 2, item: vanillaItems.blue_ice, count: [2, 6] },
        { weight: 3, item: content.block_chiseled_ice_brick, count: [2, 6] },
        { item: content.item_ice_ingot, count: [1, 3] },
        { item: content.item_ice_rod, count: [2, 6] },
      ],
    },
  ],
});
