import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import { block_ancient_ice, block_compressed_ice, block_lava_ore, block_stream_ore, block_uranium_ore } from "../blocks/nature.mts";
import { item_ghost_ingot, item_ice_brick, item_ice_ingot, item_lava_ingot, item_steel_ingot } from "../items/supplies/ingots.mts";
import { item_ghost_essence, item_high_concentration_uranium, item_iron_key, item_rough_steel, item_stream_stone, item_sun_stone, item_uranium, item_waste } from "../items/supplies/decorations.mts";
import { item_coal_fish, item_crab_leg, item_diamond_fish, item_emerald_fish, item_gold_fish, item_iron_fish, item_tropical_fish } from "../items/food/rawFood.mts";
import { item_copper_battleaxe, item_steel_battleaxe } from "../items/supplies/axe.mts";
import { item_copper_dagger, item_diamond_dagger, item_emerald_dagger, item_golden_dagger, item_steel_dagger } from "../items/melee/daggers.mts";
import { item_copper_sickle, item_diamond_sickle, item_gold_sickle, item_iron_sickle, item_steel_sickle } from "../items/melee/sickles.mts";
import { item_crab_leg_cooked, item_tropical_fish_cooked } from "../items/food/cookedFood.mts";
import { item_diamond_apple, item_emerald_apple, item_iron_apple, item_uranium_apple } from "../items/food/crop.mts";
import { item_diamond_nugget, item_emerald_nugget, item_steel_nugget } from "../items/supplies/nuggets.mts";
import { item_soul_blaze_rod } from "../items/supplies/sticks_and_rods.mts";
import { item_steel_sword } from "../items/melee/sword.mts";
import { defineRecipe } from "@dec-development/rimeweave/recipe";

defineRecipe({
  id: "r_furnace_ancient_ice",
  kind: "blasting",
  ingredient: block_ancient_ice,
  result: item_ice_ingot,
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
  result: item_waste,
});
defineRecipe({
  id: "r_furnace_coal_fish_blast_furnace",
  kind: "blasting",
  ingredient: item_coal_fish,
  result: vanillaItems.coal,
});
defineRecipe({
  id: "r_furnace_compressed_ice",
  kind: "blasting",
  ingredient: block_compressed_ice,
  result: item_ice_brick,
});
defineRecipe({
  id: "r_furnace_copper_battleaxe_blast_furnace",
  kind: "blasting",
  ingredient: item_copper_battleaxe,
  result: vanillaItems.copper_ingot,
});
defineRecipe({
  id: "r_furnace_copper_dagger_blast_furnace",
  kind: "blasting",
  ingredient: item_copper_dagger,
  result: vanillaItems.copper_nugget,
});
defineRecipe({
  id: "r_furnace_copper_sickle_blast_furnace",
  kind: "blasting",
  ingredient: item_copper_sickle,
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
  ingredient: item_crab_leg,
  result: item_crab_leg_cooked,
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
  ingredient: item_diamond_apple,
  result: item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_axe_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.diamond_axe,
  result: item_diamond_nugget,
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
  ingredient: item_diamond_dagger,
  result: item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_fish_blast_furnace",
  kind: "blasting",
  ingredient: item_diamond_fish,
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
  result: item_diamond_nugget,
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
  result: item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_shovel_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.diamond_shovel,
  result: item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_sickle_blast_furnace",
  kind: "blasting",
  ingredient: item_diamond_sickle,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_diamond_sword_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.diamond_sword,
  result: item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_emerald_apple_blast_furnace",
  kind: "blasting",
  ingredient: item_emerald_apple,
  result: item_emerald_nugget,
});
defineRecipe({
  id: "r_furnace_emerald_dagger_blast_furnace",
  kind: "blasting",
  ingredient: item_emerald_dagger,
  result: item_emerald_nugget,
});
defineRecipe({
  id: "r_furnace_emerald_fish_blast_furnace",
  kind: "blasting",
  ingredient: item_emerald_fish,
  result: vanillaItems.emerald,
});
defineRecipe({
  id: "r_furnace_ghost_essence",
  kind: "blasting",
  ingredient: item_ghost_essence,
  result: item_ghost_ingot,
});
defineRecipe({
  id: "r_furnace_gold_fish_blast_furnace",
  kind: "blasting",
  ingredient: item_gold_fish,
  result: vanillaItems.gold_ingot,
});
defineRecipe({
  id: "r_furnace_gold_sickle_blast_furnace",
  kind: "blasting",
  ingredient: item_gold_sickle,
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
  ingredient: item_golden_dagger,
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
  result: item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_iron_apple_blast_furnace",
  kind: "blasting",
  ingredient: item_iron_apple,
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
  ingredient: item_iron_fish,
  result: vanillaItems.iron_ingot,
});
defineRecipe({
  id: "r_furnace_iron_key_blast_furnace",
  kind: "blasting",
  ingredient: item_iron_key,
  result: vanillaItems.iron_nugget,
});
defineRecipe({
  id: "r_furnace_iron_sickle_blast_furnace",
  kind: "blasting",
  ingredient: item_iron_sickle,
  result: vanillaItems.iron_ingot,
});
defineRecipe({
  id: "r_furnace_iron_trapdoor_blast_furnace",
  kind: "blasting",
  ingredient: vanillaItems.iron_trapdoor,
  result: vanillaItems.iron_nugget,
});
defineRecipe({ id: "r_furnace_lava_ore", kind: "blasting", ingredient: block_lava_ore, result: item_lava_ingot });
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
  ingredient: item_rough_steel,
  result: item_steel_ingot,
});
defineRecipe({
  id: "r_furnace_soul_blaze_rod",
  kind: "blasting",
  ingredient: item_soul_blaze_rod,
  result: vanillaItems.blaze_rod,
});
defineRecipe({
  id: "r_furnace_steel_battleaxe_blast_furnace",
  kind: "blasting",
  ingredient: item_steel_battleaxe,
  result: item_steel_ingot,
});
defineRecipe({
  id: "r_furnace_steel_dagger_blast_furnace",
  kind: "blasting",
  ingredient: item_steel_dagger,
  result: item_steel_nugget,
});
defineRecipe({
  id: "r_furnace_steel_sickle_blast_furnace",
  kind: "blasting",
  ingredient: item_steel_sickle,
  result: item_steel_ingot,
});
defineRecipe({
  id: "r_furnace_steel_sword_blast_furnace",
  kind: "blasting",
  ingredient: item_steel_sword,
  result: item_steel_ingot,
});
defineRecipe({
  id: "r_furnace_stream_ore",
  kind: "blasting",
  ingredient: block_stream_ore,
  result: item_stream_stone,
});
defineRecipe({
  id: "r_furnace_stream_stone",
  kind: "blasting",
  ingredient: item_stream_stone,
  result: item_sun_stone,
});
defineRecipe({
  id: "r_furnace_tropical_fish_blast_furnace",
  kind: "blasting",
  ingredient: item_tropical_fish,
  result: item_tropical_fish_cooked,
});
defineRecipe({
  id: "r_furnace_uranium",
  kind: "blasting",
  ingredient: item_uranium,
  result: item_high_concentration_uranium,
});
defineRecipe({
  id: "r_furnace_uranium_apple",
  kind: "blasting",
  ingredient: item_uranium_apple,
  result: item_uranium,
});
defineRecipe({ id: "r_furnace_uranium_ore", kind: "blasting", ingredient: block_uranium_ore, result: item_uranium });
