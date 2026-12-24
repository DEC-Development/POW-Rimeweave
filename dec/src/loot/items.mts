import * as content from "../content.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_items_christmas_sock: LootTableDefinition = defineLootTable({
  id: "l_items_christmas_sock",
  pools: () => [
    {
      entries: [
        { weight: 3, item: content.item_christmas_cap },
        { item: content.item_gingerbread_totem },
        { weight: 2, item: content.item_gingerbread_sword },
        { weight: 3, item: content.item_candy_cane },
        { weight: 5, item: content.item_gingerbread_man, count: [3, 7] },
      ],
    },
  ],
});
export const l_items_experience_book: LootTableDefinition = defineLootTable({ id: "l_items_experience_book", drops: () => [content.item_experience_book] });
export const l_items_experience_book_empty: LootTableDefinition = defineLootTable({ id: "l_items_experience_book_empty", drops: () => [content.item_experience_book_empty] });
export const l_items_hunter_book: LootTableDefinition = defineLootTable({
  id: "l_items_hunter_book",
  pools: () => [
    {
      rolls: 5,
      entries: [
        { item: content.item_blue_of_the_sea },
        { item: vanillaItems.sponge, count: [7, 13] },
        { item: content.item_village_guardian },
        { item: content.item_vortex },
        { item: content.item_hunter_bullet_bag },
        { item: content.item_herb_bag },
        { item: content.item_decrepit_atlantis },
        { item: content.item_diamond_staff },
        { item: content.item_everlasting_winter_heart },
        { item: content.item_simple_car },
        { item: content.item_simple_glider },
        { item: content.item_glass_ingot, count: [12, 26] },
        { item: content.item_experience_book, count: [5, 11] },
        { item: content.item_health_nugget, count: [3, 7] },
        { item: content.item_magic_powder, count: [32, 64] },
        { item: vanillaItems.oak_log, count: [128, 512] },
        { item: content.item_soybean, count: [64, 128] },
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
        { weight: 2, item: content.item_diamond_nugget, count: [7, 18] },
        { item: vanillaItems.emerald, count: [1, 3] },
        { weight: 2, item: content.block_red_lantern, count: [1, 2] },
        { weight: 3, item: content.item_emerald_nugget, count: [7, 14] },
        { weight: 2, item: content.item_gold_yuanbao, count: [1, 3] },
        { weight: 2, item: content.item_sliver_yuanbao, count: [1, 4] },
      ],
    },
  ],
});
