import { item_camouflage_pants } from "../items/armor/leggings.mts";
import { item_es_shoes, item_glamor_shoes, item_hanyi_shoes, item_jiuzhi_shoes, item_lester_shoes, item_white_shoes } from "../items/fashion/clothes-boots.mts";
import { item_blue_cat_ears, item_hanyi_hair_accessories } from "../items/fashion/clothes-helmets.mts";
import { item_es_pants, item_formal_style_pants, item_glamor_pants, item_hanyi_pants, item_jiuzhi_pants, item_lester_pants, item_uniform_pants } from "../items/fashion/clothes-leggings.mts";
import { item_frank_mask } from "../items/fashion/masks.mts";
import { item_fire_heart, item_ice_hook_rope } from "../items/references.mts";
import * as construction from "../blocks/construction.mts";
import {
  block_deep_dandelion_crop,
  block_lurk_bud_crop,
  block_lurk_fruit_crop,
  block_lurk_orchid_crop,
} from "../blocks/crops.mts";
import { block_lava_ore, block_lurk_grass } from "../blocks/nature.mts";
import { item_wood_boots } from "../items/armor/boots.mts";
import { item_piglin_chestplate, item_wood_chestplate } from "../items/armor/chestplate.mts";
import { item_knight_helmet, item_wood_helmet } from "../items/armor/helmet.mts";
import { item_piglin_leggings, item_wood_leggings } from "../items/armor/leggings.mts";
import { item_black_shoes, item_gray_shoes } from "../items/fashion/clothes-boots.mts";
import * as clothesChestplates from "../items/fashion/clothes-chestplates.mts";
import { item_christmas_cap, item_stray_helmet, item_witch_hat } from "../items/fashion/clothes-helmets.mts";
import {
  item_black_shorts,
  item_stray_leggings,
  item_striped_pants,
} from "../items/fashion/clothes-leggings.mts";
import { item_pine_cone } from "../items/food/crop.mts";
import { item_red_spider_lily } from "../items/food/flower.mts";
import {
  item_apple_juice,
  item_ice_cream,
  item_magic_ice_cream,
  item_rice,
} from "../items/food/misc-food.mts";
import * as rawFood from "../items/food/raw-food.mts";
import { item_bizarre_chilli_seeds, item_lava_flower_seeds, item_soybean } from "../items/food/seed.mts";
import { item_alchemic_stone, item_herb_bag, item_time_compass } from "../items/magic/magic-accessories.mts";
import {
  item_lapis_magic_book,
  item_snowball_magic_book,
  item_wave_magic_book,
  item_wooden_enchant_book,
} from "../items/magic/magic-books.mts";
import { item_dust_ring, item_gold_ring, item_natural_ring } from "../items/magic/rings.mts";
import * as staffs from "../items/magic/staffs.mts";
import * as daggers from "../items/melee/daggers.mts";
import { item_illager_sword } from "../items/melee/katanas.mts";
import { item_dead_wood_rapier, item_rapier } from "../items/melee/rapiers.mts";
import * as sickles from "../items/melee/sickles.mts";
import * as sword from "../items/melee/sword.mts";
import {
  item_hunter_bullet_bag,
  item_pirate_bullet_bag,
  item_stones_bag,
} from "../items/ranged/bullet-bags.mts";
import { item_iron_dart, item_poison_dart } from "../items/ranged/darts.mts";
import {
  item_echo_of_deep,
  item_flintlock,
  item_flintlock_pro,
  item_short_flintlock,
  item_storm_flintlock,
} from "../items/ranged/flintlocks.mts";
import * as thrownSundries from "../items/ranged/thrown-sundries.mts";
import { item_steel_battleaxe, item_storm_battleaxe } from "../items/supplies/axe.mts";
import * as decorations from "../items/supplies/decorations.mts";
import { item_shadow_crystal } from "../items/supplies/evil-crystals.mts";
import {
  item_everlasting_winter_ingot,
  item_ghost_ingot,
  item_ice_ingot,
  item_lava_ingot,
  item_steel_ingot,
} from "../items/supplies/ingots.mts";
import * as nuggets from "../items/supplies/nuggets.mts";
import { item_ice_rod, item_soul_blaze_rod } from "../items/supplies/sticks-and-rods.mts";
import { item_frozen_power, item_magic_chest_debris } from "../items/supplies/summon-items.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import * as gameplay from "./gameplay.mts";
import * as template from "./template.mts";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_entities_abyssal_controller: LootTableDefinition = defineLootTable({
  id: "l_entities_abyssal_controller",
  pools: [
    {
      rolls: [2, 3],
      entries: [
        { weight: 4, item: vanillaItems.prismarine_shard, count: [2, 5], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 3, item: vanillaItems.sponge },
        { item: construction.block_scale_block },
        { weight: 6, item: vanillaItems.prismarine_crystals, functions: [{ kind: "looting", count: [1, 3] }] },
      ],
    },
    {
      entries: [
        { item: item_wave_magic_book },
        { weight: 3, item: sword.item_sword_of_guard },
        { item: item_storm_battleaxe },
        { item: staffs.item_storm_staff },
        { item: sword.item_storm_giant_sword },
        { item: item_storm_flintlock },
        { weight: 2, item: sword.item_decrepit_atlantis },
      ],
    },
    {
      rolls: 2,
      entries: [{ table: gameplay.l_gameplay_fishing_ocean_fish }, { table: gameplay.l_gameplay_fishing_ocean_treasure }],
    },
  ],
});
export const l_entities_armor_set_iron: LootTableDefinition = defineLootTable({ id: "l_entities_armor_set_iron", drops: [vanillaItems.iron_helmet] });
export const l_entities_archer_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_archer_gear",
  pools: [
    { entries: [{ item: vanillaItems.crossbow, functions: [{ kind: "looting", count: [0, 1] }] }] },
    {
      tiers: { initialRange: 2, bonusRolls: 3, bonusChance: 1 },
      bedrockConditions: {
        difficultyChance: { default: 1, peaceful: 9, easy: 8 },
        regionalDifficultyChance: 0.15,
      },
      entries: [{ table: l_entities_armor_set_iron }],
    },
  ],
});
export const l_entities_armor_christmas: LootTableDefinition = defineLootTable({ id: "l_entities_armor_christmas", drops: [item_christmas_cap] });
export const l_entities_armor_set_chain: LootTableDefinition = defineLootTable({ id: "l_entities_armor_set_chain", drops: [vanillaItems.chainmail_helmet] });
export const l_entities_armor_set_diamond: LootTableDefinition = defineLootTable({ id: "l_entities_armor_set_diamond", drops: [vanillaItems.diamond_helmet] });
export const l_entities_armor_set_es: LootTableDefinition = defineLootTable({
  id: "l_entities_armor_set_es",
  drops: [clothesChestplates.item_es_clothes, item_es_pants, item_es_shoes],
});
export const l_entities_armor_set_formal_style: LootTableDefinition = defineLootTable({
  id: "l_entities_armor_set_formal_style",
  drops: [clothesChestplates.item_formal_style_clothes, item_formal_style_pants],
});
export const l_entities_armor_set_frank: LootTableDefinition = defineLootTable({
  id: "l_entities_armor_set_frank",
  drops: [item_black_shoes, item_camouflage_pants, clothesChestplates.item_dark_blue_jacket, item_frank_mask],
});
export const l_entities_armor_set_glamor: LootTableDefinition = defineLootTable({
  id: "l_entities_armor_set_glamor",
  drops: [clothesChestplates.item_glamor_clothes, item_glamor_pants, item_glamor_shoes, item_blue_cat_ears],
});
export const l_entities_armor_set_gold: LootTableDefinition = defineLootTable({ id: "l_entities_armor_set_gold", drops: [vanillaItems.golden_helmet] });
export const l_entities_armor_set_hanyi: LootTableDefinition = defineLootTable({
  id: "l_entities_armor_set_hanyi",
  drops: [clothesChestplates.item_hanyi_clothes, item_hanyi_hair_accessories, item_hanyi_pants, item_hanyi_shoes],
});
export const l_entities_armor_set_jiuzhi: LootTableDefinition = defineLootTable({
  id: "l_entities_armor_set_jiuzhi",
  drops: [clothesChestplates.item_jiuzhi_jacket, item_jiuzhi_pants, item_jiuzhi_shoes],
});
export const l_entities_armor_set_knight: LootTableDefinition = defineLootTable({
  id: "l_entities_armor_set_knight",
  drops: [item_knight_helmet, vanillaItems.iron_chestplate, vanillaItems.iron_leggings, vanillaItems.iron_boots],
});
export const l_entities_armor_set_leather: LootTableDefinition = defineLootTable({ id: "l_entities_armor_set_leather", drops: [vanillaItems.leather_helmet] });
export const l_entities_armor_set_lester: LootTableDefinition = defineLootTable({
  id: "l_entities_armor_set_lester",
  drops: [clothesChestplates.item_lester_clothes, item_lester_pants, item_lester_shoes],
});
export const l_entities_armor_set_luz: LootTableDefinition = defineLootTable({
  id: "l_entities_armor_set_luz",
  drops: [item_black_shorts, clothesChestplates.item_white_t_shirt],
});
export const l_entities_armor_set_uniform: LootTableDefinition = defineLootTable({
  id: "l_entities_armor_set_uniform",
  drops: [clothesChestplates.item_uniform_clothes, item_uniform_pants, item_white_shoes],
});
export const l_entities_ash_blaze: LootTableDefinition = defineLootTable({
  id: "l_entities_ash_blaze",
  context: "entity",
  pools: [
    {
      entries: [
        { item: vanillaItems.iron_nugget, count: [1, 3], functions: [{ kind: "looting", count: [0, 5] }] },
        { item: vanillaItems.gold_nugget, count: [0, 5], functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
    { entries: [{ item: construction.block_ash, count: [1, 3] }] },
    {
      killedByPlayer: true,
      lootingChance: { chance: 0.025, multiplier: 0.01 },
      entries: [{ item: nuggets.item_lava_nugget }, { item: vanillaItems.netherrack }, { item: vanillaItems.gold_ingot }],
    },
  ],
});
export const l_entities_ash_horse_head: LootTableDefinition = defineLootTable({
  id: "l_entities_ash_horse_head",
  pools: [
    { entries: [{ item: item_dust_ring }] },
    {
      rolls: [2, 3],
      entries: [
        { weight: 5, item: construction.block_ash, count: [7, 15] },
        { weight: 4, item: vanillaItems.netherrack, count: [5, 8] },
        { weight: 3, item: block_lava_ore, count: [5, 8] },
      ],
    },
  ],
});
export const l_entities_ash_knight: LootTableDefinition = defineLootTable({
  id: "l_entities_ash_knight",
  pools: [
    {
      rolls: [1, 2],
      entries: [
        { item: sword.item_dust_destroyer },
        { weight: 3, item: staffs.item_dust_staff },
        { item: item_dust_ring },
        { item: staffs.item_chaos_staff },
      ],
    },
    {
      rolls: [2, 3],
      entries: [
        { item: item_red_spider_lily },
        { item: item_lava_flower_seeds, count: [1, 3] },
        { weight: 5, item: construction.block_ash, count: [7, 15] },
        { weight: 5, item: vanillaItems.nether_star },
        { weight: 4, item: vanillaItems.blaze_rod, count: [5, 8] },
        { weight: 3, item: block_lava_ore, count: [5, 8] },
      ],
    },
  ],
});
export const l_entities_ash_knight_gear: LootTableDefinition = defineLootTable({ id: "l_entities_ash_knight_gear", drops: [sword.item_dust_destroyer] });
export const l_entities_ash_knight_head: LootTableDefinition = defineLootTable({
  id: "l_entities_ash_knight_head",
  pools: [
    { entries: [{ weight: 3, item: staffs.item_dust_staff }, { item: staffs.item_chaos_staff }] },
    {
      rolls: [2, 3],
      entries: [
        { weight: 5, item: construction.block_ash, count: [7, 15] },
        { weight: 5, item: vanillaItems.nether_star },
        { weight: 4, item: vanillaItems.blaze_rod, count: [5, 8] },
        { weight: 3, item: block_lava_ore, count: [5, 8] },
      ],
    },
  ],
});
export const l_entities_ash_pufferfish: LootTableDefinition = defineLootTable({ id: "l_entities_ash_pufferfish", drops: [thrownSundries.item_ash_pufferfish] });
export const l_entities_ash_sword: LootTableDefinition = defineLootTable({
  id: "l_entities_ash_sword",
  pools: [
    { entries: [{ item: sword.item_dust_destroyer }] },
    {
      rolls: [1, 2],
      entries: [
        { weight: 5, item: construction.block_ash, count: [7, 15] },
        { weight: 4, item: vanillaItems.blaze_rod, count: [5, 8] },
      ],
    },
  ],
});
export const l_entities_bat: LootTableDefinition = defineLootTable({ id: "l_entities_bat", drops: [{ item: decorations.item_bat_wing, count: [0, 2] }] });
export const l_entities_blood_zombie: LootTableDefinition = defineLootTable({
  id: "l_entities_blood_zombie",
  context: "entity",
  pools: [
    {
      entries: [
        { weight: 5, item: rawFood.item_zombie_brain, functions: [{ kind: "looting", count: [1, 1] }] },
        { weight: 7, item: vanillaItems.rotten_flesh, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
    {
      entries: [
        { item: vanillaItems.torch },
        { item: item_soybean },
        { item: rawFood.item_blood_worm },
        { item: rawFood.item_intestine },
        { item: nuggets.item_health_nugget },
      ],
    },
    {
      killedByPlayer: true,
      lootingChance: { chance: 0.025, multiplier: 0.01 },
      entries: [
        { weight: 3, item: vanillaItems.iron_ingot },
        { weight: 3, item: vanillaItems.carrot },
        { weight: 3, item: vanillaItems.potato },
        { item: item_apple_juice, count: [1, 2] },
        { item: item_pine_cone, count: [1, 2] },
      ],
    },
  ],
});
export const l_entities_bomber: LootTableDefinition = defineLootTable({
  id: "l_entities_bomber",
  pools: [
    { entries: [{ item: vanillaItems.magma_block, count: [0, 1] }] },
    {
      entries: [{ weight: 99, item: vanillaItems.netherrack, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }, { item: nuggets.item_lava_nugget }],
    },
  ],
});
export const l_entities_brown_bear: LootTableDefinition = defineLootTable({
  id: "l_entities_brown_bear",
  pools: [
    {
      entries: [
        { item: vanillaItems.cod, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 2, item: vanillaItems.sweet_berries, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
    { entries: [{ item: vanillaItems.salmon, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
  ],
});
export const l_entities_brown_bear_saddled: LootTableDefinition = defineLootTable({
  id: "l_entities_brown_bear_saddled",
  pools: [
    { entries: [{ item: vanillaItems.saddle }] },
    {
      entries: [
        { item: vanillaItems.cod, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 2, item: vanillaItems.sweet_berries, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
    { entries: [{ item: vanillaItems.salmon, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
  ],
});
export const l_entities_carnager: LootTableDefinition = defineLootTable({
  id: "l_entities_carnager",
  context: "entity",
  pools: [{ killedByPlayer: true, entries: [{ item: vanillaItems.emerald, count: [0, 2], functions: [{ kind: "looting", count: [0, 4] }] }] }],
});
export const l_entities_carnager_gear: LootTableDefinition = defineLootTable({ id: "l_entities_carnager_gear", drops: [vanillaItems.iron_sword] });
export const l_entities_chest_monster: LootTableDefinition = defineLootTable({
  id: "l_entities_chest_monster",
  pools: [
    { entries: [{ item: vanillaItems.chest }] },
    {
      entries: [
        { item: vanillaItems.diamond },
        { weight: 2, item: vanillaItems.gold_ingot, count: [1, 2] },
        { weight: 3, item: vanillaItems.iron_ingot, count: [1, 4] },
        { weight: 3, item: vanillaItems.coal, count: [1, 8] },
        { weight: 2, item: decorations.item_stream_stone },
        { weight: 3, item: vanillaItems.copper_ingot, count: [1, 3] },
        { item: item_flintlock },
        { item: item_short_flintlock },
        { item: item_steel_ingot, count: [1, 3] },
      ],
    },
    {
      entries: [
        { item: decorations.item_christmas_gift, count: [1, 3] },
        { item: decorations.item_red_bag, count: [1, 3] },
        { item: clothesChestplates.item_following_particle },
        { table: l_entities_armor_set_hanyi },
        { table: l_entities_armor_set_glamor },
        { table: l_entities_armor_set_lester },
        { table: l_entities_armor_set_uniform },
        { table: l_entities_armor_set_uniform },
        { table: l_entities_armor_set_formal_style },
        { table: l_entities_armor_set_luz },
        { table: l_entities_armor_set_jiuzhi },
      ],
    },
  ],
});
export const l_entities_chest_monster_trade: LootTableDefinition = defineLootTable({
  id: "l_entities_chest_monster_trade",
  pools: [
    {
      entries: [
        { item: vanillaItems.diamond },
        { weight: 2, item: vanillaItems.gold_ingot, count: [1, 2] },
        { weight: 3, item: vanillaItems.iron_ingot, count: [1, 4] },
        { weight: 3, item: vanillaItems.coal, count: [1, 8] },
        { weight: 2, item: decorations.item_stream_stone },
        { weight: 3, item: vanillaItems.copper_ingot, count: [1, 3] },
        { item: item_flintlock },
        { item: item_short_flintlock },
        { item: item_steel_ingot, count: [1, 3] },
        { item: decorations.item_christmas_gift, count: [1, 3] },
        { item: decorations.item_red_bag, count: [1, 3] },
        { item: clothesChestplates.item_following_particle },
        { table: l_entities_armor_set_hanyi },
        { table: l_entities_armor_set_glamor },
        { table: l_entities_armor_set_lester },
        { table: l_entities_armor_set_uniform },
        { table: l_entities_armor_set_uniform },
        { table: l_entities_armor_set_formal_style },
        { table: l_entities_armor_set_luz },
        { table: l_entities_armor_set_jiuzhi },
      ],
    },
  ],
});
export const l_entities_clam: LootTableDefinition = defineLootTable({ id: "l_entities_clam", drops: [{ item: decorations.item_shell, count: [0, 1] }] });
export const l_entities_dark_snow_man: LootTableDefinition = defineLootTable({ id: "l_entities_dark_snow_man", drops: [{ item: vanillaItems.snowball, count: [0, 3] }] });
export const l_entities_drowned: LootTableDefinition = defineLootTable({
  id: "l_entities_drowned",
  context: "entity",
  pools: [
    {
      rolls: [1, 2],
      entries: [{ item: vanillaItems.rotten_flesh, count: [0, 2] }, { item: rawFood.item_zombie_brain, count: [0, 1] }],
    },
    {
      killedByPlayer: true,
      chance: 0.22,
      entries: [
        { weight: 5, item: vanillaItems.gold_ingot },
        { weight: 5, item: decorations.item_pollution_algae },
        { weight: 2, item: item_rice, count: [1, 4] },
      ],
    },
  ],
});
export const l_entities_elder_guardian: LootTableDefinition = defineLootTable({
  id: "l_entities_elder_guardian",
  context: "entity",
  pools: [
    { entries: [{ weight: 4, item: vanillaItems.prismarine_shard, count: [0, 2] }] },
    {
      entries: [
        { weight: 8, item: vanillaItems.cod },
        { weight: 6, item: vanillaItems.prismarine_crystals },
        { weight: 10, empty: true },
      ],
    },
    {
      killedByPlayer: true,
      entries: [{ weight: 3, item: vanillaItems.sponge }, { item: construction.block_scale_block }],
    },
    { killedByPlayer: true, chance: 0.025, entries: [{ table: gameplay.l_gameplay_fishing_fish }] },
  ],
});
export const l_entities_elf_of_deep: LootTableDefinition = defineLootTable({ id: "l_entities_elf_of_deep", drops: [thrownSundries.item_mind_controller] });
export const l_entities_elf_of_deep_melee_gear: LootTableDefinition = defineLootTable({ id: "l_entities_elf_of_deep_melee_gear", drops: [{ item: sword.item_corrupted_sword, enchantLevels: { levels: 30, treasure: true } }] });
export const l_entities_elf_of_deep_ranged_gear: LootTableDefinition = defineLootTable({ id: "l_entities_elf_of_deep_ranged_gear", drops: [thrownSundries.item_mind_controller] });
export const l_entities_enchant_armor_gear: LootTableDefinition = defineLootTable({ id: "l_entities_enchant_armor_gear", drops: [vanillaItems.iron_helmet] });
export const l_entities_enchant_diamond_armor_gear: LootTableDefinition = defineLootTable({ id: "l_entities_enchant_diamond_armor_gear", drops: [vanillaItems.diamond_helmet] });
export const l_entities_enchant_illager: LootTableDefinition = defineLootTable({
  id: "l_entities_enchant_illager",
  pools: [
    {
      rolls: [2, 3],
      entries: [
        { item: item_wooden_enchant_book },
        { item: vanillaItems.iron_sword, enchantLevels: { levels: 30, treasure: true } },
        { item: vanillaItems.iron_axe, enchantLevels: { levels: 30, treasure: true } },
        { item: vanillaItems.iron_pickaxe, enchantLevels: { levels: 30, treasure: true } },
        { item: vanillaItems.iron_hoe, enchantLevels: { levels: 30, treasure: true } },
        { item: vanillaItems.iron_shovel, enchantLevels: { levels: 30, treasure: true } },
        { item: vanillaItems.bow, enchantLevels: { levels: 30, treasure: true } },
        { item: vanillaItems.crossbow, enchantLevels: { levels: 30, treasure: true } },
        { item: sword.item_lapis_sword, enchantLevels: { levels: 50, treasure: true } },
        { item: daggers.item_lapis_dagger, enchantLevels: { levels: 50, treasure: true } },
        { weight: 2, item: item_lapis_magic_book },
      ],
    },
    {
      rolls: [1, 2],
      entries: [
        { item: vanillaItems.iron_helmet, enchantLevels: { levels: 30, treasure: true } },
        { item: vanillaItems.iron_chestplate, enchantLevels: { levels: 30, treasure: true } },
        { item: vanillaItems.iron_leggings, enchantLevels: { levels: 30, treasure: true } },
        { item: vanillaItems.iron_boots, enchantLevels: { levels: 30, treasure: true } },
      ],
    },
    { entries: [{ weight: 2, item: vanillaItems.enchanted_book, enchantLevels: { levels: 50, treasure: true } }, { item: item_magic_chest_debris }] },
  ],
});
export const l_entities_enchant_illager_gear: LootTableDefinition = defineLootTable({ id: "l_entities_enchant_illager_gear", drops: [{ item: vanillaItems.diamond_sword, enchantLevels: { levels: 50, treasure: true } }] });
export const l_entities_end_stone_golem: LootTableDefinition = defineLootTable({
  id: "l_entities_end_stone_golem",
  pools: [
    { entries: [{ item: vanillaItems.end_stone, count: [1, 5] }] },
    {
      rolls: [3, 5],
      entries: [
        { weight: 12, item: nuggets.item_coal_nugget, count: [3, 6] },
        { weight: 8, item: vanillaItems.iron_nugget, count: [2, 4] },
        { weight: 4, item: vanillaItems.gold_nugget, count: [2, 4] },
        { weight: 2, item: nuggets.item_diamond_nugget, count: [1, 2] },
        { weight: 11, item: vanillaItems.coal_ore, count: [2, 4] },
        { weight: 7, item: vanillaItems.iron_ore, count: [2, 4] },
        { weight: 3, item: vanillaItems.gold_ore, count: [1, 2] },
        { item: vanillaItems.diamond_ore },
        { weight: 2, item: vanillaItems.poppy },
      ],
    },
  ],
});
export const l_entities_ender_pearl: LootTableDefinition = defineLootTable({ id: "l_entities_ender_pearl", drops: [vanillaItems.ender_pearl] });
export const l_entities_ender_snail: LootTableDefinition = defineLootTable({
  id: "l_entities_ender_snail",
  pools: [
    { entries: [{ item: decorations.item_ender_core }, { item: decorations.item_ender_powder, count: [1, 3], functions: [{ kind: "looting", count: [1, 2] }] }] },
    { entries: [{ item: decorations.item_ender_substance, count: [1, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
  ],
});
export const l_entities_ender_snake: LootTableDefinition = defineLootTable({
  id: "l_entities_ender_snake",
  pools: [
    { entries: [{ item: decorations.item_ender_bone, count: [1, 2] }] },
    {
      rolls: [1, 2],
      entries: [
        { item: decorations.item_ender_core },
        { item: decorations.item_ender_powder, count: [1, 5] },
        { item: decorations.item_ender_substance, count: [1, 2] },
      ],
    },
  ],
});
export const l_entities_escaped_soul: LootTableDefinition = defineLootTable({
  id: "l_entities_escaped_soul",
  pools: [
    {
      entries: [
        { item: daggers.item_ghost_dagger },
        { item: sickles.item_ghost_sickle },
        { item: staffs.item_ghost_summoner },
        { item: sword.item_ghost_sword },
      ],
    },
    { entries: [{ item: decorations.item_ghost_essence, count: [2, 3] }] },
    {
      entries: [
        { weight: 3, item: vanillaItems.nether_star },
        { item: item_ghost_ingot, count: [1, 3] },
        { item: decorations.item_ice_heart, count: [1, 3] },
      ],
    },
  ],
});
export const l_entities_everlasting_winter_ghast: LootTableDefinition = defineLootTable({
  id: "l_entities_everlasting_winter_ghast",
  pools: [
    {
      rolls: [2, 3],
      entries: [
        { item: item_ice_hook_rope, count: [10, 20] },
        { weight: 2, item: item_snowball_magic_book },
        { weight: 2, item: thrownSundries.item_frozen_ball, count: [43, 124] },
        { item: thrownSundries.item_grapeshot_frozen_ball, count: [43, 124] },
      ],
    },
    {
      rolls: [3, 4],
      entries: [
        { weight: 5, item: vanillaItems.snow, count: [21, 46] },
        { weight: 4, item: item_ice_rod, count: [2, 5] },
        { weight: 3, item: decorations.item_ice_heart, count: [2, 4] },
      ],
    },
    { entries: [{ item: item_everlasting_winter_ingot, count: [6, 12] }] },
    { entries: [{ item: item_frozen_power, count: [1, 2] }] },
  ],
});
export const l_entities_everlasting_winter_ghast_blizzard_staff_gear: LootTableDefinition = defineLootTable({ id: "l_entities_everlasting_winter_ghast_blizzard_staff_gear", drops: [staffs.item_blizzard_staff] });
export const l_entities_everlasting_winter_ghast_staff_gear: LootTableDefinition = defineLootTable({ id: "l_entities_everlasting_winter_ghast_staff_gear", drops: [staffs.item_everlasting_winter_staff] });
export const l_entities_everlasting_winter_ghast_sword_gear: LootTableDefinition = defineLootTable({ id: "l_entities_everlasting_winter_ghast_sword_gear", drops: [sword.item_everlasting_winter_sword] });
export const l_entities_evil_snow_man: LootTableDefinition = defineLootTable({ id: "l_entities_evil_snow_man", drops: [{ item: vanillaItems.snowball, count: [0, 3] }] });
export const l_entities_frank_equipment: LootTableDefinition = defineLootTable({
  id: "l_entities_frank_equipment",
  drops: [daggers.item_iron_dagger, { table: l_entities_armor_set_frank }],
});
export const l_entities_frozen_heart: LootTableDefinition = defineLootTable({
  id: "l_entities_frozen_heart",
  pools: [
    { entries: [{ item: decorations.item_frozen_power_debris }] },
    { entries: [{ item: decorations.item_ice_heart }] },
    { entries: [{ item: vanillaItems.snowball, count: [1, 36] }] },
    {
      rolls: 2,
      entries: [
        { weight: 5, item: item_ice_cream, count: [1, 3] },
        { weight: 3, item: item_ice_rod, count: [1, 3] },
        { weight: 4, item: nuggets.item_ice_nugget, count: [1, 3] },
        { item: item_ice_ingot, count: [1, 2] },
        { item: item_snowball_magic_book },
      ],
    },
  ],
});
export const l_entities_frozen_spider: LootTableDefinition = defineLootTable({
  id: "l_entities_frozen_spider",
  context: "entity",
  pools: [
    { entries: [{ item: vanillaItems.string, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
    { entries: [{ weight: 49, item: vanillaItems.snowball, count: [0, 3], functions: [{ kind: "looting", count: [0, 1] }] }, { item: item_ice_cream }] },
    { killedByPlayer: true, entries: [{ item: vanillaItems.spider_eye, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] }] },
  ],
});
export const l_entities_gargoyle: LootTableDefinition = defineLootTable({
  id: "l_entities_gargoyle",
  pools: [
    {
      entries: [
        { weight: 9, item: nuggets.item_coal_nugget, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { item: decorations.item_mysterious_key_debris, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
  ],
});
export const l_entities_gingerbread_man: LootTableDefinition = defineLootTable({
  id: "l_entities_gingerbread_man",
  pools: [
    { entries: [{ item: sword.item_gingerbread_sword }] },
    {
      tiers: { initialRange: 1, bonusRolls: 1, bonusChance: 0.7 },
      entries: [{ table: l_entities_armor_christmas }],
    },
  ],
});
export const l_entities_goblin: LootTableDefinition = defineLootTable({
  id: "l_entities_goblin",
  pools: [
    { entries: [{ item: vanillaItems.leather, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
    {
      entries: [
        { item: item_gold_ring },
        { weight: 12, item: nuggets.item_coal_nugget, count: [1, 2] },
        { weight: 8, item: vanillaItems.iron_nugget, count: [1, 2] },
        { weight: 4, item: vanillaItems.gold_nugget, count: [1, 2] },
        { weight: 2, item: nuggets.item_diamond_nugget, count: [0, 1] },
        { weight: 11, item: vanillaItems.coal_ore, count: [0, 1] },
        { weight: 7, item: vanillaItems.iron_ore, count: [0, 1] },
        { weight: 3, item: vanillaItems.gold_ore, count: [0, 1] },
      ],
    },
  ],
});
export const l_entities_goblin_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_goblin_gear",
  pools: [
    {
      entries: [
        { weight: 90, item: sword.item_cudgel },
        { weight: 40, item: sword.item_fang_mace },
        { item: vanillaItems.wooden_sword },
        { item: vanillaItems.stone_sword },
        { item: vanillaItems.iron_sword },
        { item: vanillaItems.golden_sword },
        { item: vanillaItems.diamond_sword },
        { item: sword.item_amethyst_sword },
        { item: sword.item_steel_sword },
        { item: sword.item_emerald_sword },
        { item: sword.item_lapis_sword },
        { item: vanillaItems.copper_sword },
        { item: sword.item_long_bread },
        { item: daggers.item_amethyst_dagger },
        { item: daggers.item_copper_dagger },
        { item: daggers.item_diamond_dagger },
        { item: daggers.item_emerald_dagger },
        { item: daggers.item_golden_dagger },
        { item: daggers.item_iron_dagger },
        { item: sword.item_long_bread },
        { item: daggers.item_stone_dagger },
        { item: daggers.item_lapis_dagger },
        { item: daggers.item_steel_dagger },
        { item: daggers.item_wooden_dagger },
        { item: sickles.item_copper_sickle },
        { item: sickles.item_diamond_sickle },
        { item: sickles.item_gold_sickle },
        { item: sickles.item_steel_sickle },
      ],
    },
  ],
});
export const l_entities_goblin_sniper: LootTableDefinition = defineLootTable({
  id: "l_entities_goblin_sniper",
  pools: [
    {
      entries: [{ weight: 4, item: vanillaItems.leather, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }, { item: item_hunter_bullet_bag }],
    },
    {
      entries: [
        { weight: 12, item: nuggets.item_coal_nugget, count: [1, 2] },
        { weight: 8, item: vanillaItems.iron_nugget, count: [1, 2] },
        { weight: 4, item: vanillaItems.gold_nugget, count: [1, 2] },
        { weight: 2, item: nuggets.item_diamond_nugget, count: [0, 1] },
        { weight: 11, item: vanillaItems.coal_ore, count: [0, 1] },
        { weight: 7, item: vanillaItems.iron_ore, count: [0, 1] },
        { weight: 3, item: vanillaItems.gold_ore, count: [0, 1] },
      ],
    },
  ],
});
export const l_entities_goblin_sniper_gear: LootTableDefinition = defineLootTable({ id: "l_entities_goblin_sniper_gear", drops: [item_flintlock_pro] });
export const l_entities_goblin_wizard: LootTableDefinition = defineLootTable({
  id: "l_entities_goblin_wizard",
  pools: [
    { entries: [{ item: vanillaItems.leather, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
    {
      entries: [
        { weight: 3, item: item_alchemic_stone },
        { weight: 12, item: nuggets.item_coal_nugget, count: [1, 2] },
        { weight: 8, item: vanillaItems.iron_nugget, count: [1, 2] },
        { weight: 4, item: vanillaItems.gold_nugget, count: [1, 2] },
        { weight: 2, item: nuggets.item_diamond_nugget, count: [0, 1] },
        { weight: 11, item: vanillaItems.coal_ore, count: [0, 1] },
        { weight: 7, item: vanillaItems.iron_ore, count: [0, 1] },
        { weight: 3, item: vanillaItems.gold_ore, count: [0, 1] },
      ],
    },
  ],
});
export const l_entities_goblin_wizard_gear: LootTableDefinition = defineLootTable({ id: "l_entities_goblin_wizard_gear", drops: [staffs.item_golden_staff] });
export const l_entities_host_of_deep: LootTableDefinition = defineLootTable({
  id: "l_entities_host_of_deep",
  pools: [
    {
      rolls: 2,
      entries: [
        { item: item_echo_of_deep },
        { item: sword.item_sword_of_deep },
        { item: staffs.item_deep_staff },
        { item: daggers.item_void_whispering_dagger },
      ],
    },
    {
      rolls: 2,
      entries: [
        { item: vanillaItems.netherite_scrap, count: [2, 4] },
        { item: vanillaItems.crimson_fungus, count: [5, 9] },
        { item: vanillaItems.crimson_stem, count: [12, 32] },
        { item: vanillaItems.nether_wart_block, count: [5, 13] },
        { item: block_deep_dandelion_crop },
      ],
    },
  ],
});
export const l_entities_host_of_deep_gear: LootTableDefinition = defineLootTable({ id: "l_entities_host_of_deep_gear", drops: [sword.item_sword_of_deep] });
export const l_entities_ice_blaze: LootTableDefinition = defineLootTable({
  id: "l_entities_ice_blaze",
  context: "entity",
  pools: [
    { entries: [{ item: vanillaItems.snowball, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
    {
      killedByPlayer: true,
      entries: [
        { item: item_magic_ice_cream },
        { weight: 3, item: item_ice_cream },
        { weight: 10, item: decorations.item_ice_heart },
        { weight: 30, item: item_ice_rod },
        { weight: 15, item: nuggets.item_ice_nugget },
        { weight: 10, item: item_ice_ingot },
        { weight: 2, item: item_snowball_magic_book },
      ],
    },
  ],
});
export const l_entities_ice_monster: LootTableDefinition = defineLootTable({
  id: "l_entities_ice_monster",
  pools: [
    { entries: [{ item: vanillaItems.snowball, count: [3, 10] }] },
    {
      rolls: 2,
      entries: [
        { weight: 30, item: vanillaItems.ice },
        { item: item_magic_ice_cream },
        { weight: 3, item: item_ice_cream },
        { weight: 5, item: decorations.item_ice_heart },
        { weight: 5, item: nuggets.item_ice_nugget },
        { weight: 2, item: item_ice_ingot },
      ],
    },
  ],
});
export const l_entities_ice_spirit: LootTableDefinition = defineLootTable({
  id: "l_entities_ice_spirit",
  pools: [
    { entries: [{ item: vanillaItems.snowball, count: [0, 2] }] },
    {
      entries: [
        { item: item_magic_ice_cream },
        { weight: 30, item: vanillaItems.ice },
        { weight: 3, item: item_ice_cream },
      ],
    },
  ],
});
export const l_entities_ice_wizard: LootTableDefinition = defineLootTable({
  id: "l_entities_ice_wizard",
  pools: [
    { entries: [{ item: vanillaItems.snowball, count: [3, 7] }] },
    {
      rolls: 2,
      entries: [
        { item: item_magic_ice_cream },
        { weight: 3, item: item_ice_cream },
        { weight: 10, item: decorations.item_ice_heart },
        { weight: 20, item: vanillaItems.ice },
        { weight: 15, item: nuggets.item_ice_nugget },
        { weight: 10, item: item_ice_ingot },
        { item: staffs.item_frozen_staff },
      ],
    },
  ],
});
export const l_entities_ice_zombie: LootTableDefinition = defineLootTable({
  id: "l_entities_ice_zombie",
  context: "entity",
  pools: [
    {
      entries: [
        { weight: 3, item: vanillaItems.rotten_flesh, count: [0, 2] },
        { item: rawFood.item_zombie_brain, count: [0, 1] },
      ],
    },
    {
      entries: [
        { weight: 19, item: vanillaItems.snowball, count: [0, 2] },
        { weight: 2, item: decorations.item_ice_heart, count: [0, 1] },
      ],
    },
    {
      killedByPlayer: true,
      lootingChance: { chance: 0.025, multiplier: 0.01 },
      entries: [
        { item: item_magic_ice_cream },
        { weight: 3, item: item_ice_cream },
        { weight: 10, item: vanillaItems.iron_ingot },
        { weight: 10, item: nuggets.item_ice_nugget },
      ],
    },
  ],
});
export const l_entities_illusioner_gear: LootTableDefinition = defineLootTable({ id: "l_entities_illusioner_gear", drops: [{ item: vanillaItems.bow, functions: [{ kind: "looting", count: [0, 1] }] }] });
export const l_entities_jungle_spider: LootTableDefinition = defineLootTable({
  id: "l_entities_jungle_spider",
  context: "entity",
  pools: [
    { entries: [{ weight: 10, item: vanillaItems.string, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
    { entries: [{ item: decorations.item_poison_gland, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] }] },
    { killedByPlayer: true, entries: [{ weight: 10, item: vanillaItems.spider_eye, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] }] },
  ],
});
export const l_entities_king_of_pillager: LootTableDefinition = defineLootTable({
  id: "l_entities_king_of_pillager",
  pools: [
    {
      entries: [
        { weight: 2, item: vanillaItems.iron_ingot, count: [3, 6], functions: [{ kind: "looting", count: [1, 2] }] },
        { weight: 2, item: vanillaItems.amethyst_shard, count: [3, 9], functions: [{ kind: "looting", count: [1, 2] }] },
        { weight: 2, item: decorations.item_stream_stone, count: [1, 2], functions: [{ kind: "looting", count: [3, 7] }] },
        { weight: 3, item: vanillaItems.copper_ingot, count: [2, 7], functions: [{ kind: "looting", count: [1, 4] }] },
      ],
    },
    {
      entries: [
        { weight: 3, item: vanillaItems.gold_ingot, count: [1, 3], functions: [{ kind: "looting", count: [1, 2] }] },
        { item: vanillaItems.diamond, functions: [{ kind: "looting", count: [1, 1] }] },
        { weight: 2, item: vanillaItems.emerald, functions: [{ kind: "looting", count: [1, 2] }] },
      ],
    },
    {
      rolls: 2,
      entries: [
        { item: item_alchemic_stone },
        { item: item_illager_sword },
        { weight: 3, item: sword.item_scimitar },
        { weight: 3, item: item_rapier },
        { item: sword.item_village_guardian },
      ],
    },
  ],
});
export const l_entities_king_of_pillager_gear: LootTableDefinition = defineLootTable({ id: "l_entities_king_of_pillager_gear", drops: [item_illager_sword] });
export const l_entities_lava_lizard: LootTableDefinition = defineLootTable({
  id: "l_entities_lava_lizard",
  pools: [
    {
      entries: [
        { weight: 5, item: item_fire_heart, count: [0, 2] },
        { weight: 39, item: vanillaItems.netherrack, count: [0, 2] },
        { item: nuggets.item_lava_nugget, count: [0, 1] },
      ],
    },
  ],
});
export const l_entities_leaves_golem: LootTableDefinition = defineLootTable({
  id: "l_entities_leaves_golem",
  pools: [
    {
      rolls: 2,
      entries: [
        { weight: 5, item: decorations.item_eye_of_nature, count: [1, 4] },
        { weight: 5, item: vanillaItems.oak_log, count: [5, 20] },
        { weight: 4, item: vanillaItems.emerald, count: [1, 2] },
        { weight: 5, item: nuggets.item_emerald_nugget, count: [4, 12] },
        { weight: 5, item: vanillaItems.oak_leaves, count: [4, 12] },
      ],
    },
    {
      rolls: 2,
      entries: [
        { item: item_natural_ring },
        { item: item_herb_bag },
        { item: item_wood_helmet },
        { item: item_wood_chestplate },
        { item: item_wood_leggings },
        { item: item_wood_boots },
        { item: staffs.item_natural_spear },
        { weight: 3, item: thrownSundries.item_leaves_knife, count: [11, 23] },
        { weight: 2, item: daggers.item_leaves_dagger },
        { weight: 4, item: item_poison_dart, count: [11, 23] },
      ],
    },
  ],
});
export const l_entities_life_insect: LootTableDefinition = defineLootTable({ id: "l_entities_life_insect", drops: [nuggets.item_health_nugget] });
export const l_entities_lurk_zombie: LootTableDefinition = defineLootTable({
  id: "l_entities_lurk_zombie",
  context: "entity",
  pools: [
    {
      entries: [
        { weight: 5, item: rawFood.item_zombie_brain, functions: [{ kind: "looting", count: [1, 1] }] },
        { item: item_bizarre_chilli_seeds },
        { weight: 7, item: vanillaItems.rotten_flesh, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
    {
      killedByPlayer: true,
      lootingChance: { chance: 0.025, multiplier: 0.01 },
      entries: [
        { weight: 3, item: vanillaItems.iron_ingot },
        { weight: 3, item: vanillaItems.carrot },
        { weight: 3, item: vanillaItems.potato },
        { item: item_apple_juice, count: [1, 2] },
        { item: item_pine_cone, count: [1, 2] },
        { item: block_lurk_grass },
        { item: block_lurk_bud_crop },
        { item: block_lurk_fruit_crop },
        { item: block_lurk_orchid_crop },
        { item: construction.block_lurk_mushroom },
        { item: construction.block_lurk_spring },
        { item: construction.block_lurk_end_stone },
        { item: construction.block_monitor },
      ],
    },
  ],
});
export const l_entities_mummy: LootTableDefinition = defineLootTable({
  id: "l_entities_mummy",
  context: "entity",
  pools: [
    {
      entries: [
        { item: rawFood.item_zombie_brain, functions: [{ kind: "looting", count: [1, 1] }] },
        { item: vanillaItems.rotten_flesh, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { item: vanillaItems.string, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
    {
      killedByPlayer: true,
      lootingChance: { chance: 0.025, multiplier: 0.01 },
      entries: [{ item: vanillaItems.iron_ingot }, { item: vanillaItems.carrot }, { item: vanillaItems.potato }],
    },
  ],
});
export const l_entities_mummy_skeleton: LootTableDefinition = defineLootTable({
  id: "l_entities_mummy_skeleton",
  context: "entity",
  pools: [
    { entries: [{ item: vanillaItems.arrow, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
    { entries: [{ item: vanillaItems.bone, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
    { killedByPlayer: true, entries: [{ item: vanillaItems.arrow, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] }] },
  ],
});
export const l_entities_murloc: LootTableDefinition = defineLootTable({ id: "l_entities_murloc", drops: [{ table: gameplay.l_gameplay_fishing_ocean_fish }] });
export const l_entities_mystical_skeleton: LootTableDefinition = defineLootTable({
  id: "l_entities_mystical_skeleton",
  context: "entity",
  pools: [
    { entries: [{ item: vanillaItems.arrow, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
    {
      entries: [{ weight: 2, item: vanillaItems.bone, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }, { item: vanillaItems.vine, count: [1, 2], functions: [{ kind: "looting", count: [0, 1] }] }],
    },
    { killedByPlayer: true, entries: [{ item: vanillaItems.arrow, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] }] },
  ],
});
export const l_entities_nautilus: LootTableDefinition = defineLootTable({ id: "l_entities_nautilus", drops: [{ item: rawFood.item_nautilus_alive, count: [0, 1] }] });
export const l_entities_nether_creeper: LootTableDefinition = defineLootTable({
  id: "l_entities_nether_creeper",
  context: "entity",
  pools: [
    { entries: [{ item: vanillaItems.gunpowder, functions: [{ kind: "looting", count: [0, 4] }] }] },
    { killedByPlayer: true, lootingChance: { chance: 0.25, multiplier: 0.1 }, entries: [{ item: vanillaItems.netherrack }] },
  ],
});
export const l_entities_nether_golem: LootTableDefinition = defineLootTable({
  id: "l_entities_nether_golem",
  context: "entity",
  pools: [
    { entries: [{ item: vanillaItems.netherrack, count: [10, 20] }] },
    {
      rolls: 2,
      killedByPlayer: true,
      lootingChance: { chance: 1, multiplier: 1 },
      entries: [
        { item: vanillaItems.quartz, count: [10, 20] },
        { item: vanillaItems.nether_quartz_ore, count: [10, 20] },
        { item: item_lava_ingot },
      ],
    },
  ],
});
export const l_entities_nether_phantom: LootTableDefinition = defineLootTable({
  id: "l_entities_nether_phantom",
  context: "entity",
  pools: [
    {
      rolls: 2,
      killedByPlayer: true,
      entries: [
        { weight: 10, item: vanillaItems.phantom_membrane, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 40, item: vanillaItems.netherrack, count: [2, 4], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 10, item: nuggets.item_health_nugget },
        { item: item_lava_ingot },
      ],
    },
  ],
});
export const l_entities_nether_skeleton: LootTableDefinition = defineLootTable({
  id: "l_entities_nether_skeleton",
  pools: [
    { entries: [{ item: vanillaItems.coal, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] }] },
    {
      entries: [{ weight: 99, item: vanillaItems.netherrack, count: [0, 5], functions: [{ kind: "looting", count: [0, 1] }] }, { item: item_lava_ingot }],
    },
    { entries: [{ item: vanillaItems.bone, count: [0, 2] }] },
  ],
});
export const l_entities_nether_skeleton_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_nether_skeleton_gear",
  pools: [
    { entries: [{ item: sword.item_lava_sword, functions: [{ kind: "looting", count: [0, 0] }] }] },
    {
      tiers: { initialRange: 2, bonusRolls: 3, bonusChance: 0.095 },
      bedrockConditions: {
        difficultyChance: { default: 1, peaceful: 0.5, easy: 0.5 },
        regionalDifficultyChance: 0.7,
      },
      entries: [{ table: l_entities_armor_set_gold }],
    },
  ],
});
export const l_entities_nether_skeleton_wizard: LootTableDefinition = defineLootTable({
  id: "l_entities_nether_skeleton_wizard",
  pools: [
    { entries: [{ item: vanillaItems.coal, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] }] },
    {
      entries: [{ weight: 99, item: vanillaItems.netherrack, count: [0, 5], functions: [{ kind: "looting", count: [0, 1] }] }, { item: item_lava_ingot }],
    },
    { entries: [{ item: vanillaItems.bone, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
  ],
});
export const l_entities_nether_skeleton_wizard_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_nether_skeleton_wizard_gear",
  pools: [
    { entries: [{ item: staffs.item_god_of_sun }] },
    {
      tiers: { initialRange: 1, bonusRolls: 3, bonusChance: 0.7 },
      bedrockConditions: {
        difficultyChance: { default: 1, peaceful: 9, easy: 8 },
        regionalDifficultyChance: 0.7,
      },
      entries: [
        { table: l_entities_armor_set_leather },
        { table: l_entities_armor_set_gold },
        { table: l_entities_armor_set_chain },
        { table: l_entities_armor_set_iron },
        { table: l_entities_armor_set_diamond },
      ],
    },
  ],
});
export const l_entities_obsidian_golem: LootTableDefinition = defineLootTable({
  id: "l_entities_obsidian_golem",
  pools: [
    { entries: [{ item: vanillaItems.obsidian, count: [3, 5] }] },
    {
      rolls: [3, 5],
      entries: [
        { weight: 12, item: nuggets.item_coal_nugget, count: [3, 6] },
        { weight: 8, item: vanillaItems.iron_nugget, count: [2, 4] },
        { weight: 4, item: vanillaItems.gold_nugget, count: [2, 4] },
        { weight: 2, item: nuggets.item_diamond_nugget, count: [1, 2] },
        { weight: 11, item: vanillaItems.coal_ore, count: [2, 4] },
        { weight: 7, item: vanillaItems.iron_ore, count: [2, 4] },
        { weight: 3, item: vanillaItems.gold_ore, count: [1, 2] },
        { item: vanillaItems.diamond_ore },
        { weight: 2, item: vanillaItems.poppy },
      ],
    },
  ],
});
export const l_entities_piglin_barter: LootTableDefinition = defineLootTable({
  id: "l_entities_piglin_barter",
  pools: [
    {
      entries: [
        { weight: 5, item: vanillaItems.netherite_hoe },
        { item: vanillaItems.netherite_axe },
        { item: vanillaItems.netherite_sword },
        { item: vanillaItems.netherite_pickaxe },
        { item: vanillaItems.netherite_shovel },
        { item: vanillaItems.book },
        { weight: 2, item: vanillaItems.book },
        { weight: 3, item: vanillaItems.book },
        { weight: 4, item: vanillaItems.book },
        { weight: 5, item: vanillaItems.book },
        { weight: 40, item: vanillaItems.iron_boots },
        { weight: 100, item: vanillaItems.potion },
        { weight: 100, item: vanillaItems.splash_potion },
        { weight: 100, item: vanillaItems.iron_nugget, count: [9, 36] },
        { weight: 200, item: vanillaItems.quartz, count: [8, 16] },
        { weight: 200, item: vanillaItems.glowstone_dust, count: [5, 12] },
        { weight: 200, item: vanillaItems.magma_cream, count: [2, 6] },
        { weight: 200, item: vanillaItems.ender_pearl, count: [4, 8] },
        { weight: 200, item: vanillaItems.string, count: [8, 24] },
        { weight: 400, item: vanillaItems.fire_charge, count: [1, 5] },
        { weight: 400, item: vanillaItems.gravel, count: [8, 16] },
        { weight: 400, item: vanillaItems.leather, count: [4, 10] },
        { weight: 400, item: vanillaItems.nether_brick, count: [4, 16] },
        { weight: 400, item: vanillaItems.obsidian },
        { weight: 400, item: vanillaItems.crying_obsidian, count: [1, 3] },
        { weight: 400, item: vanillaItems.soul_sand, count: [4, 16] },
      ],
    },
  ],
});
export const l_entities_piglin_brute: LootTableDefinition = defineLootTable({
  id: "l_entities_piglin_brute",
  context: "entity",
  pools: [
    {
      entries: [
        {
          weight: 45,
          item: vanillaItems.porkchop,
          count: [1, 3],
          functions: [
            { kind: "furnaceSmelt", conditions: { onFire: true } },
            { kind: "looting", count: [0, 1] },
          ],
        },
        { item: item_piglin_chestplate },
        { item: item_piglin_leggings },
        { item: item_gold_ring },
        { weight: 3, item: vanillaItems.book },
      ],
    },
  ],
});
export const l_entities_pirate: LootTableDefinition = defineLootTable({
  id: "l_entities_pirate",
  pools: [
    {
      entries: [{ weight: 17, item: vanillaItems.emerald, count: [0, 3], functions: [{ kind: "looting", count: [1, 4] }] }, { item: item_pirate_bullet_bag }],
    },
  ],
});
export const l_entities_pirate_melee_gear: LootTableDefinition = defineLootTable({ id: "l_entities_pirate_melee_gear", drops: [sword.item_scimitar] });
export const l_entities_pirate_ranged_gear: LootTableDefinition = defineLootTable({ id: "l_entities_pirate_ranged_gear", drops: [item_short_flintlock] });
export const l_entities_predators: LootTableDefinition = defineLootTable({
  id: "l_entities_predators",
  pools: [
    {
      rolls: [2, 3],
      entries: [
        { item: vanillaItems.rotten_flesh, count: [4, 7] },
        { item: vanillaItems.bone, count: [4, 7] },
        { item: vanillaItems.mutton, count: [3, 4] },
        { item: vanillaItems.beef, count: [3, 4] },
      ],
    },
    {
      rolls: [1, 2],
      entries: [
        { weight: 4, item: staffs.item_bat_staff },
        { weight: 2, item: daggers.item_dead_wood_dagger },
        { weight: 2, item: item_dead_wood_rapier },
        { item: clothesChestplates.item_giant_bat_wings },
      ],
    },
  ],
});
export const l_entities_radiate_creeper: LootTableDefinition = defineLootTable({
  id: "l_entities_radiate_creeper",
  context: "entity",
  pools: [
    { entries: [{ item: vanillaItems.gunpowder, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
    {
      killedByPlayer: true,
      lootingChance: { chance: 0.025, multiplier: 0.01 },
      entries: [{ weight: 100, item: decorations.item_uranium }, { weight: 20, item: decorations.item_high_concentration_uranium }],
    },
    {
      entries: [
        { item: vanillaItems.music_disc_13 },
        { item: vanillaItems.music_disc_cat },
        { item: vanillaItems.music_disc_blocks },
        { item: vanillaItems.music_disc_chirp },
        { item: vanillaItems.music_disc_far },
        { item: vanillaItems.music_disc_mall },
        { item: vanillaItems.music_disc_mellohi },
        { item: vanillaItems.music_disc_stal },
        { item: vanillaItems.music_disc_strad },
        { item: vanillaItems.music_disc_ward },
        { item: vanillaItems.music_disc_11 },
        { item: vanillaItems.music_disc_wait },
      ],
    },
    {
      entries: [
        { item: vanillaItems.music_disc_13 },
        { item: vanillaItems.music_disc_cat },
        { item: vanillaItems.music_disc_blocks },
        { item: vanillaItems.music_disc_chirp },
        { item: vanillaItems.music_disc_far },
        { item: vanillaItems.music_disc_mall },
        { item: vanillaItems.music_disc_mellohi },
        { item: vanillaItems.music_disc_stal },
        { item: vanillaItems.music_disc_strad },
        { item: vanillaItems.music_disc_ward },
        { item: vanillaItems.music_disc_11 },
        { item: vanillaItems.music_disc_wait },
      ],
    },
  ],
});
export const l_entities_radiate_enderman: LootTableDefinition = defineLootTable({ id: "l_entities_radiate_enderman", drops: [{ item: vanillaItems.ender_pearl, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] }] });
export const l_entities_radiate_skeleton: LootTableDefinition = defineLootTable({
  id: "l_entities_radiate_skeleton",
  context: "entity",
  pools: [
    { entries: [{ item: vanillaItems.bone, count: [1, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
    {
      killedByPlayer: true,
      lootingChance: { chance: 0.025, multiplier: 0.01 },
      entries: [{ weight: 100, item: decorations.item_uranium }, { weight: 20, item: decorations.item_high_concentration_uranium }],
    },
  ],
});
export const l_entities_radiate_spider: LootTableDefinition = defineLootTable({
  id: "l_entities_radiate_spider",
  context: "entity",
  pools: [
    {
      entries: [{ item: vanillaItems.string, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }, { item: vanillaItems.spider_eye, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }],
    },
    {
      killedByPlayer: true,
      lootingChance: { chance: 0.025, multiplier: 0.01 },
      entries: [{ weight: 100, item: decorations.item_uranium }, { weight: 20, item: decorations.item_high_concentration_uranium }],
    },
  ],
});
export const l_entities_ruined_muddy_brushable_block: LootTableDefinition = defineLootTable({
  id: "l_entities_ruined_muddy_brushable_block",
  pools: [
    {
      rolls: [1, 1],
      entries: [
        { item: vanillaItems.snort_pottery_sherd },
        { item: vanillaItems.angler_pottery_sherd },
        { item: vanillaItems.shelter_pottery_sherd },
        { item: vanillaItems.stone_axe },
        { weight: 2, item: vanillaItems.emerald },
        { weight: 2, item: item_soybean },
        { weight: 2, item: vanillaItems.wooden_hoe },
        { weight: 2, item: vanillaItems.coal },
        { weight: 2, item: vanillaItems.gold_nugget },
        { item: vanillaItems.sniffer_egg },
        { item: sword.item_decrepit_atlantis },
        { item: item_alchemic_stone },
        { item: item_stones_bag },
      ],
    },
  ],
});
export const l_entities_rumorer: LootTableDefinition = defineLootTable({
  id: "l_entities_rumorer",
  pools: [
    {
      entries: [
        { weight: 2, item: decorations.item_small_stone },
        { weight: 4, item: vanillaItems.leather, count: [0, 2] },
        { item: vanillaItems.coal, count: [0, 1] },
      ],
    },
  ],
});
export const l_entities_sardine: LootTableDefinition = defineLootTable({
  id: "l_entities_sardine",
  pools: [{ entries: [{ item: rawFood.item_sardine }] }, { lootingChance: { chance: 0.25, multiplier: 0.01 }, entries: [{ item: vanillaItems.bone, functions: [{ kind: "looting", count: [1, 2] }] }] }],
});
export const l_entities_saucer: LootTableDefinition = defineLootTable({
  id: "l_entities_saucer",
  pools: [
    {
      rolls: 2,
      entries: [
        { weight: 4, item: vanillaItems.iron_nugget, count: [2, 5], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 3, item: vanillaItems.iron_ingot, count: [1, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 4, item: vanillaItems.glass, count: [0, 1] },
      ],
    },
  ],
});
export const l_entities_sea_urchin: LootTableDefinition = defineLootTable({
  id: "l_entities_sea_urchin",
  pools: [
    {
      entries: [
        { weight: 3, item: rawFood.item_sea_urchin, count: [0, 1] },
        { item: decorations.item_pollution_algae, count: [0, 1] },
      ],
    },
  ],
});
export const l_entities_shadow_archer_gear: LootTableDefinition = defineLootTable({ id: "l_entities_shadow_archer_gear", drops: [{ item: vanillaItems.bow, enchantLevels: { levels: 50, treasure: true } }] });
export const l_entities_shadow_crystal_fail: LootTableDefinition = defineLootTable({ id: "l_entities_shadow_crystal_fail", drops: [item_shadow_crystal] });
export const l_entities_shadow_of_deep: LootTableDefinition = defineLootTable({ id: "l_entities_shadow_of_deep", drops: [thrownSundries.item_mind_controller] });
export const l_entities_shadow_skeleton: LootTableDefinition = defineLootTable({
  id: "l_entities_shadow_skeleton",
  pools: [
    {
      entries: [
        { item: vanillaItems.arrow, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 2, item: vanillaItems.arrow, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
    { entries: [{ item: decorations.item_ender_bone, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
  ],
});
export const l_entities_shadow_zombie: LootTableDefinition = defineLootTable({ id: "l_entities_shadow_zombie", drops: [{ item: vanillaItems.rotten_flesh, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] });
export const l_entities_shulker: LootTableDefinition = defineLootTable({
  id: "l_entities_shulker",
  drops: [{ item: vanillaItems.shulker_shell, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }, { item: decorations.item_ender_substance, count: [1, 2], functions: [{ kind: "looting", count: [0, 1] }] }],
});
export const l_entities_simple_car: LootTableDefinition = defineLootTable({
  id: "l_entities_simple_car",
  pools: [
    { entries: [{ item: item_steel_ingot, functions: [{ kind: "looting", count: [1, 2] }] }, { item: vanillaItems.flint_and_steel }] },
    { entries: [{ item: vanillaItems.iron_ingot, count: [3, 5] }, { item: vanillaItems.minecart }] },
  ],
});
export const l_entities_simple_glider: LootTableDefinition = defineLootTable({
  id: "l_entities_simple_glider",
  pools: [
    { entries: [{ item: item_steel_ingot, functions: [{ kind: "looting", count: [3, 4] }] }, { item: vanillaItems.flint_and_steel, count: [1, 2] }] },
    { entries: [{ item: vanillaItems.iron_ingot, count: [3, 5] }, { item: vanillaItems.minecart }] },
  ],
});
export const l_entities_skeleton_assassin_iron_dart_: LootTableDefinition = defineLootTable({
  id: "l_entities_skeleton_assassin_iron_dart_",
  drops: [{ item: item_iron_dart, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }, { item: vanillaItems.bone, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }],
});
export const l_entities_skeleton_assassin_iron_dart_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_skeleton_assassin_iron_dart_gear",
  pools: [
    { entries: [{ item: item_iron_dart }] },
    {
      tiers: { initialRange: 1, bonusRolls: 3, bonusChance: 0.8 },
      bedrockConditions: {
        difficultyChance: { default: 1, peaceful: 9, easy: 8 },
        regionalDifficultyChance: 0.9,
      },
      entries: [
        { table: l_entities_armor_set_chain },
        { table: l_entities_armor_set_iron },
        { table: l_entities_armor_set_diamond },
      ],
    },
  ],
});
export const l_entities_skeleton_assassin_poison_dart: LootTableDefinition = defineLootTable({
  id: "l_entities_skeleton_assassin_poison_dart",
  drops: [{ item: item_poison_dart, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }, { item: vanillaItems.bone, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }],
});
export const l_entities_skeleton_assassin_poison_dart_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_skeleton_assassin_poison_dart_gear",
  pools: [
    { entries: [{ item: item_poison_dart }] },
    {
      tiers: { initialRange: 1, bonusRolls: 3, bonusChance: 0.8 },
      bedrockConditions: {
        difficultyChance: { default: 1, peaceful: 9, easy: 8 },
        regionalDifficultyChance: 0.9,
      },
      entries: [
        { table: l_entities_armor_set_chain },
        { table: l_entities_armor_set_iron },
        { table: l_entities_armor_set_diamond },
      ],
    },
  ],
});
export const l_entities_skeleton_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_skeleton_gear",
  pools: [
    { entries: [{ weight: 2, item: vanillaItems.bow, enchantLevels: { levels: 30, treasure: true } }, { item: vanillaItems.bow }] },
    {
      tiers: { initialRange: 1, bonusRolls: 3, bonusChance: 0.8 },
      bedrockConditions: {
        difficultyChance: { default: 1, peaceful: 9, easy: 8 },
        regionalDifficultyChance: 0.7,
      },
      entries: [
        { table: l_entities_armor_set_leather },
        { table: l_entities_armor_set_gold },
        { table: l_entities_armor_set_chain },
        { table: l_entities_armor_set_iron },
        { table: l_entities_armor_set_diamond },
      ],
    },
  ],
});
export const l_entities_skeleton_knight_commander_gear: LootTableDefinition = defineLootTable({ id: "l_entities_skeleton_knight_commander_gear", drops: [{ table: l_entities_armor_set_knight }] });
export const l_entities_skeleton_knight_commander_melee_gear: LootTableDefinition = defineLootTable({ id: "l_entities_skeleton_knight_commander_melee_gear", drops: [{ weight: 2, item: sword.item_scimitar, enchantLevels: { levels: 10, treasure: true } }] });
export const l_entities_skeleton_knight_commander_ranged_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_skeleton_knight_commander_ranged_gear",
  drops: [{ weight: 2, item: vanillaItems.bow, enchantLevels: { levels: 50, treasure: true } }],
});
export const l_entities_skeleton_warrior_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_skeleton_warrior_gear",
  pools: [
    { entries: [{ weight: 2, item: sword.item_bone_sword, enchantLevels: { levels: 10, treasure: false } }, { item: sword.item_bone_sword }] },
    {
      tiers: { initialRange: 1, bonusRolls: 3, bonusChance: 0.7 },
      bedrockConditions: {
        difficultyChance: { default: 1, peaceful: 9, easy: 8 },
        regionalDifficultyChance: 0.7,
      },
      entries: [
        { table: l_entities_armor_set_leather },
        { table: l_entities_armor_set_gold },
        { table: l_entities_armor_set_chain },
        { table: l_entities_armor_set_iron },
        { table: l_entities_armor_set_diamond },
      ],
    },
  ],
});
export const l_entities_skeleton_wizard: LootTableDefinition = defineLootTable({
  id: "l_entities_skeleton_wizard",
  pools: [
    {
      entries: [
        { item: vanillaItems.copper_ingot, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 99, item: vanillaItems.bone, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 4, item: vanillaItems.copper_nugget, count: [1, 2], functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
  ],
});
export const l_entities_skeleton_wizard_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_skeleton_wizard_gear",
  pools: [
    { entries: [{ item: staffs.item_wooden_staff }] },
    {
      tiers: { initialRange: 1, bonusRolls: 3, bonusChance: 0.7 },
      bedrockConditions: {
        difficultyChance: { default: 1, peaceful: 9, easy: 8 },
        regionalDifficultyChance: 0.7,
      },
      entries: [
        { table: l_entities_armor_set_leather },
        { table: l_entities_armor_set_gold },
        { table: l_entities_armor_set_chain },
        { table: l_entities_armor_set_iron },
        { table: l_entities_armor_set_diamond },
      ],
    },
  ],
});
export const l_entities_small_stone: LootTableDefinition = defineLootTable({ id: "l_entities_small_stone", drops: [decorations.item_small_stone] });
export const l_entities_soldier_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_soldier_gear",
  pools: [
    { entries: [{ item: vanillaItems.iron_sword, functions: [{ kind: "looting", count: [0, 1] }] }] },
    {
      tiers: { initialRange: 2, bonusRolls: 3, bonusChance: 1 },
      bedrockConditions: {
        difficultyChance: { default: 1, peaceful: 9, easy: 8 },
        regionalDifficultyChance: 0.15,
      },
      entries: [{ table: l_entities_armor_set_iron }],
    },
  ],
});
export const l_entities_soul_blaze: LootTableDefinition = defineLootTable({
  id: "l_entities_soul_blaze",
  pools: [
    {
      entries: [
        { weight: 2, item: item_soul_blaze_rod, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] },
        { item: thrownSundries.item_soul_fireball, count: [2, 4], functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
  ],
});
export const l_entities_soul_insect: LootTableDefinition = defineLootTable({ id: "l_entities_soul_insect", drops: [{ item: decorations.item_soul, count: [0, 1] }] });
export const l_entities_soul_skeleton_gear: LootTableDefinition = defineLootTable({ id: "l_entities_soul_skeleton_gear", drops: [staffs.item_soul_staff] });
export const l_entities_soul_soldier: LootTableDefinition = defineLootTable({ id: "l_entities_soul_soldier", drops: [{ item: decorations.item_soul, count: [0, 1] }] });
export const l_entities_soul_soldier_dagger_equipment: LootTableDefinition = defineLootTable({ id: "l_entities_soul_soldier_dagger_equipment", drops: [{ item: daggers.item_ghost_dagger, enchantLevels: { levels: 10, treasure: true } }] });
export const l_entities_soul_soldier_sickle_or_sword_equipment: LootTableDefinition = defineLootTable({
  id: "l_entities_soul_soldier_sickle_or_sword_equipment",
  pools: [{ entries: [{ item: sword.item_ghost_sword, enchantLevels: { levels: 10, treasure: true } }, { item: sickles.item_ghost_sickle, enchantLevels: { levels: 10, treasure: true } }] }],
});
export const l_entities_soul_soldier_staff_equipment: LootTableDefinition = defineLootTable({ id: "l_entities_soul_soldier_staff_equipment", drops: [staffs.item_soul_staff] });
export const l_entities_soul_soldier_summon_equipment: LootTableDefinition = defineLootTable({ id: "l_entities_soul_soldier_summon_equipment", drops: [staffs.item_ghost_summoner] });
export const l_entities_star: LootTableDefinition = defineLootTable({ id: "l_entities_star", drops: [decorations.item_star_debris, { item: construction.block_ash, count: [3, 6] }] });
export const l_entities_stone_golem: LootTableDefinition = defineLootTable({
  id: "l_entities_stone_golem",
  pools: [
    { entries: [{ item: vanillaItems.cobblestone, count: [10, 20] }] },
    {
      rolls: [1, 3],
      entries: [
        { weight: 12, item: nuggets.item_coal_nugget, count: [3, 6] },
        { weight: 8, item: vanillaItems.iron_nugget, count: [2, 4] },
        { weight: 4, item: vanillaItems.gold_nugget, count: [2, 4] },
        { weight: 2, item: nuggets.item_diamond_nugget, count: [1, 2] },
        { weight: 11, item: vanillaItems.coal_ore, count: [2, 4] },
        { weight: 7, item: vanillaItems.iron_ore, count: [2, 4] },
        { weight: 3, item: vanillaItems.gold_ore, count: [1, 2] },
        { item: vanillaItems.diamond_ore },
        { weight: 2, item: vanillaItems.poppy },
      ],
    },
  ],
});
export const l_entities_stray: LootTableDefinition = defineLootTable({
  id: "l_entities_stray",
  context: "entity",
  pools: [
    { entries: [{ item: vanillaItems.arrow, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
    { entries: [{ item: vanillaItems.bone, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
    {
      killedByPlayer: true,
      entries: [
        { weight: 200, item: vanillaItems.arrow, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] },
        { item: item_stray_helmet },
        { item: clothesChestplates.item_stray_chestplate },
        { item: item_stray_leggings },
      ],
    },
  ],
});
export const l_entities_supply_package: LootTableDefinition = defineLootTable({
  id: "l_entities_supply_package",
  pools: [
    {
      entries: [
        { table: template.l_template_armor },
        { weight: 8, table: template.l_template_weapon },
        { table: template.l_template_magic_recover },
      ],
    },
  ],
});
export const l_entities_swamp_drowned: LootTableDefinition = defineLootTable({
  id: "l_entities_swamp_drowned",
  context: "entity",
  pools: [
    {
      entries: [{ item: vanillaItems.rotten_flesh, count: [0, 2] }, { item: rawFood.item_zombie_brain, count: [0, 1] }],
    },
    {
      killedByPlayer: true,
      lootingChance: { chance: 0.25, multiplier: 0.02 },
      entries: [
        { weight: 3, item: thrownSundries.item_poison_bag },
        { weight: 7, item: decorations.item_pollution_algae },
        { weight: 3, item: vanillaItems.vine },
        { weight: 3, item: vanillaItems.lily_pad },
        { weight: 2, item: item_rice, count: [1, 4] },
      ],
    },
  ],
});
export const l_entities_swamp_golem: LootTableDefinition = defineLootTable({
  id: "l_entities_swamp_golem",
  pools: [
    { entries: [{ item: vanillaItems.rotten_flesh, count: [2, 5] }] },
    {
      rolls: 2,
      entries: [
        { weight: 10, item: thrownSundries.item_poison_bag, count: [7, 15] },
        { weight: 2, item: decorations.item_pollution_algae, count: [1, 2] },
        { weight: 2, item: vanillaItems.vine, count: [3, 7] },
        { weight: 2, item: vanillaItems.lily_pad, count: [3, 7] },
        { weight: 2, item: item_rice, count: [3, 7] },
      ],
    },
  ],
});
export const l_entities_tnt_creeper: LootTableDefinition = defineLootTable({
  id: "l_entities_tnt_creeper",
  context: "entity",
  pools: [
    { entries: [{ item: vanillaItems.gunpowder, functions: [{ kind: "looting", count: [0, 3] }] }] },
    { killedByPlayer: true, lootingChance: { chance: 0.25, multiplier: 0.1 }, entries: [{ item: vanillaItems.tnt }] },
  ],
});
export const l_entities_tnt_snow_man: LootTableDefinition = defineLootTable({
  id: "l_entities_tnt_snow_man",
  pools: [{ entries: [{ weight: 19, item: vanillaItems.snowball, count: [0, 3] }, { item: vanillaItems.tnt }] }],
});
export const l_entities_tropicalfish: LootTableDefinition = defineLootTable({
  id: "l_entities_tropicalfish",
  pools: [
    { entries: [{ item: rawFood.item_tropical_fish }] },
    { chance: 0.25, entries: [{ item: vanillaItems.bone }] },
  ],
});
export const l_entities_vampire_bat: LootTableDefinition = defineLootTable({ id: "l_entities_vampire_bat", drops: [{ item: decorations.item_bat_wing, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] });
export const l_entities_vindication_illager: LootTableDefinition = defineLootTable({
  id: "l_entities_vindication_illager",
  context: "entity",
  pools: [
    {
      killedByPlayer: true,
      entries: [
        { weight: 47, item: vanillaItems.emerald, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] },
        { item: item_gray_shoes },
        { item: clothesChestplates.item_jacket },
        { item: item_striped_pants },
      ],
    },
  ],
});
export const l_entities_vindicator_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_vindicator_gear",
  pools: [
    {
      entries: [
        { weight: 30, item: vanillaItems.iron_axe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 4, item: vanillaItems.stone_axe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 3, item: vanillaItems.golden_axe, functions: [{ kind: "looting", count: [0, 1] }] },
        { item: vanillaItems.diamond_axe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 5, item: vanillaItems.wooden_axe, functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
  ],
});
export const l_entities_warden: LootTableDefinition = defineLootTable({
  id: "l_entities_warden",
  pools: [
    { rolls: 2, entries: [{ item: vanillaItems.sculk_catalyst }] },
    {
      rolls: 2,
      entries: [
        { weight: 6, item: vanillaItems.echo_shard, count: [1, 3] },
        { weight: 2, item: vanillaItems.disc_fragment_5, count: [1, 2] },
        { item: sword.item_warden_sword },
        { item: item_time_compass },
        { weight: 2, item: vanillaItems.book },
      ],
    },
  ],
});
export const l_entities_warped_skeleton: LootTableDefinition = defineLootTable({
  id: "l_entities_warped_skeleton",
  context: "entity",
  pools: [
    {
      entries: [
        { weight: 36, item: vanillaItems.coal, count: [0, 1] },
        { weight: 2, item: decorations.item_wither_substance, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 20, item: vanillaItems.twisting_vines, count: [0, 1], functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
    { entries: [{ weight: 36, item: vanillaItems.bone, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] }] },
    { killedByPlayer: true, lootingChance: { chance: 0.025, multiplier: 0.02 }, entries: [{ item: vanillaItems.wither_skeleton_skull }] },
  ],
});
export const l_entities_warped_skeleton_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_warped_skeleton_gear",
  pools: [{ entries: [{ weight: 2, item: vanillaItems.stone_axe, enchantLevels: { levels: 30, treasure: true } }, { item: vanillaItems.stone_axe }] }],
});
export const l_entities_watcher_attack_equipment: LootTableDefinition = defineLootTable({
  id: "l_entities_watcher_attack_equipment",
  pools: [
    {
      entries: [
        { item: vanillaItems.iron_sword },
        { item: vanillaItems.iron_axe },
        { item: sickles.item_iron_sickle },
        { item: daggers.item_iron_dagger },
        { item: vanillaItems.diamond_sword },
        { item: sickles.item_diamond_sickle },
        { item: daggers.item_diamond_dagger },
        { weight: 5, item: vanillaItems.diamond_axe },
        { item: sword.item_steel_sword },
        { item: daggers.item_steel_dagger },
        { item: sickles.item_steel_sickle },
        { item: item_steel_battleaxe },
      ],
    },
    {
      tiers: { initialRange: 1, bonusRolls: 3, bonusChance: 0.8 },
      bedrockConditions: {
        difficultyChance: { default: 1, peaceful: 9, easy: 8 },
        regionalDifficultyChance: 0.9,
      },
      entries: [
        { table: l_entities_armor_set_chain },
        { table: l_entities_armor_set_iron },
        { table: l_entities_armor_set_diamond },
      ],
    },
  ],
});
export const l_entities_watcher_shield_equipment: LootTableDefinition = defineLootTable({
  id: "l_entities_watcher_shield_equipment",
  pools: [
    { entries: [{ item: vanillaItems.shield }] },
    {
      tiers: { initialRange: 1, bonusRolls: 3, bonusChance: 0.8 },
      bedrockConditions: {
        difficultyChance: { default: 1, peaceful: 9, easy: 8 },
        regionalDifficultyChance: 0.9,
      },
      entries: [
        { table: l_entities_armor_set_chain },
        { table: l_entities_armor_set_iron },
        { table: l_entities_armor_set_diamond },
      ],
    },
  ],
});
export const l_entities_witch: LootTableDefinition = defineLootTable({
  id: "l_entities_witch",
  pools: [
    {
      rolls: [1, 3],
      entries: [
        { weight: 10, item: vanillaItems.glowstone_dust, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 10, item: vanillaItems.sugar, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 10, item: vanillaItems.redstone, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 10, item: vanillaItems.spider_eye, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 10, item: vanillaItems.glass_bottle, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 10, item: vanillaItems.gunpowder, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 20, item: vanillaItems.stick, count: [0, 2], functions: [{ kind: "looting", count: [0, 1] }] },
        { item: item_witch_hat },
      ],
    },
  ],
});
export const l_entities_wither_skeleton: LootTableDefinition = defineLootTable({
  id: "l_entities_wither_skeleton",
  context: "entity",
  pools: [
    { entries: [{ weight: 36, item: vanillaItems.coal, count: [0, 1] }] },
    { entries: [{ weight: 2, item: decorations.item_wither_substance, count: [0, 1] }] },
    { entries: [{ weight: 36, item: vanillaItems.bone, count: [0, 2] }] },
    { killedByPlayer: true, chance: 0.025, entries: [{ item: vanillaItems.wither_skeleton_skull }] },
  ],
});
export const l_entities_wither_skeleton_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_wither_skeleton_gear",
  pools: [
    {
      entries: [
        { weight: 10, item: vanillaItems.iron_sword, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 20, item: vanillaItems.stone_sword, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 20, item: vanillaItems.wooden_sword, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 15, item: vanillaItems.golden_sword, functions: [{ kind: "looting", count: [0, 1] }] },
        { item: vanillaItems.diamond_sword, functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
  ],
});
export const l_entities_zombie: LootTableDefinition = defineLootTable({
  id: "l_entities_zombie",
  context: "entity",
  pools: [
    {
      entries: [
        { weight: 5, item: rawFood.item_zombie_brain },
        { item: item_soybean },
        { weight: 7, item: vanillaItems.rotten_flesh, count: [0, 2] },
      ],
    },
    {
      killedByPlayer: true,
      chance: 0.025,
      entries: [
        { weight: 3, item: vanillaItems.iron_ingot },
        { weight: 3, item: vanillaItems.carrot },
        { weight: 3, item: vanillaItems.potato },
        { item: item_apple_juice, count: [1, 2] },
        { item: item_pine_cone, count: [1, 2] },
      ],
    },
  ],
});
export const l_entities_zombie_equipment: LootTableDefinition = defineLootTable({
  id: "l_entities_zombie_equipment",
  pools: [
    {
      entries: [
        { weight: 100, item: vanillaItems.wooden_sword, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 100, item: vanillaItems.wooden_pickaxe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 100, item: vanillaItems.wooden_shovel, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 100, item: vanillaItems.wooden_hoe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 100, item: vanillaItems.wooden_axe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 70, item: vanillaItems.stone_sword, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 70, item: vanillaItems.stone_pickaxe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 70, item: vanillaItems.stone_axe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 70, item: vanillaItems.stone_hoe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 70, item: vanillaItems.stone_shovel, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 50, item: vanillaItems.iron_sword, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 50, item: vanillaItems.iron_shovel, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 50, item: vanillaItems.iron_pickaxe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 50, item: vanillaItems.iron_axe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 50, item: vanillaItems.iron_hoe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 20, item: vanillaItems.golden_sword, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 20, item: vanillaItems.golden_shovel, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 20, item: vanillaItems.golden_pickaxe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 20, item: vanillaItems.golden_axe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 20, item: vanillaItems.golden_hoe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 5, item: vanillaItems.diamond_sword, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 5, item: vanillaItems.diamond_shovel, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 5, item: vanillaItems.diamond_pickaxe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 5, item: vanillaItems.diamond_axe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 5, item: vanillaItems.diamond_hoe, functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
    {
      tiers: { initialRange: 1, bonusRolls: 3, bonusChance: 0.8 },
      bedrockConditions: {
        difficultyChance: { default: 1, peaceful: 9, easy: 8 },
        regionalDifficultyChance: 0.7,
      },
      entries: [
        { table: l_entities_armor_set_leather },
        { table: l_entities_armor_set_gold },
        { table: l_entities_armor_set_chain },
        { table: l_entities_armor_set_iron },
        { table: l_entities_armor_set_diamond },
      ],
    },
  ],
});
export const l_entities_zombie_fish_large: LootTableDefinition = defineLootTable({
  id: "l_entities_zombie_fish_large",
  pools: [
    { entries: [{ item: rawFood.item_zombie_fish }] },
    { lootingChance: { chance: 0.25, multiplier: 0.01 }, entries: [{ weight: 2, item: vanillaItems.bone, count: [1, 2], functions: [{ kind: "looting", count: [1, 2] }] }] },
  ],
});
export const l_entities_zombie_fish_normal: LootTableDefinition = defineLootTable({
  id: "l_entities_zombie_fish_normal",
  pools: [{ entries: [{ item: rawFood.item_zombie_fish }] }, { lootingChance: { chance: 0.25, multiplier: 0.01 }, entries: [{ item: vanillaItems.bone, functions: [{ kind: "looting", count: [1, 2] }] }] }],
});
export const l_entities_zombie_pigman: LootTableDefinition = defineLootTable({
  id: "l_entities_zombie_pigman",
  context: "entity",
  pools: [
    { entries: [{ item: rawFood.item_zombie_brain }, { item: vanillaItems.rotten_flesh, count: [0, 1] }] },
    { entries: [{ item: vanillaItems.gold_nugget, count: [0, 1] }] },
    { killedByPlayer: true, chance: 0.025, entries: [{ item: vanillaItems.gold_ingot }] },
  ],
});
export const l_entities_zombie_pigman_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_zombie_pigman_gear",
  pools: [
    {
      entries: [
        { weight: 10, item: vanillaItems.iron_sword, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 20, item: vanillaItems.stone_sword, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 20, item: vanillaItems.wooden_sword, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 30, item: vanillaItems.golden_sword, functions: [{ kind: "looting", count: [0, 1] }] },
        { item: vanillaItems.diamond_sword, functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
  ],
});
export const l_entities_zombie_warrior_gear: LootTableDefinition = defineLootTable({
  id: "l_entities_zombie_warrior_gear",
  pools: [
    {
      entries: [
        { weight: 10, item: vanillaItems.wooden_axe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 8, item: vanillaItems.iron_axe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 2, item: vanillaItems.golden_axe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 15, item: vanillaItems.stone_axe, functions: [{ kind: "looting", count: [0, 1] }] },
        { weight: 2, item: vanillaItems.diamond_axe, functions: [{ kind: "looting", count: [0, 1] }] },
      ],
    },
    {
      tiers: { initialRange: 2, bonusRolls: 3, bonusChance: 0.7 },
      bedrockConditions: {
        difficultyChance: { default: 1, peaceful: 8, easy: 9 },
        regionalDifficultyChance: 0.8,
      },
      entries: [
        { table: l_entities_armor_set_leather },
        { table: l_entities_armor_set_gold },
        { table: l_entities_armor_set_chain },
        { table: l_entities_armor_set_iron },
        { table: l_entities_armor_set_diamond },
      ],
    },
  ],
});
