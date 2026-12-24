import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import * as content from "../content.mts";
import { defineRecipe } from "@dec-development/rimeweave/recipe";

defineRecipe({
  id: "r_furnace_ancient_ice",
  kind: "blasting",
  ingredient: content.block_ancient_ice,
  result: content.item_ice_ingot,
});
defineRecipe({
  id: "r_furnace_bucket_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.bucket,
  result: vanillaItems.iron_ingot,
});
defineRecipe({
  id: "r_furnace_coal_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.coal,
  result: content.item_waste,
});
defineRecipe({
  id: "r_furnace_coal_fish_blast_furnace",
  kind: "blasting",
  ingredient: content.item_coal_fish,
  result: vanillaItems.coal,
});
defineRecipe({
  id: "r_furnace_compressed_ice",
  kind: "blasting",
  ingredient: content.block_compressed_ice,
  result: content.item_ice_brick,
});
defineRecipe({
  id: "r_furnace_copper_battleaxe_blast_furnace",
  kind: "blasting",
  ingredient: content.item_copper_battleaxe,
  result: vanillaItems.copper_ingot,
});
defineRecipe({
  id: "r_furnace_copper_dagger_blast_furnace",
  kind: "blasting",
  ingredient: content.item_copper_dagger,
  result: vanillaItems.copper_nugget,
});
defineRecipe({
  id: "r_furnace_copper_sickle_blast_furnace",
  kind: "blasting",
  ingredient: content.item_copper_sickle,
  result: vanillaItems.copper_ingot,
});
defineRecipe({
  id: "r_furnace_copper_sword_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.copper_sword,
  result: vanillaItems.copper_nugget,
});
defineRecipe({
  id: "r_furnace_crab_leg_blast_furnace",
  kind: "blasting",
  ingredient: content.item_crab_leg,
  result: content.item_crab_leg_cooked,
});
defineRecipe({
  id: "r_furnace_deteor_rail_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.detector_rail,
  result: vanillaItems.iron_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_apple_blast_furnace",
  kind: "blasting",
  ingredient: content.item_diamond_apple,
  result: content.item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_axe_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.diamond_axe,
  result: content.item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_boots_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.diamond_boots,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_diamond_chestplate_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.diamond_chestplate,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_diamond_dagger_blast_furnace",
  kind: "blasting",
  ingredient: content.item_diamond_dagger,
  result: content.item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_fish_blast_furnace",
  kind: "blasting",
  ingredient: content.item_diamond_fish,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_diamond_helmet_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.diamond_helmet,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_diamond_hoe_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.diamond_hoe,
  result: content.item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_leggings_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.diamond_leggings,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_diamond_pickaxe_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.diamond_pickaxe,
  result: content.item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_shovel_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.diamond_shovel,
  result: content.item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_sickle_blast_furnace",
  kind: "blasting",
  ingredient: content.item_diamond_sickle,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_diamond_sword_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.diamond_sword,
  result: content.item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_emerald_apple_blast_furnace",
  kind: "blasting",
  ingredient: content.item_emerald_apple,
  result: content.item_emerald_nugget,
});
defineRecipe({
  id: "r_furnace_emerald_dagger_blast_furnace",
  kind: "blasting",
  ingredient: content.item_emerald_dagger,
  result: content.item_emerald_nugget,
});
defineRecipe({
  id: "r_furnace_emerald_fish_blast_furnace",
  kind: "blasting",
  ingredient: content.item_emerald_fish,
  result: vanillaItems.emerald,
});
defineRecipe({
  id: "r_furnace_ghost_essence",
  kind: "blasting",
  ingredient: content.item_ghost_essence,
  result: content.item_ghost_ingot,
});
defineRecipe({
  id: "r_furnace_gold_fish_blast_furnace",
  kind: "blasting",
  ingredient: content.item_gold_fish,
  result: vanillaItems.gold_ingot,
});
defineRecipe({
  id: "r_furnace_gold_sickle_blast_furnace",
  kind: "blasting",
  ingredient: content.item_gold_sickle,
  result: vanillaItems.gold_ingot,
});
defineRecipe({
  id: "r_furnace_golden_apple_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.golden_apple,
  result: vanillaItems.gold_nugget,
});
defineRecipe({
  id: "r_furnace_golden_carrot_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.golden_carrot,
  result: vanillaItems.gold_nugget,
});
defineRecipe({
  id: "r_furnace_golden_dagger_blast_furnace",
  kind: "blasting",
  ingredient: content.item_golden_dagger,
  result: vanillaItems.gold_nugget,
});
defineRecipe({
  id: "r_furnace_golden_rail_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.powered_rail,
  result: vanillaItems.gold_ingot,
});
defineRecipe({
  id: "r_furnace_horse_armor_diamond_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.diamond_horse_armor,
  result: content.item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_iron_apple_blast_furnace",
  kind: "blasting",
  ingredient: content.item_iron_apple,
  result: vanillaItems.iron_nugget,
});
defineRecipe({
  id: "r_furnace_iron_bars_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.iron_bars,
  result: vanillaItems.iron_nugget,
});
defineRecipe({
  id: "r_furnace_iron_door_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.iron_door,
  result: vanillaItems.iron_nugget,
});
defineRecipe({
  id: "r_furnace_iron_fish_blast_furnace",
  kind: "blasting",
  ingredient: content.item_iron_fish,
  result: vanillaItems.iron_ingot,
});
defineRecipe({
  id: "r_furnace_iron_key_blast_furnace",
  kind: "blasting",
  ingredient: content.item_iron_key,
  result: vanillaItems.iron_nugget,
});
defineRecipe({
  id: "r_furnace_iron_sickle_blast_furnace",
  kind: "blasting",
  ingredient: content.item_iron_sickle,
  result: vanillaItems.iron_ingot,
});
defineRecipe({
  id: "r_furnace_iron_trapdoor_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.iron_trapdoor,
  result: vanillaItems.iron_nugget,
});
defineRecipe({ id: "r_furnace_lava_ore", kind: "blasting", ingredient: content.block_lava_ore, result: content.item_lava_ingot });
defineRecipe({
  id: "r_furnace_rail_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.rail,
  result: vanillaItems.iron_nugget,
});
defineRecipe({
  id: "r_furnace_rotten_flesh_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.rotten_flesh,
  result: vanillaItems.leather,
});
defineRecipe({
  id: "r_furnace_rough_steel",
  kind: "blasting",
  ingredient: content.item_rough_steel,
  result: content.item_steel_ingot,
});
defineRecipe({
  id: "r_furnace_soul_blaze_rod",
  kind: "blasting",
  ingredient: content.item_soul_blaze_rod,
  result: vanillaItems.blaze_rod,
});
defineRecipe({
  id: "r_furnace_steel_battleaxe_blast_furnace",
  kind: "blasting",
  ingredient: content.item_steel_battleaxe,
  result: content.item_steel_ingot,
});
defineRecipe({
  id: "r_furnace_steel_dagger_blast_furnace",
  kind: "blasting",
  ingredient: content.item_steel_dagger,
  result: content.item_steel_nugget,
});
defineRecipe({
  id: "r_furnace_steel_sickle_blast_furnace",
  kind: "blasting",
  ingredient: content.item_steel_sickle,
  result: content.item_steel_ingot,
});
defineRecipe({
  id: "r_furnace_steel_sword_blast_furnace",
  kind: "blasting",
  ingredient: content.item_steel_sword,
  result: content.item_steel_ingot,
});
defineRecipe({
  id: "r_furnace_stream_ore",
  kind: "blasting",
  ingredient: content.block_stream_ore,
  result: content.item_stream_stone,
});
defineRecipe({
  id: "r_furnace_stream_stone",
  kind: "blasting",
  ingredient: content.item_stream_stone,
  result: content.item_sun_stone,
});
defineRecipe({
  id: "r_furnace_tropical_fish_blast_furnace",
  kind: "blasting",
  ingredient: content.item_tropical_fish,
  result: content.item_tropical_fish_cooked,
});
defineRecipe({
  id: "r_furnace_uranium",
  kind: "blasting",
  ingredient: content.item_uranium,
  result: content.item_high_concentration_uranium,
});
defineRecipe({
  id: "r_furnace_uranium_apple",
  kind: "blasting",
  ingredient: content.item_uranium_apple,
  result: content.item_uranium,
});
defineRecipe({ id: "r_furnace_uranium_ore", kind: "blasting", ingredient: content.block_uranium_ore, result: content.item_uranium });
