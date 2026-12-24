import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import { item_a_bowl_of_rice, item_apple_pie, item_brain_rice, item_candy, item_chocolate_cookie, item_chocolates, item_potato_rice, item_rice, item_rice_wine, item_tofu } from "../items/food/miscFood.mts";
import { item_a_piece_of_salmon, item_blue_jellyfish, item_intestine, item_zombie_brain } from "../items/food/rawFood.mts";
import { item_bat_wing, item_blue_gem_debris, item_complete_bat_wing, item_dark_debris, item_empty_totem, item_ender_bone, item_ender_breath, item_ender_core, item_ender_powder, item_ender_stone, item_ender_substance, item_enriched_uranium, item_eye_of_nature, item_flower_essence, item_ghost_essence, item_golden_fence, item_health_stone, item_hemp_rope, item_high_concentration_uranium, item_ice_heart, item_iron_key, item_lava_essence, item_lightning_stone, item_magic_article, item_magic_mask_bag, item_magic_powder, item_mysterious_key_debris, item_patterned_vase_red, item_poison_gland, item_pollution_algae, item_pulse_stone, item_red_gem_debris, item_rough_steel, item_small_stone, item_soul, item_star_debris, item_straw_rope, item_stream_stone, item_sun_stone, item_unknow_book, item_uranium, item_waste, item_wine_glass, item_wither_substance } from "../items/supplies/decorations.mts";
import { block_ancient_ice, block_black_flower_block, block_blue_flower_block, block_compress_flower_block, block_compressed_ice, block_ice_brick_block, block_ice_mixed_brick, block_pink_flower_block, block_red_flower_block, block_white_flower_block, block_yellow_flower_block } from "../blocks/nature.mts";
import { item_amethyst_sword, item_bamboo_yataghan, item_blizzard_sword, item_cactus_sword, item_coral_sword, item_emerald_sword, item_everlasting_winter_sword, item_ghost_sword, item_growth, item_hard_lollipop, item_ice_sword, item_lapis_sword, item_lava_sword, item_lollipop, item_long_bread, item_night_sword, item_radiate_sword, item_scale_sword, item_sharp_coral, item_star_sword, item_steel_sword, item_sword_fish, item_the_imperial_sword, item_turtle_sword, item_vortex, item_wind_of_shadow } from "../items/melee/sword.mts";
import { item_absolute_zero, item_blood_mare, item_illager_sword, item_the_blade } from "../items/melee/katanas.mts";
import { item_amethyst_axe, item_copper_battleaxe, item_coral_axe, item_emerald_axe, item_glass_axe, item_slime_axe, item_steel_battleaxe } from "../items/supplies/axe.mts";
import { item_amethyst_boots, item_crying_boots, item_dirt_boots, item_emerald_boots, item_everlasting_winter_boots, item_frozen_boots, item_lava_boots, item_rupert_boots, item_steel_boots, item_stone_boots, item_turtle_boots, item_wood_boots } from "../items/armor/boots.mts";
import { item_amethyst_chestplate, item_crying_chestplate, item_dirt_chestplate, item_emerald_chestplate, item_everlasting_winter_chestplate, item_frozen_chestplate, item_lava_chestplate, item_rupert_chestplate, item_steel_chestplate, item_stone_chestplate, item_turtle_chestplate, item_wood_chestplate } from "../items/armor/chestplate.mts";
import { item_amethyst_dagger, item_copper_dagger, item_diamond_dagger, item_emerald_dagger, item_everlasting_winter_dagger, item_ghost_dagger, item_golden_dagger, item_iron_dagger, item_lapis_dagger, item_leaves_dagger, item_netherite_dagger, item_steel_dagger, item_stone_dagger, item_wind_dagger, item_wooden_dagger } from "../items/melee/daggers.mts";
import { item_amethyst_dart, item_copper_dart, item_coral_dart, item_diamond_dart, item_emerald_dart, item_everlasting_winter_dart, item_frozen_dart, item_gold_dart, item_iron_dart, item_lava_dart, item_netherite_dart, item_steel_dart, item_stone_dart, item_stream_dart, item_wood_dart } from "../items/ranged/darts.mts";
import { item_amethyst_helmet, item_crying_helmet, item_dirt_helmet, item_emerald_helmet, item_everlasting_winter_helmet, item_frozen_helmet, item_lava_helmet, item_rupert_helmet, item_shulker_helmet, item_steel_helmet, item_stone_helmet, item_wood_helmet } from "../items/armor/helmet.mts";
import { block_ash, block_candy_block, block_end_altar, block_fuse, block_red_patterned_stonebrick, block_red_stonebrick, block_rotten_flesh_block, block_scale_block, block_smooth_amethyst_block, block_snow_brick_block, block_solidified_lava_block, block_steel_block, block_sweet_berries_block, block_uranium_block } from "../blocks/construction.mts";
import { block_amethyst_lantern, block_crimson_lamp, block_golden_bookshelf, block_golden_bookshelf_frame, block_golden_chain, block_golden_lamp, block_lace_block_black, block_lace_block_light_red, block_lampshade, block_light_obsidian, block_magic_letter_box } from "../blocks/decor.mts";
import { item_amethyst_leggings, item_crying_leggings, item_dirt_leggings, item_emerald_leggings, item_everlasting_winter_leggings, item_frozen_leggings, item_lava_leggings, item_rupert_leggings, item_steel_leggings, item_stone_leggings, item_turtle_leggings, item_wood_leggings } from "../items/armor/leggings.mts";
import { item_amethyst_pickaxe, item_coral_pickaxe, item_emerald_pickaxe, item_glass_pickaxe, item_slime_pickaxe } from "../items/supplies/pickaxe.mts";
import { item_amethyst_ray_staff, item_bat_staff, item_blaze_staff, item_blizzard_staff, item_chicken_staff, item_diamond_staff, item_emerald_staff, item_energy_ray_staff, item_everlasting_winter_staff, item_frozen_ray_staff, item_frozen_staff, item_ghost_summoner, item_giant_ivy, item_god_of_sun, item_golden_staff, item_iron_staff, item_jellyfish_staff, item_lapis_staff, item_natural_spear, item_nightmare, item_radiate_spreader, item_soul_staff, item_spider_staff, item_thunder_staff, item_wooden_staff } from "../items/magic/staffs.mts";
import { item_everlasting_winter_stick, item_ice_rod, item_iron_stick, item_soul_blaze_rod } from "../items/supplies/sticks_and_rods.mts";
import { item_coral_ingot, item_everlasting_winter_ingot, item_ghost_ingot, item_glass_ingot, item_ice_brick, item_ice_ingot, item_lava_ingot, item_pure_ingot, item_steel_ingot } from "../items/supplies/ingots.mts";
import { item_angel_purification } from "../items/melee/spears.mts";
import { item_archer_bullet_bag, item_archer_stones_bag, item_blood_bullet_bag, item_bullet_bag, item_hunter_bullet_bag, item_lava_bullet_bag, item_stones_bag } from "../items/ranged/bullet_bags.mts";
import { item_bat_bait, item_book_of_deep, item_challenge_of_ash, item_dark_pearl, item_dark_stone, item_entity_soul, item_mysterious_key, item_nature_essence } from "../items/supplies/summon_items.mts";
import { item_coal_nugget, item_diamond_nugget, item_emerald_nugget, item_health_nugget, item_ice_nugget, item_lapis_nugget, item_lava_nugget, item_steel_nugget } from "../items/supplies/nuggets.mts";
import { item_blood_meat } from "../items/supplies/night_event_items.mts";
import { item_blood_sickle, item_copper_sickle, item_diamond_sickle, item_everlasting_winter_sickle, item_ghost_sickle, item_gold_sickle, item_iron_sickle, item_netherite_sickle, item_steel_sickle } from "../items/melee/sickles.mts";
import { item_blue_gem, item_red_gem } from "../items/magic/magic_gems.mts";
import { item_cooked_brain } from "../items/food/cookedFood.mts";
import { item_exploding_pellets, item_flintlock_bullet } from "../items/ranged/bullets.mts";
import { item_catapult, item_everlasting_winter_flintlock, item_flintlock, item_flintlock_pro, item_ghost_flintlock, item_lava_flintlock, item_short_flintlock, item_star_flintlock } from "../items/ranged/flintlocks.mts";
import { item_crystal_nucleus, item_diamond_crystal_nucleus, item_ender_crystal_nucleus, item_final_crystal_nucleus, item_infinite_crystal_nucleus_1, item_infinite_crystal_nucleus_2, item_infinite_crystal_nucleus_3 } from "../items/magic/crystal_nucleus.mts";
import { item_destroy_staff, item_god_of_destroy } from "../items/magic/destroy_staffs.mts";
import { item_bizarre_chilli, item_diamond_apple, item_diamond_apple_enchanted, item_emerald_apple, item_emerald_apple_enchanted, item_fritillary, item_iron_apple, item_iron_apple_enchanted, item_melon_piece, item_redstone_apple, item_redstone_apple_enchanted, item_uranium_apple } from "../items/food/crop.mts";
import { item_diamond_ring, item_emerald_ring, item_ender_ring, item_fire_ring, item_gold_ring, item_heart_ring } from "../items/magic/rings.mts";
import { item_ender_egg, item_heart_egg, item_spurt_egg } from "../items/magic/heart_eggs.mts";
import { item_experience_book_empty, item_experience_book_pro_empty } from "../items/supplies/enchantedBook.mts";
import { item_fire_heart, item_ghost_dirt_wall, item_hook_rope, item_levitation_dirt_wall, item_paraffin_bucket, item_scarecrow, item_simple_car, item_simple_glider } from "../items/supplies/navigation.mts";
import { item_fire_totem, item_ocean_totem } from "../items/magic/totems.mts";
import { item_flare_magic_book, item_lapis_magic_book, item_wave_magic_book } from "../items/magic/magic_books.mts";
import { block_flowing_block, block_item_picker, block_mine, block_mining_machine, block_nuke_block, block_radiate_dirt, block_radiate_stone, block_radiate_stonebrick } from "../blocks/devices.mts";
import { item_experience_flower_seeds, item_fritillary_seeds, item_rice_seeds, item_soybean } from "../items/food/seed.mts";
import { item_gas_bomb, item_leaves_knife, item_levitation_cloud, item_muddy_ball, item_poison_bag, item_small_stone_block, item_smoke_bomb, item_throwable_bomb } from "../items/ranged/thrown_sundries.mts";
import { item_herb_bag, item_magic_surge_core, item_shadow_feather, item_tear_from_dream } from "../items/magic/magic_accessories.mts";
import { block_lightning_summoner, block_raining_summoner, block_summoner, block_sunny_summoner } from "../blocks/summoners.mts";
import { item_radiate_crystal, item_shadow_crystal } from "../items/supplies/evil_crystals.mts";
import { item_thunder_rapier } from "../items/melee/rapiers.mts";
import { defineRecipe } from "@dec-development/rimeweave/recipe";

defineRecipe({
  id: "r_a_bowl_of_rice",
  kind: "shaped",
  pattern: ["###", " X "],
  key: { "#": item_rice, X: vanillaItems.bowl },
  result: item_a_bowl_of_rice,
});
defineRecipe({
  id: "r_a_piece_of_salmon",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": vanillaItems.salmon },
  result: { item: item_a_piece_of_salmon, count: 3 },
});
defineRecipe({
  id: "r_absolute_zero",
  kind: "shaped",
  pattern: ["XAX", "A#A", "XAX"],
  key: { X: item_ice_heart, A: block_ancient_ice, "#": item_blizzard_sword },
  result: item_absolute_zero,
});
defineRecipe({
  id: "r_amethyst_axe",
  kind: "shaped",
  pattern: ["XX", "X#", " #"],
  key: { X: vanillaItems.amethyst_shard, "#": vanillaItems.stick },
  result: item_amethyst_axe,
});
defineRecipe({
  id: "r_amethyst_boots",
  kind: "shaped",
  pattern: ["X X", "X X"],
  key: { X: vanillaItems.amethyst_shard },
  result: item_amethyst_boots,
});
defineRecipe({
  id: "r_amethyst_chestplate",
  kind: "shaped",
  pattern: ["X X", "XXX", "XXX"],
  key: { X: vanillaItems.amethyst_shard },
  result: item_amethyst_chestplate,
});
defineRecipe({
  id: "r_amethyst_dagger",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: vanillaItems.amethyst_shard, X: vanillaItems.stick },
  result: item_amethyst_dagger,
});
defineRecipe({
  id: "r_amethyst_dart",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: vanillaItems.iron_nugget, A: vanillaItems.amethyst_shard },
  result: { item: item_amethyst_dart, count: 16 },
});
defineRecipe({
  id: "r_amethyst_helmet",
  kind: "shaped",
  pattern: ["XXX", "X X"],
  key: { X: vanillaItems.amethyst_shard },
  result: item_amethyst_helmet,
});
defineRecipe({
  id: "r_amethyst_lantern",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: vanillaItems.torch, X: block_smooth_amethyst_block },
  result: block_amethyst_lantern,
});
defineRecipe({
  id: "r_amethyst_leggings",
  kind: "shaped",
  pattern: ["XXX", "X X", "X X"],
  key: { X: vanillaItems.amethyst_shard },
  result: item_amethyst_leggings,
});
defineRecipe({
  id: "r_amethyst_pickaxe",
  kind: "shaped",
  pattern: ["XXX", " # ", " # "],
  key: { X: vanillaItems.amethyst_shard, "#": vanillaItems.stick },
  result: item_amethyst_pickaxe,
});
defineRecipe({
  id: "r_amethyst_ray_staff",
  kind: "shaped",
  pattern: [" BB", " AB", "#  "],
  key: { B: vanillaItems.amethyst_shard, A: item_iron_staff, "#": item_iron_stick },
  result: item_amethyst_ray_staff,
});
defineRecipe({
  id: "r_amethyst_sword",
  kind: "shaped",
  pattern: ["X", "X", "#"],
  key: { X: vanillaItems.amethyst_shard, "#": vanillaItems.stick },
  result: item_amethyst_sword,
});
defineRecipe({
  id: "r_ancient_ice",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.blue_ice },
  result: block_ancient_ice,
});
defineRecipe({
  id: "r_ancient_ice_by_ingot",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: item_ice_ingot },
  result: block_ancient_ice,
});
defineRecipe({
  id: "r_angel_purification",
  kind: "shaped",
  pattern: ["AXA", "A#A", "B#B"],
  key: { A: vanillaItems.glow_berries, X: item_pure_ingot, "#": item_iron_stick, B: vanillaItems.vine },
  result: item_angel_purification,
});
defineRecipe({
  id: "r_appleenchanted",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.gold_block, X: vanillaItems.apple },
  result: vanillaItems.enchanted_golden_apple,
});
defineRecipe({
  id: "r_apple_pie",
  kind: "shaped",
  pattern: ["#", "X"],
  key: { "#": vanillaItems.apple, X: vanillaItems.pumpkin_pie },
  result: item_apple_pie,
});
defineRecipe({
  id: "r_archer_bullet_bag",
  kind: "shaped",
  pattern: ["CXC", "#B#", "DXD"],
  key: {
    C: item_ender_core,
    X: item_ice_heart,
    "#": item_ghost_ingot,
    B: item_lava_bullet_bag,
    D: item_soul_blaze_rod,
  },
  result: item_archer_bullet_bag,
});
defineRecipe({
  id: "r_archer_stones_bag",
  kind: "shaped",
  pattern: [" X ", "#B#", " X "],
  key: { X: item_ice_heart, "#": item_ghost_ingot, B: item_stones_bag },
  result: item_archer_stones_bag,
});
defineRecipe({
  id: "r_ash_by_waste",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: item_waste },
  result: block_ash,
});
defineRecipe({
  id: "r_bamboo_yataghan",
  kind: "shaped",
  pattern: ["X", "X", "A"],
  key: { X: vanillaItems.bamboo, A: vanillaItems.stick },
  result: item_bamboo_yataghan,
});
defineRecipe({
  id: "r_bat_bait",
  kind: "shaped",
  pattern: [" A ", "X#X", " A "],
  key: { A: vanillaItems.leather, X: item_complete_bat_wing, "#": block_rotten_flesh_block },
  result: { item: item_bat_bait, count: 10 },
});
defineRecipe({
  id: "r_black_flower_block",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.wither_rose },
  result: block_black_flower_block,
});
defineRecipe({
  id: "r_blaze_staff",
  kind: "shaped",
  pattern: ["AA#", "AXA", "XAA"],
  key: { A: vanillaItems.blaze_powder, "#": vanillaItems.magma_cream, X: vanillaItems.blaze_rod },
  result: item_blaze_staff,
});
defineRecipe({
  id: "r_blizzard_staff",
  kind: "shaped",
  pattern: [" BX", " AB", "#  "],
  key: { B: item_ice_heart, X: vanillaItems.diamond_block, A: item_frozen_ray_staff, "#": item_ice_rod },
  result: item_blizzard_staff,
});
defineRecipe({
  id: "r_blizzard_sword",
  kind: "shaped",
  pattern: ["XAX", "A#A", "XAX"],
  key: { X: vanillaItems.diamond, A: item_ice_ingot, "#": item_ice_sword },
  result: item_blizzard_sword,
});
defineRecipe({
  id: "r_blood_bullet_bag",
  kind: "shaped",
  pattern: ["CXC", "#B#", "CXC"],
  key: { C: item_intestine, X: item_zombie_brain, "#": item_health_nugget, B: item_bullet_bag },
  result: item_blood_bullet_bag,
});
defineRecipe({
  id: "r_blood_mare",
  kind: "shaped",
  pattern: ["XXX", "XAX", "XXX"],
  key: { X: item_health_stone, A: item_the_blade },
  result: item_blood_mare,
});
defineRecipe({
  id: "r_blood_meat",
  kind: "shaped",
  pattern: ["CAC", "#X#", "ABA"],
  key: {
    C: item_intestine,
    A: item_zombie_brain,
    "#": item_health_nugget,
    X: vanillaItems.rotten_flesh,
    B: item_pollution_algae,
  },
  result: item_blood_meat,
});
defineRecipe({
  id: "r_blood_sickle",
  kind: "shaped",
  pattern: ["  A", " XA", "X A"],
  key: { A: item_health_stone, X: item_iron_stick },
  result: item_blood_sickle,
});
defineRecipe({
  id: "r_blue_flower_block1",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.blue_orchid },
  result: block_blue_flower_block,
});
defineRecipe({
  id: "r_blue_flower_block9",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.cornflower },
  result: block_blue_flower_block,
});
defineRecipe({
  id: "r_blue_gem",
  kind: "shaped",
  pattern: ["XX", "XX"],
  key: { X: item_blue_gem_debris },
  result: item_blue_gem,
});
defineRecipe({
  id: "r_book_of_deep",
  kind: "shaped",
  pattern: [" B ", "AXA"],
  key: { B: vanillaItems.netherite_scrap, A: vanillaItems.crimson_fungus, X: vanillaItems.book },
  result: { item: item_book_of_deep, count: 10 },
});
defineRecipe({
  id: "r_brain_rice",
  kind: "shaped",
  pattern: ["AXA", "#  "],
  key: { A: item_tofu, X: item_cooked_brain, "#": item_a_bowl_of_rice },
  result: item_brain_rice,
});
defineRecipe({
  id: "r_bucket_by_copper",
  kind: "shaped",
  pattern: ["# #", " # "],
  key: { "#": vanillaItems.copper_ingot },
  result: vanillaItems.bucket,
});
defineRecipe({
  id: "r_bucket_by_steel",
  kind: "shaped",
  pattern: ["# #", " # "],
  key: { "#": item_steel_ingot },
  result: vanillaItems.bucket,
});
defineRecipe({
  id: "r_bullet_bag",
  kind: "shaped",
  pattern: [" A ", "X#X", "XXX"],
  key: { A: item_hemp_rope, X: vanillaItems.leather, "#": item_flintlock_bullet },
  result: item_bullet_bag,
});
defineRecipe({
  id: "r_cactus_sword",
  kind: "shaped",
  pattern: ["A", "A", "X"],
  key: { A: vanillaItems.cactus, X: vanillaItems.stick },
  result: item_cactus_sword,
});
defineRecipe({
  id: "r_candy",
  kind: "shaped",
  pattern: ["XXX", "XAX", "XXX"],
  key: { X: vanillaItems.sugar, A: vanillaItems.paper },
  result: { item: item_candy, count: 9 },
});
defineRecipe({
  id: "r_candy_block",
  kind: "shaped",
  pattern: ["###", "###", "###"],
  key: { "#": item_candy },
  result: block_candy_block,
});
defineRecipe({
  id: "r_candy_by_block",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": block_candy_block },
  result: { item: item_candy, count: 9 },
});
defineRecipe({
  id: "r_catapult",
  kind: "shaped",
  pattern: ["XAX", " X ", " X "],
  key: { X: vanillaItems.oak_log, A: item_hemp_rope },
  result: item_catapult,
});
defineRecipe({
  id: "r_challenge_of_ash",
  kind: "shaped",
  pattern: ["AXA", "XBX", "AXA"],
  key: { A: vanillaItems.gold_ingot, X: block_ash, B: vanillaItems.netherite_scrap },
  result: { item: item_challenge_of_ash, count: 10 },
});
defineRecipe({
  id: "r_chicken_staff",
  kind: "shaped",
  pattern: ["  X", " # ", "#  "],
  key: { X: vanillaItems.egg, "#": vanillaItems.bamboo },
  result: item_chicken_staff,
});
defineRecipe({
  id: "r_chocolate_cookie",
  kind: "shaped",
  pattern: ["#", "X"],
  key: { "#": vanillaItems.cocoa_beans, X: vanillaItems.cookie },
  result: item_chocolate_cookie,
});
defineRecipe({
  id: "r_chocolates",
  kind: "shaped",
  pattern: ["###", "#A#", " X "],
  key: { "#": vanillaItems.cocoa_beans, A: vanillaItems.sugar, X: vanillaItems.paper },
  result: { item: item_chocolates, count: 4 },
});
defineRecipe({
  id: "r_coal_by_nugget",
  kind: "shaped",
  pattern: ["###", "###", "###"],
  key: { "#": item_coal_nugget },
  result: vanillaItems.coal,
});
defineRecipe({
  id: "r_coal_nugget_by_ingot",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": vanillaItems.coal },
  result: { item: item_coal_nugget, count: 9 },
});
defineRecipe({
  id: "r_cobblestone_by_small_stone",
  kind: "shaped",
  pattern: ["##", "##"],
  key: { "#": item_small_stone },
  result: vanillaItems.cobblestone,
});
defineRecipe({
  id: "r_complete_bat_wing",
  kind: "shaped",
  pattern: ["XX", "XX"],
  key: { X: item_bat_wing },
  result: item_complete_bat_wing,
});
defineRecipe({
  id: "r_compress_flower_block_by_black",
  kind: "shaped",
  pattern: ["YX", "XY"],
  key: { Y: item_steel_nugget, X: block_black_flower_block },
  result: block_compress_flower_block,
});
defineRecipe({
  id: "r_compress_flower_block_by_blue",
  kind: "shaped",
  pattern: ["YX", "XY"],
  key: { Y: item_steel_nugget, X: block_blue_flower_block },
  result: block_compress_flower_block,
});
defineRecipe({
  id: "r_compress_flower_block_by_pink",
  kind: "shaped",
  pattern: ["YX", "XY"],
  key: { Y: item_steel_nugget, X: block_pink_flower_block },
  result: block_compress_flower_block,
});
defineRecipe({
  id: "r_compress_flower_block_by_red",
  kind: "shaped",
  pattern: ["YX", "XY"],
  key: { Y: item_steel_nugget, X: block_red_flower_block },
  result: block_compress_flower_block,
});
defineRecipe({
  id: "r_compress_flower_block_by_white",
  kind: "shaped",
  pattern: ["YX", "XY"],
  key: { Y: item_steel_nugget, X: block_white_flower_block },
  result: block_compress_flower_block,
});
defineRecipe({
  id: "r_compress_flower_block_by_yellow",
  kind: "shaped",
  pattern: ["YX", "XY"],
  key: { Y: item_steel_nugget, X: block_yellow_flower_block },
  result: block_compress_flower_block,
});
defineRecipe({
  id: "r_compressed_ice",
  kind: "shaped",
  pattern: ["XX", "XX"],
  key: { X: vanillaItems.ice },
  result: block_compressed_ice,
});
defineRecipe({
  id: "r_copper_battleaxe",
  kind: "shaped",
  pattern: ["XXX", " #X", " # "],
  key: { X: vanillaItems.copper_ingot, "#": item_iron_stick },
  result: item_copper_battleaxe,
});
defineRecipe({
  id: "r_copper_dagger",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: vanillaItems.copper_ingot, X: vanillaItems.stick },
  result: item_copper_dagger,
});
defineRecipe({
  id: "r_copper_dart",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: vanillaItems.copper_nugget, A: vanillaItems.copper_ingot },
  result: { item: item_copper_dart, count: 16 },
});
defineRecipe({
  id: "r_copper_sickle",
  kind: "shaped",
  pattern: ["  X", " #X", "# X"],
  key: { X: vanillaItems.copper_ingot, "#": item_iron_stick },
  result: item_copper_sickle,
});
defineRecipe({
  id: "r_coral_axe",
  kind: "shaped",
  pattern: ["XX", "X#", " #"],
  key: { X: item_coral_ingot, "#": item_sharp_coral },
  result: item_coral_axe,
});
defineRecipe({
  id: "r_coral_dart",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: vanillaItems.iron_nugget, A: item_coral_ingot },
  result: { item: item_coral_dart, count: 16 },
});
defineRecipe({
  id: "r_coral_pickaxe",
  kind: "shaped",
  pattern: ["XXX", " # ", " # "],
  key: { X: item_coral_ingot, "#": item_sharp_coral },
  result: item_coral_pickaxe,
});
defineRecipe({
  id: "r_coral_sword",
  kind: "shaped",
  pattern: ["X", "X", "#"],
  key: { X: item_sharp_coral, "#": vanillaItems.stick },
  result: item_coral_sword,
});
defineRecipe({
  id: "r_crimson_lamp",
  kind: "shaped",
  pattern: ["XAX", "X#X", "XAX"],
  key: { X: vanillaItems.shroomlight, A: vanillaItems.nether_wart_block, "#": vanillaItems.crimson_fungus },
  result: { item: block_crimson_lamp, count: 3 },
});
defineRecipe({
  id: "r_crying_boots",
  kind: "shaped",
  pattern: [" X ", "A A", "C C"],
  key: { X: vanillaItems.amethyst_shard, A: vanillaItems.crying_obsidian, C: item_ender_bone },
  result: item_crying_boots,
});
defineRecipe({
  id: "r_crying_chestplate",
  kind: "shaped",
  pattern: ["C C", "AXA", "BAB"],
  key: {
    C: item_ender_bone,
    A: vanillaItems.crying_obsidian,
    X: vanillaItems.amethyst_shard,
    B: item_steel_ingot,
  },
  result: item_crying_chestplate,
});
defineRecipe({
  id: "r_crying_helmet",
  kind: "shaped",
  pattern: ["AXA", "BCB"],
  key: {
    A: vanillaItems.crying_obsidian,
    X: vanillaItems.amethyst_shard,
    B: item_steel_ingot,
    C: item_ender_bone,
  },
  result: item_crying_helmet,
});
defineRecipe({
  id: "r_crying_leggings",
  kind: "shaped",
  pattern: ["BXB", "A A", "C C"],
  key: {
    B: item_steel_ingot,
    X: vanillaItems.amethyst_shard,
    A: vanillaItems.crying_obsidian,
    C: item_ender_bone,
  },
  result: item_crying_leggings,
});
defineRecipe({
  id: "r_crystal_nucleus",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": item_magic_powder, X: vanillaItems.lapis_lazuli },
  result: { item: item_crystal_nucleus, count: 16 },
});
defineRecipe({
  id: "r_dark_debris",
  kind: "shaped",
  pattern: ["XXX", "XAX", "XXX"],
  key: { X: item_pollution_algae, A: item_star_debris },
  result: item_dark_debris,
});
defineRecipe({
  id: "r_dark_pearl",
  kind: "shaped",
  pattern: ["#A#", "AXA", "#A#"],
  key: { "#": item_pollution_algae, A: item_blue_gem_debris, X: vanillaItems.ender_pearl },
  result: { item: item_dark_pearl, count: 10 },
});
defineRecipe({
  id: "r_dark_stone",
  kind: "shaped",
  pattern: ["XXX", "XAX", "XXX"],
  key: { X: item_pollution_algae, A: item_stream_stone },
  result: { item: item_dark_stone, count: 10 },
});
defineRecipe({
  id: "r_destroy_staff",
  kind: "shaped",
  pattern: [" X ", "ABA", "C#C"],
  key: {
    X: vanillaItems.diamond_shovel,
    A: vanillaItems.obsidian,
    B: vanillaItems.diamond_pickaxe,
    C: vanillaItems.copper_block,
    "#": item_iron_stick,
  },
  result: item_destroy_staff,
});
defineRecipe({
  id: "r_diamond_apple",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.diamond, X: vanillaItems.apple },
  result: item_diamond_apple,
});
defineRecipe({
  id: "r_diamond_apple_enchanted",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.diamond_block, X: vanillaItems.apple },
  result: item_diamond_apple_enchanted,
});
defineRecipe({
  id: "r_diamond_by_nugget",
  kind: "shaped",
  pattern: ["###", "###", "###"],
  key: { "#": item_diamond_nugget },
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_diamond_crystal_nucleus",
  kind: "shaped",
  pattern: ["#A#", "AXA", "#A#"],
  key: { "#": item_magic_powder, A: item_crystal_nucleus, X: item_diamond_nugget },
  result: { item: item_diamond_crystal_nucleus, count: 6 },
});
defineRecipe({
  id: "r_diamond_dagger",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: vanillaItems.diamond, X: vanillaItems.stick },
  result: item_diamond_dagger,
});
defineRecipe({
  id: "r_diamond_dart",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: item_diamond_nugget, A: vanillaItems.diamond },
  result: { item: item_diamond_dart, count: 16 },
});
defineRecipe({
  id: "r_diamond_horse_armor",
  kind: "shaped",
  pattern: ["# #", "#A#", "# #"],
  key: { "#": vanillaItems.diamond, A: vanillaItems.leather },
  result: vanillaItems.diamond_horse_armor,
});
defineRecipe({
  id: "r_diamond_nugget_by_ingot",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": vanillaItems.diamond },
  result: { item: item_diamond_nugget, count: 9 },
});
defineRecipe({
  id: "r_diamond_ring",
  kind: "shaped",
  pattern: [" X ", "# #", " # "],
  key: { X: vanillaItems.diamond, "#": vanillaItems.iron_ingot },
  result: item_diamond_ring,
});
defineRecipe({
  id: "r_diamond_sickle",
  kind: "shaped",
  pattern: ["  A", " XA", "X A"],
  key: { A: vanillaItems.diamond, X: item_iron_stick },
  result: item_diamond_sickle,
});
defineRecipe({
  id: "r_diamond_staff",
  kind: "shaped",
  pattern: ["  X", " # ", "#  "],
  key: { X: item_stream_stone, "#": vanillaItems.diamond },
  result: item_diamond_staff,
});
defineRecipe({
  id: "r_dirt_boots",
  kind: "shaped",
  pattern: ["X X", "X X"],
  key: { X: vanillaItems.dirt },
  result: item_dirt_boots,
});
defineRecipe({
  id: "r_dirt_chestplate",
  kind: "shaped",
  pattern: ["X X", "XXX", "XXX"],
  key: { X: vanillaItems.dirt },
  result: item_dirt_chestplate,
});
defineRecipe({
  id: "r_dirt_helmet",
  kind: "shaped",
  pattern: ["XXX", "X X"],
  key: { X: vanillaItems.dirt },
  result: item_dirt_helmet,
});
defineRecipe({
  id: "r_dirt_leggings",
  kind: "shaped",
  pattern: ["XXX", "X X", "X X"],
  key: { X: vanillaItems.dirt },
  result: item_dirt_leggings,
});
defineRecipe({
  id: "r_elytra",
  kind: "shaped",
  pattern: ["CEC", "A#A", "XDX"],
  key: {
    C: item_ender_breath,
    E: item_ender_substance,
    A: item_complete_bat_wing,
    "#": item_hemp_rope,
    X: vanillaItems.phantom_membrane,
    D: item_ender_core,
  },
  result: vanillaItems.elytra,
});
defineRecipe({
  id: "r_emerald_apple",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.emerald, X: vanillaItems.apple },
  result: item_emerald_apple,
});
defineRecipe({
  id: "r_emerald_apple_enchanted",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.emerald_block, X: vanillaItems.apple },
  result: item_emerald_apple_enchanted,
});
defineRecipe({
  id: "r_emerald_axe",
  kind: "shaped",
  pattern: ["XX", "X#", " #"],
  key: { X: vanillaItems.emerald, "#": vanillaItems.stick },
  result: item_emerald_axe,
});
defineRecipe({
  id: "r_emerald_boots",
  kind: "shaped",
  pattern: ["X X", "X X"],
  key: { X: vanillaItems.emerald },
  result: item_emerald_boots,
});
defineRecipe({
  id: "r_emerald_by_nugget",
  kind: "shaped",
  pattern: ["###", "###", "###"],
  key: { "#": item_emerald_nugget },
  result: vanillaItems.emerald,
});
defineRecipe({
  id: "r_emerald_chestplate",
  kind: "shaped",
  pattern: ["X X", "XXX", "XXX"],
  key: { X: vanillaItems.emerald },
  result: item_emerald_chestplate,
});
defineRecipe({
  id: "r_emerald_dagger",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: vanillaItems.emerald, X: vanillaItems.stick },
  result: item_emerald_dagger,
});
defineRecipe({
  id: "r_emerald_dart",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: item_emerald_nugget, A: vanillaItems.emerald },
  result: { item: item_emerald_dart, count: 16 },
});
defineRecipe({
  id: "r_emerald_helmet",
  kind: "shaped",
  pattern: ["XXX", "X X"],
  key: { X: vanillaItems.emerald },
  result: item_emerald_helmet,
});
defineRecipe({
  id: "r_emerald_leggings",
  kind: "shaped",
  pattern: ["XXX", "X X", "X X"],
  key: { X: vanillaItems.emerald },
  result: item_emerald_leggings,
});
defineRecipe({
  id: "r_emerald_nugget_by_emerald",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": vanillaItems.emerald },
  result: { item: item_emerald_nugget, count: 9 },
});
defineRecipe({
  id: "r_emerald_pickaxe",
  kind: "shaped",
  pattern: ["XXX", " # ", " # "],
  key: { X: vanillaItems.emerald, "#": vanillaItems.stick },
  result: item_emerald_pickaxe,
});
defineRecipe({
  id: "r_emerald_ring",
  kind: "shaped",
  pattern: [" X ", "# #", " # "],
  key: { X: vanillaItems.emerald, "#": vanillaItems.iron_ingot },
  result: item_emerald_ring,
});
defineRecipe({
  id: "r_emerald_staff",
  kind: "shaped",
  pattern: ["  X", " # ", "#  "],
  key: { X: item_pure_ingot, "#": vanillaItems.emerald },
  result: item_emerald_staff,
});
defineRecipe({
  id: "r_emerald_sword",
  kind: "shaped",
  pattern: ["A", "A", "X"],
  key: { A: vanillaItems.emerald, X: vanillaItems.stick },
  result: item_emerald_sword,
});
defineRecipe({
  id: "r_empty_totem",
  kind: "shaped",
  pattern: [" # ", "AXA", " A "],
  key: { "#": vanillaItems.gold_ingot, A: vanillaItems.gold_nugget, X: vanillaItems.golden_apple },
  result: item_empty_totem,
});
defineRecipe({
  id: "r_empty_totem_by_totem",
  kind: "shaped",
  pattern: ["#", "X"],
  key: { "#": vanillaItems.iron_ingot, X: vanillaItems.totem_of_undying },
  result: item_empty_totem,
});
defineRecipe({
  id: "r_end_altar",
  kind: "shaped",
  pattern: ["XAX", "B#B", "###"],
  key: {
    X: item_ender_breath,
    A: item_ender_core,
    B: vanillaItems.end_stone_bricks,
    "#": vanillaItems.end_stone,
  },
  result: block_end_altar,
});
defineRecipe({
  id: "r_ender_breath",
  kind: "shaped",
  pattern: ["X", "#"],
  key: { X: item_ender_powder, "#": vanillaItems.dragon_breath },
  result: item_ender_breath,
});
defineRecipe({
  id: "r_ender_core",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": item_ender_stone, X: vanillaItems.ender_eye },
  result: item_ender_core,
});
defineRecipe({
  id: "r_ender_crystal_nucleus",
  kind: "shaped",
  pattern: ["#A#", "AXA", "#A#"],
  key: { "#": item_ender_powder, A: item_diamond_crystal_nucleus, X: item_ender_core },
  result: { item: item_ender_crystal_nucleus, count: 6 },
});
defineRecipe({
  id: "r_ender_egg",
  kind: "shaped",
  pattern: ["XAX", "A#A", "XAX"],
  key: { X: item_ender_substance, A: item_ender_breath, "#": item_spurt_egg },
  result: item_ender_egg,
});
defineRecipe({
  id: "r_ender_ring",
  kind: "shaped",
  pattern: ["AXA", "#C#", "A#A"],
  key: { A: item_ender_powder, X: item_ender_core, "#": item_ender_bone, C: item_ender_breath },
  result: item_ender_ring,
});
defineRecipe({
  id: "r_ender_stone",
  kind: "shaped",
  pattern: ["###", "###", "###"],
  key: { "#": item_ender_powder },
  result: item_ender_stone,
});
defineRecipe({
  id: "r_energy_ray_staff",
  kind: "shaped",
  pattern: [" BX", " AB", "#  "],
  key: {
    B: vanillaItems.copper_ingot,
    X: vanillaItems.copper_block,
    A: item_wooden_staff,
    "#": vanillaItems.stick,
  },
  result: item_energy_ray_staff,
});
defineRecipe({
  id: "r_enriched_uranium",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: item_high_concentration_uranium },
  result: item_enriched_uranium,
});
defineRecipe({
  id: "r_entity_soul",
  kind: "shaped",
  pattern: [" X ", "X#X", " X "],
  key: { X: item_soul, "#": item_ice_heart },
  result: { item: item_entity_soul, count: 10 },
});
defineRecipe({
  id: "r_everlasting_winter_boots",
  kind: "shaped",
  pattern: ["BAB", "X X"],
  key: { B: item_everlasting_winter_stick, A: item_frozen_boots, X: item_everlasting_winter_ingot },
  result: item_everlasting_winter_boots,
});
defineRecipe({
  id: "r_everlasting_winter_chestplate",
  kind: "shaped",
  pattern: [" X ", "XAX", "BBB"],
  key: { X: item_everlasting_winter_ingot, A: item_frozen_chestplate, B: item_everlasting_winter_stick },
  result: item_everlasting_winter_chestplate,
});
defineRecipe({
  id: "r_everlasting_winter_dagger",
  kind: "shaped",
  pattern: ["X", "A", "B"],
  key: { X: item_everlasting_winter_ingot, A: item_diamond_dagger, B: item_everlasting_winter_stick },
  result: item_everlasting_winter_dagger,
});
defineRecipe({
  id: "r_everlasting_winter_dart",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: vanillaItems.iron_nugget, A: item_everlasting_winter_ingot },
  result: { item: item_everlasting_winter_dart, count: 16 },
});
defineRecipe({
  id: "r_everlasting_winter_flintlock",
  kind: "shaped",
  pattern: [" CX", "XAX", "B  "],
  key: { C: item_ice_heart, X: item_everlasting_winter_ingot, A: item_flintlock_pro, B: item_ice_rod },
  result: item_everlasting_winter_flintlock,
});
defineRecipe({
  id: "r_everlasting_winter_helmet",
  kind: "shaped",
  pattern: ["BXB", "XAX"],
  key: { B: item_everlasting_winter_stick, X: item_everlasting_winter_ingot, A: item_frozen_helmet },
  result: item_everlasting_winter_helmet,
});
defineRecipe({
  id: "r_everlasting_winter_leggings",
  kind: "shaped",
  pattern: [" X ", "BAB", "X X"],
  key: { X: item_everlasting_winter_ingot, B: item_everlasting_winter_stick, A: item_frozen_leggings },
  result: item_everlasting_winter_leggings,
});
defineRecipe({
  id: "r_everlasting_winter_sickle",
  kind: "shaped",
  pattern: [" XX", " AX", "B X"],
  key: { X: item_everlasting_winter_ingot, A: item_diamond_sickle, B: item_everlasting_winter_stick },
  result: item_everlasting_winter_sickle,
});
defineRecipe({
  id: "r_everlasting_winter_staff",
  kind: "shaped",
  pattern: ["XXX", "XAX", "XXX"],
  key: { X: item_everlasting_winter_ingot, A: item_frozen_ray_staff },
  result: item_everlasting_winter_staff,
});
defineRecipe({
  id: "r_everlasting_winter_sword",
  kind: "shaped",
  pattern: [" X ", "XAX", " B "],
  key: {
    X: item_everlasting_winter_ingot,
    A: vanillaItems.diamond_sword,
    B: item_everlasting_winter_stick,
  },
  result: item_everlasting_winter_sword,
});
defineRecipe({
  id: "r_experience_book_empty",
  kind: "shaped",
  pattern: ["XXX", "XAX", "XXX"],
  key: { X: vanillaItems.glass_pane, A: vanillaItems.book },
  result: item_experience_book_empty,
});
defineRecipe({
  id: "r_experience_book_pro_empty",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: vanillaItems.glass_pane, A: item_experience_book_empty },
  result: item_experience_book_pro_empty,
});
defineRecipe({
  id: "r_exploding_pellets",
  kind: "shaped",
  pattern: ["X", "A"],
  key: { X: vanillaItems.gunpowder, A: item_small_stone },
  result: { item: item_exploding_pellets, count: 3 },
});
defineRecipe({
  id: "r_final_crystal_nucleus",
  kind: "shaped",
  pattern: ["#A#", "AXA", "#A#"],
  key: { "#": item_ender_breath, A: item_ender_core, X: item_infinite_crystal_nucleus_3 },
  result: item_final_crystal_nucleus,
});
defineRecipe({
  id: "r_fire_charge_by_lava_essence",
  kind: "shaped",
  pattern: ["C", "B"],
  key: { C: vanillaItems.gunpowder, B: item_lava_essence },
  result: { item: vanillaItems.fire_charge, count: 3 },
});
defineRecipe({
  id: "r_fire_heart",
  kind: "shaped",
  pattern: ["B#B", "#X#", "C#C"],
  key: {
    B: vanillaItems.netherite_ingot,
    "#": vanillaItems.gold_ingot,
    X: item_health_stone,
    C: item_lava_ingot,
  },
  result: item_fire_heart,
});
defineRecipe({
  id: "r_fire_ring",
  kind: "shaped",
  pattern: ["CBC", "#X#", "ADA"],
  key: {
    C: item_lava_ingot,
    B: vanillaItems.netherite_ingot,
    "#": vanillaItems.gold_ingot,
    X: item_heart_ring,
    A: vanillaItems.magma_cream,
    D: vanillaItems.magma_block,
  },
  result: item_fire_ring,
});
defineRecipe({
  id: "r_fire_totem",
  kind: "shaped",
  pattern: ["B#B", "AXA", "C#C"],
  key: {
    B: vanillaItems.blaze_rod,
    "#": vanillaItems.gold_ingot,
    A: vanillaItems.wither_skeleton_skull,
    X: item_empty_totem,
    C: vanillaItems.magma_cream,
  },
  result: item_fire_totem,
});
defineRecipe({
  id: "r_flare_magic_book",
  kind: "shaped",
  pattern: ["XXX", " A "],
  key: { X: item_star_debris, A: vanillaItems.book },
  result: item_flare_magic_book,
});
defineRecipe({
  id: "r_flintlock",
  kind: "shaped",
  pattern: ["  X", " X ", "#A "],
  key: { X: vanillaItems.oak_log, "#": vanillaItems.flint_and_steel, A: vanillaItems.iron_ingot },
  result: item_flintlock,
});
defineRecipe({
  id: "r_flintlock_bullet",
  kind: "shaped",
  pattern: ["X", "#"],
  key: { X: vanillaItems.iron_ingot, "#": vanillaItems.gunpowder },
  result: { item: item_flintlock_bullet, count: 8 },
});
defineRecipe({
  id: "r_flintlock_pro",
  kind: "shaped",
  pattern: [" X ", "#BA", "## "],
  key: { X: vanillaItems.spyglass, "#": item_steel_ingot, B: item_flintlock, A: vanillaItems.oak_log },
  result: item_flintlock_pro,
});
defineRecipe({
  id: "r_flowing_block",
  kind: "shaped",
  pattern: ["OOO", "GGG", "OOO"],
  key: { O: vanillaItems.crying_obsidian, G: item_magic_powder },
  result: block_flowing_block,
});
defineRecipe({
  id: "r_fritillary_seeds",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": item_fritillary },
  result: { item: item_fritillary_seeds, count: 2 },
});
defineRecipe({
  id: "r_frozen_boots",
  kind: "shaped",
  pattern: ["XAX", "XBX"],
  key: { X: item_ice_brick, A: vanillaItems.golden_boots, B: item_ice_ingot },
  result: item_frozen_boots,
});
defineRecipe({
  id: "r_frozen_chestplate",
  kind: "shaped",
  pattern: ["X X", "XAX", "XBX"],
  key: { X: item_ice_brick, A: vanillaItems.golden_chestplate, B: item_ice_ingot },
  result: item_frozen_chestplate,
});
defineRecipe({
  id: "r_frozen_dart",
  kind: "shaped",
  pattern: ["XXX", "XAX", "XXX"],
  key: { X: item_iron_dart, A: item_ice_brick },
  result: { item: item_frozen_dart, count: 16 },
});
defineRecipe({
  id: "r_frozen_helmet",
  kind: "shaped",
  pattern: ["XBX", "XAX"],
  key: { X: item_ice_brick, B: item_ice_ingot, A: vanillaItems.golden_helmet },
  result: item_frozen_helmet,
});
defineRecipe({
  id: "r_frozen_leggings",
  kind: "shaped",
  pattern: ["XAX", "XBX", "X X"],
  key: { X: item_ice_brick, A: vanillaItems.golden_leggings, B: item_ice_ingot },
  result: item_frozen_leggings,
});
defineRecipe({
  id: "r_frozen_ray_staff",
  kind: "shaped",
  pattern: [" BX", " AB", "#  "],
  key: { B: item_ice_ingot, X: item_ice_heart, A: item_energy_ray_staff, "#": item_ice_rod },
  result: item_frozen_ray_staff,
});
defineRecipe({
  id: "r_frozen_staff",
  kind: "shaped",
  pattern: ["  X", " # ", "#  "],
  key: { X: vanillaItems.blue_ice, "#": item_ice_rod },
  result: item_frozen_staff,
});
defineRecipe({
  id: "r_fuse",
  kind: "shaped",
  pattern: ["XXX", "XAX", "XXX"],
  key: { X: item_hemp_rope, A: vanillaItems.gunpowder },
  result: { item: block_fuse, count: 4 },
});
defineRecipe({
  id: "r_gas_bomb",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: item_smoke_bomb, A: item_poison_gland },
  result: { item: item_gas_bomb, count: 4 },
});
defineRecipe({
  id: "r_ghost_dagger",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: item_ghost_ingot, X: item_ice_rod },
  result: item_ghost_dagger,
});
defineRecipe({
  id: "r_ghost_dirt_wall",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.oak_leaves, X: vanillaItems.dirt },
  result: item_ghost_dirt_wall,
});
defineRecipe({
  id: "r_ghost_flintlock",
  kind: "shaped",
  pattern: ["  C", "ABA", "X  "],
  key: { C: item_ice_heart, A: item_ghost_ingot, B: item_flintlock_pro, X: item_ice_rod },
  result: item_ghost_flintlock,
});
defineRecipe({
  id: "r_ghost_sickle",
  kind: "shaped",
  pattern: ["  A", " XA", "X A"],
  key: { A: item_ghost_ingot, X: item_ice_rod },
  result: item_ghost_sickle,
});
defineRecipe({
  id: "r_ghost_summoner",
  kind: "shaped",
  pattern: [" AB", " XA", "X  "],
  key: { A: item_ghost_ingot, B: item_ice_heart, X: item_ice_rod },
  result: item_ghost_summoner,
});
defineRecipe({
  id: "r_ghost_sword",
  kind: "shaped",
  pattern: ["A", "A", "X"],
  key: { A: item_ghost_ingot, X: item_ice_rod },
  result: item_ghost_sword,
});
defineRecipe({
  id: "r_giant_ivy",
  kind: "shaped",
  pattern: ["AXA", "BCB", "B#B"],
  key: {
    A: vanillaItems.glow_berries,
    X: item_pure_ingot,
    B: vanillaItems.vine,
    C: vanillaItems.emerald,
    "#": item_iron_stick,
  },
  result: item_giant_ivy,
});
defineRecipe({
  id: "r_glass_axe",
  kind: "shaped",
  pattern: ["XX", "X#", " #"],
  key: { X: item_glass_ingot, "#": vanillaItems.stick },
  result: item_glass_axe,
});
defineRecipe({
  id: "r_glass_pickaxe",
  kind: "shaped",
  pattern: ["XXX", " # ", " # "],
  key: { X: item_glass_ingot, "#": vanillaItems.stick },
  result: item_glass_pickaxe,
});
defineRecipe({
  id: "r_god_of_destroy",
  kind: "shaped",
  pattern: ["AXA", "ABA", "C#C"],
  key: {
    A: item_ender_core,
    X: vanillaItems.magma_cream,
    B: item_destroy_staff,
    C: vanillaItems.diamond_block,
    "#": vanillaItems.blaze_rod,
  },
  result: item_god_of_destroy,
});
defineRecipe({
  id: "r_god_of_sun",
  kind: "shaped",
  pattern: [" BX", " AB", "#  "],
  key: {
    B: item_lava_ingot,
    X: vanillaItems.magma_cream,
    A: vanillaItems.gold_block,
    "#": vanillaItems.blaze_rod,
  },
  result: item_god_of_sun,
});
defineRecipe({
  id: "r_gold_dagger",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: vanillaItems.gold_ingot, X: vanillaItems.stick },
  result: item_golden_dagger,
});
defineRecipe({
  id: "r_gold_dart",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: vanillaItems.gold_nugget, A: vanillaItems.gold_ingot },
  result: { item: item_gold_dart, count: 16 },
});
defineRecipe({
  id: "r_gold_horse_armor",
  kind: "shaped",
  pattern: ["# #", "#A#", "# #"],
  key: { "#": vanillaItems.gold_ingot, A: vanillaItems.leather },
  result: vanillaItems.golden_horse_armor,
});
defineRecipe({
  id: "r_gold_sickle",
  kind: "shaped",
  pattern: ["  A", " XA", "X A"],
  key: { A: vanillaItems.gold_ingot, X: item_iron_stick },
  result: item_gold_sickle,
});
defineRecipe({
  id: "r_golden_bookshelf",
  kind: "shaped",
  pattern: ["###", " X "],
  key: { "#": vanillaItems.book, X: block_golden_bookshelf_frame },
  result: block_golden_bookshelf,
});
defineRecipe({
  id: "r_golden_bookshelf_frame",
  kind: "shaped",
  pattern: ["XAX", "X#X", "XAX"],
  key: { X: vanillaItems.crimson_planks, A: vanillaItems.red_dye, "#": vanillaItems.gold_ingot },
  result: { item: block_golden_bookshelf_frame, count: 6 },
});
defineRecipe({
  id: "r_golden_chain",
  kind: "shaped",
  pattern: ["XBX", "X#X", "XAX"],
  key: {
    X: vanillaItems.chain,
    B: vanillaItems.gold_nugget,
    "#": block_lace_block_black,
    A: vanillaItems.red_dye,
  },
  result: { item: block_golden_chain, count: 6 },
});
defineRecipe({
  id: "r_golden_fence",
  kind: "shaped",
  pattern: ["XAX", "X#X", "XAX"],
  key: { X: vanillaItems.nether_brick_fence, A: vanillaItems.red_dye, "#": vanillaItems.gold_nugget },
  result: { item: item_golden_fence, count: 6 },
});
defineRecipe({
  id: "r_golden_lamp",
  kind: "shaped",
  pattern: ["XAX", "X#X", "XAX"],
  key: { X: vanillaItems.glowstone, A: vanillaItems.red_dye, "#": vanillaItems.gold_nugget },
  result: { item: block_golden_lamp, count: 3 },
});
defineRecipe({
  id: "r_golden_staff",
  kind: "shaped",
  pattern: ["  X", " # ", "#  "],
  key: { X: item_sun_stone, "#": vanillaItems.gold_ingot },
  result: item_golden_staff,
});
defineRecipe({
  id: "r_growth",
  kind: "shaped",
  pattern: ["AXA", "AXA", "B#B"],
  key: { A: vanillaItems.glow_berries, X: item_pure_ingot, B: vanillaItems.vine, "#": item_iron_stick },
  result: item_growth,
});
defineRecipe({
  id: "r_hard_lollipop",
  kind: "shaped",
  pattern: ["#", "X"],
  key: { "#": vanillaItems.obsidian, X: item_lollipop },
  result: item_hard_lollipop,
});
defineRecipe({
  id: "r_health_stone",
  kind: "shaped",
  pattern: ["#X"],
  key: { "#": item_health_nugget, X: item_small_stone },
  result: item_health_stone,
});
defineRecipe({
  id: "r_heart_egg",
  kind: "shaped",
  pattern: ["XXX", "X#X", "XXX"],
  key: { X: vanillaItems.egg, "#": item_health_stone },
  result: item_heart_egg,
});
defineRecipe({
  id: "r_heart_ring",
  kind: "shaped",
  pattern: [" A ", "#X#", " # "],
  key: { A: item_health_stone, "#": item_health_nugget, X: item_gold_ring },
  result: item_heart_ring,
});
defineRecipe({
  id: "r_herb_bag",
  kind: "shaped",
  pattern: [" A ", "BCD", "XXX"],
  key: {
    A: item_hemp_rope,
    B: item_bizarre_chilli,
    C: item_experience_flower_seeds,
    D: vanillaItems.nether_wart,
    X: vanillaItems.leather,
  },
  result: item_herb_bag,
});
defineRecipe({
  id: "r_hook_rope",
  kind: "shaped",
  pattern: [" #B", "XBB", "AX "],
  key: {
    "#": vanillaItems.iron_nugget,
    B: item_hemp_rope,
    X: item_magic_powder,
    A: vanillaItems.iron_ingot,
  },
  result: { item: item_hook_rope, count: 2 },
});
defineRecipe({
  id: "r_ice_brick_block",
  kind: "shaped",
  pattern: ["XX", "XX"],
  key: { X: item_ice_brick },
  result: block_ice_brick_block,
});
defineRecipe({
  id: "r_ice_ingot",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: item_ice_nugget },
  result: item_ice_ingot,
});
defineRecipe({
  id: "r_ice_mixed_brick",
  kind: "shaped",
  pattern: ["XA", "AX"],
  key: { X: block_ice_brick_block, A: block_snow_brick_block },
  result: { item: block_ice_mixed_brick, count: 4 },
});
defineRecipe({
  id: "r_ice_nugget",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": item_ice_ingot },
  result: { item: item_ice_nugget, count: 9 },
});
defineRecipe({
  id: "r_ice_sword",
  kind: "shaped",
  pattern: ["BXB", "BXB", "A#A"],
  key: { B: vanillaItems.snow, X: item_ice_ingot, A: vanillaItems.ice, "#": item_ice_rod },
  result: item_ice_sword,
});
defineRecipe({
  id: "r_infinite_crystal_nucleus_1",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": item_crystal_nucleus, X: vanillaItems.diamond },
  result: item_infinite_crystal_nucleus_1,
});
defineRecipe({
  id: "r_infinite_crystal_nucleus_2",
  kind: "shaped",
  pattern: ["#A#", "AXA", "#A#"],
  key: { "#": vanillaItems.diamond, A: vanillaItems.netherite_scrap, X: item_infinite_crystal_nucleus_1 },
  result: item_infinite_crystal_nucleus_2,
});
defineRecipe({
  id: "r_infinite_crystal_nucleus_3",
  kind: "shaped",
  pattern: ["#A#", "AXA", "#A#"],
  key: { "#": item_ghost_essence, A: item_ghost_ingot, X: item_infinite_crystal_nucleus_2 },
  result: item_infinite_crystal_nucleus_3,
});
defineRecipe({
  id: "r_iron_apple",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.iron_ingot, X: vanillaItems.apple },
  result: item_iron_apple,
});
defineRecipe({
  id: "r_iron_apple_enchanted",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.iron_block, X: vanillaItems.apple },
  result: item_iron_apple_enchanted,
});
defineRecipe({
  id: "r_iron_dagger",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: vanillaItems.iron_ingot, X: vanillaItems.stick },
  result: item_iron_dagger,
});
defineRecipe({
  id: "r_iron_dart",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: vanillaItems.iron_nugget, A: vanillaItems.iron_ingot },
  result: { item: item_iron_dart, count: 16 },
});
defineRecipe({
  id: "r_iron_horse_armor",
  kind: "shaped",
  pattern: ["# #", "#A#", "# #"],
  key: { "#": vanillaItems.iron_ingot, A: vanillaItems.leather },
  result: vanillaItems.iron_horse_armor,
});
defineRecipe({
  id: "r_iron_key",
  kind: "shaped",
  pattern: ["X", "X", "X"],
  key: { X: vanillaItems.iron_nugget },
  result: item_iron_key,
});
defineRecipe({
  id: "r_iron_sickle",
  kind: "shaped",
  pattern: ["  A", " XA", "X A"],
  key: { A: vanillaItems.iron_ingot, X: item_iron_stick },
  result: item_iron_sickle,
});
defineRecipe({
  id: "r_iron_staff",
  kind: "shaped",
  pattern: ["  X", " # ", "#  "],
  key: { X: vanillaItems.amethyst_shard, "#": item_iron_stick },
  result: item_iron_staff,
});
defineRecipe({
  id: "r_iron_stick",
  kind: "shaped",
  pattern: ["#", "#"],
  key: { "#": vanillaItems.iron_ingot },
  result: { item: item_iron_stick, count: 2 },
});
defineRecipe({
  id: "r_item_picker",
  kind: "shaped",
  pattern: ["XBX", "A#A", "XAX"],
  key: {
    X: item_ender_breath,
    B: vanillaItems.redstone_block,
    A: item_ender_core,
    "#": vanillaItems.smoker,
  },
  result: block_item_picker,
});
defineRecipe({
  id: "r_jellyfish_staff",
  kind: "shaped",
  pattern: ["  X", " # ", "#  "],
  key: { X: item_blue_jellyfish, "#": vanillaItems.lapis_lazuli },
  result: item_jellyfish_staff,
});
defineRecipe({
  id: "r_lace_block_black",
  kind: "shaped",
  pattern: ["XXX", "X#X", "XXX"],
  key: { X: vanillaItems.black_wool, "#": vanillaItems.cobweb },
  result: { item: block_lace_block_black, count: 16 },
});
defineRecipe({
  id: "r_lace_block_light_red",
  kind: "shaped",
  pattern: ["XXX", "X#X", "XXX"],
  key: { X: vanillaItems.red_wool, "#": vanillaItems.cobweb },
  result: { item: block_lace_block_light_red, count: 16 },
});
defineRecipe({
  id: "r_lampshade",
  kind: "shaped",
  pattern: [" X ", "X#X", " X "],
  key: { X: vanillaItems.iron_ingot, "#": vanillaItems.red_dye },
  result: { item: block_lampshade, count: 4 },
});
defineRecipe({
  id: "r_lapis_by_nugget",
  kind: "shaped",
  pattern: ["###", "###", "###"],
  key: { "#": item_lapis_nugget },
  result: vanillaItems.lapis_lazuli,
});
defineRecipe({
  id: "r_lapis_dagger",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: vanillaItems.lapis_lazuli, X: vanillaItems.stick },
  result: item_lapis_dagger,
});
defineRecipe({
  id: "r_lapis_magic_book",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": item_magic_powder, X: item_unknow_book },
  result: item_lapis_magic_book,
});
defineRecipe({
  id: "r_lapis_nugget_by_lapis",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": vanillaItems.lapis_lazuli },
  result: { item: item_lapis_nugget, count: 9 },
});
defineRecipe({
  id: "r_lapis_staff",
  kind: "shaped",
  pattern: ["  X", " # ", "#  "],
  key: { X: vanillaItems.lapis_block, "#": vanillaItems.lapis_lazuli },
  result: item_lapis_staff,
});
defineRecipe({
  id: "r_lapis_sword",
  kind: "shaped",
  pattern: ["A", "A", "X"],
  key: { A: vanillaItems.lapis_lazuli, X: vanillaItems.stick },
  result: item_lapis_sword,
});
defineRecipe({
  id: "r_lava_boots",
  kind: "shaped",
  pattern: ["X X", "A A"],
  key: { X: vanillaItems.magma_block, A: item_lava_ingot },
  result: item_lava_boots,
});
defineRecipe({
  id: "r_lava_bullet_bag",
  kind: "shaped",
  pattern: ["CXC", "#B#", "DXD"],
  key: {
    C: vanillaItems.magma_block,
    X: vanillaItems.lava_bucket,
    "#": item_lava_ingot,
    B: item_hunter_bullet_bag,
    D: vanillaItems.blaze_rod,
  },
  result: item_lava_bullet_bag,
});
defineRecipe({
  id: "r_lava_chestplate",
  kind: "shaped",
  pattern: ["XAX", "AXA", "X X"],
  key: { X: vanillaItems.magma_block, A: item_lava_ingot },
  result: item_lava_chestplate,
});
defineRecipe({
  id: "r_lava_dart",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: item_lava_nugget, A: item_lava_ingot },
  result: { item: item_lava_dart, count: 16 },
});
defineRecipe({
  id: "r_lava_flintlock",
  kind: "shaped",
  pattern: ["CCA", "X#X", "BCA"],
  key: {
    C: vanillaItems.magma_cream,
    A: vanillaItems.lava_bucket,
    X: item_lava_ingot,
    "#": item_flintlock_pro,
    B: vanillaItems.magma_block,
  },
  result: item_lava_flintlock,
});
defineRecipe({
  id: "r_lava_helmet",
  kind: "shaped",
  pattern: ["XAX", "X X"],
  key: { X: vanillaItems.magma_block, A: item_lava_ingot },
  result: item_lava_helmet,
});
defineRecipe({
  id: "r_lava_ingot",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: item_lava_nugget },
  result: item_lava_ingot,
});
defineRecipe({
  id: "r_lava_ingot_by_block",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": block_solidified_lava_block },
  result: { item: item_lava_ingot, count: 9 },
});
defineRecipe({
  id: "r_lava_ingot_by_nugget",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: item_lava_nugget },
  result: item_lava_ingot,
});
defineRecipe({
  id: "r_lava_leggings",
  kind: "shaped",
  pattern: ["AXA", "X X", "X X"],
  key: { A: item_lava_ingot, X: vanillaItems.magma_block },
  result: item_lava_leggings,
});
defineRecipe({
  id: "r_lava_nugget",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": item_lava_ingot },
  result: { item: item_lava_nugget, count: 9 },
});
defineRecipe({
  id: "r_lava_sword",
  kind: "shaped",
  pattern: ["CXC", "BXB", "A#A"],
  key: {
    C: vanillaItems.magma_cream,
    X: item_lava_ingot,
    B: vanillaItems.magma_block,
    A: vanillaItems.lava_bucket,
    "#": item_iron_stick,
  },
  result: item_lava_sword,
});
defineRecipe({
  id: "r_leaves_dagger",
  kind: "shaped",
  pattern: ["BXB", "BAB", "BAB"],
  key: { B: vanillaItems.vine, X: vanillaItems.oak_log, A: item_eye_of_nature },
  result: item_leaves_dagger,
});
defineRecipe({
  id: "r_leaves_knife",
  kind: "shaped",
  pattern: ["X", "A"],
  key: { X: vanillaItems.oak_log, A: item_eye_of_nature },
  result: { item: item_leaves_knife, count: 16 },
});
defineRecipe({
  id: "r_levitation_cloud",
  kind: "shaped",
  pattern: ["X", "#"],
  key: { X: vanillaItems.shulker_shell, "#": vanillaItems.potion },
  result: { item: item_levitation_cloud, count: 3 },
});
defineRecipe({
  id: "r_levitation_dirt_wall",
  kind: "shaped",
  pattern: ["X", "#"],
  key: { X: item_ghost_dirt_wall, "#": item_levitation_cloud },
  result: item_levitation_dirt_wall,
});
defineRecipe({
  id: "r_light_obsidian",
  kind: "shaped",
  pattern: [" # ", "#X#", " # "],
  key: { "#": vanillaItems.obsidian, X: vanillaItems.slime_ball },
  result: { item: block_light_obsidian, count: 6 },
});
defineRecipe({
  id: "r_lightning_stone",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.lapis_lazuli, X: item_stream_stone },
  result: item_lightning_stone,
});
defineRecipe({
  id: "r_lightning_summoner",
  kind: "shaped",
  pattern: ["XAX", "X#X", "XXX"],
  key: { X: vanillaItems.redstone, A: item_lightning_stone, "#": vanillaItems.iron_block },
  result: block_lightning_summoner,
});
defineRecipe({
  id: "r_lollipop",
  kind: "shaped",
  pattern: ["X", "#", "#"],
  key: { X: block_candy_block, "#": vanillaItems.stick },
  result: item_lollipop,
});
defineRecipe({
  id: "r_long_bread",
  kind: "shaped",
  pattern: ["  X", " X ", "X  "],
  key: { X: vanillaItems.bread },
  result: item_long_bread,
});
defineRecipe({
  id: "r_magic_article",
  kind: "shaped",
  pattern: ["X", "#"],
  key: { X: item_magic_powder, "#": vanillaItems.iron_nugget },
  result: { item: item_magic_article, count: 2 },
});
defineRecipe({
  id: "r_magic_letter_box",
  kind: "shaped",
  pattern: ["BBB", "XCX", "BDB"],
  key: {
    B: vanillaItems.oak_planks,
    X: vanillaItems.oak_log,
    C: item_magic_powder,
    D: vanillaItems.lapis_block,
  },
  result: block_magic_letter_box,
});
defineRecipe({
  id: "r_magic_mask_bag",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.white_wool, X: vanillaItems.echo_shard },
  result: item_magic_mask_bag,
});
defineRecipe({
  id: "r_magic_powder_by_blue_gem_debris",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.lapis_lazuli, X: item_blue_gem_debris },
  result: { item: item_magic_powder, count: 32 },
});
defineRecipe({
  id: "r_magic_powder_by_red_gem_debris",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.lapis_lazuli, X: item_red_gem_debris },
  result: { item: item_magic_powder, count: 64 },
});
defineRecipe({
  id: "r_magic_surge_core",
  kind: "shaped",
  pattern: ["X#X", "#A#", "X#X"],
  key: { X: item_magic_powder, "#": item_stream_stone, A: vanillaItems.conduit },
  result: item_magic_surge_core,
});
defineRecipe({
  id: "r_magma_cream_by_lava_essence",
  kind: "shaped",
  pattern: ["C", "B"],
  key: { C: item_lava_nugget, B: item_lava_essence },
  result: { item: vanillaItems.fire_charge, count: 4 },
});
defineRecipe({
  id: "r_melon_piece",
  kind: "shaped",
  pattern: ["###"],
  key: { "#": vanillaItems.melon_slice },
  result: { item: item_melon_piece, count: 6 },
});
defineRecipe({
  id: "r_mine",
  kind: "shaped",
  pattern: ["#", "X"],
  key: { "#": vanillaItems.tnt, X: vanillaItems.coarse_dirt },
  result: block_mine,
});
defineRecipe({
  id: "r_minecart_by_copper",
  kind: "shaped",
  pattern: ["# #", "###"],
  key: { "#": vanillaItems.copper_ingot },
  result: vanillaItems.minecart,
});
defineRecipe({
  id: "r_minecart_by_steel",
  kind: "shaped",
  pattern: ["# #", "###"],
  key: { "#": item_steel_ingot },
  result: vanillaItems.minecart,
});
defineRecipe({
  id: "r_mining_machine",
  kind: "shaped",
  pattern: ["XBX", "A#A", "XAX"],
  key: {
    X: vanillaItems.ender_pearl,
    B: vanillaItems.tnt,
    A: vanillaItems.redstone_block,
    "#": vanillaItems.smoker,
  },
  result: block_mining_machine,
});
defineRecipe({
  id: "r_muddy_ball",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": vanillaItems.mud },
  result: { item: item_muddy_ball, count: 3 },
});
defineRecipe({
  id: "r_mysterious_key",
  kind: "shaped",
  pattern: [" #", "#A"],
  key: { "#": item_mysterious_key_debris, A: item_iron_key },
  result: item_mysterious_key,
});
defineRecipe({
  id: "r_natural_spear",
  kind: "shaped",
  pattern: ["BAX", "AXA", "#AB"],
  key: { B: item_eye_of_nature, A: vanillaItems.vine, X: vanillaItems.oak_log, "#": vanillaItems.emerald },
  result: item_natural_spear,
});
defineRecipe({
  id: "r_nature_essence",
  kind: "shaped",
  pattern: ["  #", " # ", "X  "],
  key: { "#": vanillaItems.oak_leaves, X: vanillaItems.iron_ingot },
  result: { item: item_nature_essence, count: 5 },
});
defineRecipe({
  id: "r_netherite_dagger",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: vanillaItems.netherite_ingot, X: vanillaItems.stick },
  result: item_netherite_dagger,
});
defineRecipe({
  id: "r_netherite_dart",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: vanillaItems.gold_nugget, A: vanillaItems.netherite_ingot },
  result: { item: item_netherite_dart, count: 16 },
});
defineRecipe({
  id: "r_netherite_sickle",
  kind: "shaped",
  pattern: ["  A", " XA", "X A"],
  key: { A: vanillaItems.netherite_ingot, X: item_iron_stick },
  result: item_netherite_sickle,
});
defineRecipe({
  id: "r_night_sword",
  kind: "shaped",
  pattern: ["XXX", "BAB", "CDE"],
  key: {
    X: item_dark_debris,
    B: item_complete_bat_wing,
    A: item_star_sword,
    C: item_leaves_dagger,
    D: item_bat_staff,
    E: item_illager_sword,
  },
  result: item_night_sword,
});
defineRecipe({
  id: "r_nightmare",
  kind: "shaped",
  pattern: ["XXX", "BAB", "CDE"],
  key: {
    X: item_dark_debris,
    B: item_complete_bat_wing,
    A: item_god_of_sun,
    C: item_diamond_staff,
    D: item_everlasting_winter_staff,
    E: item_wave_magic_book,
  },
  result: item_nightmare,
});
defineRecipe({
  id: "r_nuke_block",
  kind: "shaped",
  pattern: ["#A#", "AXA", "#A#"],
  key: { "#": block_uranium_block, A: vanillaItems.tnt, X: item_enriched_uranium },
  result: block_nuke_block,
});
defineRecipe({
  id: "r_ocean_totem",
  kind: "shaped",
  pattern: ["B#B", "AXA", "C#C"],
  key: {
    B: vanillaItems.nautilus_shell,
    "#": vanillaItems.diamond,
    A: vanillaItems.heart_of_the_sea,
    X: item_empty_totem,
    C: vanillaItems.sponge,
  },
  result: item_ocean_totem,
});
defineRecipe({
  id: "r_paraffin_bucket",
  kind: "shaped",
  pattern: ["###", " X "],
  key: { "#": vanillaItems.coal, X: vanillaItems.bucket },
  result: item_paraffin_bucket,
});
defineRecipe({
  id: "r_patterned_vase_red",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.brick, X: vanillaItems.red_dye },
  result: item_patterned_vase_red,
});
defineRecipe({
  id: "r_pink_flower_block2",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.allium },
  result: block_pink_flower_block,
});
defineRecipe({
  id: "r_pink_flower_block7",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.pink_tulip },
  result: block_pink_flower_block,
});
defineRecipe({
  id: "r_pink_flower_block_d1",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.lilac },
  result: block_pink_flower_block,
});
defineRecipe({
  id: "r_pink_flower_block_d5",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.peony },
  result: block_pink_flower_block,
});
defineRecipe({
  id: "r_poison_bag",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: item_poison_gland, X: vanillaItems.leather },
  result: { item: item_poison_bag, count: 2 },
});
defineRecipe({
  id: "r_potato_rice",
  kind: "shaped",
  pattern: ["X", "#"],
  key: { X: vanillaItems.baked_potato, "#": item_a_bowl_of_rice },
  result: item_potato_rice,
});
defineRecipe({
  id: "r_pulse_stone",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.redstone, X: item_stream_stone },
  result: item_pulse_stone,
});
defineRecipe({
  id: "r_pure_ingot",
  kind: "shaped",
  pattern: ["X", "#"],
  key: { X: item_flower_essence, "#": vanillaItems.iron_ingot },
  result: item_pure_ingot,
});
defineRecipe({
  id: "r_radiate_crystal",
  kind: "shaped",
  pattern: ["GGG", "GEG", "GTG"],
  key: { G: vanillaItems.glass, E: item_high_concentration_uranium, T: vanillaItems.ghast_tear },
  result: item_radiate_crystal,
});
defineRecipe({
  id: "r_radiate_dirt",
  kind: "shaped",
  pattern: ["#", "X"],
  key: { "#": item_uranium, X: vanillaItems.dirt },
  result: block_radiate_dirt,
});
defineRecipe({
  id: "r_radiate_spreader",
  kind: "shaped",
  pattern: ["X", "A", "B"],
  key: { X: item_high_concentration_uranium, A: vanillaItems.nether_star, B: item_energy_ray_staff },
  result: item_radiate_spreader,
});
defineRecipe({
  id: "r_radiate_stone",
  kind: "shaped",
  pattern: ["#", "X"],
  key: { "#": item_uranium, X: vanillaItems.stone },
  result: block_radiate_stone,
});
defineRecipe({
  id: "r_radiate_stonebrick",
  kind: "shaped",
  pattern: ["#", "X"],
  key: { "#": item_uranium, X: vanillaItems.stone_bricks },
  result: block_radiate_stonebrick,
});
defineRecipe({
  id: "r_radiate_sword",
  kind: "shaped",
  pattern: ["X", "A", "B"],
  key: { X: item_high_concentration_uranium, A: vanillaItems.nether_star, B: vanillaItems.diamond_sword },
  result: item_radiate_sword,
});
defineRecipe({
  id: "r_raining_summoner",
  kind: "shaped",
  pattern: ["XAX", "X#X", "XXX"],
  key: { X: vanillaItems.redstone, A: item_stream_stone, "#": vanillaItems.iron_block },
  result: block_raining_summoner,
});
defineRecipe({
  id: "r_red_flower_block",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.poppy },
  result: block_red_flower_block,
});
defineRecipe({
  id: "r_red_flower_block4",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.red_tulip },
  result: block_red_flower_block,
});
defineRecipe({
  id: "r_red_flower_block_d4",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.rose_bush },
  result: block_red_flower_block,
});
defineRecipe({
  id: "r_red_gem",
  kind: "shaped",
  pattern: ["XX", "XX"],
  key: { X: item_red_gem_debris },
  result: item_red_gem,
});
defineRecipe({
  id: "r_red_patterned_stonebrick",
  kind: "shaped",
  pattern: ["XAX", "X#X", "XAX"],
  key: { X: block_red_stonebrick, A: vanillaItems.red_dye, "#": vanillaItems.gold_nugget },
  result: { item: block_red_patterned_stonebrick, count: 6 },
});
defineRecipe({
  id: "r_red_stonebrick",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.bricks, X: vanillaItems.red_dye },
  result: { item: block_red_stonebrick, count: 8 },
});
defineRecipe({
  id: "r_redstone_apple",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.redstone, X: vanillaItems.apple },
  result: item_redstone_apple,
});
defineRecipe({
  id: "r_redstone_apple_enchanted",
  kind: "shaped",
  pattern: ["###", "#X#", "###"],
  key: { "#": vanillaItems.redstone_block, X: vanillaItems.apple },
  result: item_redstone_apple_enchanted,
});
defineRecipe({ id: "r_rice", kind: "shaped", pattern: ["#"], key: { "#": item_rice_seeds }, result: item_rice });
defineRecipe({
  id: "r_rice_wine",
  kind: "shaped",
  pattern: ["X", "#"],
  key: { X: item_rice, "#": item_wine_glass },
  result: item_rice_wine,
});
defineRecipe({
  id: "r_rotten_flesh_block",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.rotten_flesh },
  result: block_rotten_flesh_block,
});
defineRecipe({
  id: "r_rotten_flesh_by_block",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": block_rotten_flesh_block },
  result: { item: vanillaItems.rotten_flesh, count: 9 },
});
defineRecipe({
  id: "r_rough_steel",
  kind: "shaped",
  pattern: ["X#", "#X"],
  key: { X: vanillaItems.iron_ingot, "#": vanillaItems.coal },
  result: item_rough_steel,
});
defineRecipe({
  id: "r_rupert_boots",
  kind: "shaped",
  pattern: [" A ", "#X#"],
  key: { A: item_soul_blaze_rod, "#": vanillaItems.ghast_tear, X: vanillaItems.iron_boots },
  result: item_rupert_boots,
});
defineRecipe({
  id: "r_rupert_chestplate",
  kind: "shaped",
  pattern: [" A ", "#X#"],
  key: { A: item_soul_blaze_rod, "#": vanillaItems.ghast_tear, X: vanillaItems.iron_chestplate },
  result: item_rupert_chestplate,
});
defineRecipe({
  id: "r_rupert_helmet",
  kind: "shaped",
  pattern: [" A ", "#X#"],
  key: { A: item_soul_blaze_rod, "#": vanillaItems.ghast_tear, X: vanillaItems.iron_helmet },
  result: item_rupert_helmet,
});
defineRecipe({
  id: "r_rupert_leggings",
  kind: "shaped",
  pattern: [" A ", "#X#"],
  key: { A: item_soul_blaze_rod, "#": vanillaItems.ghast_tear, X: vanillaItems.iron_leggings },
  result: item_rupert_leggings,
});
defineRecipe({
  id: "r_saddle",
  kind: "shaped",
  pattern: ["###", "XAX"],
  key: { "#": vanillaItems.leather, X: vanillaItems.iron_ingot, A: item_hemp_rope },
  result: vanillaItems.saddle,
});
defineRecipe({
  id: "r_scale_sword_by_diamond_sword",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: block_scale_block, A: vanillaItems.diamond_sword },
  result: item_scale_sword,
});
defineRecipe({
  id: "r_scale_sword_by_vortex",
  kind: "shaped",
  pattern: ["X", "A"],
  key: { X: block_scale_block, A: item_vortex },
  result: item_scale_sword,
});
defineRecipe({
  id: "r_scarecrow",
  kind: "shaped",
  pattern: ["BBX", "BAB", "#BB"],
  key: { B: item_soul, X: vanillaItems.carved_pumpkin, A: vanillaItems.hay_block, "#": vanillaItems.oak_log },
  result: item_scarecrow,
});
defineRecipe({
  id: "r_shadow_crystal",
  kind: "shaped",
  pattern: ["GGG", "GEG", "GTG"],
  key: { G: vanillaItems.glass, E: item_ender_core, T: item_ender_breath },
  result: item_shadow_crystal,
});
defineRecipe({
  id: "r_shadow_feather",
  kind: "shaped",
  pattern: ["GTG", "TET", "GTG"],
  key: { G: item_ender_powder, T: item_ender_breath, E: vanillaItems.feather },
  result: item_shadow_feather,
});
defineRecipe({
  id: "r_sharp_coral",
  kind: "shaped",
  pattern: ["#", "#", "#"],
  key: { "#": item_coral_ingot },
  result: item_sharp_coral,
});
defineRecipe({
  id: "r_short_flintlock",
  kind: "shaped",
  pattern: [" X", "#A"],
  key: { X: vanillaItems.oak_log, "#": vanillaItems.flint_and_steel, A: vanillaItems.iron_ingot },
  result: item_short_flintlock,
});
defineRecipe({
  id: "r_shulker_helmet",
  kind: "shaped",
  pattern: ["XXX", "A A"],
  key: { X: vanillaItems.shulker_shell, A: item_hemp_rope },
  result: item_shulker_helmet,
});
defineRecipe({
  id: "r_shulker_shell",
  kind: "shaped",
  pattern: ["XX", "XX"],
  key: { X: item_ender_substance },
  result: vanillaItems.shulker_shell,
});
defineRecipe({
  id: "r_simple_car",
  kind: "shaped",
  pattern: ["#X#", " A "],
  key: { "#": item_steel_ingot, X: vanillaItems.minecart, A: vanillaItems.flint_and_steel },
  result: item_simple_car,
});
defineRecipe({
  id: "r_simple_glider",
  kind: "shaped",
  pattern: ["#X#", " A "],
  key: { "#": item_steel_ingot, X: item_simple_car, A: vanillaItems.flint_and_steel },
  result: item_simple_glider,
});
defineRecipe({
  id: "r_skull1",
  kind: "shaped",
  pattern: [" X ", "X#X", " X "],
  key: { X: vanillaItems.coal, "#": item_wither_substance },
  result: vanillaItems.wither_skeleton_skull,
});
defineRecipe({
  id: "r_slime_axe",
  kind: "shaped",
  pattern: ["XX", "X#", " #"],
  key: { X: vanillaItems.slime_ball, "#": vanillaItems.stick },
  result: item_slime_axe,
});
defineRecipe({
  id: "r_slime_pickaxe",
  kind: "shaped",
  pattern: ["XXX", " # ", " # "],
  key: { X: vanillaItems.slime_ball, "#": vanillaItems.stick },
  result: item_slime_pickaxe,
});
defineRecipe({
  id: "r_small_stone_block",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": vanillaItems.cobblestone },
  result: { item: item_small_stone_block, count: 2 },
});
defineRecipe({
  id: "r_smoke_bomb",
  kind: "shaped",
  pattern: ["BCA", "#XC", "B#B"],
  key: {
    B: vanillaItems.gravel,
    C: vanillaItems.coarse_dirt,
    A: item_hemp_rope,
    "#": vanillaItems.dirt,
    X: vanillaItems.gunpowder,
  },
  result: { item: item_smoke_bomb, count: 4 },
});
defineRecipe({
  id: "r_snow_brick_block",
  kind: "shaped",
  pattern: ["XX", "XX"],
  key: { X: vanillaItems.snow },
  result: block_snow_brick_block,
});
defineRecipe({
  id: "r_solidified_lava_block",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: item_lava_ingot },
  result: block_solidified_lava_block,
});
defineRecipe({
  id: "r_soul_staff",
  kind: "shaped",
  pattern: ["  X", " # ", "#  "],
  key: { X: item_soul, "#": item_ice_rod },
  result: item_soul_staff,
});
defineRecipe({
  id: "r_spider_staff",
  kind: "shaped",
  pattern: ["ABE", "ACB", "CAA"],
  key: { A: vanillaItems.string, B: item_poison_gland, E: vanillaItems.spider_eye, C: vanillaItems.stick },
  result: item_spider_staff,
});
defineRecipe({
  id: "r_star_flintlock",
  kind: "shaped",
  pattern: [" XB", "XAX", "BX "],
  key: { X: item_star_debris, B: item_lava_ingot, A: item_lava_flintlock },
  result: item_star_flintlock,
});
defineRecipe({
  id: "r_star_sword",
  kind: "shaped",
  pattern: ["BXB", "XAX", "CXC"],
  key: { B: item_lava_ingot, X: item_star_debris, A: item_lava_sword, C: vanillaItems.blaze_rod },
  result: item_star_sword,
});
defineRecipe({
  id: "r_steel_battleaxe",
  kind: "shaped",
  pattern: ["BB", "AB", "X "],
  key: { B: item_steel_ingot, A: vanillaItems.iron_axe, X: item_iron_stick },
  result: item_steel_battleaxe,
});
defineRecipe({
  id: "r_steel_block",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: item_steel_ingot },
  result: block_steel_block,
});
defineRecipe({
  id: "r_steel_boots",
  kind: "shaped",
  pattern: ["X X", "X X"],
  key: { X: item_steel_ingot },
  result: item_steel_boots,
});
defineRecipe({
  id: "r_steel_by_block",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": block_steel_block },
  result: { item: item_steel_ingot, count: 9 },
});
defineRecipe({
  id: "r_steel_chestplate",
  kind: "shaped",
  pattern: ["X X", "XXX", "XXX"],
  key: { X: item_steel_ingot },
  result: item_steel_chestplate,
});
defineRecipe({
  id: "r_steel_dagger",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: item_steel_ingot, X: vanillaItems.stick },
  result: item_steel_dagger,
});
defineRecipe({
  id: "r_steel_dart",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: item_steel_nugget, A: item_steel_ingot },
  result: { item: item_steel_dart, count: 16 },
});
defineRecipe({
  id: "r_steel_helmet",
  kind: "shaped",
  pattern: ["XXX", "X X"],
  key: { X: item_steel_ingot },
  result: item_steel_helmet,
});
defineRecipe({
  id: "r_steel_ingot_by_nugget",
  kind: "shaped",
  pattern: ["###", "###", "###"],
  key: { "#": item_steel_nugget },
  result: item_steel_ingot,
});
defineRecipe({
  id: "r_steel_leggings",
  kind: "shaped",
  pattern: ["XXX", "X X", "X X"],
  key: { X: item_steel_ingot },
  result: item_steel_leggings,
});
defineRecipe({
  id: "r_steel_nugget_by_steel_ingot",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": item_steel_ingot },
  result: { item: item_steel_nugget, count: 9 },
});
defineRecipe({
  id: "r_steel_sickle",
  kind: "shaped",
  pattern: ["  A", " XA", "X A"],
  key: { A: item_steel_ingot, X: item_iron_stick },
  result: item_steel_sickle,
});
defineRecipe({
  id: "r_steel_sword",
  kind: "shaped",
  pattern: ["A", "A", "X"],
  key: { A: item_steel_ingot, X: item_iron_stick },
  result: item_steel_sword,
});
defineRecipe({
  id: "r_stone_boots",
  kind: "shaped",
  pattern: ["X X", "X X"],
  key: { X: vanillaItems.stone },
  result: item_stone_boots,
});
defineRecipe({
  id: "r_stone_chestplate",
  kind: "shaped",
  pattern: ["X X", "XXX", "XXX"],
  key: { X: vanillaItems.stone },
  result: item_stone_chestplate,
});
defineRecipe({
  id: "r_stone_dagger",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: vanillaItems.cobblestone, X: vanillaItems.stick },
  result: item_stone_dagger,
});
defineRecipe({
  id: "r_stone_dart_by_cobblestone",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: item_small_stone, A: vanillaItems.cobblestone },
  result: { item: item_stone_dart, count: 16 },
});
defineRecipe({
  id: "r_stone_dart_by_stone",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: item_small_stone, A: vanillaItems.stone },
  result: { item: item_stone_dart, count: 16 },
});
defineRecipe({
  id: "r_stone_helmet",
  kind: "shaped",
  pattern: ["XXX", "X X"],
  key: { X: vanillaItems.stone },
  result: item_stone_helmet,
});
defineRecipe({
  id: "r_stone_leggings",
  kind: "shaped",
  pattern: ["XXX", "X X", "X X"],
  key: { X: vanillaItems.stone },
  result: item_stone_leggings,
});
defineRecipe({
  id: "r_straw_rope",
  kind: "shaped",
  pattern: ["X", "X"],
  key: { X: vanillaItems.short_grass },
  result: item_straw_rope,
});
defineRecipe({
  id: "r_stream_dart",
  kind: "shaped",
  pattern: ["XXX", "XAX", "XXX"],
  key: { X: item_iron_dart, A: item_stream_stone },
  result: { item: item_stream_dart, count: 16 },
});
defineRecipe({
  id: "r_summoner",
  kind: "shaped",
  pattern: ["###", "#A#", "###"],
  key: { "#": vanillaItems.dirt, A: vanillaItems.oak_log },
  result: block_summoner,
});
defineRecipe({
  id: "r_sunny_summoner",
  kind: "shaped",
  pattern: ["XAX", "X#X", "XXX"],
  key: { X: vanillaItems.redstone, A: item_sun_stone, "#": vanillaItems.iron_block },
  result: block_sunny_summoner,
});
defineRecipe({
  id: "r_sweet_berries_block",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.sweet_berries },
  result: block_sweet_berries_block,
});
defineRecipe({
  id: "r_sweet_berries_by_block",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": block_sweet_berries_block },
  result: { item: vanillaItems.sweet_berries, count: 9 },
});
defineRecipe({
  id: "r_tear_from_dream",
  kind: "shaped",
  pattern: [" A ", "CXC", " B "],
  key: { A: item_ghost_ingot, C: item_soul, X: vanillaItems.ghast_tear, B: item_ice_heart },
  result: item_tear_from_dream,
});
defineRecipe({
  id: "r_the_blade",
  kind: "shaped",
  pattern: ["A", "B", "X"],
  key: { A: item_steel_ingot, B: vanillaItems.iron_sword, X: item_iron_stick },
  result: item_the_blade,
});
defineRecipe({
  id: "r_the_imperial_sword",
  kind: "shaped",
  pattern: [" X ", "XAX", " B "],
  key: { X: item_everlasting_winter_ingot, A: item_sword_fish, B: item_everlasting_winter_stick },
  result: item_the_imperial_sword,
});
defineRecipe({
  id: "r_throwable_bomb",
  kind: "shaped",
  pattern: ["*#*", "???", "*#*"],
  key: { "*": vanillaItems.gunpowder, "#": vanillaItems.sand, "?": vanillaItems.paper },
  result: { item: item_throwable_bomb, count: 2 },
});
defineRecipe({
  id: "r_thunder_rapier",
  kind: "shaped",
  pattern: ["DD#", "B#D", "XBD"],
  key: {
    D: vanillaItems.copper_block,
    "#": item_lightning_stone,
    B: vanillaItems.lapis_lazuli,
    X: item_iron_stick,
  },
  result: item_thunder_rapier,
});
defineRecipe({
  id: "r_thunder_staff",
  kind: "shaped",
  pattern: ["BA#", " XA", "X B"],
  key: {
    B: vanillaItems.diamond,
    A: vanillaItems.lapis_block,
    "#": item_lightning_stone,
    X: item_iron_stick,
  },
  result: item_thunder_staff,
});
defineRecipe({ id: "r_tofu", kind: "shaped", pattern: ["XX"], key: { X: item_soybean }, result: item_tofu });
defineRecipe({
  id: "r_turtle_boots",
  kind: "shaped",
  pattern: ["X X", "X X"],
  key: { X: vanillaItems.turtle_scute },
  result: item_turtle_boots,
});
defineRecipe({
  id: "r_turtle_chestplate",
  kind: "shaped",
  pattern: ["X X", "XXX", "XXX"],
  key: { X: vanillaItems.turtle_scute },
  result: item_turtle_chestplate,
});
defineRecipe({
  id: "r_turtle_leggings",
  kind: "shaped",
  pattern: ["XXX", "X X", "X X"],
  key: { X: vanillaItems.turtle_scute },
  result: item_turtle_leggings,
});
defineRecipe({
  id: "r_turtle_sword",
  kind: "shaped",
  pattern: ["XXX", "XAX", "XXX"],
  key: { X: vanillaItems.turtle_scute, A: vanillaItems.diamond_sword },
  result: item_turtle_sword,
});
defineRecipe({
  id: "r_uranium_apple",
  kind: "shaped",
  pattern: ["###", "#X#", "#A#"],
  key: { "#": item_high_concentration_uranium, X: item_iron_apple, A: vanillaItems.wither_rose },
  result: item_uranium_apple,
});
defineRecipe({
  id: "r_uranium_block",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: item_uranium },
  result: block_uranium_block,
});
defineRecipe({
  id: "r_uranium_by_block",
  kind: "shaped",
  pattern: ["#"],
  key: { "#": block_uranium_block },
  result: { item: item_uranium, count: 9 },
});
defineRecipe({
  id: "r_vortex",
  kind: "shaped",
  pattern: ["A#A", "AXA", "AAA"],
  key: { A: item_pollution_algae, "#": vanillaItems.heart_of_the_sea, X: item_coral_sword },
  result: item_vortex,
});
defineRecipe({
  id: "r_white_flower_block10",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.lily_of_the_valley },
  result: block_white_flower_block,
});
defineRecipe({
  id: "r_white_flower_block3",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.azure_bluet },
  result: block_white_flower_block,
});
defineRecipe({
  id: "r_white_flower_block6",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.white_tulip },
  result: block_white_flower_block,
});
defineRecipe({
  id: "r_white_flower_block8",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.oxeye_daisy },
  result: block_white_flower_block,
});
defineRecipe({
  id: "r_wind_dagger",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: item_stream_stone, X: vanillaItems.stick },
  result: item_wind_dagger,
});
defineRecipe({
  id: "r_wind_of_shadow",
  kind: "shaped",
  pattern: ["BAB", "BAB", "BXB"],
  key: { B: item_ender_core, A: item_stream_stone, X: vanillaItems.stick },
  result: item_wind_of_shadow,
});
defineRecipe({
  id: "r_wine_glass",
  kind: "shaped",
  pattern: ["X X", " X ", "XXX"],
  key: { X: vanillaItems.glass },
  result: { item: item_wine_glass, count: 16 },
});
defineRecipe({
  id: "r_wither_substance",
  kind: "shaped",
  pattern: ["XXX", "X#X", "XXX"],
  key: { X: vanillaItems.soul_sand, "#": item_ender_substance },
  result: item_wither_substance,
});
defineRecipe({
  id: "r_wood_boots",
  kind: "shaped",
  pattern: ["X X", "A A"],
  key: { X: vanillaItems.oak_log, A: item_eye_of_nature },
  result: item_wood_boots,
});
defineRecipe({
  id: "r_wood_chestplate",
  kind: "shaped",
  pattern: ["X X", "XAX", "BAB"],
  key: { X: vanillaItems.oak_log, A: item_eye_of_nature, B: vanillaItems.vine },
  result: item_wood_chestplate,
});
defineRecipe({
  id: "r_wood_dart",
  kind: "shaped",
  pattern: [" X ", "XAX", " X "],
  key: { X: vanillaItems.oak_planks, A: vanillaItems.oak_log },
  result: { item: item_wood_dart, count: 16 },
});
defineRecipe({
  id: "r_wood_helmet",
  kind: "shaped",
  pattern: ["AXA", "B B"],
  key: { A: item_eye_of_nature, X: vanillaItems.oak_log, B: vanillaItems.vine },
  result: item_wood_helmet,
});
defineRecipe({
  id: "r_wood_leggings",
  kind: "shaped",
  pattern: ["XXX", "A A", "B B"],
  key: { X: vanillaItems.oak_log, A: item_eye_of_nature, B: vanillaItems.vine },
  result: item_wood_leggings,
});
defineRecipe({
  id: "r_wooden_dagger",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: vanillaItems.oak_planks, X: vanillaItems.stick },
  result: item_wooden_dagger,
});
defineRecipe({
  id: "r_wooden_dagger_from_crimson_planks",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: vanillaItems.crimson_planks, X: vanillaItems.stick },
  result: item_wooden_dagger,
});
defineRecipe({
  id: "r_wooden_dagger_from_warped_planks",
  kind: "shaped",
  pattern: ["A", "X"],
  key: { A: vanillaItems.warped_planks, X: vanillaItems.stick },
  result: item_wooden_dagger,
});
defineRecipe({
  id: "r_wooden_staff",
  kind: "shaped",
  pattern: [" AX", " #A", "#  "],
  key: { A: vanillaItems.copper_nugget, X: vanillaItems.copper_ingot, "#": vanillaItems.stick },
  result: item_wooden_staff,
});
defineRecipe({
  id: "r_yellow_flower_block",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.dandelion },
  result: block_yellow_flower_block,
});
defineRecipe({
  id: "r_yellow_flower_block5",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.orange_tulip },
  result: block_yellow_flower_block,
});
defineRecipe({
  id: "r_yellow_flower_block_d0",
  kind: "shaped",
  pattern: ["XXX", "XXX", "XXX"],
  key: { X: vanillaItems.sunflower },
  result: block_yellow_flower_block,
});
