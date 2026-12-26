import { item_rice } from "../items/food/misc-food.mts";
import * as rawFood from "../items/food/raw-food.mts";
import { item_leek_seeds, item_rice_seeds } from "../items/food/seed.mts";
import { item_blue_of_the_sea, item_sword_fish } from "../items/melee/sword.mts";
import { item_muddy_ball } from "../items/ranged/thrown-sundries.mts";
import {
  item_drift_bottle,
  item_ender_substance,
  item_pollution_algae,
  item_spiral_shell,
  item_unknow_book,
} from "../items/supplies/decorations.mts";
import { item_ice_nugget } from "../items/supplies/nuggets.mts";
import { item_firefly_bottle } from "../items/supplies/out.mts";
import { item_ice_rod } from "../items/supplies/sticks-and-rods.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_gameplay_fishing_junk: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_junk",
  pools: [
    {
      entries: [
        { item: item_leek_seeds },
        { item: item_rice_seeds },
        { item: item_drift_bottle },
        { weight: 10, item: vanillaItems.leather_boots },
        { weight: 10, item: vanillaItems.leather },
        { weight: 5, item: rawFood.item_zombie_brain },
        { weight: 5, item: item_unknow_book },
        { weight: 10, item: vanillaItems.bone },
        { weight: 5, item: item_rice },
        { weight: 10, item: vanillaItems.potion },
        { weight: 5, item: vanillaItems.string },
        { weight: 2, item: vanillaItems.fishing_rod },
        { weight: 10, item: vanillaItems.bowl },
        { weight: 5, item: vanillaItems.stick },
        { item: vanillaItems.ink_sac, count: 10 },
        { weight: 10, item: vanillaItems.tripwire_hook },
        { weight: 10, item: item_pollution_algae },
        { weight: 10, item: vanillaItems.rotten_flesh },
      ],
    },
  ],
});
export const l_gameplay_fishing_treasure: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_treasure",
  pools: [
    {
      entries: [
        { weight: 5, item: vanillaItems.nautilus_shell },
        { weight: 5, item: vanillaItems.lily_pad },
        { item: vanillaItems.diamond },
        { item: vanillaItems.emerald },
        { weight: 5, item: vanillaItems.gold_ingot },
        { weight: 5, item: vanillaItems.iron_ingot },
        { weight: 5, item: vanillaItems.name_tag },
        { weight: 5, item: vanillaItems.saddle },
        { weight: 5, item: vanillaItems.bow },
        { weight: 5, item: vanillaItems.fishing_rod },
        { weight: 6, item: vanillaItems.book },
      ],
    },
  ],
});
export const l_gameplay_fishing_desert_fish: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_desert_fish",
  pools: [
    {
      entries: [
        { weight: 600, item: vanillaItems.cod },
        { weight: 400, item: vanillaItems.salmon },
        { item: rawFood.item_blood_worm },
        { weight: 20, item: rawFood.item_coal_fish },
        { weight: 5, item: rawFood.item_iron_fish },
        { weight: 10, item: rawFood.item_gold_fish },
        { weight: 2, item: rawFood.item_emerald_fish },
        { item: rawFood.item_diamond_fish },
      ],
    },
  ],
});
export const l_gameplay_desert_fishing: LootTableDefinition = defineLootTable({
  id: "l_gameplay_desert_fishing",
  pools: [
    {
      entries: [
        { weight: 85, quality: -2, table: l_gameplay_fishing_junk },
        { weight: 5, quality: 2, table: l_gameplay_fishing_treasure },
        { weight: 10, quality: -1, table: l_gameplay_fishing_desert_fish },
      ],
    },
  ],
});
export const l_gameplay_fishing_end_thing: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_end_thing",
  pools: [
    {
      entries: [
        { weight: 25, item: vanillaItems.purpur_block },
        { weight: 25, item: vanillaItems.end_stone_bricks },
        { weight: 25, item: vanillaItems.end_stone },
        { weight: 40, item: vanillaItems.chorus_fruit },
        { weight: 30, item: vanillaItems.popped_chorus_fruit },
        { weight: 5, item: item_ender_substance },
        { weight: 7, item: item_unknow_book },
        { weight: 2, item: vanillaItems.elytra, damageFraction: [0.5, 0.99] },
      ],
    },
  ],
});
export const l_gameplay_fishing_end_treasure: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_end_treasure",
  pools: [
    {
      entries: [
        { weight: 60, item: vanillaItems.ender_eye },
        { weight: 40, item: vanillaItems.ender_pearl },
        { weight: 5, item: vanillaItems.end_crystal },
        { weight: 20, item: vanillaItems.shulker_shell },
        { item: vanillaItems.dragon_head },
        { weight: 5, item: vanillaItems.elytra, damageFraction: [0, 0.25], enchantLevels: { levels: 30, treasure: true } },
      ],
    },
  ],
});
export const l_gameplay_fishing_end_fish: LootTableDefinition = defineLootTable({ id: "l_gameplay_fishing_end_fish", drops: [rawFood.item_ender_fish] });
export const l_gameplay_end_fishing: LootTableDefinition = defineLootTable({
  id: "l_gameplay_end_fishing",
  pools: [
    {
      entries: [
        { weight: 20, quality: -2, table: l_gameplay_fishing_end_thing },
        { weight: 15, quality: 2, table: l_gameplay_fishing_end_treasure },
        { weight: 85, quality: -1, table: l_gameplay_fishing_end_fish },
      ],
    },
  ],
});
export const l_gameplay_fishing_fish: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_fish",
  pools: [
    {
      entries: [
        { weight: 600, item: vanillaItems.cod },
        { weight: 250, item: vanillaItems.salmon },
        { weight: 20, item: vanillaItems.tropical_fish },
        { weight: 130, item: vanillaItems.pufferfish },
        { weight: 10, item: rawFood.item_ender_fish },
        { weight: 10, item: rawFood.item_coal_fish },
        { weight: 5, item: rawFood.item_iron_fish },
        { weight: 3, item: rawFood.item_gold_fish },
        { weight: 2, item: rawFood.item_emerald_fish },
        { item: rawFood.item_diamond_fish },
        { item: rawFood.item_skeleton_fish },
        { item: rawFood.item_zombie_fish },
      ],
    },
  ],
});
export const l_gameplay_fishing: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing",
  pools: [
    {
      entries: [
        { weight: 20, quality: -2, table: l_gameplay_fishing_junk },
        { weight: 15, quality: 2, table: l_gameplay_fishing_treasure },
        { weight: 85, quality: -1, table: l_gameplay_fishing_fish },
      ],
    },
  ],
});
export const l_gameplay_fishing_ice_fish: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_ice_fish",
  pools: [
    {
      entries: [
        { weight: 200, item: vanillaItems.cod },
        { weight: 400, item: vanillaItems.salmon },
        { weight: 20, item: vanillaItems.tropical_fish },
        { weight: 110, item: vanillaItems.pufferfish },
        { weight: 50, item: rawFood.item_sardine },
        { weight: 10, item: rawFood.item_ender_fish },
        { weight: 10, item: rawFood.item_coal_fish },
        { weight: 10, item: rawFood.item_iron_fish },
        { weight: 3, item: rawFood.item_gold_fish },
        { weight: 2, item: rawFood.item_emerald_fish },
        { item: rawFood.item_diamond_fish },
        { weight: 400, item: rawFood.item_frozen_fish },
      ],
    },
  ],
});
export const l_gameplay_fishing_ice_junk: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_ice_junk",
  pools: [
    {
      entries: [
        { item: item_drift_bottle },
        { weight: 10, item: vanillaItems.leather_boots, damageFraction: [0, 0.9] },
        { weight: 10, item: vanillaItems.leather },
        { weight: 5, item: rawFood.item_zombie_brain },
        { weight: 5, item: item_unknow_book },
        { weight: 10, item: vanillaItems.bone },
        { weight: 5, item: item_rice },
        { weight: 10, item: vanillaItems.potion },
        { weight: 5, item: vanillaItems.string },
        { weight: 2, item: vanillaItems.fishing_rod, damageFraction: [0, 0.9] },
        { weight: 10, item: vanillaItems.bowl },
        { weight: 5, item: vanillaItems.stick },
        { item: vanillaItems.ink_sac, count: 10 },
        { weight: 10, item: vanillaItems.tripwire_hook },
        { weight: 10, item: item_pollution_algae },
        { weight: 10, item: vanillaItems.rotten_flesh },
        { weight: 10, item: vanillaItems.snowball },
        { weight: 10, item: vanillaItems.snow },
        { weight: 5, item: vanillaItems.ice },
      ],
    },
  ],
});
export const l_gameplay_fishing_ice_treasure: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_ice_treasure",
  pools: [
    {
      entries: [
        { weight: 5, item: vanillaItems.nautilus_shell },
        { weight: 5, item: vanillaItems.lily_pad },
        { item: vanillaItems.diamond },
        { item: vanillaItems.emerald },
        { weight: 5, item: vanillaItems.gold_ingot },
        { weight: 5, item: vanillaItems.iron_ingot },
        { weight: 5, item: vanillaItems.name_tag },
        { weight: 5, item: vanillaItems.saddle },
        { item: item_ice_nugget },
        { weight: 5, item: item_ice_rod },
        { weight: 5, item: vanillaItems.bow, damageFraction: [0, 0.25], enchantLevels: { levels: 30, treasure: true } },
        { weight: 5, item: vanillaItems.fishing_rod, damageFraction: [0, 0.25], enchantLevels: { levels: 30, treasure: true } },
        { weight: 6, item: vanillaItems.book, enchantLevels: { levels: 30, treasure: true } },
      ],
    },
  ],
});
export const l_gameplay_fishing_jungle_fish: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_jungle_fish",
  pools: [
    {
      entries: [
        { weight: 400, item: vanillaItems.cod },
        { weight: 200, item: rawFood.item_perch },
        { weight: 400, item: vanillaItems.salmon },
        { weight: 200, item: rawFood.item_poison_fish },
        { weight: 10, item: rawFood.item_ender_fish },
        { weight: 10, item: rawFood.item_coal_fish },
        { weight: 5, item: rawFood.item_iron_fish },
        { weight: 3, item: rawFood.item_gold_fish },
        { weight: 2, item: rawFood.item_emerald_fish },
        { item: rawFood.item_diamond_fish },
      ],
    },
  ],
});
export const l_gameplay_fishing_jungle_junk: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_jungle_junk",
  pools: [
    {
      entries: [
        { item: item_leek_seeds },
        { item: item_rice_seeds },
        { item: item_drift_bottle },
        { weight: 10, item: vanillaItems.leather_boots, damageFraction: [0, 0.9] },
        { weight: 10, item: vanillaItems.leather },
        { weight: 10, item: vanillaItems.bone },
        { weight: 5, item: item_unknow_book },
        { weight: 10, item: vanillaItems.potion },
        { weight: 5, item: vanillaItems.string },
        { weight: 2, item: vanillaItems.fishing_rod, damageFraction: [0, 0.9] },
        { weight: 10, item: vanillaItems.bowl },
        { weight: 5, item: vanillaItems.stick },
        { item: vanillaItems.ink_sac, count: 10 },
        { weight: 10, item: vanillaItems.cocoa_beans },
        { weight: 10, item: vanillaItems.tripwire_hook },
        { weight: 10, item: vanillaItems.rotten_flesh },
        { weight: 10, item: vanillaItems.bamboo },
      ],
    },
  ],
});
export const l_gameplay_fishing_mangrove_swamp_fish: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_mangrove_swamp_fish",
  pools: [
    {
      entries: [
        { weight: 400, item: vanillaItems.cod },
        { weight: 100, item: rawFood.item_muddy_fish },
        { weight: 200, item: vanillaItems.salmon },
        { weight: 20, item: vanillaItems.tropical_fish },
        { weight: 100, item: vanillaItems.pufferfish },
        { weight: 10, item: rawFood.item_ender_fish },
        { weight: 10, item: rawFood.item_coal_fish },
        { weight: 5, item: rawFood.item_iron_fish },
        { weight: 3, item: rawFood.item_gold_fish },
        { weight: 2, item: rawFood.item_emerald_fish },
        { item: rawFood.item_diamond_fish },
        { weight: 5, item: rawFood.item_skeleton_fish },
        { weight: 5, item: rawFood.item_zombie_fish },
      ],
    },
  ],
});
export const l_gameplay_fishing_mangrove_swamp_junk: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_mangrove_swamp_junk",
  pools: [
    {
      entries: [
        { weight: 10, item: item_muddy_ball },
        { item: item_leek_seeds },
        { item: item_rice_seeds },
        { item: item_drift_bottle },
        { weight: 10, item: vanillaItems.leather_boots, damageFraction: [0, 0.9] },
        { weight: 10, item: vanillaItems.leather },
        { weight: 5, item: rawFood.item_zombie_brain },
        { weight: 5, item: item_unknow_book },
        { weight: 10, item: vanillaItems.bone },
        { weight: 5, item: item_rice },
        { weight: 10, item: vanillaItems.potion },
        { weight: 5, item: vanillaItems.string },
        { weight: 2, item: vanillaItems.fishing_rod, damageFraction: [0, 0.9] },
        { weight: 10, item: vanillaItems.bowl },
        { weight: 5, item: vanillaItems.stick },
        { item: vanillaItems.ink_sac, count: 10 },
        { weight: 10, item: vanillaItems.tripwire_hook },
        { weight: 10, item: item_pollution_algae },
        { weight: 10, item: vanillaItems.rotten_flesh },
      ],
    },
  ],
});
export const l_gameplay_fishing_mangrove_swamp_treasure: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_mangrove_swamp_treasure",
  pools: [
    {
      entries: [
        { weight: 7, item: item_firefly_bottle },
        { weight: 5, item: vanillaItems.nautilus_shell },
        { weight: 5, item: vanillaItems.lily_pad },
        { item: vanillaItems.diamond },
        { item: vanillaItems.emerald },
        { weight: 5, item: vanillaItems.gold_ingot },
        { weight: 5, item: vanillaItems.iron_ingot },
        { weight: 5, item: vanillaItems.name_tag },
        { weight: 5, item: vanillaItems.saddle },
        { weight: 5, item: vanillaItems.bow, damageFraction: [0, 0.25], enchantLevels: { levels: 30, treasure: true } },
        { weight: 5, item: vanillaItems.fishing_rod, damageFraction: [0, 0.25], enchantLevels: { levels: 30, treasure: true } },
        { weight: 6, item: vanillaItems.book, enchantLevels: { levels: 30, treasure: true } },
      ],
    },
  ],
});
export const l_gameplay_fishing_ocean_fish: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_ocean_fish",
  pools: [
    {
      entries: [
        { weight: 400, item: vanillaItems.cod },
        { weight: 250, item: vanillaItems.salmon },
        { weight: 20, item: vanillaItems.tropical_fish },
        { weight: 130, item: vanillaItems.pufferfish },
        { weight: 10, item: rawFood.item_ender_fish },
        { weight: 10, item: rawFood.item_coal_fish },
        { weight: 5, item: rawFood.item_iron_fish },
        { weight: 3, item: rawFood.item_gold_fish },
        { weight: 2, item: rawFood.item_emerald_fish },
        { item: rawFood.item_diamond_fish },
        { weight: 4, item: item_sword_fish },
        { weight: 40, item: item_spiral_shell },
        { weight: 30, item: rawFood.item_snailfish },
        { weight: 400, item: rawFood.item_tropical_fish },
        { item: rawFood.item_yellow_jellyfish },
        { item: rawFood.item_pink_jellyfish },
        { item: rawFood.item_blue_jellyfish },
        { item: rawFood.item_moon_jellyfish },
        { item: rawFood.item_lamprey },
        { item: rawFood.item_nautilus_alive },
      ],
    },
  ],
});
export const l_gameplay_fishing_ocean_junk: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_ocean_junk",
  pools: [
    {
      entries: [
        { item: item_leek_seeds },
        { item: item_rice_seeds },
        { item: item_drift_bottle },
        { weight: 10, item: vanillaItems.leather_boots, damageFraction: [0, 0.9] },
        { weight: 10, item: vanillaItems.leather },
        { weight: 5, item: rawFood.item_zombie_brain },
        { weight: 6, item: item_unknow_book },
        { weight: 10, item: vanillaItems.bone },
        { weight: 5, item: item_rice },
        { weight: 10, item: vanillaItems.potion },
        { weight: 5, item: vanillaItems.string },
        { weight: 2, item: vanillaItems.fishing_rod, damageFraction: [0, 0.9] },
        { weight: 10, item: vanillaItems.bowl },
        { weight: 5, item: vanillaItems.stick },
        { item: vanillaItems.ink_sac, count: 10 },
        { weight: 10, item: vanillaItems.tripwire_hook },
        { weight: 10, item: item_pollution_algae },
        { weight: 10, item: vanillaItems.rotten_flesh },
        { weight: 10, item: vanillaItems.seagrass },
        { weight: 5, item: vanillaItems.sea_pickle },
      ],
    },
  ],
});
export const l_gameplay_fishing_ocean_treasure: LootTableDefinition = defineLootTable({
  id: "l_gameplay_fishing_ocean_treasure",
  pools: [
    {
      entries: [
        { weight: 5, item: vanillaItems.nautilus_shell },
        { weight: 5, item: vanillaItems.lily_pad },
        { item: vanillaItems.diamond },
        { item: vanillaItems.emerald },
        { weight: 5, item: vanillaItems.gold_ingot },
        { weight: 5, item: vanillaItems.iron_ingot },
        { weight: 5, item: vanillaItems.name_tag },
        { weight: 5, item: vanillaItems.saddle },
        { item: vanillaItems.prismarine },
        { item: vanillaItems.prismarine_crystals },
        { item: vanillaItems.prismarine_shard },
        { item: item_blue_of_the_sea },
        { item: vanillaItems.sponge },
        { weight: 5, item: vanillaItems.bow, damageFraction: [0, 0.25], enchantLevels: { levels: 30, treasure: true } },
        { weight: 5, item: vanillaItems.fishing_rod, damageFraction: [0, 0.25], enchantLevels: { levels: 30, treasure: true } },
        { weight: 6, item: vanillaItems.book, enchantLevels: { levels: 30, treasure: true } },
      ],
    },
  ],
});
export const l_gameplay_ice_fishing: LootTableDefinition = defineLootTable({
  id: "l_gameplay_ice_fishing",
  pools: [
    {
      entries: [
        { weight: 20, quality: -2, table: l_gameplay_fishing_ice_junk },
        { weight: 10, quality: 2, table: l_gameplay_fishing_ice_treasure },
        { weight: 70, quality: -1, table: l_gameplay_fishing_ice_fish },
      ],
    },
  ],
});
export const l_gameplay_jungle_fishing: LootTableDefinition = defineLootTable({
  id: "l_gameplay_jungle_fishing",
  pools: [
    {
      entries: [
        { weight: 10, quality: -2, table: l_gameplay_fishing_jungle_junk },
        { weight: 5, quality: 2, table: l_gameplay_fishing_treasure },
        { weight: 85, quality: -1, table: l_gameplay_fishing_jungle_fish },
      ],
    },
  ],
});
export const l_gameplay_mangrove_swamp_fishing: LootTableDefinition = defineLootTable({
  id: "l_gameplay_mangrove_swamp_fishing",
  pools: [
    {
      entries: [
        { weight: 25, quality: -2, table: l_gameplay_fishing_mangrove_swamp_junk },
        { weight: 15, quality: 2, table: l_gameplay_fishing_mangrove_swamp_treasure },
        { weight: 80, quality: -1, table: l_gameplay_fishing_mangrove_swamp_fish },
      ],
    },
  ],
});
export const l_gameplay_ocean_fishing: LootTableDefinition = defineLootTable({
  id: "l_gameplay_ocean_fishing",
  pools: [
    {
      entries: [
        { weight: 20, quality: -2, table: l_gameplay_fishing_ocean_junk },
        { weight: 15, quality: 2, table: l_gameplay_fishing_ocean_treasure },
        { weight: 85, quality: -1, table: l_gameplay_fishing_ocean_fish },
      ],
    },
  ],
});
