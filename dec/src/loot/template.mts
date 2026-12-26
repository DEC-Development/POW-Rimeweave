import { item_bomber_bullet, item_exploding_pellets, item_flintlock_bullet } from "../items/ranged/bullets.mts";
import {
  item_small_stone,
  item_angel_purification,
  item_ghost_dirt_wall,
  item_hook_rope,
  item_ice_hook_rope,
} from "../items/references.mts";
import * as boots from "../items/armor/boots.mts";
import * as chestplate from "../items/armor/chestplate.mts";
import * as helmet from "../items/armor/helmet.mts";
import * as leggings from "../items/armor/leggings.mts";
import * as masks from "../items/fashion/masks.mts";
import * as crystalNucleus from "../items/magic/crystal-nucleus.mts";
import {
  item_flare_magic_book,
  item_lapis_magic_book,
  item_snowball_magic_book,
  item_wave_magic_book,
  item_wooden_enchant_book,
} from "../items/magic/magic-books.mts";
import * as staffs from "../items/magic/staffs.mts";
import * as daggers from "../items/melee/daggers.mts";
import * as katanas from "../items/melee/katanas.mts";
import { item_dead_wood_rapier, item_rapier, item_thunder_rapier } from "../items/melee/rapiers.mts";
import * as sickles from "../items/melee/sickles.mts";
import * as sword from "../items/melee/sword.mts";
import * as darts from "../items/ranged/darts.mts";
import * as flintlocks from "../items/ranged/flintlocks.mts";
import * as thrownSundries from "../items/ranged/thrown-sundries.mts";
import * as axe from "../items/supplies/axe.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_template_armor_amethyst: LootTableDefinition = defineLootTable({
  id: "l_template_armor_amethyst",
  pools: [
    {
      entries: [
        { item: helmet.item_amethyst_helmet },
        { item: chestplate.item_amethyst_chestplate },
        { item: leggings.item_amethyst_leggings },
        { item: boots.item_amethyst_boots },
      ],
    },
  ],
});
export const l_template_armor_copper: LootTableDefinition = defineLootTable({
  id: "l_template_armor_copper",
  pools: [
    {
      entries: [
        { item: vanillaItems.copper_helmet },
        { item: vanillaItems.copper_chestplate },
        { item: vanillaItems.copper_leggings },
        { item: vanillaItems.copper_boots },
      ],
    },
  ],
});
export const l_template_armor_crying: LootTableDefinition = defineLootTable({
  id: "l_template_armor_crying",
  pools: [
    {
      entries: [
        { item: helmet.item_crying_helmet },
        { item: chestplate.item_crying_chestplate },
        { item: leggings.item_crying_leggings },
        { item: boots.item_crying_boots },
      ],
    },
  ],
});
export const l_template_armor_dirt: LootTableDefinition = defineLootTable({
  id: "l_template_armor_dirt",
  pools: [
    {
      entries: [
        { item: helmet.item_dirt_helmet },
        { item: chestplate.item_dirt_chestplate },
        { item: leggings.item_dirt_leggings },
        { item: boots.item_dirt_boots },
      ],
    },
  ],
});
export const l_template_armor_emerald: LootTableDefinition = defineLootTable({
  id: "l_template_armor_emerald",
  pools: [
    {
      entries: [
        { item: helmet.item_emerald_helmet },
        { item: chestplate.item_emerald_chestplate },
        { item: leggings.item_emerald_leggings },
        { item: boots.item_emerald_boots },
      ],
    },
  ],
});
export const l_template_armor_everlasting_winter: LootTableDefinition = defineLootTable({
  id: "l_template_armor_everlasting_winter",
  pools: [
    {
      entries: [
        { item: helmet.item_everlasting_winter_helmet },
        { item: chestplate.item_everlasting_winter_chestplate },
        { item: leggings.item_everlasting_winter_leggings },
        { item: boots.item_everlasting_winter_boots },
      ],
    },
  ],
});
export const l_template_armor_frozen: LootTableDefinition = defineLootTable({
  id: "l_template_armor_frozen",
  pools: [
    {
      entries: [
        { item: helmet.item_frozen_helmet },
        { item: chestplate.item_frozen_chestplate },
        { item: leggings.item_frozen_leggings },
        { item: boots.item_frozen_boots },
      ],
    },
  ],
});
export const l_template_armor_lava: LootTableDefinition = defineLootTable({
  id: "l_template_armor_lava",
  pools: [
    {
      entries: [
        { item: helmet.item_lava_helmet },
        { item: chestplate.item_lava_chestplate },
        { item: leggings.item_lava_leggings },
        { item: boots.item_lava_boots },
      ],
    },
  ],
});
export const l_template_armor_rupert: LootTableDefinition = defineLootTable({
  id: "l_template_armor_rupert",
  pools: [
    {
      entries: [
        { item: helmet.item_rupert_helmet },
        { item: chestplate.item_rupert_chestplate },
        { item: leggings.item_rupert_leggings },
        { item: boots.item_rupert_boots },
      ],
    },
  ],
});
export const l_template_armor_steel: LootTableDefinition = defineLootTable({
  id: "l_template_armor_steel",
  pools: [
    {
      entries: [
        { item: helmet.item_steel_helmet },
        { item: chestplate.item_steel_chestplate },
        { item: leggings.item_steel_leggings },
        { item: boots.item_steel_boots },
      ],
    },
  ],
});
export const l_template_armor_stone: LootTableDefinition = defineLootTable({
  id: "l_template_armor_stone",
  pools: [
    {
      entries: [
        { item: helmet.item_stone_helmet },
        { item: chestplate.item_stone_chestplate },
        { item: leggings.item_stone_leggings },
        { item: boots.item_stone_boots },
      ],
    },
  ],
});
export const l_template_armor_wood: LootTableDefinition = defineLootTable({
  id: "l_template_armor_wood",
  pools: [
    {
      entries: [
        { item: helmet.item_wood_helmet },
        { item: chestplate.item_wood_chestplate },
        { item: leggings.item_wood_leggings },
        { item: boots.item_wood_boots },
      ],
    },
  ],
});
export const l_template_armor_iron: LootTableDefinition = defineLootTable({
  id: "l_template_armor_iron",
  pools: [
    {
      entries: [
        { item: vanillaItems.iron_helmet },
        { item: vanillaItems.iron_chestplate },
        { item: vanillaItems.iron_leggings },
        { item: vanillaItems.iron_boots },
      ],
    },
  ],
});
export const l_template_armor_diamond: LootTableDefinition = defineLootTable({
  id: "l_template_armor_diamond",
  pools: [
    {
      entries: [
        { item: vanillaItems.diamond_helmet },
        { item: vanillaItems.diamond_chestplate },
        { item: vanillaItems.diamond_leggings },
        { item: vanillaItems.diamond_boots },
      ],
    },
  ],
});
export const l_template_armor_golden: LootTableDefinition = defineLootTable({
  id: "l_template_armor_golden",
  pools: [
    {
      entries: [
        { item: vanillaItems.golden_helmet },
        { item: vanillaItems.golden_chestplate },
        { item: vanillaItems.golden_leggings },
        { item: vanillaItems.golden_boots },
      ],
    },
  ],
});
export const l_template_armor_chainmail: LootTableDefinition = defineLootTable({
  id: "l_template_armor_chainmail",
  pools: [
    {
      entries: [
        { item: vanillaItems.chainmail_helmet },
        { item: vanillaItems.chainmail_chestplate },
        { item: vanillaItems.chainmail_leggings },
        { item: vanillaItems.chainmail_boots },
      ],
    },
  ],
});
export const l_template_armor_netherite: LootTableDefinition = defineLootTable({
  id: "l_template_armor_netherite",
  pools: [
    {
      entries: [
        { item: vanillaItems.netherite_helmet },
        { item: vanillaItems.netherite_chestplate },
        { item: vanillaItems.netherite_leggings },
        { item: vanillaItems.netherite_boots },
      ],
    },
  ],
});
export const l_template_armor_leather: LootTableDefinition = defineLootTable({
  id: "l_template_armor_leather",
  pools: [
    {
      entries: [
        { item: vanillaItems.leather_helmet },
        { item: vanillaItems.leather_chestplate },
        { item: vanillaItems.leather_leggings },
        { item: vanillaItems.leather_boots },
      ],
    },
  ],
});
export const l_template_armor: LootTableDefinition = defineLootTable({
  id: "l_template_armor",
  pools: [
    {
      entries: [
        { table: l_template_armor_amethyst },
        { table: l_template_armor_copper },
        { table: l_template_armor_crying },
        { table: l_template_armor_dirt },
        { table: l_template_armor_emerald },
        { table: l_template_armor_everlasting_winter },
        { table: l_template_armor_frozen },
        { table: l_template_armor_lava },
        { table: l_template_armor_rupert },
        { table: l_template_armor_steel },
        { table: l_template_armor_stone },
        { table: l_template_armor_wood },
        { table: l_template_armor_iron },
        { table: l_template_armor_diamond },
        { table: l_template_armor_golden },
        { table: l_template_armor_chainmail },
        { table: l_template_armor_netherite },
        { table: l_template_armor_leather },
      ],
    },
  ],
});
export const l_template_magic_recover_consume: LootTableDefinition = defineLootTable({
  id: "l_template_magic_recover_consume",
  pools: [
    {
      entries: [
        { item: crystalNucleus.item_crystal_nucleus, count: [1, 4] },
        { item: crystalNucleus.item_diamond_crystal_nucleus, count: [1, 4] },
        { item: crystalNucleus.item_ender_crystal_nucleus, count: [1, 4] },
      ],
    },
  ],
});
export const l_template_magic_recover_sustained: LootTableDefinition = defineLootTable({
  id: "l_template_magic_recover_sustained",
  pools: [
    {
      entries: [
        { item: crystalNucleus.item_final_crystal_nucleus },
        { item: crystalNucleus.item_infinite_crystal_nucleus_1 },
        { item: crystalNucleus.item_infinite_crystal_nucleus_2 },
        { item: crystalNucleus.item_infinite_crystal_nucleus_3 },
        { item: item_lapis_magic_book },
      ],
    },
  ],
});
export const l_template_magic_recover: LootTableDefinition = defineLootTable({
  id: "l_template_magic_recover",
  pools: [
    {
      entries: [{ table: l_template_magic_recover_consume }, { table: l_template_magic_recover_sustained }],
    },
  ],
});
export const l_template_mask: LootTableDefinition = defineLootTable({
  id: "l_template_mask",
  pools: [
    {
      entries: [
        { item: masks.item_abyssal_controller_mask },
        { item: masks.item_agent_mask },
        { item: masks.item_alex_mask },
        { item: masks.item_allay_mask },
        { item: masks.item_arctic_fox_mask },
        { item: masks.item_ash_blaze_mask },
        { item: masks.item_ash_knight_mask },
        { item: masks.item_ash_pufferfish_mask },
        { item: masks.item_axolotl_blue_mask },
        { item: masks.item_axolotl_cyan_mask },
        { item: masks.item_axolotl_gold_mask },
        { item: masks.item_axolotl_lucy_mask },
        { item: masks.item_axolotl_wild_mask },
        { item: masks.item_bat_mask },
        { item: masks.item_bee_mask },
        { item: masks.item_blaze_mask },
        { item: masks.item_boomber_mask },
        { item: masks.item_brown_bear_mask },
        { item: masks.item_brown_mooshroom_mask },
        { item: masks.item_cave_spider_mask },
        { item: masks.item_chicken_mask },
        { item: masks.item_cow_mask },
        { item: masks.item_creeper_mask },
        { item: masks.item_crimson_slime_mask },
        { item: masks.item_dark_snow_man_mask },
        { item: masks.item_dark_werewolf_mask },
        { item: masks.item_dark_zombie_mask },
        { item: masks.item_dolphin_mask },
        { item: masks.item_drowned_mask },
        { item: masks.item_elf_of_ash_mask },
        { item: masks.item_elf_of_chaos_mask },
        { item: masks.item_elf_of_deep_mask },
        { item: masks.item_elf_of_leaves_mask },
        { item: masks.item_end_stone_golem_mask },
        { item: masks.item_ender_witch_mask },
        { item: masks.item_enderman_mask },
        { item: masks.item_entity_soul_mask },
        { item: masks.item_everlasting_winter_ghast_mask },
        { item: masks.item_evil_snow_man_mask },
        { item: masks.item_fox_mask },
        { item: masks.item_frozen_spider_mask },
        { item: masks.item_gargoyle_mask },
        { item: masks.item_ghast_mask },
        { item: masks.item_gingerbread_man_mask },
        { item: masks.item_goblin_mask },
        { item: masks.item_guardian_elder_mask },
        { item: masks.item_guardian_mask },
        { item: masks.item_host_of_deep_mask },
        { item: masks.item_husk_mask },
        { item: masks.item_ice_blaze_mask },
        { item: masks.item_ice_zombie_mask },
        { item: masks.item_illager_mask },
        { item: masks.item_iron_golem_mask },
        { item: masks.item_leaves_golem_mask },
        { item: masks.item_magma_cube_mask },
        { item: masks.item_mooshroom_mask },
        { item: masks.item_mummy_mask },
        { item: masks.item_mummy_skeleton_mask },
        { item: masks.item_mushroom_mask },
        { item: masks.item_mystical_skeleton_mask },
        { item: masks.item_nether_creeper_mask },
        { item: masks.item_nether_golem_mask },
        { item: masks.item_nether_phantom_mask },
        { item: masks.item_nether_skeleton_mask },
        { item: masks.item_nether_skeleton_wizard_mask },
        { item: masks.item_obsidian_golem_mask },
        { item: masks.item_old_monster_mask },
        { item: masks.item_phantom_mask },
        { item: masks.item_pig_mask },
        { item: masks.item_pigzombie_mask },
        { item: masks.item_player_ghost_mask },
        { item: masks.item_polar_wolf_mask },
        { item: masks.item_polarbear_mask },
        { item: masks.item_predators_mask },
        { item: masks.item_prehistoric_monster_mask },
        { item: masks.item_pufferfish_mask },
        { item: masks.item_radiate_creeper_mask },
        { item: masks.item_radiate_enderman_mask },
        { item: masks.item_rumorer_mask },
        { item: masks.item_sea_turtle_mask },
        { item: masks.item_shadow_creeper_mask },
        { item: masks.item_shadow_of_sea_mask },
        { item: masks.item_shadow_skeleton_mask },
        { item: masks.item_shadow_zombie_mask },
        { item: masks.item_shulker_mask },
        { item: masks.item_skeleton_assassin_mask },
        { item: masks.item_skeleton_knight_mask },
        { item: masks.item_skeleton_mask },
        { item: masks.item_slime_mask },
        { item: masks.item_soul_blaze_mask },
        { item: masks.item_soul_skeleton_mask },
        { item: masks.item_soul_zombie_mask },
        { item: masks.item_spider_mask },
        { item: masks.item_squid_mask },
        { item: masks.item_steve_mask },
        { item: masks.item_stray_mask },
        { item: masks.item_strider_mask },
        { item: masks.item_swamp_drowned_mask },
        { item: masks.item_swamp_golem_mask },
        { item: masks.item_tnt_creeper_mask },
        { item: masks.item_vengeful_ghost_mask },
        { item: masks.item_vex_mask },
        { item: masks.item_villager_mask },
        { item: masks.item_wandering_trader_mask },
        { item: masks.item_warped_skeleton_mask },
        { item: masks.item_werewolf_mask },
        { item: masks.item_witch_mask },
        { item: masks.item_wither_invulnerable_mask },
        { item: masks.item_wither_mask },
        { item: masks.item_wither_skeleton_mask },
        { item: masks.item_wolf_mask },
        { item: masks.item_zombie_mask },
        { item: masks.item_zombie_summoner_mask },
        { item: masks.item_zombie_villager_mask },
        { item: masks.item_zombie_warrior_mask },
        { item: masks.item_frank_mask },
      ],
    },
  ],
});
export const l_template_potion_benefit_lingering_potion: LootTableDefinition = defineLootTable({
  id: "l_template_potion_benefit_lingering_potion",
  pools: [
    {
      entries: [
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
      ],
    },
  ],
});
export const l_template_potion_benefit_potion: LootTableDefinition = defineLootTable({
  id: "l_template_potion_benefit_potion",
  pools: [
    {
      entries: [
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
      ],
    },
  ],
});
export const l_template_potion_benefit_splash_potion: LootTableDefinition = defineLootTable({
  id: "l_template_potion_benefit_splash_potion",
  pools: [
    {
      entries: [
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
      ],
    },
  ],
});
export const l_template_potion_benefit_potion_all: LootTableDefinition = defineLootTable({
  id: "l_template_potion_benefit_potion_all",
  pools: [
    {
      entries: [
        { table: l_template_potion_benefit_lingering_potion },
        { table: l_template_potion_benefit_potion },
        { table: l_template_potion_benefit_splash_potion },
      ],
    },
  ],
});
export const l_template_potion_harmful_lingering_potion: LootTableDefinition = defineLootTable({
  id: "l_template_potion_harmful_lingering_potion",
  pools: [
    {
      entries: [
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
        { item: vanillaItems.lingering_potion },
      ],
    },
  ],
});
export const l_template_potion_harmful_potion: LootTableDefinition = defineLootTable({
  id: "l_template_potion_harmful_potion",
  pools: [
    {
      entries: [
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
        { item: vanillaItems.potion },
      ],
    },
  ],
});
export const l_template_potion_harmful_splash_potion: LootTableDefinition = defineLootTable({
  id: "l_template_potion_harmful_splash_potion",
  pools: [
    {
      entries: [
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
        { item: vanillaItems.splash_potion },
      ],
    },
  ],
});
export const l_template_potion_harmful_potion_all: LootTableDefinition = defineLootTable({
  id: "l_template_potion_harmful_potion_all",
  pools: [
    {
      entries: [
        { table: l_template_potion_harmful_lingering_potion },
        { table: l_template_potion_harmful_potion },
        { table: l_template_potion_harmful_splash_potion },
      ],
    },
  ],
});
export const l_template_potion_all: LootTableDefinition = defineLootTable({
  id: "l_template_potion_all",
  pools: [
    {
      entries: [
        { table: l_template_potion_benefit_potion_all },
        { table: l_template_potion_harmful_potion_all },
      ],
    },
  ],
});
export const l_template_weapon_magic_weapon_book: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_magic_weapon_book",
  pools: [
    {
      entries: [
        { item: item_flare_magic_book },
        { item: item_snowball_magic_book },
        { item: item_wave_magic_book },
      ],
    },
  ],
});
export const l_template_weapon_magic_weapon_staff: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_magic_weapon_staff",
  pools: [
    {
      entries: [
        { item: staffs.item_amethyst_ray_staff },
        { item: staffs.item_blizzard_staff },
        { item: staffs.item_deep_staff },
        { item: staffs.item_diamond_staff },
        { item: staffs.item_emerald_staff },
        { item: staffs.item_energy_ray_staff },
        { item: staffs.item_everlasting_winter_staff },
        { item: staffs.item_frozen_ray_staff },
        { item: staffs.item_frozen_staff },
        { item: staffs.item_giant_ivy },
        { item: staffs.item_god_of_sun },
        { item: staffs.item_golden_staff },
        { item: staffs.item_iron_staff },
        { item: staffs.item_jellyfish_staff },
        { item: staffs.item_lapis_staff },
        { item: staffs.item_nightmare },
        { item: staffs.item_radiate_spreader },
        { item: staffs.item_soul_staff },
        { item: staffs.item_storm_staff },
        { item: staffs.item_thunder_staff },
        { item: staffs.item_wooden_staff },
        { item: flintlocks.item_echo_of_deep },
      ],
    },
  ],
});
export const l_template_weapon_magic_weapon: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_magic_weapon",
  pools: [
    {
      entries: [
        { quality: 1, table: l_template_weapon_magic_weapon_book },
        { quality: 1, table: l_template_weapon_magic_weapon_staff },
      ],
    },
  ],
});
export const l_template_weapon_melee_weapon_axe: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_melee_weapon_axe",
  pools: [
    {
      entries: [
        { item: axe.item_amethyst_axe },
        { item: axe.item_copper_battleaxe },
        { item: axe.item_coral_axe },
        { item: axe.item_emerald_axe },
        { item: axe.item_glass_axe },
        { item: axe.item_slime_axe },
        { item: axe.item_steel_battleaxe },
        { item: axe.item_storm_battleaxe },
      ],
    },
  ],
});
export const l_template_weapon_melee_weapon_dagger: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_melee_weapon_dagger",
  pools: [
    {
      entries: [
        { item: daggers.item_amethyst_dagger },
        { item: daggers.item_copper_dagger },
        { item: daggers.item_diamond_dagger },
        { item: daggers.item_emerald_dagger },
        { item: daggers.item_everlasting_winter_dagger },
        { item: daggers.item_ghost_dagger },
        { item: daggers.item_golden_dagger },
        { item: daggers.item_iron_dagger },
        { item: daggers.item_lapis_dagger },
        { item: daggers.item_leaves_dagger },
        { item: daggers.item_netherite_dagger },
        { item: daggers.item_steel_dagger },
        { item: daggers.item_stone_dagger },
        { item: daggers.item_void_whispering_dagger },
        { item: daggers.item_wind_dagger },
        { item: daggers.item_wooden_dagger },
        { item: daggers.item_dead_wood_dagger },
      ],
    },
  ],
});
export const l_template_weapon_melee_weapon_katana: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_melee_weapon_katana",
  pools: [
    {
      entries: [
        { item: katanas.item_absolute_zero },
        { item: katanas.item_blood_mare },
        { item: katanas.item_illager_sword },
        { item: katanas.item_the_blade },
        { item: katanas.item_bamboo_katana },
        { item: katanas.item_hard_bamboo_katana },
      ],
    },
  ],
});
export const l_template_weapon_melee_weapon_sickle: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_melee_weapon_sickle",
  pools: [
    {
      entries: [
        { item: sickles.item_blood_sickle },
        { item: sickles.item_copper_sickle },
        { item: sickles.item_diamond_sickle },
        { item: sickles.item_everlasting_winter_sickle },
        { item: sickles.item_ghost_sickle },
        { item: sickles.item_gold_sickle },
        { item: sickles.item_iron_sickle },
        { item: sickles.item_netherite_sickle },
        { item: sickles.item_steel_sickle },
      ],
    },
  ],
});
export const l_template_weapon_melee_weapon_spear: LootTableDefinition = defineLootTable({ id: "l_template_weapon_melee_weapon_spear", drops: [item_angel_purification] });
export const l_template_weapon_melee_weapon_sword: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_melee_weapon_sword",
  pools: [
    {
      entries: [
        { item: sword.item_amethyst_sword },
        { item: sword.item_bamboo_yataghan },
        { item: sword.item_blizzard_sword },
        { item: sword.item_blue_of_the_sea },
        { item: sword.item_bone_sword },
        { item: sword.item_cactus_sword },
        { item: sword.item_candy_cane },
        { item: vanillaItems.copper_sword },
        { item: sword.item_coral_sword },
        { item: sword.item_corrupted_sword },
        { item: sword.item_cudgel },
        { item: sword.item_decrepit_atlantis },
        { item: sword.item_emerald_sword },
        { item: sword.item_dust_destroyer },
        { item: sword.item_everlasting_winter_sword },
        { item: sword.item_ghost_sword },
        { item: sword.item_gingerbread_sword },
        { item: sword.item_growth },
        { item: sword.item_hard_lollipop },
        { item: sword.item_ice_sword },
        { item: sword.item_lava_sword },
        { item: sword.item_lapis_sword },
        { item: sword.item_lollipop },
        { item: sword.item_long_bread },
        { item: sword.item_fang_mace },
        { item: sword.item_night_sword },
        { item: sword.item_radiate_sword },
        { item: sword.item_scale_sword },
        { item: sword.item_scimitar },
        { item: sword.item_sharp_coral },
        { item: sword.item_star_sword },
        { item: sword.item_steel_sword },
        { item: sword.item_storm_giant_sword },
        { item: sword.item_sword_fish },
        { item: sword.item_sword_of_deep },
        { item: sword.item_sword_of_guard },
        { item: sword.item_sword_of_halloween },
        { item: sword.item_the_imperial_sword },
        { item: item_thunder_rapier },
        { item: sword.item_turtle_sword },
        { item: sword.item_village_guardian },
        { item: sword.item_vortex },
        { item: sword.item_warden_sword },
        { item: sword.item_wind_of_shadow },
        { item: item_rapier },
        { item: item_dead_wood_rapier },
      ],
    },
  ],
});
export const l_template_weapon_melee_weapon: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_melee_weapon",
  pools: [
    {
      entries: [
        { quality: 1, table: l_template_weapon_melee_weapon_axe },
        { quality: 1, table: l_template_weapon_melee_weapon_dagger },
        { quality: 1, table: l_template_weapon_melee_weapon_katana },
        { quality: 1, table: l_template_weapon_melee_weapon_sickle },
        { quality: 1, table: l_template_weapon_melee_weapon_spear },
        { quality: 1, table: l_template_weapon_melee_weapon_sword },
      ],
    },
  ],
});
export const l_template_ranged_bomber = defineLootTable({
  id: "l_template_ranged_bomber",
  drops: [flintlocks.item_bomber, { item: item_bomber_bullet, count: [16, 32] }],
});
export const l_template_ranged_catapult = defineLootTable({
  id: "l_template_ranged_catapult",
  pools: [
    { entries: [{ item: flintlocks.item_catapult }] },
    { entries: [{ item: item_small_stone, count: [16, 32] }, { item: item_exploding_pellets, count: [16, 32] }] },
  ],
});
export const l_template_ranged_storm_flintlock = defineLootTable({
  id: "l_template_ranged_storm_flintlock",
  drops: [flintlocks.item_storm_flintlock, { item: item_flintlock_bullet, count: [16, 32] }],
});
export const l_template_ranged_ghost_flintlock = defineLootTable({
  id: "l_template_ranged_ghost_flintlock",
  drops: [flintlocks.item_ghost_flintlock, { item: item_flintlock_bullet, count: [16, 32] }],
});
export const l_template_ranged_star_flintlock = defineLootTable({
  id: "l_template_ranged_star_flintlock",
  drops: [flintlocks.item_star_flintlock, { item: item_flintlock_bullet, count: [16, 32] }],
});
export const l_template_ranged_lava_flintlock = defineLootTable({
  id: "l_template_ranged_lava_flintlock",
  drops: [flintlocks.item_lava_flintlock, { item: item_flintlock_bullet, count: [16, 32] }],
});
export const l_template_ranged_everlasting_winter_flintlock = defineLootTable({
  id: "l_template_ranged_everlasting_winter_flintlock",
  drops: [flintlocks.item_everlasting_winter_flintlock, { item: item_flintlock_bullet, count: [16, 32] }],
});
export const l_template_ranged_flintlock_pro = defineLootTable({
  id: "l_template_ranged_flintlock_pro",
  drops: [flintlocks.item_flintlock_pro, { item: item_flintlock_bullet, count: [16, 32] }],
});
export const l_template_ranged_flintlock = defineLootTable({
  id: "l_template_ranged_flintlock",
  drops: [flintlocks.item_flintlock, { item: item_flintlock_bullet, count: [16, 32] }],
});
export const l_template_ranged_short_flintlock = defineLootTable({
  id: "l_template_ranged_short_flintlock",
  drops: [flintlocks.item_short_flintlock, { item: item_flintlock_bullet, count: [16, 32] }],
});
export const l_template_weapon_range_weapon_range_weapon: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_range_weapon_range_weapon",
  pools: [
    {
      entries: [
        { table: l_template_ranged_bomber },
        { table: l_template_ranged_catapult },
        { table: l_template_ranged_storm_flintlock },
        { table: l_template_ranged_ghost_flintlock },
        { table: l_template_ranged_star_flintlock },
        { table: l_template_ranged_lava_flintlock },
        { table: l_template_ranged_everlasting_winter_flintlock },
        { table: l_template_ranged_flintlock_pro },
        { table: l_template_ranged_flintlock },
        { table: l_template_ranged_short_flintlock },
      ],
    },
  ],
});
export const l_template_weapon_range_weapon: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_range_weapon",
  drops: [{ table: l_template_weapon_range_weapon_range_weapon }],
});
export const l_template_weapon_summon_weapon_summon_weapon: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_summon_weapon_summon_weapon",
  pools: [
    {
      entries: [
        { item: staffs.item_bat_staff },
        { item: staffs.item_blaze_staff },
        { item: staffs.item_chaos_staff },
        { item: staffs.item_chicken_staff },
        { item: staffs.item_dust_staff },
        { item: staffs.item_ghost_summoner },
        { item: staffs.item_natural_spear },
        { item: staffs.item_spider_staff },
        { item: item_wooden_enchant_book },
      ],
    },
  ],
});
export const l_template_weapon_summon_weapon: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_summon_weapon",
  drops: [{ table: l_template_weapon_summon_weapon_summon_weapon }],
});
export const l_template_weapon_thrown_weapon_dart: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_thrown_weapon_dart",
  pools: [
    {
      entries: [
        { item: darts.item_amethyst_dart, count: [16, 32] },
        { item: darts.item_copper_dart, count: [16, 32] },
        { item: darts.item_coral_dart, count: [16, 32] },
        { item: darts.item_diamond_dart, count: [16, 32] },
        { item: darts.item_emerald_dart, count: [16, 32] },
        { item: darts.item_everlasting_winter_dart, count: [16, 32] },
        { item: darts.item_frozen_dart, count: [16, 32] },
        { item: darts.item_gold_dart, count: [16, 32] },
        { item: darts.item_iron_dart, count: [16, 32] },
        { item: darts.item_lava_dart, count: [16, 32] },
        { item: darts.item_netherite_dart, count: [16, 32] },
        { item: darts.item_steel_dart, count: [16, 32] },
        { item: darts.item_stream_dart, count: [16, 32] },
        { item: darts.item_wood_dart, count: [16, 32] },
        { item: darts.item_stone_dart, count: [16, 32] },
        { item: darts.item_poison_dart, count: [16, 32] },
      ],
    },
  ],
});
export const l_template_weapon_thrown_weapon_sundries: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_thrown_weapon_sundries",
  pools: [
    {
      entries: [
        { item: thrownSundries.item_ash_pufferfish, count: [16, 32] },
        { item: thrownSundries.item_dragon_fireball_by_player, count: [4, 8] },
        { item: thrownSundries.item_frozen_ball, count: [16, 32] },
        { item: thrownSundries.item_grapeshot_frozen_ball, count: [16, 32] },
        { item: thrownSundries.item_leaves_knife, count: [16, 32] },
        { item: thrownSundries.item_levitation_cloud, count: [16, 32] },
        { item: thrownSundries.item_mind_controller, count: [16, 32] },
        { item: thrownSundries.item_poison_bag, count: [16, 32] },
        { item: thrownSundries.item_small_stone_block, count: [16, 32] },
        { item: thrownSundries.item_soul_fireball, count: [4, 8] },
        { item: thrownSundries.item_throwable_bomb, count: [16, 32] },
      ],
    },
  ],
});
export const l_template_weapon_thrown_weapon: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_thrown_weapon",
  pools: [
    {
      entries: [
        { quality: 1, table: l_template_weapon_thrown_weapon_dart },
        { quality: 1, table: l_template_weapon_thrown_weapon_sundries },
      ],
    },
  ],
});
export const l_template_weapon: LootTableDefinition = defineLootTable({
  id: "l_template_weapon",
  pools: [
    {
      entries: [
        { table: l_template_weapon_magic_weapon },
        { table: l_template_weapon_melee_weapon },
        { table: l_template_weapon_range_weapon },
        { table: l_template_weapon_summon_weapon },
        { table: l_template_weapon_thrown_weapon },
      ],
    },
  ],
});
export const l_template_weapon_assist_item_blocking_item: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_assist_item_blocking_item",
  pools: [
    {
      entries: [
        { item: item_ghost_dirt_wall, count: [2, 4] },
        { item: vanillaItems.wind_charge, count: [6, 10] },
      ],
    },
  ],
});
export const l_template_weapon_assist_item_cover_item: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_assist_item_cover_item",
  pools: [{ entries: [{ item: thrownSundries.item_smoke_bomb, count: [2, 3] }, { item: thrownSundries.item_gas_bomb, count: [1, 2] }] }],
});
export const l_template_weapon_assist_item: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_assist_item",
  pools: [
    {
      entries: [
        { quality: 1, table: l_template_weapon_assist_item_blocking_item },
        { quality: 1, table: l_template_weapon_assist_item_cover_item },
      ],
    },
  ],
});
export const l_template_weapon_assist_item_assult_item: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_assist_item_assult_item",
  pools: [
    {
      entries: [{ item: item_hook_rope, count: [1, 2] }, { item: item_ice_hook_rope, count: [1, 2] }],
    },
  ],
});
