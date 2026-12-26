import { block_magic_letter_box } from "../../blocks/decor.mts";
import { item_lava_boots, item_wood_boots } from "../../items/armor/boots.mts";
import { item_lava_chestplate, item_wood_chestplate } from "../../items/armor/chestplate.mts";
import {
  item_blue_gem_hat,
  item_lava_helmet,
  item_red_gem_hat,
  item_wood_helmet,
} from "../../items/armor/helmet.mts";
import { item_lava_leggings, item_wood_leggings } from "../../items/armor/leggings.mts";
import { item_archer_hat, item_black_courtesy } from "../../items/fashion/clothes-helmets.mts";
import * as crop from "../../items/food/crop.mts";
import {
  item_corn_seeds,
  item_fritillary_seeds,
  item_mooli_seeds,
  item_soybean,
} from "../../items/food/seed.mts";
import { item_herb_bag } from "../../items/magic/magic-accessories.mts";
import { item_lapis_magic_book } from "../../items/magic/magic-books.mts";
import { item_diamond_ring, item_gold_ring } from "../../items/magic/rings.mts";
import { item_blaze_staff, item_god_of_sun, item_spider_staff } from "../../items/magic/staffs.mts";
import { item_copper_dagger, item_dead_wood_dagger, item_lapis_dagger } from "../../items/melee/daggers.mts";
import { item_bamboo_katana, item_hard_bamboo_katana } from "../../items/melee/katanas.mts";
import { item_dead_wood_rapier } from "../../items/melee/rapiers.mts";
import { item_bamboo_yataghan, item_lapis_sword, item_lava_sword } from "../../items/melee/sword.mts";
import { item_bullet_bag, item_hunter_bullet_bag, item_stones_bag } from "../../items/ranged/bullet-bags.mts";
import { item_flintlock_bullet } from "../../items/ranged/bullets.mts";
import { item_copper_dart, item_lava_dart } from "../../items/ranged/darts.mts";
import { item_flintlock, item_short_flintlock } from "../../items/ranged/flintlocks.mts";
import * as decorations from "../../items/supplies/decorations.mts";
import { item_lava_ingot } from "../../items/supplies/ingots.mts";
import { item_magic_scroll_blue } from "../../items/supplies/navigation.mts";
import * as nuggets from "../../items/supplies/nuggets.mts";
import { item_guide_book } from "../../items/supplies/other-books.mts";
import { item_dark_pearl } from "../../items/supplies/summon-items.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import * as entities from "../entities.mts";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_chests_cemetery_buried: LootTableDefinition = defineLootTable({
  id: "l_chests_cemetery_buried",
  pools: [
    {
      rolls: [1, 2],
      entries: [
        { item: decorations.item_red_gem_debris, count: [1, 2] },
        { weight: 2, item: decorations.item_blue_gem_debris, count: [1, 3] },
      ],
    },
    {
      rolls: [1, 4],
      entries: [
        { item: vanillaItems.golden_apple },
        { item: crop.item_iron_apple },
        { item: crop.item_redstone_apple },
        { weight: 9, item: vanillaItems.fermented_spider_eye, count: [1, 2] },
        { weight: 12, item: vanillaItems.spider_eye, count: [1, 2] },
        { item: vanillaItems.skeleton_skull },
        { item: item_spider_staff },
        { item: item_blue_gem_hat },
        { item: item_diamond_ring },
        { item: item_stones_bag },
        { weight: 14, item: vanillaItems.rotten_flesh, count: [4, 9] },
        { weight: 14, item: vanillaItems.bone, count: [4, 12] },
        { item: vanillaItems.gold_ingot, count: [1, 3] },
        { item: vanillaItems.amethyst_shard, count: [1, 3] },
      ],
    },
  ],
});
export const l_chests_deep_garden: LootTableDefinition = defineLootTable({
  id: "l_chests_deep_garden",
  pools: [
    {
      rolls: [3, 5],
      entries: [
        { item: item_lava_dart, count: [6, 32] },
        { item: item_god_of_sun },
        { item: item_lava_sword },
        { item: item_red_gem_hat },
        { item: item_blaze_staff },
        { item: decorations.item_blue_gem_debris, count: [1, 5] },
        { weight: 2, item: decorations.item_red_gem_debris, count: [1, 3] },
        { weight: 2, item: nuggets.item_lava_nugget, count: [4, 16] },
        { weight: 2, item: item_lava_ingot, count: [2, 4] },
        { weight: 2, item: vanillaItems.netherite_scrap, count: [1, 4] },
        { weight: 2, item: vanillaItems.enchanted_book, enchantLevels: { levels: 30, treasure: true } },
        { weight: 3, item: vanillaItems.gold_ingot, count: [2, 8] },
        { weight: 3, item: vanillaItems.fire_charge, count: [1, 4] },
        { weight: 3, item: vanillaItems.blaze_rod, count: [1, 3] },
        { weight: 3, item: vanillaItems.blaze_powder, count: [2, 6] },
        { weight: 3, item: vanillaItems.magma_cream, count: [1, 3] },
        { item: item_lava_helmet },
        { item: item_lava_chestplate },
        { item: item_lava_leggings },
        { item: item_lava_boots },
        { weight: 2, item: nuggets.item_health_nugget, count: [1, 3] },
        { weight: 3, item: vanillaItems.coal, count: [2, 6] },
        { item: vanillaItems.wither_skeleton_skull },
      ],
    },
  ],
});
export const l_chests_desert_pyramid: LootTableDefinition = defineLootTable({
  id: "l_chests_desert_pyramid",
  pools: [
    {
      rolls: [2, 5],
      entries: [
        { weight: 2, item: vanillaItems.dune_armor_trim_smithing_template },
        { item: item_dead_wood_dagger },
        { item: item_dead_wood_rapier },
        { weight: 2, item: crop.item_iron_apple_enchanted },
        { weight: 7, item: decorations.item_blue_gem_debris, count: [3, 7] },
        { weight: 10, item: decorations.item_unknow_book, count: [1, 2] },
        { weight: 5, item: vanillaItems.diamond, count: [1, 3] },
        { weight: 15, item: vanillaItems.iron_ingot, count: [1, 5] },
        { weight: 5, item: vanillaItems.golden_sword },
        { item: crop.item_lapis_apple },
        { item: crop.item_emerald_apple },
        { weight: 15, item: vanillaItems.gold_ingot, count: [2, 7] },
        { weight: 15, item: vanillaItems.emerald, count: [1, 3] },
        { weight: 25, item: vanillaItems.bone, count: [4, 6] },
        { weight: 25, item: vanillaItems.spider_eye, count: [1, 3] },
        { weight: 25, item: vanillaItems.rotten_flesh, count: [3, 7] },
        { weight: 20, item: vanillaItems.saddle },
        { weight: 15, item: vanillaItems.iron_horse_armor },
        { weight: 10, item: vanillaItems.golden_horse_armor },
        { weight: 5, item: vanillaItems.diamond_horse_armor },
        { weight: 20, item: vanillaItems.book },
        { weight: 20, item: vanillaItems.golden_apple },
        { weight: 2, item: vanillaItems.enchanted_golden_apple },
        { weight: 15, empty: true },
      ],
    },
    {
      rolls: 4,
      entries: [
        { weight: 10, item: vanillaItems.bone, count: [1, 8] },
        { weight: 10, item: vanillaItems.gunpowder, count: [1, 8] },
        { weight: 10, item: item_mooli_seeds, count: [1, 4] },
        { weight: 2, item: item_fritillary_seeds, count: [1, 2] },
        { weight: 10, item: vanillaItems.rotten_flesh, count: [1, 8] },
        { weight: 10, item: vanillaItems.string, count: [1, 8] },
        { weight: 10, item: vanillaItems.sand, count: [1, 8] },
      ],
    },
  ],
});
export const l_chests_dispenser_trap: LootTableDefinition = defineLootTable({
  id: "l_chests_dispenser_trap",
  pools: [{ rolls: [2, 2], entries: [{ weight: 30, item: vanillaItems.arrow, count: [2, 7] }] }],
});
export const l_chests_effigy_2: LootTableDefinition = defineLootTable({
  id: "l_chests_effigy_2",
  pools: [
    {
      rolls: [1, 2],
      entries: [
        { item: decorations.item_red_gem_debris, count: [1, 3] },
        { weight: 2, item: decorations.item_blue_gem_debris, count: [2, 5] },
      ],
    },
    {
      rolls: 2,
      entries: [
        { item: vanillaItems.golden_apple },
        { weight: 2, item: vanillaItems.tnt, count: [2, 5] },
        { weight: 2, item: vanillaItems.mud, count: [5, 9] },
        { weight: 2, item: vanillaItems.packed_mud, count: [5, 9] },
      ],
    },
  ],
});
export const l_chests_enchanted_house: LootTableDefinition = defineLootTable({
  id: "l_chests_enchanted_house",
  pools: [
    {
      rolls: [3, 6],
      entries: [
        { weight: 3, item: decorations.item_red_gem_debris, count: [2, 4] },
        { weight: 5, item: decorations.item_blue_gem_debris, count: [3, 6] },
        { weight: 10, item: nuggets.item_lapis_nugget, count: [5, 21] },
        { weight: 6, item: vanillaItems.lapis_lazuli, count: [2, 7] },
        { weight: 5, item: vanillaItems.book },
        { weight: 2, item: vanillaItems.enchanted_book, enchantLevels: { levels: 30, treasure: true } },
        { weight: 3, item: item_mooli_seeds, count: [1, 4] },
        { item: item_lapis_sword, damageFraction: [0, 0.3], enchantLevels: { levels: 50, treasure: true } },
        { item: item_lapis_dagger, damageFraction: [0, 0.3], enchantLevels: { levels: 50, treasure: true } },
        { weight: 2, item: item_lapis_magic_book, damageFraction: [0, 0.5] },
        { weight: 5, item: vanillaItems.enchanted_book, enchantLevels: { levels: 10, treasure: true } },
      ],
    },
  ],
});
export const l_chests_giant_tree_barrel: LootTableDefinition = defineLootTable({
  id: "l_chests_giant_tree_barrel",
  pools: [
    {
      rolls: [1, 3],
      entries: [
        { weight: 6, item: vanillaItems.oak_leaves, count: [1, 4] },
        { weight: 6, item: vanillaItems.oak_log, count: [2, 4] },
        { weight: 6, item: vanillaItems.stick, count: [2, 4] },
        { weight: 6, item: vanillaItems.apple, count: [1, 3] },
      ],
    },
    {
      entries: [
        { weight: 3, item: vanillaItems.emerald, count: [1, 2] },
        { weight: 4, item: nuggets.item_emerald_nugget, count: [1, 14] },
        { weight: 2, item: decorations.item_blue_gem_debris, count: [1, 2] },
        { item: decorations.item_red_gem_debris, count: [1, 4] },
        { item: item_wood_boots },
        { item: item_wood_chestplate },
        { item: item_wood_helmet },
        { item: item_wood_leggings },
      ],
    },
  ],
});
export const l_chests_goblin_house_1: LootTableDefinition = defineLootTable({
  id: "l_chests_goblin_house_1",
  pools: [
    {
      rolls: [0, 1],
      entries: [
        { table: entities.l_entities_goblin_wizard_gear },
        { table: entities.l_entities_goblin_sniper_gear },
        { weight: 3, table: entities.l_entities_goblin_gear },
      ],
    },
    {
      rolls: [3, 6],
      entries: [
        { weight: 3, item: decorations.item_red_gem_debris, count: [2, 4] },
        { weight: 5, item: decorations.item_blue_gem_debris, count: [3, 6] },
        { weight: 10, item: vanillaItems.gold_nugget, count: [5, 21] },
        { weight: 2, item: nuggets.item_diamond_nugget, count: [1, 8] },
        { weight: 12, item: nuggets.item_coal_nugget, count: [15, 42] },
        { weight: 8, item: vanillaItems.iron_nugget, count: [7, 24] },
        { weight: 10, item: vanillaItems.copper_ingot, count: [2, 7] },
        { weight: 2, item: vanillaItems.gold_ingot, count: [2, 9] },
        { weight: 2, item: decorations.item_stream_stone, count: [2, 6] },
        { weight: 2, item: vanillaItems.redstone, count: [8, 19] },
        { weight: 4, item: vanillaItems.leather, count: [1, 4], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 2, item: item_fritillary_seeds },
        { item: item_corn_seeds, count: [1, 2] },
      ],
    },
  ],
});
export const l_chests_grave: LootTableDefinition = defineLootTable({
  id: "l_chests_grave",
  pools: [
    {
      rolls: [1, 2],
      entries: [
        { item: decorations.item_red_gem_debris, count: [1, 2] },
        { weight: 2, item: decorations.item_blue_gem_debris, count: [1, 3] },
      ],
    },
    {
      rolls: [1, 4],
      entries: [
        { item: vanillaItems.golden_apple },
        { item: crop.item_iron_apple },
        { item: crop.item_redstone_apple },
        { weight: 2, item: vanillaItems.fermented_spider_eye, count: [1, 2] },
        { weight: 2, item: vanillaItems.spider_eye, count: [1, 2] },
        { item: item_spider_staff },
        { item: item_blue_gem_hat },
        { item: item_diamond_ring },
        { item: item_stones_bag },
        { weight: 4, item: vanillaItems.rotten_flesh, count: [4, 9] },
        { weight: 4, item: vanillaItems.bone, count: [4, 12] },
        { item: vanillaItems.gold_ingot, count: [1, 3] },
        { item: vanillaItems.amethyst_shard, count: [1, 3] },
      ],
    },
  ],
});
export const l_chests_haunted_house: LootTableDefinition = defineLootTable({
  id: "l_chests_haunted_house",
  pools: [
    {
      rolls: [3, 8],
      entries: [
        { item: decorations.item_red_gem_debris, count: [2, 4] },
        { item: decorations.item_blue_gem_debris, count: [3, 6] },
        { item: nuggets.item_lapis_nugget, count: [5, 21] },
        { item: nuggets.item_emerald_nugget, count: [2, 5] },
        { item: nuggets.item_coal_nugget, count: [6, 16] },
        { item: nuggets.item_diamond_nugget, count: [1, 2] },
        { item: vanillaItems.iron_nugget, count: [2, 6] },
        { item: vanillaItems.gold_nugget, count: [1, 3] },
        { weight: 2, item: vanillaItems.dandelion },
        { item: vanillaItems.poppy },
        { weight: 10, item: vanillaItems.potato, count: [1, 7] },
        { weight: 10, item: vanillaItems.bread, count: [1, 4] },
        { weight: 10, item: vanillaItems.apple, count: [1, 5] },
        { item: vanillaItems.book },
        { item: vanillaItems.feather },
        { weight: 2, item: vanillaItems.emerald, count: [1, 4] },
        { weight: 5, item: vanillaItems.oak_sapling, count: [1, 2] },
        { item: item_stones_bag },
      ],
    },
  ],
});
export const l_chests_hunter_house: LootTableDefinition = defineLootTable({
  id: "l_chests_hunter_house",
  pools: [
    {
      rolls: [3, 8],
      entries: [
        { item: decorations.item_blue_gem_debris, count: [1, 2] },
        { item: nuggets.item_coal_nugget, count: [6, 16] },
        { item: nuggets.item_diamond_nugget, count: [1, 2] },
        { item: vanillaItems.iron_nugget, count: [2, 6] },
        { weight: 2, item: vanillaItems.dandelion },
        { item: vanillaItems.poppy },
        { weight: 10, item: vanillaItems.potato, count: [1, 7] },
        { weight: 10, item: vanillaItems.bread, count: [1, 4] },
        { weight: 10, item: vanillaItems.apple, count: [1, 5] },
        { item: vanillaItems.book },
        { item: vanillaItems.feather },
        { weight: 2, item: vanillaItems.emerald, count: [1, 4] },
        { weight: 5, item: vanillaItems.oak_sapling, count: [1, 2] },
        { item: item_stones_bag },
      ],
    },
    {
      rolls: [0, 2],
      entries: [
        { item: item_stones_bag },
        { item: item_flintlock_bullet, count: [16, 28] },
        { item: item_flintlock },
        { item: item_short_flintlock },
        { weight: 2, item: item_hunter_bullet_bag },
        { weight: 2, item: item_archer_hat },
        { item: item_bullet_bag },
      ],
    },
  ],
});
export const l_chests_igloo_chest: LootTableDefinition = defineLootTable({
  id: "l_chests_igloo_chest",
  pools: [
    {
      rolls: [2, 8],
      entries: [
        { item: decorations.item_red_gem_debris, count: [1, 3] },
        { weight: 2, item: decorations.item_blue_gem_debris, count: [2, 5] },
        { weight: 15, item: vanillaItems.apple, count: [1, 3] },
        { item: crop.item_emerald_apple },
        { item: crop.item_lapis_apple },
        { item: crop.item_iron_apple },
        { weight: 15, item: vanillaItems.coal, count: [1, 4] },
        { weight: 10, item: vanillaItems.gold_nugget, count: [1, 3] },
        { weight: 2, item: vanillaItems.stone_axe },
        { weight: 10, item: vanillaItems.rotten_flesh },
        { item: vanillaItems.emerald },
        { weight: 10, item: vanillaItems.wheat, count: [2, 3] },
      ],
    },
    { entries: [{ item: vanillaItems.golden_apple }] },
  ],
});
export const l_chests_illusioner_house: LootTableDefinition = defineLootTable({
  id: "l_chests_illusioner_house",
  pools: [
    {
      rolls: [2, 6],
      entries: [
        { item: decorations.item_red_gem_debris, count: [2, 4] },
        { item: decorations.item_blue_gem_debris, count: [3, 6] },
        { item: item_dark_pearl, count: [0, 1] },
        { item: decorations.item_magic_powder, count: [3, 15] },
        { item: nuggets.item_lapis_nugget, count: [5, 21] },
        { item: nuggets.item_emerald_nugget, count: [2, 5] },
        { item: nuggets.item_coal_nugget, count: [6, 16] },
        { item: nuggets.item_diamond_nugget, count: [1, 2] },
        { item: vanillaItems.iron_nugget, count: [2, 6] },
        { item: vanillaItems.gold_nugget, count: [1, 3] },
        { weight: 10, item: vanillaItems.potato, count: [1, 7] },
        { weight: 10, item: vanillaItems.bread, count: [1, 4] },
        { weight: 10, item: vanillaItems.apple, count: [1, 5] },
        { item: vanillaItems.book },
        { weight: 2, item: vanillaItems.emerald, count: [1, 4] },
      ],
    },
  ],
});
export const l_chests_jungle_temple: LootTableDefinition = defineLootTable({
  id: "l_chests_jungle_temple",
  pools: [
    {
      rolls: [3, 6],
      entries: [
        { item: item_bamboo_yataghan },
        { weight: 2, item: item_bamboo_katana },
        { item: item_hard_bamboo_katana },
        { weight: 10, item: decorations.item_red_gem_debris, count: [2, 5] },
        { weight: 15, item: decorations.item_blue_gem_debris, count: [3, 7] },
        { weight: 10, item: decorations.item_unknow_book, count: [1, 2] },
        { weight: 15, item: vanillaItems.diamond, count: [1, 3] },
        { item: crop.item_lapis_apple },
        { weight: 50, item: vanillaItems.iron_ingot, count: [1, 5] },
        { weight: 10, item: vanillaItems.vine, count: [3, 10] },
        { weight: 30, item: decorations.item_poison_gland, count: [3, 5] },
        { weight: 75, item: vanillaItems.gold_ingot, count: [2, 7] },
        { weight: 10, item: vanillaItems.emerald, count: [1, 3] },
        { weight: 100, item: vanillaItems.bone, count: [4, 6] },
        { weight: 80, item: vanillaItems.rotten_flesh, count: [3, 7] },
        { weight: 75, item: vanillaItems.bamboo, count: [1, 3] },
        { weight: 15, item: vanillaItems.saddle },
        { weight: 5, item: vanillaItems.iron_horse_armor },
        { weight: 5, item: vanillaItems.golden_horse_armor },
        { weight: 5, item: vanillaItems.diamond_horse_armor },
        { weight: 2, item: item_fritillary_seeds, count: [1, 2] },
        { weight: 6, item: vanillaItems.book },
      ],
    },
    {
      entries: [{ weight: 2, empty: true }, { item: vanillaItems.wild_armor_trim_smithing_template, count: 2 }],
    },
  ],
});
export const l_chests_magic_forest_barrel: LootTableDefinition = defineLootTable({
  id: "l_chests_magic_forest_barrel",
  pools: [
    {
      rolls: [1, 3],
      entries: [
        { weight: 6, item: vanillaItems.oak_leaves, count: [1, 4] },
        { weight: 6, item: vanillaItems.oak_log, count: [2, 4] },
        { weight: 6, item: vanillaItems.stick, count: [2, 4] },
        { weight: 6, item: vanillaItems.apple, count: [1, 3] },
      ],
    },
    {
      entries: [
        { weight: 3, item: vanillaItems.emerald, count: [1, 2] },
        { weight: 4, item: nuggets.item_emerald_nugget, count: [1, 14] },
        { weight: 2, item: decorations.item_blue_gem_debris, count: [1, 2] },
        { item: decorations.item_red_gem_debris, count: [1, 4] },
        { item: item_wood_boots },
        { item: item_wood_chestplate },
        { item: item_wood_helmet },
        { item: item_wood_leggings },
      ],
    },
  ],
});
export const l_chests_muddy_altar: LootTableDefinition = defineLootTable({
  id: "l_chests_muddy_altar",
  pools: [
    {
      rolls: [1, 2],
      entries: [
        { item: decorations.item_red_gem_debris, count: [0, 1] },
        { weight: 2, item: decorations.item_blue_gem_debris, count: [1, 3] },
      ],
    },
    {
      rolls: 2,
      entries: [
        { item: crop.item_iron_apple },
        { weight: 2, item: vanillaItems.mangrove_log, count: [5, 10] },
        { weight: 2, item: vanillaItems.mangrove_propagule, count: [2, 7] },
        { item: item_copper_dagger },
        { item: vanillaItems.copper_sword },
        { item: vanillaItems.copper_helmet },
        { item: vanillaItems.copper_chestplate },
        { item: vanillaItems.copper_leggings },
        { item: vanillaItems.copper_boots },
        { item: item_copper_dart, count: [7, 16] },
        { item: decorations.item_empty_totem },
        { item: item_gold_ring },
        { item: item_herb_bag },
        { item: vanillaItems.torch, count: [3, 7] },
        { weight: 2, item: vanillaItems.mud, count: [5, 9] },
        { weight: 2, item: vanillaItems.packed_mud, count: [5, 9] },
      ],
    },
  ],
});
export const l_chests_pillager_outpost: LootTableDefinition = defineLootTable({
  id: "l_chests_pillager_outpost",
  pools: [
    {
      rolls: [0, 1],
      entries: [{ weight: 3, item: vanillaItems.crossbow }, { item: vanillaItems.crossbow }],
    },
    {
      rolls: [2, 3],
      entries: [
        { weight: 7, item: vanillaItems.wheat, count: [3, 5] },
        { weight: 5, item: vanillaItems.potato, count: [2, 5] },
        { weight: 5, item: vanillaItems.carrot, count: [3, 5] },
      ],
    },
    { rolls: [1, 3], entries: [{ item: vanillaItems.dark_oak_log, count: [2, 3] }] },
    {
      rolls: [2, 3],
      entries: [
        { weight: 2, item: decorations.item_red_gem_debris, count: [2, 5] },
        { weight: 4, item: decorations.item_blue_gem_debris, count: [3, 7] },
        { weight: 7, item: vanillaItems.experience_bottle },
        { weight: 4, item: vanillaItems.string, count: [1, 6] },
        { weight: 4, item: vanillaItems.arrow, count: [2, 7] },
        { weight: 3, item: vanillaItems.tripwire_hook, count: [1, 3] },
        { weight: 3, item: vanillaItems.iron_ingot, count: [1, 3] },
        { item: crop.item_lapis_apple },
        { item: vanillaItems.book },
      ],
    },
    {
      entries: [{ weight: 3, empty: true }, { item: vanillaItems.sentry_armor_trim_smithing_template, count: 2 }],
    },
  ],
});
export const l_chests_ruined_house: LootTableDefinition = defineLootTable({
  id: "l_chests_ruined_house",
  pools: [
    {
      rolls: [1, 2],
      entries: [
        { item: decorations.item_red_gem_debris, count: [0, 1] },
        { weight: 2, item: decorations.item_blue_gem_debris, count: [1, 3] },
      ],
    },
    {
      rolls: 2,
      entries: [
        { item: crop.item_iron_apple },
        { weight: 2, item: vanillaItems.mangrove_log, count: [5, 10] },
        { weight: 2, item: vanillaItems.mangrove_propagule, count: [2, 7] },
        { item: decorations.item_empty_totem },
        { item: item_herb_bag },
        { item: vanillaItems.torch, count: [3, 7] },
        { weight: 2, item: vanillaItems.mud, count: [5, 9] },
        { weight: 2, item: vanillaItems.packed_mud, count: [5, 9] },
      ],
    },
  ],
});
export const l_chests_ruined_muddy_4: LootTableDefinition = defineLootTable({
  id: "l_chests_ruined_muddy_4",
  pools: [
    {
      rolls: [1, 2],
      entries: [
        { item: decorations.item_red_gem_debris, count: [1, 2] },
        { weight: 2, item: decorations.item_blue_gem_debris, count: [2, 5] },
      ],
    },
    {
      rolls: 2,
      entries: [
        { item: crop.item_iron_apple },
        { weight: 2, item: vanillaItems.oak_log, count: [5, 10] },
        { item: decorations.item_empty_totem },
        { item: vanillaItems.torch, count: [3, 7] },
        { weight: 2, item: vanillaItems.mud, count: [5, 9] },
        { weight: 2, item: vanillaItems.packed_mud, count: [5, 9] },
      ],
    },
  ],
});
export const l_chests_ruined_portal: LootTableDefinition = defineLootTable({
  id: "l_chests_ruined_portal",
  pools: [
    {
      rolls: [4, 9],
      entries: [
        { weight: 4, item: decorations.item_blue_gem_debris, count: [2, 6] },
        { weight: 8, item: crop.item_lapis_apple },
        { weight: 10, item: crop.item_emerald_apple },
        { weight: 25, item: crop.item_iron_apple },
        { weight: 40, item: vanillaItems.obsidian, count: [1, 2] },
        { weight: 40, item: vanillaItems.flint, count: [1, 4] },
        { weight: 40, item: vanillaItems.iron_nugget, count: [9, 18] },
        { weight: 40, item: vanillaItems.flint_and_steel },
        { weight: 40, item: vanillaItems.fire_charge },
        { weight: 15, item: vanillaItems.golden_apple },
        { weight: 15, item: vanillaItems.gold_nugget, count: [4, 24] },
        { weight: 15, item: vanillaItems.golden_sword },
        { weight: 15, item: vanillaItems.golden_axe },
        { weight: 15, item: vanillaItems.golden_hoe },
        { weight: 15, item: vanillaItems.golden_shovel },
        { weight: 15, item: vanillaItems.golden_pickaxe },
        { weight: 15, item: vanillaItems.golden_boots },
        { weight: 15, item: vanillaItems.golden_chestplate },
        { weight: 15, item: vanillaItems.golden_helmet },
        { weight: 15, item: vanillaItems.golden_leggings },
        { weight: 5, item: vanillaItems.glistering_melon_slice },
        { weight: 5, item: vanillaItems.golden_horse_armor },
        { weight: 5, item: vanillaItems.light_weighted_pressure_plate },
        { weight: 5, item: vanillaItems.golden_carrot, count: [4, 12] },
        { weight: 5, item: vanillaItems.clock },
        { weight: 5, item: vanillaItems.gold_ingot, count: [2, 8] },
        { item: vanillaItems.bell },
        { item: vanillaItems.enchanted_golden_apple },
        { item: vanillaItems.gold_block, count: [1, 2] },
      ],
    },
  ],
});
export const l_chests_ruined_stable: LootTableDefinition = defineLootTable({
  id: "l_chests_ruined_stable",
  pools: [
    {
      rolls: [2, 4],
      entries: [
        { item: decorations.item_red_gem_debris, count: [1, 2] },
        { weight: 17, item: vanillaItems.hay_block, count: [1, 2] },
        { weight: 34, item: vanillaItems.wheat, count: [5, 13] },
        { weight: 5, item: vanillaItems.dandelion },
        { weight: 5, item: vanillaItems.poppy },
        { weight: 5, item: vanillaItems.potato, count: [1, 7] },
        { weight: 4, item: vanillaItems.apple, count: [1, 5] },
        { weight: 2, item: item_soybean, count: [0, 6] },
        { weight: 2, item: crop.item_leek, count: [0, 9] },
      ],
    },
    {
      rolls: [1, 2],
      entries: [
        { weight: 25, item: vanillaItems.saddle },
        { item: vanillaItems.diamond_horse_armor },
        { weight: 3, item: vanillaItems.golden_horse_armor },
        { weight: 10, item: vanillaItems.iron_horse_armor },
        { weight: 20, item: vanillaItems.leather_horse_armor },
      ],
    },
  ],
});
export const l_chests_spawn_bonus_chest: LootTableDefinition = defineLootTable({
  id: "l_chests_spawn_bonus_chest",
  pools: [
    { entries: [{ item: item_guide_book }] },
    { entries: [{ item: block_magic_letter_box }] },
    {
      rolls: 4,
      entries: [
        { item: item_magic_scroll_blue, functions: [{ kind: "setLore", lore: ["Ao Ao Ch"] }] },
        { item: item_magic_scroll_blue, functions: [{ kind: "setLore", lore: ["Ao Ao Om"] }] },
        { item: item_magic_scroll_blue, functions: [{ kind: "setLore", lore: ["Ao Jf Hd"] }] },
        { item: item_magic_scroll_blue, functions: [{ kind: "setLore", lore: ["Ao Jf Gx"] }] },
        { item: item_magic_scroll_blue, functions: [{ kind: "setLore", lore: ["Ao Om Jf"] }] },
        { item: item_magic_scroll_blue, functions: [{ kind: "setLore", lore: ["Ao Om Ch"] }] },
        { item: item_magic_scroll_blue, functions: [{ kind: "setLore", lore: ["Ao Om Gx"] }] },
      ],
    },
    {
      entries: [
        { weight: 2, item: vanillaItems.stone_axe },
        { weight: 6, item: vanillaItems.wooden_axe },
        { item: decorations.item_red_gem_debris, count: [2, 5] },
        { weight: 2, item: decorations.item_blue_gem_debris, count: [3, 7] },
      ],
    },
    { entries: [{ item: vanillaItems.stone_pickaxe }, { weight: 3, item: vanillaItems.wooden_pickaxe }] },
    { entries: [{ item: vanillaItems.apple, count: [1, 2] }] },
    { entries: [{ item: vanillaItems.bread, count: [1, 2] }] },
    { entries: [{ item: vanillaItems.salmon, count: [1, 2] }] },
    { entries: [{ item: vanillaItems.stick, count: [1, 12] }] },
    { entries: [{ item: vanillaItems.oak_planks, count: [1, 12] }] },
    {
      entries: [
        { item: vanillaItems.acacia_log, count: [1, 3] },
        { item: vanillaItems.dark_oak_log, count: [1, 3] },
      ],
    },
    {
      entries: [
        { item: vanillaItems.oak_log, count: [1, 3] },
        { item: vanillaItems.spruce_log, count: [1, 3] },
        { item: vanillaItems.birch_log, count: [1, 3] },
        { item: vanillaItems.jungle_log, count: [1, 3] },
      ],
    },
    {
      entries: [
        { weight: 3, item: vanillaItems.potato, count: [1, 2] },
        { weight: 3, item: vanillaItems.carrot, count: [1, 2] },
      ],
    },
    {
      entries: [
        { weight: 2, item: vanillaItems.oak_sapling, count: 4 },
        { weight: 2, item: vanillaItems.spruce_sapling, count: 4 },
        { weight: 2, item: vanillaItems.birch_sapling, count: 4 },
        { weight: 4, item: vanillaItems.jungle_sapling, count: 4 },
        { weight: 2, item: vanillaItems.acacia_sapling, count: 4 },
        { weight: 2, item: vanillaItems.dark_oak_sapling, count: 4 },
      ],
    },
    {
      entries: [
        { weight: 3, item: vanillaItems.melon_seeds, count: [1, 2] },
        { weight: 3, item: vanillaItems.pumpkin_seeds, count: [1, 2] },
        { weight: 3, item: vanillaItems.beetroot_seeds, count: [1, 2] },
      ],
    },
    {
      entries: [
        { weight: 3, item: vanillaItems.cactus, count: [1, 2] },
        { weight: 2, item: vanillaItems.cocoa_beans, count: [1, 2] },
      ],
    },
    { entries: [{ weight: 2, item: vanillaItems.brown_mushroom, count: [1, 2] }] },
  ],
});
export const l_chests_woodland_mansion: LootTableDefinition = defineLootTable({
  id: "l_chests_woodland_mansion",
  pools: [
    {
      rolls: [1, 3],
      entries: [
        { item: crop.item_emerald_apple_enchanted },
        { weight: 2, item: crop.item_iron_apple_enchanted, count: [1, 2] },
        { weight: 7, item: decorations.item_red_gem_debris, count: [2, 5] },
        { weight: 10, item: decorations.item_blue_gem_debris, count: [3, 7] },
        { weight: 10, item: decorations.item_unknow_book, count: [1, 2] },
        { weight: 100, item: vanillaItems.lead },
        { weight: 75, item: vanillaItems.golden_apple },
        { weight: 5, item: crop.item_emerald_apple },
        { item: item_black_courtesy },
        { weight: 50, item: crop.item_iron_apple },
        { weight: 10, item: vanillaItems.enchanted_golden_apple },
        { weight: 75, item: vanillaItems.music_disc_13 },
        { weight: 75, item: vanillaItems.music_disc_cat },
        { weight: 100, item: vanillaItems.name_tag },
        { weight: 50, item: vanillaItems.chainmail_chestplate },
        { weight: 75, item: vanillaItems.diamond_hoe },
        { weight: 25, item: vanillaItems.diamond_chestplate },
        { weight: 60, item: vanillaItems.book },
        { item: crop.item_lapis_apple },
      ],
    },
    {
      rolls: [1, 4],
      entries: [
        { weight: 50, item: vanillaItems.iron_ingot, count: [1, 4] },
        { weight: 25, item: vanillaItems.gold_ingot, count: [1, 4] },
        { weight: 100, item: vanillaItems.bread },
        { weight: 100, item: vanillaItems.wheat, count: [1, 4] },
        { weight: 50, item: vanillaItems.bucket },
        { weight: 75, item: vanillaItems.redstone, count: [1, 4] },
        { weight: 75, item: vanillaItems.coal, count: [1, 4] },
        { weight: 50, item: vanillaItems.melon_seeds, count: [2, 4] },
        { weight: 50, item: vanillaItems.pumpkin_seeds, count: [2, 4] },
        { weight: 50, item: vanillaItems.beetroot_seeds, count: [2, 4] },
      ],
    },
    {
      rolls: 3,
      entries: [
        { weight: 50, item: vanillaItems.bone, count: [1, 8] },
        { weight: 50, item: vanillaItems.gunpowder, count: [1, 8] },
        { weight: 50, item: vanillaItems.rotten_flesh, count: [1, 8] },
        { item: item_corn_seeds, count: [1, 2] },
        { weight: 50, item: vanillaItems.string, count: [1, 8] },
      ],
    },
    { entries: [{ empty: true }, { item: vanillaItems.vex_armor_trim_smithing_template }] },
  ],
});
