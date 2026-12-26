import { item_blue_gem_hat } from "../../items/armor/helmet.mts";
import { item_black_courtesy, item_farmer_hat } from "../../items/fashion/clothes-helmets.mts";
import {
  item_emerald_apple,
  item_iron_apple_enchanted,
  item_lapis_apple,
  item_leek,
} from "../../items/food/crop.mts";
import * as miscFood from "../../items/food/misc-food.mts";
import { item_corn_seeds, item_leek_seeds, item_rice_seeds, item_soybean } from "../../items/food/seed.mts";
import { item_iron_dagger, item_steel_dagger } from "../../items/melee/daggers.mts";
import { item_iron_sickle, item_steel_sickle } from "../../items/melee/sickles.mts";
import { item_candy_cane, item_steel_sword, item_village_guardian } from "../../items/melee/sword.mts";
import { item_stones_bag } from "../../items/ranged/bullet-bags.mts";
import * as darts from "../../items/ranged/darts.mts";
import { item_steel_battleaxe } from "../../items/supplies/axe.mts";
import * as decorations from "../../items/supplies/decorations.mts";
import { item_glass_ingot } from "../../items/supplies/ingots.mts";
import {
  item_coal_nugget,
  item_diamond_nugget,
  item_emerald_nugget,
  item_lapis_nugget,
} from "../../items/supplies/nuggets.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import * as template from "../template.mts";
import * as gameplay from "../gameplay.mts";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_chests_challenger_tower: LootTableDefinition = defineLootTable({
  id: "l_chests_challenger_tower",
  pools: [
    {
      rolls: [2, 5],
      entries: [
        { table: template.l_template_potion_harmful_lingering_potion },
        { table: template.l_template_potion_benefit_lingering_potion },
        { table: template.l_template_potion_harmful_splash_potion },
        { table: template.l_template_potion_benefit_splash_potion },
        { weight: 2, table: template.l_template_potion_harmful_potion },
        { weight: 2, table: template.l_template_potion_benefit_potion },
        { item: vanillaItems.obsidian, count: [2, 5] },
        { item: decorations.item_red_gem_debris, count: [2, 5] },
        { weight: 2, item: item_iron_apple_enchanted, count: [1, 2] },
        { weight: 7, item: decorations.item_blue_gem_debris, count: [3, 7] },
        { weight: 10, item: decorations.item_unknow_book, count: [1, 2] },
        { weight: 5, item: vanillaItems.diamond, count: [1, 3] },
        { weight: 15, item: vanillaItems.iron_ingot, count: [1, 5] },
        { weight: 5, item: vanillaItems.golden_sword },
        { item: item_lapis_apple },
        { item: item_emerald_apple },
        { weight: 15, item: vanillaItems.gold_ingot, count: [2, 7] },
        { weight: 15, item: vanillaItems.emerald, count: [1, 3] },
        { weight: 25, item: vanillaItems.bone, count: [4, 6] },
        { weight: 25, item: vanillaItems.spider_eye, count: [1, 3] },
        { weight: 25, item: vanillaItems.rotten_flesh, count: [3, 7] },
        { weight: 20, item: vanillaItems.saddle },
        { weight: 15, item: vanillaItems.iron_horse_armor },
        { weight: 10, item: vanillaItems.golden_horse_armor },
        { weight: 5, item: vanillaItems.diamond_horse_armor },
        { weight: 20, item: vanillaItems.book, functions: [{ kind: "enchantRandomly" }] },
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
        { weight: 10, item: vanillaItems.rotten_flesh, count: [1, 8] },
        { weight: 10, item: vanillaItems.string, count: [1, 8] },
      ],
    },
  ],
});
export const l_chests_guard_tower: LootTableDefinition = defineLootTable({
  id: "l_chests_guard_tower",
  pools: [
    {
      rolls: [2, 5],
      entries: [
        { weight: 2, item: decorations.item_blue_gem_debris, count: [2, 4] },
        { item: item_village_guardian },
        { weight: 10, item: vanillaItems.iron_ingot, count: [1, 5] },
        { weight: 15, item: vanillaItems.bread, count: [1, 3] },
        { weight: 15, item: vanillaItems.apple, count: [1, 3] },
        { weight: 5, item: vanillaItems.iron_sword },
        { weight: 5, item: vanillaItems.iron_chestplate },
        { weight: 5, item: vanillaItems.iron_helmet },
        { weight: 5, item: vanillaItems.iron_leggings },
        { weight: 5, item: vanillaItems.iron_boots },
        { weight: 5, item: vanillaItems.oak_log, count: [3, 7] },
        { weight: 5, item: vanillaItems.oak_sapling, count: [3, 7] },
        { weight: 3, item: vanillaItems.saddle },
        { weight: 4, item: vanillaItems.iron_horse_armor },
        { weight: 3, item: vanillaItems.golden_horse_armor },
        { item: vanillaItems.diamond_horse_armor },
        { weight: 2, item: item_farmer_hat },
        { item: item_stones_bag },
        { item: item_corn_seeds, count: [1, 2] },
      ],
    },
  ],
});
export const l_chests_plain_tower: LootTableDefinition = defineLootTable({
  id: "l_chests_plain_tower",
  pools: [
    {
      rolls: [2, 3],
      entries: [
        { weight: 7, item: decorations.item_mysterious_key_debris },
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
        { item: item_lapis_apple },
        { item: vanillaItems.book, functions: [{ kind: "enchantRandomly" }] },
      ],
    },
  ],
});
export const l_chests_tower_of_watcher_armor: LootTableDefinition = defineLootTable({
  id: "l_chests_tower_of_watcher_armor",
  pools: [
    {
      rolls: [0, 4],
      entries: [
        { item: item_black_courtesy },
        { item: item_blue_gem_hat },
        { table: template.l_template_armor_amethyst },
        { weight: 3, table: template.l_template_armor_dirt },
        { weight: 3, table: template.l_template_armor_copper },
        { weight: 2, table: template.l_template_armor_emerald },
        { weight: 2, table: template.l_template_armor_steel },
        { weight: 3, table: template.l_template_armor_stone },
        { weight: 3, table: template.l_template_armor_iron },
        { table: template.l_template_armor_diamond },
        { weight: 3, table: template.l_template_armor_golden },
        { weight: 3, table: template.l_template_armor_chainmail },
        { weight: 3, table: template.l_template_armor_leather },
      ],
    },
  ],
});
export const l_chests_tower_of_watcher_sundries: LootTableDefinition = defineLootTable({
  id: "l_chests_tower_of_watcher_sundries",
  pools: [
    {
      rolls: [2, 6],
      entries: [
        { item: vanillaItems.feather, count: [2, 6] },
        { item: vanillaItems.leather, count: [1, 6] },
        { item: vanillaItems.white_wool, count: [1, 6] },
        { item: vanillaItems.rabbit_foot, count: [1, 3] },
        { item: vanillaItems.rabbit_hide, count: [3, 12] },
        { item: vanillaItems.gunpowder, count: [1, 4] },
        { item: vanillaItems.rotten_flesh, count: [1, 6] },
        { item: vanillaItems.bone, count: [1, 6] },
        { item: vanillaItems.ender_pearl, count: [1, 3] },
        { item: vanillaItems.ender_eye, count: [1, 3] },
      ],
    },
  ],
});
export const l_chests_tower_of_watcher_weapon: LootTableDefinition = defineLootTable({
  id: "l_chests_tower_of_watcher_weapon",
  pools: [
    {
      rolls: [1, 3],
      entries: [
        { item: darts.item_wood_dart, count: [6, 12] },
        { item: darts.item_stone_dart, count: [6, 12] },
        { item: darts.item_steel_dart, count: [6, 12] },
        { item: darts.item_iron_dart, count: [6, 12] },
        { item: darts.item_gold_dart, count: [6, 12] },
        { item: darts.item_emerald_dart, count: [6, 12] },
        { item: darts.item_copper_dart, count: [6, 12] },
        { item: darts.item_amethyst_dart, count: [6, 12] },
        { weight: 2, item: vanillaItems.golden_sword },
        { weight: 2, item: item_steel_battleaxe, damageFraction: [0, 0.75] },
        { item: vanillaItems.flint_and_steel, damageFraction: [0, 0.75] },
        { weight: 2, item: item_steel_dagger, damageFraction: [0, 0.75] },
        { weight: 2, item: item_steel_sickle, damageFraction: [0, 0.75] },
        { weight: 2, item: item_steel_sword, damageFraction: [0, 0.75] },
        { weight: 2, item: item_iron_sickle, damageFraction: [0, 0.75] },
        { weight: 3, item: item_iron_dagger, damageFraction: [0, 0.75] },
        { weight: 3, item: vanillaItems.iron_sword, damageFraction: [0, 0.75] },
        { item: item_village_guardian, damageFraction: [0, 0.75] },
        { weight: 2, item: vanillaItems.bow, damageFraction: [0, 0.75], enchantLevels: { levels: 5, treasure: true } },
        { weight: 2, item: vanillaItems.fishing_rod, damageFraction: [0, 0.75], enchantLevels: { levels: 5, treasure: true } },
        { weight: 2, item: vanillaItems.bow, damageFraction: [0, 0.75] },
        { weight: 2, item: vanillaItems.fishing_rod, damageFraction: [0, 0.75] },
      ],
    },
  ],
});
export const l_chests_tower_of_watcher_book: LootTableDefinition = defineLootTable({
  id: "l_chests_tower_of_watcher_book",
  pools: [
    {
      rolls: [1, 3],
      entries: [
        { item: vanillaItems.book, enchantLevels: { levels: 30, treasure: true } },
        { weight: 2, item: vanillaItems.book, enchantLevels: { levels: 20, treasure: true } },
        { weight: 7, item: vanillaItems.book, enchantLevels: { levels: 10, treasure: true } },
        { weight: 8, item: vanillaItems.book, enchantLevels: { levels: 5, treasure: true } },
        { weight: 8, item: vanillaItems.book, count: [1, 6] },
      ],
    },
  ],
});
export const l_chests_tower_of_watcher_plant: LootTableDefinition = defineLootTable({
  id: "l_chests_tower_of_watcher_plant",
  pools: [
    {
      rolls: [3, 7],
      entries: [
        { weight: 5, item: vanillaItems.dandelion },
        { weight: 5, item: vanillaItems.poppy },
        { weight: 5, item: vanillaItems.potato, count: [1, 7] },
        { weight: 4, item: vanillaItems.bread, count: [1, 4] },
        { weight: 4, item: vanillaItems.apple, count: [1, 5] },
        { weight: 5, item: vanillaItems.oak_sapling, count: [1, 2] },
        { weight: 5, item: vanillaItems.spruce_sapling, count: [1, 2] },
        { weight: 5, item: vanillaItems.birch_sapling, count: [1, 2] },
        { weight: 5, item: vanillaItems.jungle_sapling, count: [1, 2] },
        { weight: 5, item: vanillaItems.acacia_sapling, count: [1, 2] },
        { weight: 5, item: vanillaItems.dark_oak_sapling, count: [1, 2] },
        { item: item_corn_seeds, count: [1, 2] },
      ],
    },
  ],
});
export const l_chests_tower_of_watcher_ore: LootTableDefinition = defineLootTable({
  id: "l_chests_tower_of_watcher_ore",
  pools: [
    {
      rolls: [0, 4],
      entries: [
        { item: decorations.item_red_gem_debris, count: [1, 2] },
        { item: decorations.item_blue_gem_debris, count: [1, 3] },
        { weight: 2, item: vanillaItems.lapis_lazuli, count: [3, 7] },
        { weight: 2, item: item_lapis_nugget, count: [5, 21] },
        { weight: 2, item: vanillaItems.redstone, count: [1, 7] },
        { weight: 2, item: item_emerald_nugget, count: [2, 5] },
        { item: vanillaItems.emerald, count: [1, 3] },
        { weight: 2, item: item_coal_nugget, count: [6, 16] },
        { item: vanillaItems.coal, count: [1, 5] },
        { weight: 2, item: item_diamond_nugget, count: [1, 2] },
        { item: vanillaItems.diamond, count: [1, 2] },
        { weight: 2, item: vanillaItems.iron_nugget, count: [2, 6] },
        { item: vanillaItems.iron_ingot, count: [1, 3] },
        { weight: 2, item: vanillaItems.gold_nugget, count: [1, 3] },
        { item: vanillaItems.gold_ingot, count: [1, 3] },
        { weight: 2, item: vanillaItems.emerald, count: [1, 4] },
        { item: item_glass_ingot, count: [1, 2] },
      ],
    },
  ],
});
export const l_chests_tower_of_watcher: LootTableDefinition = defineLootTable({
  id: "l_chests_tower_of_watcher",
  pools: [
    {
      entries: [
        { table: l_chests_tower_of_watcher_armor },
        { table: l_chests_tower_of_watcher_sundries },
        { table: l_chests_tower_of_watcher_weapon },
        { table: l_chests_tower_of_watcher_book },
        { table: l_chests_tower_of_watcher_plant },
        { table: l_chests_tower_of_watcher_ore },
      ],
    },
  ],
});
export const l_chests_warehouse_of_watcher: LootTableDefinition = defineLootTable({
  id: "l_chests_warehouse_of_watcher",
  pools: [
    {
      rolls: [0, 4],
      entries: [
        { item: decorations.item_red_gem_debris, count: [1, 2] },
        { item: decorations.item_blue_gem_debris, count: [1, 3] },
        { weight: 2, item: vanillaItems.lapis_lazuli, count: [3, 7] },
        { weight: 2, item: item_lapis_nugget, count: [5, 21] },
        { weight: 2, item: vanillaItems.redstone, count: [1, 7] },
        { weight: 2, item: item_emerald_nugget, count: [2, 5] },
        { item: vanillaItems.emerald, count: [1, 3] },
        { weight: 2, item: item_coal_nugget, count: [6, 16] },
        { item: vanillaItems.coal, count: [1, 5] },
        { item: vanillaItems.charcoal, count: [1, 5] },
        { weight: 2, item: item_diamond_nugget, count: [1, 2] },
        { item: vanillaItems.diamond, count: [1, 2] },
        { weight: 2, item: vanillaItems.iron_nugget, count: [2, 6] },
        { item: vanillaItems.iron_ingot, count: [1, 3] },
        { weight: 2, item: vanillaItems.gold_nugget, count: [1, 3] },
        { item: vanillaItems.gold_ingot, count: [1, 3] },
        { weight: 5, item: vanillaItems.dandelion },
        { weight: 5, item: vanillaItems.poppy },
        { weight: 5, item: vanillaItems.potato, count: [1, 7] },
        { weight: 4, item: vanillaItems.bread, count: [1, 4] },
        { weight: 4, item: vanillaItems.apple, count: [1, 5] },
        { weight: 4, item: vanillaItems.book },
        { weight: 5, item: vanillaItems.feather },
        { weight: 2, item: vanillaItems.emerald, count: [1, 4] },
        { weight: 5, item: vanillaItems.oak_sapling, count: [1, 2] },
        { weight: 5, item: vanillaItems.spruce_sapling, count: [1, 2] },
        { weight: 5, item: vanillaItems.birch_sapling, count: [1, 2] },
        { weight: 5, item: vanillaItems.jungle_sapling, count: [1, 2] },
        { weight: 5, item: vanillaItems.acacia_sapling, count: [1, 2] },
        { weight: 5, item: vanillaItems.dark_oak_sapling, count: [1, 2] },
        { weight: 2, item: vanillaItems.bow, damageFraction: [0, 0.75], enchantLevels: { levels: 5, treasure: true } },
        { weight: 2, item: vanillaItems.fishing_rod, damageFraction: [0, 0.75], enchantLevels: { levels: 5, treasure: true } },
        { weight: 2, item: vanillaItems.book, enchantLevels: { levels: 5, treasure: true } },
        { weight: 2, item: vanillaItems.bow, damageFraction: [0, 0.75] },
        { weight: 2, item: vanillaItems.fishing_rod, damageFraction: [0, 0.75] },
        { weight: 4, item: vanillaItems.book },
        { weight: 3, item: vanillaItems.glowstone_dust, count: [0, 5] },
        { weight: 2, item: vanillaItems.glowstone, count: [0, 3] },
        { weight: 2, item: vanillaItems.glow_berries, count: [0, 3] },
        { weight: 2, item: item_soybean, count: [0, 6] },
        { weight: 2, item: vanillaItems.cocoa_beans, count: [0, 7] },
        { weight: 2, item: vanillaItems.amethyst_shard, count: [0, 6] },
        { weight: 2, item: miscFood.item_tofu, count: [0, 6] },
        { weight: 2, item: miscFood.item_rice, count: [0, 10] },
        { weight: 2, item: miscFood.item_a_bowl_of_rice, count: [0, 2] },
        { weight: 2, item: miscFood.item_potato_rice, count: [0, 2] },
        { weight: 2, item: item_rice_seeds, count: [0, 8] },
        { weight: 2, item: miscFood.item_rice_wine, count: [0, 6] },
        { weight: 2, item: decorations.item_wine_glass, count: [0, 6] },
        { weight: 2, item: decorations.item_stream_stone, count: [0, 6] },
        { item: decorations.item_pulse_stone, count: [0, 2] },
        { weight: 2, item: miscFood.item_candy, count: [0, 6] },
        { weight: 2, item: item_candy_cane, count: [0, 1] },
        { weight: 2, item: item_leek, count: [0, 9] },
        { weight: 2, item: item_leek_seeds, count: [0, 7] },
        { item: decorations.item_red_bag, count: [0, 2] },
        { item: decorations.item_christmas_sock, count: [0, 2] },
        { item: decorations.item_christmas_gift, count: [0, 2] },
        { table: template.l_template_mask },
        { table: template.l_template_potion_harmful_lingering_potion },
        { table: template.l_template_potion_benefit_lingering_potion },
        { table: template.l_template_potion_harmful_splash_potion },
        { table: template.l_template_potion_benefit_splash_potion },
        { weight: 2, table: template.l_template_potion_harmful_potion },
        { weight: 2, table: template.l_template_potion_benefit_potion },
        { table: gameplay.l_gameplay_desert_fishing },
      ],
    },
  ],
});
