import { defineLootTable, type LootPool } from "@dec-development/rimeweave/loot";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import { dec } from "../dec.mts";
import { itemRef } from "@dec-development/rimeweave/resource";
import {
  item_element_flame,
  item_mineral_energy_boundary,
  item_mineral_energy_water,
  item_mineral_magic_barrier,
  item_mineral_magic_equipment,
  item_mineral_magic_forget,
  item_mineral_magic_ink,
  item_mineral_senior_boundary,
  item_mineral_senior_equipment,
  item_mineral_senior_forget,
  item_mineral_senior_ink,
  item_mineral_senior_water,
  item_sword_intentions,
} from "../items/supplies/ruin-drops.mts";

const sun_worshipping_sword = itemRef("sun_worshipping_sword", "epic");
const sunlight_helmet = itemRef("sunlight_helmet", "epic");
const sunlight_chestplate = itemRef("sunlight_chestplate", "epic");
const sunlight_leggings = itemRef("sunlight_leggings", "epic");
const sunlight_boots = itemRef("sunlight_boots", "epic");

const stoneOrFlame: LootPool = {
  rolls: 1,
  entries: [
    { weight: 85, item: vanillaItems.stone, count: [10, 15] },
    { weight: 10, item: item_element_flame, count: [1, 1] },
  ],
};
const magic: LootPool = {
  rolls: 1,
  entries: [
    { weight: 90, item: dec.magic_scroll_blue, count: [1, 2] },
    { weight: 60, item: dec.ender_substance, count: [8, 14] },
    { weight: 60, item: dec.magic_powder, count: [13, 16] },
  ],
};

export const caveLoot = defineLootTable({
  id: "l_entities_headless_guard",
  context: "entity",
  pools: [
    {
      rolls: 3,
      entries: [
        { weight: 1, item: vanillaItems.verdant_froglight, count: [1, 2] },
        { weight: 1, item: vanillaItems.chiseled_deepslate, count: [32, 48] },
        { weight: 1, item: vanillaItems.mossy_cobblestone, count: [32, 48] },
      ],
    },
    {
      rolls: 1,
      entries: [
        { weight: 1, item: vanillaItems.lantern, count: [8, 10] },
        { weight: 1, item: vanillaItems.lantern, count: [8, 10] },
      ],
    },
    stoneOrFlame,
    magic,
    {
      rolls: 2,
      entries: [
        { weight: 90, item: dec.magic_scroll_blue, count: [1, 1] },
        { weight: 90, item: vanillaItems.deepslate_tiles, count: [32, 64] },
        { weight: 90, item: item_mineral_energy_boundary, count: [15, 18] },
        { weight: 90, item: item_mineral_energy_water, count: [15, 18] },
        { weight: 60, item: item_mineral_senior_boundary, count: [1, 2] },
        { weight: 60, item: item_mineral_senior_water, count: [1, 2] },
      ],
    },
  ],
});

export const ancientLoot = defineLootTable({
  id: "l_entities_ancient_stone",
  context: "entity",
  pools: [
    {
      rolls: 3,
      entries: [
        { weight: 1, item: item_mineral_magic_barrier, count: [2, 8] },
        { weight: 1, item: item_mineral_magic_equipment, count: [2, 8] },
        { weight: 1, item: vanillaItems.sea_lantern, count: [10, 20] },
        { weight: 1, item: item_mineral_senior_equipment, count: [1, 2] },
      ],
    },
    {
      rolls: 2,
      entries: [
        { weight: 8, item: vanillaItems.soul_lantern, count: [8, 10] },
        { weight: 6, item: vanillaItems.soul_campfire, count: [8, 10] },
        { weight: 6, item: vanillaItems.emerald, count: [8, 10] },
        { weight: 8, item: vanillaItems.ancient_debris, count: [1, 4] },
        { weight: 8, item: vanillaItems.copper_ingot, count: [10, 20] },
      ],
    },
    stoneOrFlame,
    magic,
    {
      rolls: 2,
      entries: [
        { weight: 90, item: dec.magic_scroll_blue, count: [1, 1] },
        { weight: 90, item: vanillaItems.deepslate_tiles, count: [32, 64] },
        { weight: 90, item: item_mineral_magic_ink, count: [15, 18] },
        { weight: 90, item: item_mineral_magic_forget, count: [15, 18] },
        { weight: 60, item: item_mineral_senior_forget, count: [1, 2] },
        { weight: 60, item: item_mineral_senior_ink, count: [1, 2] },
      ],
    },
  ],
});

export const mindLoot = defineLootTable({
  id: "l_entities_intentions",
  context: "entity",
  pools: [
    { rolls: 1, entries: [{ weight: 1, item: item_sword_intentions, count: [1, 1] }] },
    { rolls: 1, entries: [{ weight: 90, item: vanillaItems.nether_star, count: [1, 1] }] },
    { ...magic, rolls: 2 },
    { rolls: 1, entries: [{ weight: 90, item: vanillaItems.nether_star, count: [1, 1] }] },
  ],
});

export const guardLoot = defineLootTable({
  id: "l_entities_god_of_guard",
  context: "entity",
  pools: [
    { rolls: 1, entries: [{ weight: 1, item: sun_worshipping_sword, count: [1, 1] }] },
    {
      rolls: 2,
      entries: [
        { weight: 1, item: sunlight_helmet, count: [1, 1] },
        { weight: 1, item: sunlight_chestplate, count: [1, 1] },
        { weight: 1, item: sunlight_leggings, count: [1, 1] },
        { weight: 1, item: sunlight_boots, count: [1, 1] },
        { weight: 60, item: dec.magic_powder, count: [13, 16] },
      ],
    },
    {
      rolls: 3,
      entries: [
        { weight: 2, item: vanillaItems.nether_star, count: [1, 1] },
        { weight: 2, item: vanillaItems.enchanted_book, enchantLevels: { levels: 30, treasure: true } },
        { weight: 2, item: dec.red_gem_debris, count: [28, 50] },
        { weight: 2, item: dec.blue_gem_debris, count: [26, 48] },
      ],
    },
  ],
});
