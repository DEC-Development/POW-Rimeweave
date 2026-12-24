import {
  block_red_lantern,
  item_blue_of_the_sea,
  item_candy_cane,
  item_christmas_cap,
  item_decrepit_atlantis,
  item_diamond_nugget,
  item_diamond_staff,
  item_emerald_nugget,
  item_everlasting_winter_heart,
  item_experience_book,
  item_experience_book_empty,
  item_gingerbread_man,
  item_gingerbread_sword,
  item_gingerbread_totem,
  item_glass_ingot,
  item_gold_yuanbao,
  item_health_nugget,
  item_herb_bag,
  item_hunter_bullet_bag,
  item_magic_powder,
  item_simple_car,
  item_simple_glider,
  item_sliver_yuanbao,
  item_soybean,
  item_village_guardian,
  item_vortex,
} from "../content.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_items_christmas_sock: LootTableDefinition = defineLootTable({
  id: "l_items_christmas_sock",
  pools: () => [
    {
      entries: [
        { weight: 3, item: item_christmas_cap },
        { item: item_gingerbread_totem },
        { weight: 2, item: item_gingerbread_sword },
        { weight: 3, item: item_candy_cane },
        { weight: 5, item: item_gingerbread_man, count: [3, 7] },
      ],
    },
  ],
});
export const l_items_experience_book: LootTableDefinition = defineLootTable({ id: "l_items_experience_book", drops: () => [item_experience_book] });
export const l_items_experience_book_empty: LootTableDefinition = defineLootTable({ id: "l_items_experience_book_empty", drops: () => [item_experience_book_empty] });
export const l_items_hunter_book: LootTableDefinition = defineLootTable({
  id: "l_items_hunter_book",
  pools: () => [
    {
      rolls: 5,
      entries: [
        { item: item_blue_of_the_sea },
        { item: vanillaItems.sponge, count: [7, 13] },
        { item: item_village_guardian },
        { item: item_vortex },
        { item: item_hunter_bullet_bag },
        { item: item_herb_bag },
        { item: item_decrepit_atlantis },
        { item: item_diamond_staff },
        { item: item_everlasting_winter_heart },
        { item: item_simple_car },
        { item: item_simple_glider },
        { item: item_glass_ingot, count: [12, 26] },
        { item: item_experience_book, count: [5, 11] },
        { item: item_health_nugget, count: [3, 7] },
        { item: item_magic_powder, count: [32, 64] },
        { item: vanillaItems.oak_log, count: [128, 512] },
        { item: item_soybean, count: [64, 128] },
        { item: vanillaItems.carrot, count: [64, 128] },
      ],
    },
  ],
});
export const l_items_red_bag: LootTableDefinition = defineLootTable({
  id: "l_items_red_bag",
  pools: () => [
    {
      entries: [
        { weight: 3, item: vanillaItems.gold_nugget, count: [9, 21] },
        { weight: 2, item: vanillaItems.gold_ingot, count: [1, 4] },
        { item: vanillaItems.diamond, count: [1, 2] },
        { weight: 2, item: item_diamond_nugget, count: [7, 18] },
        { item: vanillaItems.emerald, count: [1, 3] },
        { weight: 2, item: block_red_lantern, count: [1, 2] },
        { weight: 3, item: item_emerald_nugget, count: [7, 14] },
        { weight: 2, item: item_gold_yuanbao, count: [1, 3] },
        { weight: 2, item: item_sliver_yuanbao, count: [1, 4] },
      ],
    },
  ],
});
