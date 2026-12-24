import {
  block_ash,
  block_compressed_ice,
  block_golden_bookshelf,
  block_golden_bookshelf_frame,
  block_ice_brick_block,
  block_lurk_end_stone,
  block_lurk_mushroom,
  block_lurk_spring,
  block_magic_letter_box,
  block_monitor,
  block_radiate_dirt,
  block_radiate_stone,
  block_snow_brick_block,
  block_uranium_ore,
  item_alchemic_stone,
  item_baby_blue_eyes_flower,
  item_balloon_flower,
  item_bat_wing,
  item_bizarre_chilli,
  item_bizarre_chilli_seeds,
  item_blue_gem_debris,
  item_bracken,
  item_breeze_flower,
  item_butter_flower,
  item_butterfly_pea,
  item_candy_cane,
  item_christmas_cap,
  item_christmas_sock,
  item_cloud_flower,
  item_coal_nugget,
  item_complete_bat_wing,
  item_corn,
  item_crinum,
  item_dandelion,
  item_deep_dandelion,
  item_depart_grass,
  item_desert_fan_flower,
  item_diamond_nugget,
  item_emerald_nugget,
  item_ender_powder,
  item_experience_book,
  item_experience_book_empty,
  item_experience_flower_seeds,
  item_eye_of_nature,
  item_fan_flower,
  item_fritillary,
  item_frozen_boots,
  item_frozen_chestplate,
  item_frozen_helmet,
  item_frozen_leggings,
  item_frozen_mirror_flower,
  item_gingerbread_man,
  item_gingerbread_sword,
  item_gingerbread_totem,
  item_golden_fence,
  item_hammer_flower,
  item_hemp_rope,
  item_herb_bag,
  item_houttuynia,
  item_houttuynia_seeds,
  item_ice_brick,
  item_ice_heart,
  item_ice_nugget,
  item_ice_rod,
  item_lamp_flower,
  item_lapis_magic_book,
  item_lapis_nugget,
  item_lava_essence,
  item_lava_flower_seeds,
  item_leaves_flower,
  item_leek,
  item_leek_seeds,
  item_lurk_bud,
  item_lurk_fruit,
  item_lurk_orchid,
  item_magic_scroll_blue,
  item_maple_flower,
  item_mock_strawberry,
  item_mooli,
  item_mooli_seeds,
  item_mouth_flower,
  item_old_book,
  item_pink_dandelion,
  item_pink_fan_flower,
  item_pure_ingot,
  item_red_gem_debris,
  item_red_spider_lily,
  item_rice_seeds,
  item_rosemary,
  item_russet_grass,
  item_small_stone,
  item_snow_flower,
  item_snow_lotus,
  item_snowball_magic_book,
  item_soybean,
  item_spark_flower,
  item_spell_flower,
  item_star_debris,
  item_stick_flower,
  item_stones_bag,
  item_straw_rope,
  item_thyme,
  item_unknow_book,
  item_wither_cone,
  item_yellow_butterfly_flower,
} from "../content.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_blocks_ash: LootTableDefinition = defineLootTable({
  id: "l_blocks_ash",
  pools: () => [
    {
      entries: [
        { weight: 10, item: block_ash },
        { weight: 5, item: vanillaItems.coal, count: [0, 1] },
        { item: vanillaItems.flint, count: [0, 1] },
      ],
    },
  ],
});
export const l_blocks_baby_blue_eyes_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_baby_blue_eyes_flower_crop", drops: () => [item_baby_blue_eyes_flower] });
export const l_blocks_balloon_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_balloon_flower_crop", drops: () => [item_balloon_flower] });
export const l_blocks_bizarre_chilli_crop: LootTableDefinition = defineLootTable({
  id: "l_blocks_bizarre_chilli_crop",
  drops: () => [{ item: item_bizarre_chilli_seeds, count: [0, 2] }, { item: item_bizarre_chilli, count: [1, 2] }],
});
export const l_blocks_blue_gem_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_blue_gem_ore", drops: () => [{ item: item_blue_gem_debris, count: [1, 3] }] });
export const l_blocks_bracken_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_bracken_crop", drops: () => [{ item: item_bracken, count: [1, 2] }] });
export const l_blocks_breeze_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_breeze_flower_crop", drops: () => [item_breeze_flower] });
export const l_blocks_butter_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_butter_flower_crop", drops: () => [item_butter_flower] });
export const l_blocks_butterfly_pea_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_butterfly_pea_crop", drops: () => [item_butterfly_pea] });
export const l_blocks_cave_crate: LootTableDefinition = defineLootTable({
  id: "l_blocks_cave_crate",
  pools: () => [
    {
      entries: [
        { weight: 3, item: item_alchemic_stone },
        { weight: 3, item: item_herb_bag },
        { weight: 3, item: item_stones_bag },
        { weight: 200, item: vanillaItems.coal_ore, count: [1, 10] },
        {
          weight: 20,
          item: vanillaItems.bow,
          damageFraction: [0, 0.25],
          enchantLevels: { levels: 30, treasure: true },
        },
        { weight: 50, item: block_uranium_ore, count: [1, 9] },
        {
          weight: 40,
          item: vanillaItems.stone_sword,
          damageFraction: [0, 0.25],
          enchantLevels: { levels: 30, treasure: true },
        },
        { weight: 200, item: vanillaItems.stone, count: [1, 16] },
        { weight: 220, item: item_small_stone, count: [1, 48] },
        { weight: 170, item: vanillaItems.iron_nugget, count: [1, 16] },
        { weight: 40, item: vanillaItems.gold_nugget, count: [1, 6] },
        { weight: 30, item: item_diamond_nugget, count: [1, 6] },
        { weight: 220, item: item_coal_nugget, count: [1, 20] },
        { weight: 10, item: item_pure_ingot, count: [1, 2] },
        {
          weight: 30,
          item: vanillaItems.iron_sword,
          damageFraction: [0, 0.25],
          enchantLevels: { levels: 30, treasure: true },
        },
        { weight: 150, item: vanillaItems.iron_ore, count: [1, 6] },
        {
          weight: 30,
          item: vanillaItems.golden_sword,
          damageFraction: [0, 0.25],
          enchantLevels: { levels: 30, treasure: true },
        },
        { weight: 20, item: vanillaItems.gold_ore, count: [1, 3] },
        {
          weight: 40,
          item: vanillaItems.fishing_rod,
          damageFraction: [0, 0.25],
          enchantLevels: { levels: 30, treasure: true },
        },
        {
          item: vanillaItems.diamond_sword,
          damageFraction: [0, 0.25],
          enchantLevels: { levels: 30, treasure: true },
        },
        { weight: 10, item: vanillaItems.diamond_ore, count: [1, 2] },
      ],
    },
  ],
});
export const l_blocks_christmas_gift_block: LootTableDefinition = defineLootTable({
  id: "l_blocks_christmas_gift_block",
  pools: () => [
    {
      entries: [
        { weight: 3, item: item_christmas_cap },
        { item: item_gingerbread_totem },
        { weight: 2, item: item_gingerbread_sword },
        { weight: 3, item: item_candy_cane },
        { weight: 5, item: item_gingerbread_man },
        { item: item_christmas_sock },
      ],
    },
  ],
});
export const l_blocks_cloud_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_cloud_flower_crop", drops: () => [item_cloud_flower] });
export const l_blocks_corn_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_corn_crop", drops: () => [{ item: item_corn, count: [1, 3] }] });
export const l_blocks_crate: LootTableDefinition = defineLootTable({
  id: "l_blocks_crate",
  pools: () => [
    {
      entries: [
        { weight: 2, item: item_alchemic_stone },
        { weight: 2, item: item_herb_bag },
        { weight: 2, item: item_stones_bag },
        { weight: 10, item: item_bat_wing, count: [1, 4] },
        { weight: 22, item: vanillaItems.beetroot_seeds, count: [1, 10] },
        { weight: 20, item: vanillaItems.carrot, count: [1, 23] },
        { weight: 40, item: vanillaItems.coal_ore, count: [1, 10] },
        { item: item_complete_bat_wing, count: [1, 2] },
        { weight: 2, item: vanillaItems.diamond_ore, count: [1, 2] },
        { weight: 40, item: vanillaItems.dirt, count: [11, 20] },
        { weight: 16, item: vanillaItems.egg, count: [4, 15] },
        { weight: 4, item: vanillaItems.gold_ore, count: [1, 3] },
        { weight: 32, item: item_hemp_rope, count: [7, 11] },
        { weight: 30, item: vanillaItems.iron_ore, count: [2, 6] },
        { weight: 40, item: vanillaItems.oak_log, count: [6, 18] },
        { weight: 20, item: vanillaItems.potato, count: [12, 23] },
        { weight: 5, item: item_star_debris, count: [2, 3] },
        { weight: 30, item: vanillaItems.stone, count: [7, 16] },
        { weight: 34, item: item_straw_rope, count: [4, 13] },
        { weight: 24, item: vanillaItems.wheat, count: [3, 12] },
        { weight: 16, item: vanillaItems.wheat_seeds, count: [12, 20] },
      ],
    },
  ],
});
export const l_blocks_crinum_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_crinum_crop", drops: () => [item_crinum] });
export const l_blocks_dandelion_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_dandelion_crop", drops: () => [item_dandelion] });
export const l_blocks_deep_dandelion_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_deep_dandelion_crop", drops: () => [item_deep_dandelion] });
export const l_blocks_depart_grass_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_depart_grass_crop", drops: () => [item_depart_grass] });
export const l_blocks_desert_fan_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_desert_fan_flower_crop", drops: () => [item_desert_fan_flower] });
export const l_blocks_end_coal_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_end_coal_ore", drops: () => [{ item: item_coal_nugget, count: [3, 5] }] });
export const l_blocks_end_diamond_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_end_diamond_ore", drops: () => [{ item: item_diamond_nugget, count: [3, 5] }] });
export const l_blocks_end_emerald_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_end_emerald_ore", drops: () => [{ item: item_emerald_nugget, count: [3, 5] }] });
export const l_blocks_end_gold_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_end_gold_ore", drops: [{ item: vanillaItems.gold_nugget, count: [3, 5] }] });
export const l_blocks_end_iron_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_end_iron_ore", drops: [{ item: vanillaItems.iron_nugget, count: [3, 5] }] });
export const l_blocks_end_lapis_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_end_lapis_ore", drops: () => [{ item: item_lapis_nugget, count: [3, 5] }] });
export const l_blocks_end_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_end_ore", drops: () => [{ item: item_ender_powder, count: [1, 4] }] });
export const l_blocks_end_redstone_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_end_redstone_ore", drops: [{ item: vanillaItems.redstone, count: [2, 4] }] });
export const l_blocks_experience_flower_crop: LootTableDefinition = defineLootTable({
  id: "l_blocks_experience_flower_crop",
  drops: () => [{ item: item_experience_flower_seeds, count: [0, 2] }],
});
export const l_blocks_eye_of_nature_log: LootTableDefinition = defineLootTable({
  id: "l_blocks_eye_of_nature_log",
  pools: () => [
    {
      rolls: 2,
      entries: [{ item: item_eye_of_nature, count: [0, 1] }, { item: vanillaItems.oak_log }],
    },
  ],
});
export const l_blocks_fan_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_fan_flower_crop", drops: () => [item_fan_flower] });
export const l_blocks_fritillary_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_fritillary_crop", drops: () => [{ item: item_fritillary, count: [1, 3] }] });
export const l_blocks_frozen_crate: LootTableDefinition = defineLootTable({
  id: "l_blocks_frozen_crate",
  pools: () => [
    {
      entries: [
        { weight: 2, item: item_alchemic_stone },
        { item: item_herb_bag },
        { weight: 2, item: item_stones_bag },
        { weight: 5, item: item_ice_brick, count: [1, 20] },
        { weight: 150, item: vanillaItems.ice, count: [1, 4] },
        { weight: 20, item: vanillaItems.gold_ore, count: [1, 3] },
        { weight: 7, item: item_frozen_boots, damageFraction: [0, 0.1] },
        { weight: 7, item: item_frozen_leggings, damageFraction: [0, 0.1] },
        { weight: 7, item: item_frozen_chestplate, damageFraction: [0, 0.1] },
        { weight: 7, item: item_frozen_helmet, damageFraction: [0, 0.1] },
        { weight: 200, item: vanillaItems.dirt, count: [14, 20] },
        { weight: 10, item: vanillaItems.diamond_ore, count: [1, 2] },
        { weight: 100, item: block_compressed_ice, count: [3, 8] },
        { weight: 200, item: vanillaItems.coal_ore, count: [4, 10] },
        { weight: 150, item: vanillaItems.stone, count: [13, 16] },
        { weight: 180, item: vanillaItems.snowball, count: [12, 32] },
        { weight: 70, item: block_snow_brick_block, count: [5, 12] },
        { weight: 300, item: vanillaItems.snow, count: [1, 5] },
        { weight: 150, item: vanillaItems.iron_ore, count: [1, 6] },
        { weight: 50, item: item_ice_rod, count: [1, 3] },
        { weight: 10, item: item_ice_nugget },
        { weight: 20, item: item_ice_heart },
        { weight: 40, item: block_ice_brick_block, count: [1, 8] },
      ],
    },
  ],
});
export const l_blocks_frozen_mirror_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_frozen_mirror_flower_crop", drops: () => [item_frozen_mirror_flower] });
export const l_blocks_golden_bookshelf: LootTableDefinition = defineLootTable({ id: "l_blocks_golden_bookshelf", drops: () => [block_golden_bookshelf] });
export const l_blocks_golden_bookshelf_frame: LootTableDefinition = defineLootTable({ id: "l_blocks_golden_bookshelf_frame", drops: () => [block_golden_bookshelf_frame] });
export const l_blocks_golden_fence_block: LootTableDefinition = defineLootTable({ id: "l_blocks_golden_fence_block", drops: () => [item_golden_fence] });
export const l_blocks_hammer_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_hammer_flower_crop", drops: () => [item_hammer_flower] });
export const l_blocks_houttuynia_crop: LootTableDefinition = defineLootTable({
  id: "l_blocks_houttuynia_crop",
  drops: () => [{ item: item_houttuynia_seeds, count: [0, 2] }, { item: item_houttuynia, count: [0, 2] }],
});
export const l_blocks_ice_bookshelf: LootTableDefinition = defineLootTable({
  id: "l_blocks_ice_bookshelf",
  pools: () => [
    {
      entries: [
        { weight: 40, item: vanillaItems.book, count: [1, 3] },
        { item: item_snowball_magic_book },
        { weight: 3, item: item_old_book },
        { item: item_unknow_book },
        { item: item_lapis_magic_book },
        { item: item_experience_book_empty },
        { item: item_experience_book },
      ],
    },
  ],
});
export const l_blocks_lamp_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_lamp_flower_crop", drops: () => [item_lamp_flower] });
export const l_blocks_lava_flower_crop: LootTableDefinition = defineLootTable({
  id: "l_blocks_lava_flower_crop",
  drops: () => [{ item: item_lava_flower_seeds, count: [0, 2] }, item_lava_essence],
});
export const l_blocks_leaves_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_leaves_flower_crop", drops: () => [item_leaves_flower] });
export const l_blocks_leek_crop: LootTableDefinition = defineLootTable({
  id: "l_blocks_leek_crop",
  pools: () => [
    {
      rolls: 2,
      entries: [{ item: item_leek_seeds, count: [0, 2] }, { item: item_leek, count: [1, 2] }],
    },
  ],
});
export const l_blocks_lurk_block: LootTableDefinition = defineLootTable({
  id: "l_blocks_lurk_block",
  pools: () => [{ entries: [{ weight: 9, empty: true }, { item: block_lurk_spring }] }],
});
export const l_blocks_lurk_bud_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_lurk_bud_crop", drops: () => [item_lurk_bud] });
export const l_blocks_lurk_end_stone: LootTableDefinition = defineLootTable({
  id: "l_blocks_lurk_end_stone",
  pools: () => [{ entries: [{ item: block_lurk_end_stone }, { weight: 4, item: vanillaItems.end_stone }] }],
});
export const l_blocks_lurk_fruit_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_lurk_fruit_crop", drops: () => [item_lurk_fruit] });
export const l_blocks_lurk_mushroom: LootTableDefinition = defineLootTable({ id: "l_blocks_lurk_mushroom", drops: () => [block_lurk_mushroom] });
export const l_blocks_lurk_orchid_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_lurk_orchid_crop", drops: () => [item_lurk_orchid] });
export const l_blocks_magic_letter_box_magic_letter_box: LootTableDefinition = defineLootTable({ id: "l_blocks_magic_letter_box_magic_letter_box", drops: () => [block_magic_letter_box] });
export const l_blocks_magic_letter_box_magic_scroll_blue: LootTableDefinition = defineLootTable({ id: "l_blocks_magic_letter_box_magic_scroll_blue", drops: () => [item_magic_scroll_blue] });
export const l_blocks_maple_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_maple_flower_crop", drops: () => [item_maple_flower] });
export const l_blocks_mock_strawberry_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_mock_strawberry_crop", drops: () => [item_mock_strawberry] });
export const l_blocks_monitor: LootTableDefinition = defineLootTable({ id: "l_blocks_monitor", drops: () => [block_monitor] });
export const l_blocks_mooli_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_mooli_crop", drops: () => [item_mooli, { item: item_mooli_seeds, count: [0, 3] }] });
export const l_blocks_mouth_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_mouth_flower_crop", drops: () => [item_mouth_flower] });
export const l_blocks_nether_coal_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_nether_coal_ore", drops: () => [{ item: item_coal_nugget, count: [3, 5] }] });
export const l_blocks_nether_diamond_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_nether_diamond_ore", drops: () => [{ item: item_diamond_nugget, count: [3, 5] }] });
export const l_blocks_nether_emerald_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_nether_emerald_ore", drops: () => [{ item: item_emerald_nugget, count: [3, 5] }] });
export const l_blocks_nether_iron_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_nether_iron_ore", drops: [{ item: vanillaItems.iron_nugget, count: [3, 5] }] });
export const l_blocks_nether_lapis_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_nether_lapis_ore", drops: () => [{ item: item_lapis_nugget, count: [3, 5] }] });
export const l_blocks_nether_redstone_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_nether_redstone_ore", drops: [{ item: vanillaItems.redstone, count: [2, 4] }] });
export const l_blocks_patterned_vase_red: LootTableDefinition = defineLootTable({ id: "l_blocks_patterned_vase_red", drops: [{ item: vanillaItems.brick, count: [2, 7] }] });
export const l_blocks_pink_dandelion_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_pink_dandelion_crop", drops: () => [item_pink_dandelion] });
export const l_blocks_pink_fan_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_pink_fan_flower_crop", drops: () => [item_pink_fan_flower] });
export const l_blocks_radiate_dirt: LootTableDefinition = defineLootTable({
  id: "l_blocks_radiate_dirt",
  pools: () => [{ entries: [{ item: block_radiate_dirt }, { item: vanillaItems.dirt }] }],
});
export const l_blocks_radiate_stone: LootTableDefinition = defineLootTable({
  id: "l_blocks_radiate_stone",
  pools: () => [
    {
      entries: [{ item: block_radiate_stone }, { item: item_small_stone }, { item: vanillaItems.cobblestone }],
    },
  ],
});
export const l_blocks_red_gem_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_red_gem_ore", drops: () => [{ item: item_red_gem_debris, count: [1, 3] }] });
export const l_blocks_red_spider_lily_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_red_spider_lily_crop", drops: () => [item_red_spider_lily] });
export const l_blocks_rice_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_rice_crop", drops: () => [{ item: item_rice_seeds, count: [2, 7] }] });
export const l_blocks_rosemary_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_rosemary_crop", drops: () => [item_rosemary] });
export const l_blocks_russet_grass_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_russet_grass_crop", drops: () => [item_russet_grass] });
export const l_blocks_small_stone: LootTableDefinition = defineLootTable({ id: "l_blocks_small_stone", drops: () => [item_small_stone] });
export const l_blocks_snow_brick_block: LootTableDefinition = defineLootTable({ id: "l_blocks_snow_brick_block", drops: [{ item: vanillaItems.snowball, count: [5, 16] }] });
export const l_blocks_snow_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_snow_flower_crop", drops: () => [item_snow_flower] });
export const l_blocks_snow_lotus_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_snow_lotus_crop", drops: () => [item_snow_lotus] });
export const l_blocks_soul_soil_diamond_ore: LootTableDefinition = defineLootTable({ id: "l_blocks_soul_soil_diamond_ore", drops: () => [{ item: item_diamond_nugget, count: [1, 4] }] });
export const l_blocks_soybean_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_soybean_crop", drops: () => [{ item: item_soybean, count: [1, 5] }] });
export const l_blocks_spark_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_spark_flower_crop", drops: () => [item_spark_flower] });
export const l_blocks_spell_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_spell_flower_crop", drops: () => [item_spell_flower] });
export const l_blocks_star_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_star_flower_crop", drops: () => [item_cloud_flower] });
export const l_blocks_stick_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_stick_flower_crop", drops: () => [item_stick_flower] });
export const l_blocks_stone_heap: LootTableDefinition = defineLootTable({ id: "l_blocks_stone_heap", drops: () => [{ item: item_small_stone, count: [2, 5] }] });
export const l_blocks_thyme_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_thyme_crop", drops: () => [item_thyme] });
export const l_blocks_wither_cone_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_wither_cone_crop", drops: () => [item_wither_cone] });
export const l_blocks_yellow_butterfly_flower_crop: LootTableDefinition = defineLootTable({ id: "l_blocks_yellow_butterfly_flower_crop", drops: () => [item_yellow_butterfly_flower] });
export const l_blocks_yellow_flower_block: LootTableDefinition = defineLootTable({
  id: "l_blocks_yellow_flower_block",
  pools: [{ entries: [{ weight: 10, empty: true }, { empty: true }] }],
});
