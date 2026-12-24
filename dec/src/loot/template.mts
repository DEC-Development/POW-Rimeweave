import * as content from "../content.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import type { LootTableDefinition } from "@dec-development/rimeweave/loot";
import { defineLootTable } from "@dec-development/rimeweave/loot";

export const l_template_armor_amethyst: LootTableDefinition = defineLootTable({
  id: "l_template_armor_amethyst",
  pools: () => [
    {
      entries: [
        { item: content.item_amethyst_helmet },
        { item: content.item_amethyst_chestplate },
        { item: content.item_amethyst_leggings },
        { item: content.item_amethyst_boots },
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
  pools: () => [
    {
      entries: [
        { item: content.item_crying_helmet },
        { item: content.item_crying_chestplate },
        { item: content.item_crying_leggings },
        { item: content.item_crying_boots },
      ],
    },
  ],
});
export const l_template_armor_dirt: LootTableDefinition = defineLootTable({
  id: "l_template_armor_dirt",
  pools: () => [
    {
      entries: [
        { item: content.item_dirt_helmet },
        { item: content.item_dirt_chestplate },
        { item: content.item_dirt_leggings },
        { item: content.item_dirt_boots },
      ],
    },
  ],
});
export const l_template_armor_emerald: LootTableDefinition = defineLootTable({
  id: "l_template_armor_emerald",
  pools: () => [
    {
      entries: [
        { item: content.item_emerald_helmet },
        { item: content.item_emerald_chestplate },
        { item: content.item_emerald_leggings },
        { item: content.item_emerald_boots },
      ],
    },
  ],
});
export const l_template_armor_everlasting_winter: LootTableDefinition = defineLootTable({
  id: "l_template_armor_everlasting_winter",
  pools: () => [
    {
      entries: [
        { item: content.item_everlasting_winter_helmet },
        { item: content.item_everlasting_winter_chestplate },
        { item: content.item_everlasting_winter_leggings },
        { item: content.item_everlasting_winter_boots },
      ],
    },
  ],
});
export const l_template_armor_frozen: LootTableDefinition = defineLootTable({
  id: "l_template_armor_frozen",
  pools: () => [
    {
      entries: [
        { item: content.item_frozen_helmet },
        { item: content.item_frozen_chestplate },
        { item: content.item_frozen_leggings },
        { item: content.item_frozen_boots },
      ],
    },
  ],
});
export const l_template_armor_lava: LootTableDefinition = defineLootTable({
  id: "l_template_armor_lava",
  pools: () => [
    {
      entries: [
        { item: content.item_lava_helmet },
        { item: content.item_lava_chestplate },
        { item: content.item_lava_leggings },
        { item: content.item_lava_boots },
      ],
    },
  ],
});
export const l_template_armor_rupert: LootTableDefinition = defineLootTable({
  id: "l_template_armor_rupert",
  pools: () => [
    {
      entries: [
        { item: content.item_rupert_helmet },
        { item: content.item_rupert_chestplate },
        { item: content.item_rupert_leggings },
        { item: content.item_rupert_boots },
      ],
    },
  ],
});
export const l_template_armor_steel: LootTableDefinition = defineLootTable({
  id: "l_template_armor_steel",
  pools: () => [
    {
      entries: [
        { item: content.item_steel_helmet },
        { item: content.item_steel_chestplate },
        { item: content.item_steel_leggings },
        { item: content.item_steel_boots },
      ],
    },
  ],
});
export const l_template_armor_stone: LootTableDefinition = defineLootTable({
  id: "l_template_armor_stone",
  pools: () => [
    {
      entries: [
        { item: content.item_stone_helmet },
        { item: content.item_stone_chestplate },
        { item: content.item_stone_leggings },
        { item: content.item_stone_boots },
      ],
    },
  ],
});
export const l_template_armor_wood: LootTableDefinition = defineLootTable({
  id: "l_template_armor_wood",
  pools: () => [
    {
      entries: [
        { item: content.item_wood_helmet },
        { item: content.item_wood_chestplate },
        { item: content.item_wood_leggings },
        { item: content.item_wood_boots },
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
  pools: () => [
    {
      entries: [
        { item: content.item_crystal_nucleus, count: [1, 4] },
        { item: content.item_diamond_crystal_nucleus, count: [1, 4] },
        { item: content.item_ender_crystal_nucleus, count: [1, 4] },
      ],
    },
  ],
});
export const l_template_magic_recover_sustained: LootTableDefinition = defineLootTable({
  id: "l_template_magic_recover_sustained",
  pools: () => [
    {
      entries: [
        { item: content.item_final_crystal_nucleus },
        { item: content.item_infinite_crystal_nucleus_1 },
        { item: content.item_infinite_crystal_nucleus_2 },
        { item: content.item_infinite_crystal_nucleus_3 },
        { item: content.item_lapis_magic_book },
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
  pools: () => [
    {
      entries: [
        { item: content.item_abyssal_controller_mask },
        { item: content.item_agent_mask },
        { item: content.item_alex_mask },
        { item: content.item_allay_mask },
        { item: content.item_arctic_fox_mask },
        { item: content.item_ash_blaze_mask },
        { item: content.item_ash_knight_mask },
        { item: content.item_ash_pufferfish_mask },
        { item: content.item_axolotl_blue_mask },
        { item: content.item_axolotl_cyan_mask },
        { item: content.item_axolotl_gold_mask },
        { item: content.item_axolotl_lucy_mask },
        { item: content.item_axolotl_wild_mask },
        { item: content.item_bat_mask },
        { item: content.item_bee_mask },
        { item: content.item_blaze_mask },
        { item: content.item_boomber_mask },
        { item: content.item_brown_bear_mask },
        { item: content.item_brown_mooshroom_mask },
        { item: content.item_cave_spider_mask },
        { item: content.item_chicken_mask },
        { item: content.item_cow_mask },
        { item: content.item_creeper_mask },
        { item: content.item_crimson_slime_mask },
        { item: content.item_dark_snow_man_mask },
        { item: content.item_dark_werewolf_mask },
        { item: content.item_dark_zombie_mask },
        { item: content.item_dolphin_mask },
        { item: content.item_drowned_mask },
        { item: content.item_elf_of_ash_mask },
        { item: content.item_elf_of_chaos_mask },
        { item: content.item_elf_of_deep_mask },
        { item: content.item_elf_of_leaves_mask },
        { item: content.item_end_stone_golem_mask },
        { item: content.item_ender_witch_mask },
        { item: content.item_enderman_mask },
        { item: content.item_entity_soul_mask },
        { item: content.item_everlasting_winter_ghast_mask },
        { item: content.item_evil_snow_man_mask },
        { item: content.item_fox_mask },
        { item: content.item_frozen_spider_mask },
        { item: content.item_gargoyle_mask },
        { item: content.item_ghast_mask },
        { item: content.item_gingerbread_man_mask },
        { item: content.item_goblin_mask },
        { item: content.item_guardian_elder_mask },
        { item: content.item_guardian_mask },
        { item: content.item_host_of_deep_mask },
        { item: content.item_husk_mask },
        { item: content.item_ice_blaze_mask },
        { item: content.item_ice_zombie_mask },
        { item: content.item_illager_mask },
        { item: content.item_iron_golem_mask },
        { item: content.item_leaves_golem_mask },
        { item: content.item_magma_cube_mask },
        { item: content.item_mooshroom_mask },
        { item: content.item_mummy_mask },
        { item: content.item_mummy_skeleton_mask },
        { item: content.item_mushroom_mask },
        { item: content.item_mystical_skeleton_mask },
        { item: content.item_nether_creeper_mask },
        { item: content.item_nether_golem_mask },
        { item: content.item_nether_phantom_mask },
        { item: content.item_nether_skeleton_mask },
        { item: content.item_nether_skeleton_wizard_mask },
        { item: content.item_obsidian_golem_mask },
        { item: content.item_old_monster_mask },
        { item: content.item_phantom_mask },
        { item: content.item_pig_mask },
        { item: content.item_pigzombie_mask },
        { item: content.item_player_ghost_mask },
        { item: content.item_polar_wolf_mask },
        { item: content.item_polarbear_mask },
        { item: content.item_predators_mask },
        { item: content.item_prehistoric_monster_mask },
        { item: content.item_pufferfish_mask },
        { item: content.item_radiate_creeper_mask },
        { item: content.item_radiate_enderman_mask },
        { item: content.item_rumorer_mask },
        { item: content.item_sea_turtle_mask },
        { item: content.item_shadow_creeper_mask },
        { item: content.item_shadow_of_sea_mask },
        { item: content.item_shadow_skeleton_mask },
        { item: content.item_shadow_zombie_mask },
        { item: content.item_shulker_mask },
        { item: content.item_skeleton_assassin_mask },
        { item: content.item_skeleton_knight_mask },
        { item: content.item_skeleton_mask },
        { item: content.item_slime_mask },
        { item: content.item_soul_blaze_mask },
        { item: content.item_soul_skeleton_mask },
        { item: content.item_soul_zombie_mask },
        { item: content.item_spider_mask },
        { item: content.item_squid_mask },
        { item: content.item_steve_mask },
        { item: content.item_stray_mask },
        { item: content.item_strider_mask },
        { item: content.item_swamp_drowned_mask },
        { item: content.item_swamp_golem_mask },
        { item: content.item_tnt_creeper_mask },
        { item: content.item_vengeful_ghost_mask },
        { item: content.item_vex_mask },
        { item: content.item_villager_mask },
        { item: content.item_wandering_trader_mask },
        { item: content.item_warped_skeleton_mask },
        { item: content.item_werewolf_mask },
        { item: content.item_witch_mask },
        { item: content.item_wither_invulnerable_mask },
        { item: content.item_wither_mask },
        { item: content.item_wither_skeleton_mask },
        { item: content.item_wolf_mask },
        { item: content.item_zombie_mask },
        { item: content.item_zombie_summoner_mask },
        { item: content.item_zombie_villager_mask },
        { item: content.item_zombie_warrior_mask },
        { item: content.item_frank_mask },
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
  pools: () => [
    {
      entries: [
        { item: content.item_flare_magic_book },
        { item: content.item_snowball_magic_book },
        { item: content.item_wave_magic_book },
      ],
    },
  ],
});
export const l_template_weapon_magic_weapon_staff: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_magic_weapon_staff",
  pools: () => [
    {
      entries: [
        { item: content.item_amethyst_ray_staff },
        { item: content.item_blizzard_staff },
        { item: content.item_deep_staff },
        { item: content.item_diamond_staff },
        { item: content.item_emerald_staff },
        { item: content.item_energy_ray_staff },
        { item: content.item_everlasting_winter_staff },
        { item: content.item_frozen_ray_staff },
        { item: content.item_frozen_staff },
        { item: content.item_giant_ivy },
        { item: content.item_god_of_sun },
        { item: content.item_golden_staff },
        { item: content.item_iron_staff },
        { item: content.item_jellyfish_staff },
        { item: content.item_lapis_staff },
        { item: content.item_nightmare },
        { item: content.item_radiate_spreader },
        { item: content.item_soul_staff },
        { item: content.item_storm_staff },
        { item: content.item_thunder_staff },
        { item: content.item_wooden_staff },
        { item: content.item_echo_of_deep },
      ],
    },
  ],
});
export const l_template_weapon_magic_weapon: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_magic_weapon",
  pools: [
    {
      entries: [
        { table: l_template_weapon_magic_weapon_book },
        { table: l_template_weapon_magic_weapon_staff },
      ],
    },
  ],
});
export const l_template_weapon_melee_weapon_axe: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_melee_weapon_axe",
  pools: () => [
    {
      entries: [
        { item: content.item_amethyst_axe },
        { item: content.item_copper_battleaxe },
        { item: content.item_coral_axe },
        { item: content.item_emerald_axe },
        { item: content.item_glass_axe },
        { item: content.item_slime_axe },
        { item: content.item_steel_battleaxe },
        { item: content.item_storm_battleaxe },
      ],
    },
  ],
});
export const l_template_weapon_melee_weapon_dagger: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_melee_weapon_dagger",
  pools: () => [
    {
      entries: [
        { item: content.item_amethyst_dagger },
        { item: content.item_copper_dagger },
        { item: content.item_diamond_dagger },
        { item: content.item_emerald_dagger },
        { item: content.item_everlasting_winter_dagger },
        { item: content.item_ghost_dagger },
        { item: content.item_golden_dagger },
        { item: content.item_iron_dagger },
        { item: content.item_lapis_dagger },
        { item: content.item_leaves_dagger },
        { item: content.item_netherite_dagger },
        { item: content.item_steel_dagger },
        { item: content.item_stone_dagger },
        { item: content.item_void_whispering_dagger },
        { item: content.item_wind_dagger },
        { item: content.item_wooden_dagger },
        { item: content.item_dead_wood_dagger },
      ],
    },
  ],
});
export const l_template_weapon_melee_weapon_katana: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_melee_weapon_katana",
  pools: () => [
    {
      entries: [
        { item: content.item_absolute_zero },
        { item: content.item_blood_mare },
        { item: content.item_illager_sword },
        { item: content.item_the_blade },
        { item: content.item_bamboo_katana },
        { item: content.item_hard_bamboo_katana },
      ],
    },
  ],
});
export const l_template_weapon_melee_weapon_sickle: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_melee_weapon_sickle",
  pools: () => [
    {
      entries: [
        { item: content.item_blood_sickle },
        { item: content.item_copper_sickle },
        { item: content.item_diamond_sickle },
        { item: content.item_everlasting_winter_sickle },
        { item: content.item_ghost_sickle },
        { item: content.item_gold_sickle },
        { item: content.item_iron_sickle },
        { item: content.item_netherite_sickle },
        { item: content.item_steel_sickle },
      ],
    },
  ],
});
export const l_template_weapon_melee_weapon_spear: LootTableDefinition = defineLootTable({ id: "l_template_weapon_melee_weapon_spear", drops: () => [content.item_angel_purification] });
export const l_template_weapon_melee_weapon_sword: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_melee_weapon_sword",
  pools: () => [
    {
      entries: [
        { item: content.item_amethyst_sword },
        { item: content.item_bamboo_yataghan },
        { item: content.item_blizzard_sword },
        { item: content.item_blue_of_the_sea },
        { item: content.item_bone_sword },
        { item: content.item_cactus_sword },
        { item: content.item_candy_cane },
        { item: vanillaItems.copper_sword },
        { item: content.item_coral_sword },
        { item: content.item_corrupted_sword },
        { item: content.item_cudgel },
        { item: content.item_decrepit_atlantis },
        { item: content.item_emerald_sword },
        { item: content.item_dust_destroyer },
        { item: content.item_everlasting_winter_sword },
        { item: content.item_ghost_sword },
        { item: content.item_gingerbread_sword },
        { item: content.item_growth },
        { item: content.item_hard_lollipop },
        { item: content.item_ice_sword },
        { item: content.item_lava_sword },
        { item: content.item_lapis_sword },
        { item: content.item_lollipop },
        { item: content.item_long_bread },
        { item: content.item_fang_mace },
        { item: content.item_night_sword },
        { item: content.item_radiate_sword },
        { item: content.item_scale_sword },
        { item: content.item_scimitar },
        { item: content.item_sharp_coral },
        { item: content.item_star_sword },
        { item: content.item_steel_sword },
        { item: content.item_storm_giant_sword },
        { item: content.item_sword_fish },
        { item: content.item_sword_of_deep },
        { item: content.item_sword_of_guard },
        { item: content.item_sword_of_halloween },
        { item: content.item_the_imperial_sword },
        { item: content.item_thunder_rapier },
        { item: content.item_turtle_sword },
        { item: content.item_village_guardian },
        { item: content.item_vortex },
        { item: content.item_warden_sword },
        { item: content.item_wind_of_shadow },
        { item: content.item_rapier },
        { item: content.item_dead_wood_rapier },
      ],
    },
  ],
});
export const l_template_weapon_melee_weapon: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_melee_weapon",
  pools: [
    {
      entries: [
        { table: l_template_weapon_melee_weapon_axe },
        { table: l_template_weapon_melee_weapon_dagger },
        { table: l_template_weapon_melee_weapon_katana },
        { table: l_template_weapon_melee_weapon_sickle },
        { table: l_template_weapon_melee_weapon_spear },
        { table: l_template_weapon_melee_weapon_sword },
      ],
    },
  ],
});
export const l_template_weapon_range_weapon_range_weapon: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_range_weapon_range_weapon",
  pools: () => [
    {
      entries: [
        { item: content.item_bomber },
        { item: content.item_catapult },
        { item: content.item_storm_flintlock },
        { item: content.item_ghost_flintlock },
        { item: content.item_star_flintlock },
        { item: content.item_lava_flintlock },
        { item: content.item_everlasting_winter_flintlock },
        { item: content.item_flintlock_pro },
        { item: content.item_flintlock },
        { item: content.item_short_flintlock },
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
  pools: () => [
    {
      entries: [
        { item: content.item_bat_staff },
        { item: content.item_blaze_staff },
        { item: content.item_chaos_staff },
        { item: content.item_chicken_staff },
        { item: content.item_dust_staff },
        { item: content.item_ghost_summoner },
        { item: content.item_natural_spear },
        { item: content.item_spider_staff },
        { item: content.item_wooden_enchant_book },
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
  pools: () => [
    {
      entries: [
        { item: content.item_amethyst_dart, count: [16, 32] },
        { item: content.item_copper_dart, count: [16, 32] },
        { item: content.item_coral_dart, count: [16, 32] },
        { item: content.item_diamond_dart, count: [16, 32] },
        { item: content.item_emerald_dart, count: [16, 32] },
        { item: content.item_everlasting_winter_dart, count: [16, 32] },
        { item: content.item_frozen_dart, count: [16, 32] },
        { item: content.item_gold_dart, count: [16, 32] },
        { item: content.item_iron_dart, count: [16, 32] },
        { item: content.item_lava_dart, count: [16, 32] },
        { item: content.item_netherite_dart, count: [16, 32] },
        { item: content.item_steel_dart, count: [16, 32] },
        { item: content.item_stream_dart, count: [16, 32] },
        { item: content.item_wood_dart, count: [16, 32] },
        { item: content.item_stone_dart, count: [16, 32] },
        { item: content.item_poison_dart, count: [16, 32] },
      ],
    },
  ],
});
export const l_template_weapon_thrown_weapon_sundries: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_thrown_weapon_sundries",
  pools: () => [
    {
      entries: [
        { item: content.item_ash_pufferfish, count: [16, 32] },
        { item: content.item_dragon_fireball_by_player, count: [4, 8] },
        { item: content.item_frozen_ball, count: [16, 32] },
        { item: content.item_grapeshot_frozen_ball, count: [16, 32] },
        { item: content.item_leaves_knife, count: [16, 32] },
        { item: content.item_levitation_cloud, count: [16, 32] },
        { item: content.item_mind_controller, count: [16, 32] },
        { item: content.item_poison_bag, count: [16, 32] },
        { item: content.item_small_stone_block, count: [16, 32] },
        { item: content.item_soul_fireball, count: [4, 8] },
        { item: content.item_throwable_bomb, count: [16, 32] },
      ],
    },
  ],
});
export const l_template_weapon_thrown_weapon: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_thrown_weapon",
  pools: [
    {
      entries: [
        { table: l_template_weapon_thrown_weapon_dart },
        { table: l_template_weapon_thrown_weapon_sundries },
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
  pools: () => [
    {
      entries: [
        { item: content.item_ghost_dirt_wall, count: [2, 4] },
        { item: vanillaItems.wind_charge, count: [6, 10] },
      ],
    },
  ],
});
export const l_template_weapon_assist_item_cover_item: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_assist_item_cover_item",
  pools: () => [{ entries: [{ item: content.item_smoke_bomb, count: [2, 3] }, { item: content.item_gas_bomb, count: [1, 2] }] }],
});
export const l_template_weapon_assist_item: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_assist_item",
  pools: [
    {
      entries: [
        { table: l_template_weapon_assist_item_blocking_item },
        { table: l_template_weapon_assist_item_cover_item },
      ],
    },
  ],
});
export const l_template_weapon_assist_item_assult_item: LootTableDefinition = defineLootTable({
  id: "l_template_weapon_assist_item_assult_item",
  pools: () => [
    {
      entries: [{ item: content.item_hook_rope, count: [1, 2] }, { item: content.item_ice_hook_rope, count: [1, 2] }],
    },
  ],
});
