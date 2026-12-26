import { item_magic_scroll_blue } from "../items/references.mts";
import { item_blood_meat } from "../items/supplies/night-event-items.mts";
import { item_crystal_nucleus, item_diamond_crystal_nucleus } from "../items/magic/crystal-nucleus.mts";
import { item_lapis_magic_book } from "../items/magic/magic-books.mts";
import { item_blue_gem, item_red_gem } from "../items/magic/magic-gems.mts";
import { item_soul_staff } from "../items/magic/staffs.mts";
import { item_bone_sword, item_the_imperial_sword } from "../items/melee/sword.mts";
import { item_lava_dart } from "../items/ranged/darts.mts";
import {
  item_frozen_ball,
  item_grapeshot_frozen_ball,
  item_soul_fireball,
} from "../items/ranged/thrown-sundries.mts";
import * as decorations from "../items/supplies/decorations.mts";
import {
  item_everlasting_winter_ingot,
  item_glass_ingot,
  item_ice_ingot,
  item_lava_ingot,
} from "../items/supplies/ingots.mts";
import { item_iron_stick, item_soul_blaze_rod } from "../items/supplies/sticks-and-rods.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import * as template from "./template.mts";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_tasks_000: LootTableDefinition = defineLootTable({ id: "l_tasks_000", drops: [vanillaItems.lava_bucket, { item: item_lava_dart, count: 32 }] });
export const l_tasks_001: LootTableDefinition = defineLootTable({ id: "l_tasks_001", drops: [item_ice_ingot, decorations.item_frozen_power_debris] });
export const l_tasks_002: LootTableDefinition = defineLootTable({ id: "l_tasks_002", drops: [item_soul_staff, { item: item_soul_fireball, count: 15 }] });
export const l_tasks_003: LootTableDefinition = defineLootTable({
  id: "l_tasks_003",
  drops: [item_blue_gem, { item: item_crystal_nucleus, count: 7 }, item_diamond_crystal_nucleus],
});
export const l_tasks_004: LootTableDefinition = defineLootTable({
  id: "l_tasks_004",
  drops: [{ weight: 53, item: vanillaItems.oak_log, count: 46 }, decorations.item_eye_of_nature],
});
export const l_tasks_005: LootTableDefinition = defineLootTable({
  id: "l_tasks_005",
  pools: [
    { entries: [{ item: decorations.item_magic_powder, count: 46 }] },
    { rolls: 11, entries: [{ item: vanillaItems.ender_pearl, count: 7 }] },
    { entries: [{ item: decorations.item_health_stone, count: 3 }] },
    { entries: [{ item: item_lava_ingot, count: 2 }] },
  ],
});
export const l_tasks_006: LootTableDefinition = defineLootTable({
  id: "l_tasks_006",
  drops: [{ item: item_iron_stick, count: 3 }, { item: item_glass_ingot, count: 5 }],
});
export const l_tasks_007: LootTableDefinition = defineLootTable({
  id: "l_tasks_007",
  drops: [
    { item: item_frozen_ball, count: 165 },
    { item: item_grapeshot_frozen_ball, count: 31 },
    { item: item_everlasting_winter_ingot, count: 5 },
    item_the_imperial_sword,
  ],
});
export const l_tasks_008: LootTableDefinition = defineLootTable({ id: "l_tasks_008", drops: [item_blood_meat, { item: item_bone_sword, enchantLevels: { levels: 30, treasure: false } }] });
export const l_tasks_009: LootTableDefinition = defineLootTable({
  id: "l_tasks_009",
  drops: [
    { table: template.l_template_potion_all },
    { table: template.l_template_potion_all },
    { table: template.l_template_potion_all },
    { table: template.l_template_potion_all },
    { table: template.l_template_potion_all },
  ],
});
export const l_tasks_010: LootTableDefinition = defineLootTable({ id: "l_tasks_010", drops: [] });
export const l_tasks_011: LootTableDefinition = defineLootTable({ id: "l_tasks_011", drops: [] });
export const l_tasks_012: LootTableDefinition = defineLootTable({ id: "l_tasks_012", drops: [item_lapis_magic_book] });
export const l_tasks_013: LootTableDefinition = defineLootTable({ id: "l_tasks_013", drops: [{ item: item_magic_scroll_blue, count: 3 }] });
export const l_tasks_014: LootTableDefinition = defineLootTable({ id: "l_tasks_014", drops: [] });
export const l_tasks_015: LootTableDefinition = defineLootTable({ id: "l_tasks_015", drops: [] });
export const l_tasks_016: LootTableDefinition = defineLootTable({ id: "l_tasks_016", drops: [] });
export const l_tasks_017: LootTableDefinition = defineLootTable({ id: "l_tasks_017", drops: [] });
export const l_tasks_018: LootTableDefinition = defineLootTable({ id: "l_tasks_018", drops: [] });
export const l_tasks_019: LootTableDefinition = defineLootTable({ id: "l_tasks_019", drops: [] });
export const l_tasks_020: LootTableDefinition = defineLootTable({ id: "l_tasks_020", drops: [{ item: decorations.item_star_debris, count: [1, 3] }] });
export const l_tasks_021: LootTableDefinition = defineLootTable({ id: "l_tasks_021", drops: [{ item: vanillaItems.netherite_scrap, count: [1, 2] }] });
export const l_tasks_022: LootTableDefinition = defineLootTable({ id: "l_tasks_022", drops: [{ item: item_lava_ingot, count: [1, 2] }] });
export const l_tasks_023: LootTableDefinition = defineLootTable({ id: "l_tasks_023", drops: [{ item: vanillaItems.amethyst_shard, count: [8, 20] }] });
export const l_tasks_024: LootTableDefinition = defineLootTable({ id: "l_tasks_024", drops: [{ item: vanillaItems.iron_ingot, count: [13, 31] }] });
export const l_tasks_025: LootTableDefinition = defineLootTable({ id: "l_tasks_025", drops: [{ item: item_glass_ingot, count: [2, 4] }] });
export const l_tasks_026: LootTableDefinition = defineLootTable({ id: "l_tasks_026", drops: [{ item: vanillaItems.netherite_scrap, count: [2, 4] }] });
export const l_tasks_027: LootTableDefinition = defineLootTable({
  id: "l_tasks_027",
  drops: [
    { item: vanillaItems.iron_ingot, count: [12, 25] },
    { item: vanillaItems.gold_ingot, count: [24, 31] },
  ],
});
export const l_tasks_028: LootTableDefinition = defineLootTable({
  id: "l_tasks_028",
  drops: [{ item: vanillaItems.netherite_ingot, count: [1, 2] }, { item: item_glass_ingot, count: [2, 3] }],
});
export const l_tasks_029: LootTableDefinition = defineLootTable({ id: "l_tasks_029", drops: [{ item: vanillaItems.netherite_ingot, count: [2, 4] }] });
export const l_tasks_030: LootTableDefinition = defineLootTable({ id: "l_tasks_030", drops: [{ item: vanillaItems.iron_ingot, count: [21, 48] }] });
export const l_tasks_031: LootTableDefinition = defineLootTable({ id: "l_tasks_031", drops: [decorations.item_mysterious_key_debris] });
export const l_tasks_032: LootTableDefinition = defineLootTable({ id: "l_tasks_032", drops: [{ item: decorations.item_pollution_algae, count: [1, 4] }] });
export const l_tasks_033: LootTableDefinition = defineLootTable({ id: "l_tasks_033", drops: [{ item: item_crystal_nucleus, count: [9, 13] }] });
export const l_tasks_034: LootTableDefinition = defineLootTable({ id: "l_tasks_034", drops: [{ item: decorations.item_ender_bone, count: [1, 4] }] });
export const l_tasks_035: LootTableDefinition = defineLootTable({ id: "l_tasks_035", drops: [{ item: decorations.item_eye_of_nature, count: [5, 11] }] });
export const l_tasks_036: LootTableDefinition = defineLootTable({ id: "l_tasks_036", drops: [{ item: decorations.item_flower_essence, count: [1, 3] }] });
export const l_tasks_037: LootTableDefinition = defineLootTable({ id: "l_tasks_037", drops: [{ item: decorations.item_magic_powder, count: 31 }] });
export const l_tasks_038: LootTableDefinition = defineLootTable({ id: "l_tasks_038", drops: [{ item: item_soul_blaze_rod, count: [3, 8] }] });
export const l_tasks_039: LootTableDefinition = defineLootTable({ id: "l_tasks_039", drops: [{ item: decorations.item_wither_substance, count: [3, 7] }] });
export const l_tasks_040: LootTableDefinition = defineLootTable({ id: "l_tasks_040", drops: [{ item: decorations.item_soul, count: 2 }] });
export const l_tasks_041: LootTableDefinition = defineLootTable({ id: "l_tasks_041", drops: [{ item: item_blood_meat, count: 2 }] });
export const l_tasks_042: LootTableDefinition = defineLootTable({ id: "l_tasks_042", drops: [{ item: vanillaItems.emerald, count: 3 }] });
export const l_tasks_043: LootTableDefinition = defineLootTable({ id: "l_tasks_043", drops: [item_blue_gem] });
export const l_tasks_044: LootTableDefinition = defineLootTable({ id: "l_tasks_044", drops: [item_red_gem] });
export const l_tasks_045: LootTableDefinition = defineLootTable({ id: "l_tasks_045", drops: [] });
export const l_tasks_046: LootTableDefinition = defineLootTable({ id: "l_tasks_046", drops: [] });
export const l_tasks_047: LootTableDefinition = defineLootTable({ id: "l_tasks_047", drops: [] });
export const l_tasks_048: LootTableDefinition = defineLootTable({ id: "l_tasks_048", drops: [] });
export const l_tasks_049: LootTableDefinition = defineLootTable({ id: "l_tasks_049", drops: [] });
export const l_tasks_050: LootTableDefinition = defineLootTable({ id: "l_tasks_050", drops: [] });
export const l_tasks_051: LootTableDefinition = defineLootTable({ id: "l_tasks_051", drops: [] });
export const l_tasks_052: LootTableDefinition = defineLootTable({ id: "l_tasks_052", drops: [] });
export const l_tasks_053: LootTableDefinition = defineLootTable({ id: "l_tasks_053", drops: [] });
export const l_tasks_054: LootTableDefinition = defineLootTable({ id: "l_tasks_054", drops: [] });
export const l_tasks_055: LootTableDefinition = defineLootTable({ id: "l_tasks_055", drops: [] });
export const l_tasks_056: LootTableDefinition = defineLootTable({ id: "l_tasks_056", drops: [] });
export const l_tasks_057: LootTableDefinition = defineLootTable({ id: "l_tasks_057", drops: [] });
export const l_tasks_058: LootTableDefinition = defineLootTable({ id: "l_tasks_058", drops: [] });
export const l_tasks_059: LootTableDefinition = defineLootTable({ id: "l_tasks_059", drops: [] });
export const l_tasks_060: LootTableDefinition = defineLootTable({ id: "l_tasks_060", drops: [] });
export const l_tasks_061: LootTableDefinition = defineLootTable({ id: "l_tasks_061", drops: [] });
export const l_tasks_062: LootTableDefinition = defineLootTable({ id: "l_tasks_062", drops: [] });
export const l_tasks_063: LootTableDefinition = defineLootTable({ id: "l_tasks_063", drops: [] });
export const l_tasks_064: LootTableDefinition = defineLootTable({ id: "l_tasks_064", drops: [] });
export const l_tasks_065: LootTableDefinition = defineLootTable({ id: "l_tasks_065", drops: [] });
export const l_tasks_066: LootTableDefinition = defineLootTable({ id: "l_tasks_066", drops: [] });
export const l_tasks_067: LootTableDefinition = defineLootTable({ id: "l_tasks_067", drops: [] });
export const l_tasks_068: LootTableDefinition = defineLootTable({ id: "l_tasks_068", drops: [] });
export const l_tasks_069: LootTableDefinition = defineLootTable({ id: "l_tasks_069", drops: [] });
export const l_tasks_070: LootTableDefinition = defineLootTable({ id: "l_tasks_070", drops: [] });
export const l_tasks_071: LootTableDefinition = defineLootTable({ id: "l_tasks_071", drops: [] });
export const l_tasks_072: LootTableDefinition = defineLootTable({ id: "l_tasks_072", drops: [] });
export const l_tasks_073: LootTableDefinition = defineLootTable({ id: "l_tasks_073", drops: [] });
export const l_tasks_074: LootTableDefinition = defineLootTable({ id: "l_tasks_074", drops: [] });
export const l_tasks_075: LootTableDefinition = defineLootTable({ id: "l_tasks_075", drops: [] });
export const l_tasks_076: LootTableDefinition = defineLootTable({ id: "l_tasks_076", drops: [] });
export const l_tasks_077: LootTableDefinition = defineLootTable({ id: "l_tasks_077", drops: [] });
export const l_tasks_078: LootTableDefinition = defineLootTable({ id: "l_tasks_078", drops: [] });
export const l_tasks_079: LootTableDefinition = defineLootTable({ id: "l_tasks_079", drops: [] });
export const l_tasks_080: LootTableDefinition = defineLootTable({ id: "l_tasks_080", drops: [] });
export const l_tasks_081: LootTableDefinition = defineLootTable({ id: "l_tasks_081", drops: [] });
export const l_tasks_082: LootTableDefinition = defineLootTable({ id: "l_tasks_082", drops: [] });
export const l_tasks_083: LootTableDefinition = defineLootTable({ id: "l_tasks_083", drops: [] });
export const l_tasks_084: LootTableDefinition = defineLootTable({ id: "l_tasks_084", drops: [] });
export const l_tasks_085: LootTableDefinition = defineLootTable({ id: "l_tasks_085", drops: [] });
export const l_tasks_086: LootTableDefinition = defineLootTable({ id: "l_tasks_086", drops: [] });
export const l_tasks_087: LootTableDefinition = defineLootTable({ id: "l_tasks_087", drops: [] });
export const l_tasks_088: LootTableDefinition = defineLootTable({ id: "l_tasks_088", drops: [] });
export const l_tasks_089: LootTableDefinition = defineLootTable({ id: "l_tasks_089", drops: [] });
export const l_tasks_090: LootTableDefinition = defineLootTable({ id: "l_tasks_090", drops: [] });
export const l_tasks_091: LootTableDefinition = defineLootTable({ id: "l_tasks_091", drops: [] });
export const l_tasks_092: LootTableDefinition = defineLootTable({ id: "l_tasks_092", drops: [] });
export const l_tasks_093: LootTableDefinition = defineLootTable({ id: "l_tasks_093", drops: [] });
export const l_tasks_094: LootTableDefinition = defineLootTable({ id: "l_tasks_094", drops: [] });
export const l_tasks_095: LootTableDefinition = defineLootTable({ id: "l_tasks_095", drops: [] });
export const l_tasks_096: LootTableDefinition = defineLootTable({ id: "l_tasks_096", drops: [] });
export const l_tasks_097: LootTableDefinition = defineLootTable({ id: "l_tasks_097", drops: [] });
export const l_tasks_098: LootTableDefinition = defineLootTable({ id: "l_tasks_098", drops: [] });
export const l_tasks_099: LootTableDefinition = defineLootTable({ id: "l_tasks_099", drops: [] });
export const l_tasks_100: LootTableDefinition = defineLootTable({ id: "l_tasks_100", drops: [] });
export const l_tasks_101: LootTableDefinition = defineLootTable({ id: "l_tasks_101", drops: [] });
export const l_tasks_102: LootTableDefinition = defineLootTable({ id: "l_tasks_102", drops: [] });
export const l_tasks_103: LootTableDefinition = defineLootTable({ id: "l_tasks_103", drops: [] });
export const l_tasks_104: LootTableDefinition = defineLootTable({ id: "l_tasks_104", drops: [] });
export const l_tasks_105: LootTableDefinition = defineLootTable({ id: "l_tasks_105", drops: [] });
export const l_tasks_106: LootTableDefinition = defineLootTable({ id: "l_tasks_106", drops: [] });
export const l_tasks_107: LootTableDefinition = defineLootTable({ id: "l_tasks_107", drops: [] });
export const l_tasks_108: LootTableDefinition = defineLootTable({ id: "l_tasks_108", drops: [] });
export const l_tasks_109: LootTableDefinition = defineLootTable({ id: "l_tasks_109", drops: [] });
export const l_tasks_110: LootTableDefinition = defineLootTable({ id: "l_tasks_110", drops: [] });
export const l_tasks_111: LootTableDefinition = defineLootTable({ id: "l_tasks_111", drops: [] });
export const l_tasks_112: LootTableDefinition = defineLootTable({ id: "l_tasks_112", drops: [] });
export const l_tasks_113: LootTableDefinition = defineLootTable({ id: "l_tasks_113", drops: [] });
