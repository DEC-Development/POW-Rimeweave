import { item_farmer_hat } from "../../items/fashion/clothes-helmets.mts";
import { item_iron_apple } from "../../items/food/crop.mts";
import { item_corn_seeds, item_fritillary_seeds } from "../../items/food/seed.mts";
import { item_village_guardian } from "../../items/melee/sword.mts";
import { item_bat_wing, item_blue_gem_debris } from "../../items/supplies/decorations.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_chests_village_village_armorer: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_armorer",
  pools: [
    {
      rolls: [3, 5],
      entries: [
        { item: item_blue_gem_debris, count: [3, 7] },
        { weight: 2, item: vanillaItems.iron_ingot, count: [1, 3] },
        { item: item_village_guardian },
        { weight: 4, item: vanillaItems.bread, count: [1, 4] },
        { weight: 2, item: vanillaItems.iron_helmet },
        { weight: 2, item: vanillaItems.emerald },
      ],
    },
  ],
});
export const l_chests_village_village_butcher: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_butcher",
  pools: [
    {
      rolls: [3, 5],
      entries: [
        { item: item_blue_gem_debris, count: [2, 4] },
        { weight: 3, item: vanillaItems.emerald },
        { weight: 6, item: vanillaItems.porkchop, count: [1, 3] },
        { weight: 6, item: vanillaItems.wheat, count: [1, 3] },
        { weight: 6, item: vanillaItems.beef, count: [1, 3] },
        { item: item_bat_wing, count: [1, 2] },
        { weight: 6, item: vanillaItems.mutton, count: [1, 3] },
        { weight: 3, item: vanillaItems.coal, count: [1, 3] },
      ],
    },
  ],
});
export const l_chests_village_village_cartographer: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_cartographer",
  pools: [
    {
      rolls: [2, 5],
      entries: [
        { item: item_blue_gem_debris, count: [2, 4] },
        { weight: 10, item: vanillaItems.filled_map, count: [1, 3] },
        { weight: 15, item: vanillaItems.paper, count: [1, 5] },
        { weight: 5, item: vanillaItems.compass },
        { weight: 15, item: vanillaItems.bread, count: [1, 4] },
        { weight: 5, item: vanillaItems.oak_sapling, count: [1, 2] },
      ],
    },
  ],
});
export const l_chests_village_village_desert_house: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_desert_house",
  pools: [
    {
      rolls: [5, 8],
      entries: [
        { item: item_blue_gem_debris, count: [2, 4] },
        { weight: 4, item: vanillaItems.clay_ball },
        { weight: 4, item: vanillaItems.green_dye },
        { weight: 10, item: vanillaItems.cactus, count: [1, 4] },
        { weight: 10, item: vanillaItems.wheat, count: [1, 7] },
        { weight: 10, item: vanillaItems.bread, count: [1, 4] },
        { item: vanillaItems.book },
        { weight: 2, item: vanillaItems.dead_bush, count: [1, 3] },
        { weight: 2, item: item_fritillary_seeds, count: [1, 2] },
        { weight: 3, item: vanillaItems.emerald, count: [1, 3] },
      ],
    },
  ],
});
export const l_chests_village_village_fletcher: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_fletcher",
  pools: [
    {
      rolls: [3, 5],
      entries: [
        { item: item_blue_gem_debris, count: [2, 4] },
        { weight: 3, item: vanillaItems.emerald },
        { weight: 2, item: vanillaItems.arrow, count: [1, 3] },
        { weight: 6, item: vanillaItems.feather, count: [1, 3] },
        { weight: 2, item: vanillaItems.egg, count: [1, 3] },
        { weight: 6, item: vanillaItems.flint, count: [1, 3] },
        { weight: 6, item: vanillaItems.stick, count: [1, 3] },
      ],
    },
  ],
});
export const l_chests_village_village_mason: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_mason",
  pools: [
    {
      rolls: [3, 5],
      entries: [
        { item: item_blue_gem_debris, count: [2, 4] },
        { weight: 4, item: vanillaItems.clay_ball, count: [1, 3] },
        { weight: 4, item: vanillaItems.flower_pot },
        { weight: 2, item: vanillaItems.stone },
        { item: vanillaItems.amethyst_shard },
        { weight: 2, item: vanillaItems.stone_bricks },
        { weight: 4, item: vanillaItems.bread, count: [1, 4] },
        { item: vanillaItems.yellow_dye },
        { weight: 3, item: vanillaItems.smooth_stone },
        { weight: 3, item: vanillaItems.emerald },
      ],
    },
  ],
});
export const l_chests_village_village_plains_house: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_plains_house",
  pools: [
    {
      rolls: [5, 8],
      entries: [
        { item: item_farmer_hat },
        { item: item_blue_gem_debris, count: [2, 4] },
        { weight: 3, item: vanillaItems.gold_nugget, count: [1, 3] },
        { weight: 2, item: vanillaItems.dandelion },
        { weight: 2, item: vanillaItems.poppy },
        { weight: 10, item: vanillaItems.potato, count: [1, 7] },
        { weight: 10, item: vanillaItems.bread, count: [1, 4] },
        { weight: 10, item: vanillaItems.apple, count: [1, 5] },
        { weight: 3, item: vanillaItems.book },
        { weight: 2, item: item_iron_apple },
        { weight: 4, item: vanillaItems.feather },
        { weight: 2, item: vanillaItems.emerald, count: [1, 4] },
        { weight: 5, item: vanillaItems.oak_sapling, count: [1, 2] },
        { item: item_corn_seeds, count: [4, 7] },
      ],
    },
  ],
});
export const l_chests_village_village_savanna_house: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_savanna_house",
  pools: [
    {
      rolls: [5, 8],
      entries: [
        { item: item_blue_gem_debris, count: [2, 4] },
        { weight: 3, item: vanillaItems.gold_nugget, count: [1, 3] },
        { weight: 5, item: vanillaItems.short_grass },
        { weight: 5, item: vanillaItems.tall_grass },
        { weight: 10, item: vanillaItems.bread, count: [1, 4] },
        { weight: 10, item: vanillaItems.wheat_seeds, count: [1, 5] },
        { weight: 2, item: vanillaItems.emerald, count: [1, 4] },
        { weight: 10, item: vanillaItems.acacia_sapling, count: [1, 2] },
        { weight: 2, item: vanillaItems.saddle },
        { weight: 5, item: vanillaItems.torch, count: [1, 2] },
        { weight: 3, item: vanillaItems.bucket },
      ],
    },
  ],
});
export const l_chests_village_village_shepherd: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_shepherd",
  pools: [
    {
      rolls: [3, 5],
      entries: [
        { item: item_blue_gem_debris, count: [2, 4] },
        { weight: 6, item: vanillaItems.white_wool, count: [1, 8] },
        { weight: 3, item: vanillaItems.black_wool, count: [1, 3] },
        { weight: 2, item: vanillaItems.gray_wool, count: [1, 3] },
        { weight: 2, item: vanillaItems.brown_wool, count: [1, 3] },
        { weight: 2, item: vanillaItems.light_gray_wool, count: [1, 3] },
        { weight: 4, item: vanillaItems.emerald },
        { weight: 2, item: vanillaItems.shears },
        { weight: 6, item: vanillaItems.wheat, count: [1, 6] },
      ],
    },
  ],
});
export const l_chests_village_village_snowy_house: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_snowy_house",
  pools: [
    {
      rolls: [5, 8],
      entries: [
        { item: item_blue_gem_debris, count: [2, 4] },
        { item: vanillaItems.blue_ice },
        { weight: 4, item: vanillaItems.snow },
        { weight: 10, item: vanillaItems.potato, count: [1, 7] },
        { weight: 10, item: vanillaItems.bread, count: [1, 4] },
        { weight: 10, item: vanillaItems.beetroot_seeds, count: [1, 5] },
        { weight: 5, item: vanillaItems.beetroot_soup },
        { weight: 2, item: vanillaItems.furnace },
        { item: vanillaItems.emerald, count: [1, 4] },
        { weight: 10, item: vanillaItems.snowball, count: [1, 7] },
        { weight: 5, item: vanillaItems.coal, count: [1, 4] },
      ],
    },
  ],
});
export const l_chests_village_village_taiga_house: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_taiga_house",
  pools: [
    {
      rolls: [5, 8],
      entries: [
        { item: item_blue_gem_debris, count: [2, 4] },
        { weight: 3, item: vanillaItems.iron_nugget, count: [1, 5] },
        { weight: 2, item: vanillaItems.short_grass },
        { weight: 2, item: vanillaItems.large_fern },
        { weight: 10, item: vanillaItems.potato, count: [1, 7] },
        { weight: 10, item: vanillaItems.bread, count: [1, 4] },
        { weight: 5, item: vanillaItems.pumpkin_seeds, count: [1, 5] },
        { weight: 3, item: vanillaItems.pumpkin_pie },
        { weight: 2, item: vanillaItems.emerald, count: [1, 4] },
        { weight: 5, item: vanillaItems.spruce_sapling, count: [1, 5] },
        { weight: 2, item: vanillaItems.oak_sign },
        { weight: 10, item: vanillaItems.spruce_log, count: [1, 5] },
      ],
    },
  ],
});
export const l_chests_village_village_tannery: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_tannery",
  pools: [
    {
      rolls: [3, 5],
      entries: [
        { item: item_blue_gem_debris, count: [2, 4] },
        { weight: 6, item: vanillaItems.leather, count: [1, 3] },
        { weight: 2, item: vanillaItems.leather_chestplate },
        { weight: 2, item: vanillaItems.leather_boots },
        { weight: 2, item: vanillaItems.leather_helmet },
        { weight: 5, item: vanillaItems.bread, count: [1, 4] },
        { weight: 2, item: vanillaItems.leather_leggings },
        { weight: 2, item: vanillaItems.saddle },
        { item: vanillaItems.emerald, count: [1, 4] },
      ],
    },
  ],
});
export const l_chests_village_village_temple: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_temple",
  pools: [
    {
      rolls: [5, 8],
      entries: [
        { item: item_blue_gem_debris, count: [2, 4] },
        { weight: 2, item: vanillaItems.redstone, count: [1, 4] },
        { weight: 7, item: vanillaItems.bread, count: [1, 4] },
        { weight: 7, item: vanillaItems.rotten_flesh, count: [1, 4] },
        { weight: 3, item: vanillaItems.lapis_lazuli, count: [1, 4] },
        { weight: 2, item: vanillaItems.gold_ingot, count: [1, 4] },
        { weight: 3, item: vanillaItems.emerald, count: [1, 4] },
      ],
    },
  ],
});
export const l_chests_village_village_toolsmith: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_toolsmith",
  pools: [
    {
      rolls: [3, 8],
      entries: [
        { weight: 2, item: item_blue_gem_debris, count: [1, 2] },
        { item: vanillaItems.diamond, count: [2, 4] },
        { item: item_village_guardian },
        { weight: 5, item: vanillaItems.iron_ingot, count: [1, 5] },
        { weight: 2, item: vanillaItems.gold_ingot, count: [1, 3] },
        { weight: 15, item: vanillaItems.bread, count: [1, 3] },
        { weight: 5, item: vanillaItems.iron_pickaxe },
        { weight: 3, item: vanillaItems.coal, count: [1, 3] },
        { weight: 20, item: vanillaItems.stick, count: [1, 3] },
        { weight: 5, item: vanillaItems.iron_shovel },
      ],
    },
  ],
});
export const l_chests_village_village_weaponsmith: LootTableDefinition = defineLootTable({
  id: "l_chests_village_village_weaponsmith",
  pools: [
    {
      rolls: [3, 8],
      entries: [
        { item: item_blue_gem_debris, count: [2, 4] },
        { item: vanillaItems.diamond, count: [1, 3] },
        { item: item_village_guardian },
        { weight: 10, item: vanillaItems.iron_ingot, count: [1, 5] },
        { weight: 5, item: vanillaItems.gold_ingot, count: [1, 3] },
        { weight: 15, item: vanillaItems.bread, count: [1, 3] },
        { weight: 15, item: vanillaItems.apple, count: [1, 3] },
        { weight: 5, item: vanillaItems.iron_pickaxe },
        { weight: 5, item: vanillaItems.iron_sword },
        { weight: 5, item: vanillaItems.iron_chestplate },
        { weight: 5, item: vanillaItems.iron_helmet },
        { weight: 5, item: vanillaItems.iron_leggings },
        { weight: 5, item: vanillaItems.iron_boots },
        { weight: 5, item: vanillaItems.obsidian, count: [3, 7] },
        { weight: 5, item: vanillaItems.oak_sapling, count: [3, 7] },
        { weight: 3, item: vanillaItems.saddle },
        { weight: 4, item: vanillaItems.iron_horse_armor },
        { weight: 3, item: vanillaItems.golden_horse_armor },
        { item: vanillaItems.diamond_horse_armor },
      ],
    },
  ],
});
export const l_chests_village_blacksmith: LootTableDefinition = defineLootTable({
  id: "l_chests_village_blacksmith",
  pools: [
    {
      rolls: [3, 8],
      entries: [
        { weight: 3, item: item_blue_gem_debris, count: [2, 4] },
        { weight: 3, item: vanillaItems.diamond, count: [1, 3] },
        { weight: 10, item: vanillaItems.iron_ingot, count: [1, 5] },
        { weight: 5, item: vanillaItems.gold_ingot, count: [1, 3] },
        { weight: 15, item: vanillaItems.bread, count: [1, 3] },
        { weight: 15, item: vanillaItems.apple, count: [1, 3] },
        { weight: 5, item: vanillaItems.iron_pickaxe },
        { weight: 5, item: vanillaItems.iron_sword },
        { weight: 5, item: vanillaItems.iron_chestplate },
        { weight: 5, item: vanillaItems.iron_helmet },
        { weight: 5, item: vanillaItems.iron_leggings },
        { weight: 5, item: vanillaItems.iron_boots },
        { weight: 5, item: vanillaItems.obsidian, count: [3, 7] },
        { weight: 5, item: vanillaItems.oak_sapling, count: [3, 7] },
        { weight: 3, item: vanillaItems.saddle },
        { item: vanillaItems.iron_horse_armor },
        { item: vanillaItems.golden_horse_armor },
        { item: vanillaItems.diamond_horse_armor },
      ],
    },
  ],
});
export const l_chests_village_two_room_house: LootTableDefinition = defineLootTable({
  id: "l_chests_village_two_room_house",
  pools: [
    {
      rolls: [6, 8],
      entries: [
        { weight: 5, item: item_blue_gem_debris, count: [2, 4] },
        { weight: 10, item: vanillaItems.potato, count: [5, 8] },
        { weight: 10, item: vanillaItems.carrot, count: [4, 8] },
        { weight: 15, item: vanillaItems.wheat, count: [8, 12] },
        { weight: 5, item: vanillaItems.wheat_seeds, count: [2, 4] },
        { weight: 5, item: vanillaItems.beetroot, count: [5, 8] },
        { item: vanillaItems.wooden_hoe },
        { item: item_corn_seeds, count: [1, 2] },
      ],
    },
  ],
});
