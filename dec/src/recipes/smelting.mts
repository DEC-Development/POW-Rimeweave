import { block_compress_flower_block } from "../blocks/nature.mts";
import * as cookedFood from "../items/food/cooked-food.mts";
import { item_diamond_apple, item_emerald_apple, item_iron_apple, item_leek } from "../items/food/crop.mts";
import { item_leek_cooked } from "../items/food/misc-food.mts";
import * as rawFood from "../items/food/raw-food.mts";
import {
  item_copper_dagger,
  item_diamond_dagger,
  item_emerald_dagger,
  item_golden_dagger,
  item_steel_dagger,
} from "../items/melee/daggers.mts";
import { item_bamboo_katana, item_hard_bamboo_katana } from "../items/melee/katanas.mts";
import {
  item_copper_sickle,
  item_diamond_sickle,
  item_gold_sickle,
  item_iron_sickle,
  item_steel_sickle,
} from "../items/melee/sickles.mts";
import { item_steel_sword } from "../items/melee/sword.mts";
import { item_copper_battleaxe, item_steel_battleaxe } from "../items/supplies/axe.mts";
import * as decorations from "../items/supplies/decorations.mts";
import { item_steel_ingot } from "../items/supplies/ingots.mts";
import { item_diamond_nugget, item_emerald_nugget, item_steel_nugget } from "../items/supplies/nuggets.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import { defineRecipe } from "@dec-development/rimeweave/recipe";

defineRecipe({
  id: "r_furnace_bamboo_katana_furnace",
  kind: "smelting",
  ingredient: item_bamboo_katana,
  result: item_hard_bamboo_katana,
});
defineRecipe({
  id: "r_furnace_bucket_furnace",
  kind: "smelting",
  ingredient: vanillaItems.bucket,
  result: vanillaItems.iron_ingot,
});
defineRecipe({ id: "r_furnace_coal_furnace", kind: "smelting", ingredient: vanillaItems.coal, result: decorations.item_waste });
defineRecipe({
  id: "r_furnace_coal_fish_furnace",
  kind: "smelting",
  ingredient: rawFood.item_coal_fish,
  result: vanillaItems.coal,
});
defineRecipe({
  id: "r_furnace_compress_flower_block_furnace",
  kind: "smelting",
  ingredient: block_compress_flower_block,
  result: decorations.item_flower_essence,
});
defineRecipe({
  id: "r_furnace_copper_battleaxe_furnace",
  kind: "smelting",
  ingredient: item_copper_battleaxe,
  result: vanillaItems.copper_ingot,
});
defineRecipe({
  id: "r_furnace_copper_dagger_furnace",
  kind: "smelting",
  ingredient: item_copper_dagger,
  result: vanillaItems.copper_nugget,
});
defineRecipe({
  id: "r_furnace_copper_sickle_furnace",
  kind: "smelting",
  ingredient: item_copper_sickle,
  result: vanillaItems.copper_ingot,
});
defineRecipe({
  id: "r_furnace_copper_sword_furnace",
  kind: "smelting",
  ingredient: vanillaItems.copper_sword,
  result: vanillaItems.copper_nugget,
});
defineRecipe({
  id: "r_furnace_crab_leg_furnace",
  kind: "smelting",
  ingredient: rawFood.item_crab_leg,
  result: cookedFood.item_crab_leg_cooked,
});
defineRecipe({
  id: "r_furnace_deteor_rail_furnace",
  kind: "smelting",
  ingredient: vanillaItems.detector_rail,
  result: vanillaItems.iron_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_apple_furnace",
  kind: "smelting",
  ingredient: item_diamond_apple,
  result: item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_axe_furnace",
  kind: "smelting",
  ingredient: vanillaItems.diamond_axe,
  result: item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_boots_furnace",
  kind: "smelting",
  ingredient: vanillaItems.diamond_boots,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_diamond_chestplate_furnace",
  kind: "smelting",
  ingredient: vanillaItems.diamond_chestplate,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_diamond_dagger_furnace",
  kind: "smelting",
  ingredient: item_diamond_dagger,
  result: item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_fish_furnace",
  kind: "smelting",
  ingredient: rawFood.item_diamond_fish,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_diamond_helmet_furnace",
  kind: "smelting",
  ingredient: vanillaItems.diamond_helmet,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_diamond_hoe_furnace",
  kind: "smelting",
  ingredient: vanillaItems.diamond_hoe,
  result: item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_leggings_furnace",
  kind: "smelting",
  ingredient: vanillaItems.diamond_leggings,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_diamond_pickaxe_furnace",
  kind: "smelting",
  ingredient: vanillaItems.diamond_pickaxe,
  result: item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_shovel_furnace",
  kind: "smelting",
  ingredient: vanillaItems.diamond_shovel,
  result: item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_diamond_sickle_furnace",
  kind: "smelting",
  ingredient: item_diamond_sickle,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_diamond_sword_furnace",
  kind: "smelting",
  ingredient: vanillaItems.diamond_sword,
  result: item_diamond_nugget,
});
defineRecipe({ id: "r_furnace_egg_furnace", kind: "smelting", ingredient: vanillaItems.egg, result: cookedFood.item_fried_egg });
defineRecipe({
  id: "r_furnace_emerald_apple_furnace",
  kind: "smelting",
  ingredient: item_emerald_apple,
  result: item_emerald_nugget,
});
defineRecipe({
  id: "r_furnace_emerald_dagger_furnace",
  kind: "smelting",
  ingredient: item_emerald_dagger,
  result: item_emerald_nugget,
});
defineRecipe({
  id: "r_furnace_emerald_fish_furnace",
  kind: "smelting",
  ingredient: rawFood.item_emerald_fish,
  result: vanillaItems.emerald,
});
defineRecipe({
  id: "r_furnace_ender_bone_furnace",
  kind: "smelting",
  ingredient: decorations.item_ender_bone,
  result: vanillaItems.bone,
});
defineRecipe({
  id: "r_furnace_frozen_fish_furnace",
  kind: "smelting",
  ingredient: rawFood.item_frozen_fish,
  result: vanillaItems.cod,
});
defineRecipe({
  id: "r_furnace_gold_fish_furnace",
  kind: "smelting",
  ingredient: rawFood.item_gold_fish,
  result: vanillaItems.gold_ingot,
});
defineRecipe({
  id: "r_furnace_gold_sickle_furnace",
  kind: "smelting",
  ingredient: item_gold_sickle,
  result: vanillaItems.gold_ingot,
});
defineRecipe({
  id: "r_furnace_golden_apple_furnace",
  kind: "smelting",
  ingredient: vanillaItems.golden_apple,
  result: vanillaItems.gold_nugget,
});
defineRecipe({
  id: "r_furnace_golden_carrot_furnace",
  kind: "smelting",
  ingredient: vanillaItems.golden_carrot,
  result: vanillaItems.gold_nugget,
});
defineRecipe({
  id: "r_furnace_golden_dagger_furnace",
  kind: "smelting",
  ingredient: item_golden_dagger,
  result: vanillaItems.gold_nugget,
});
defineRecipe({
  id: "r_furnace_golden_rail_furnace",
  kind: "smelting",
  ingredient: vanillaItems.powered_rail,
  result: vanillaItems.gold_ingot,
});
defineRecipe({
  id: "r_furnace_horse_armor_diamond_furnace",
  kind: "smelting",
  ingredient: vanillaItems.diamond_horse_armor,
  result: item_diamond_nugget,
});
defineRecipe({
  id: "r_furnace_iron_apple_furnace",
  kind: "smelting",
  ingredient: item_iron_apple,
  result: vanillaItems.iron_nugget,
});
defineRecipe({
  id: "r_furnace_iron_bars_furnace",
  kind: "smelting",
  ingredient: vanillaItems.iron_bars,
  result: vanillaItems.iron_nugget,
});
defineRecipe({
  id: "r_furnace_iron_door_furnace",
  kind: "smelting",
  ingredient: vanillaItems.iron_door,
  result: vanillaItems.iron_nugget,
});
defineRecipe({
  id: "r_furnace_iron_fish_furnace",
  kind: "smelting",
  ingredient: rawFood.item_iron_fish,
  result: vanillaItems.iron_ingot,
});
defineRecipe({
  id: "r_furnace_iron_key_furnace",
  kind: "smelting",
  ingredient: decorations.item_iron_key,
  result: vanillaItems.iron_nugget,
});
defineRecipe({
  id: "r_furnace_iron_sickle_furnace",
  kind: "smelting",
  ingredient: item_iron_sickle,
  result: vanillaItems.iron_ingot,
});
defineRecipe({
  id: "r_furnace_iron_trapdoor_furnace",
  kind: "smelting",
  ingredient: vanillaItems.iron_trapdoor,
  result: vanillaItems.iron_nugget,
});
defineRecipe({ id: "r_furnace_leek_furnace", kind: "smelting", ingredient: item_leek, result: item_leek_cooked });
defineRecipe({
  id: "r_furnace_melon_seed_furnace",
  kind: "smelting",
  ingredient: vanillaItems.melon_seeds,
  result: cookedFood.item_fried_melon_seed,
});
defineRecipe({
  id: "r_furnace_perch_furnace",
  kind: "smelting",
  ingredient: rawFood.item_perch,
  result: cookedFood.item_perch_cooked,
});
defineRecipe({
  id: "r_furnace_rail_furnace",
  kind: "smelting",
  ingredient: vanillaItems.rail,
  result: vanillaItems.iron_nugget,
});
defineRecipe({
  id: "r_furnace_rotten_flesh_furnace",
  kind: "smelting",
  ingredient: vanillaItems.rotten_flesh,
  result: vanillaItems.leather,
});
defineRecipe({
  id: "r_furnace_skeleton_fish_furnace",
  kind: "smelting",
  ingredient: rawFood.item_skeleton_fish,
  result: vanillaItems.bone,
});
defineRecipe({
  id: "r_furnace_steel_battleaxe_furnace",
  kind: "smelting",
  ingredient: item_steel_battleaxe,
  result: item_steel_ingot,
});
defineRecipe({
  id: "r_furnace_steel_dagger_furnace",
  kind: "smelting",
  ingredient: item_steel_dagger,
  result: item_steel_nugget,
});
defineRecipe({
  id: "r_furnace_steel_sickle_furnace",
  kind: "smelting",
  ingredient: item_steel_sickle,
  result: item_steel_ingot,
});
defineRecipe({
  id: "r_furnace_steel_sword_furnace",
  kind: "smelting",
  ingredient: item_steel_sword,
  result: item_steel_ingot,
});
defineRecipe({
  id: "r_furnace_straw_rope_furnace",
  kind: "smelting",
  ingredient: decorations.item_straw_rope,
  result: decorations.item_hemp_rope,
});
defineRecipe({
  id: "r_furnace_tropical_fish_furnace",
  kind: "smelting",
  ingredient: rawFood.item_tropical_fish,
  result: cookedFood.item_tropical_fish_cooked,
});
defineRecipe({
  id: "r_furnace_zombie_brain_furnace",
  kind: "smelting",
  ingredient: rawFood.item_zombie_brain,
  result: cookedFood.item_cooked_brain,
});
defineRecipe({
  id: "r_furnace_zombie_fish_furnace",
  kind: "smelting",
  ingredient: rawFood.item_zombie_fish,
  result: vanillaItems.rotten_flesh,
});
