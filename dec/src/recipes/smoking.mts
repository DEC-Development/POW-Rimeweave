import * as cookedFood from "../items/food/cooked-food.mts";
import { item_leek } from "../items/food/crop.mts";
import { item_leek_cooked } from "../items/food/misc-food.mts";
import * as rawFood from "../items/food/raw-food.mts";
import { item_ender_bone, item_waste } from "../items/supplies/decorations.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import { defineRecipe } from "@dec-development/rimeweave/recipe";

defineRecipe({ id: "r_furnace_coal_smoker", kind: "smoking", ingredient: vanillaItems.coal, result: item_waste });
defineRecipe({
  id: "r_furnace_coal_fish_smoker",
  kind: "smoking",
  ingredient: rawFood.item_coal_fish,
  result: vanillaItems.coal,
});
defineRecipe({
  id: "r_furnace_crab_leg_smoker",
  kind: "smoking",
  ingredient: rawFood.item_crab_leg,
  result: cookedFood.item_crab_leg_cooked,
});
defineRecipe({
  id: "r_furnace_diamond_fish_smoker",
  kind: "smoking",
  ingredient: rawFood.item_diamond_fish,
  result: vanillaItems.diamond,
});
defineRecipe({ id: "r_furnace_egg_smoker", kind: "smoking", ingredient: vanillaItems.egg, result: cookedFood.item_fried_egg });
defineRecipe({
  id: "r_furnace_emerald_fish_smoker",
  kind: "smoking",
  ingredient: rawFood.item_emerald_fish,
  result: vanillaItems.emerald,
});
defineRecipe({
  id: "r_furnace_ender_bone_smoker",
  kind: "smoking",
  ingredient: item_ender_bone,
  result: vanillaItems.bone,
});
defineRecipe({
  id: "r_furnace_frozen_fish_smoker",
  kind: "smoking",
  ingredient: rawFood.item_frozen_fish,
  result: vanillaItems.cod,
});
defineRecipe({
  id: "r_furnace_gold_fish_smoker",
  kind: "smoking",
  ingredient: rawFood.item_gold_fish,
  result: vanillaItems.gold_ingot,
});
defineRecipe({
  id: "r_furnace_iron_fish_smoker",
  kind: "smoking",
  ingredient: rawFood.item_iron_fish,
  result: vanillaItems.iron_ingot,
});
defineRecipe({ id: "r_furnace_leek_smoker", kind: "smoking", ingredient: item_leek, result: item_leek_cooked });
defineRecipe({
  id: "r_furnace_melon_seed_smoker",
  kind: "smoking",
  ingredient: vanillaItems.melon_seeds,
  result: cookedFood.item_fried_melon_seed,
});
defineRecipe({ id: "r_furnace_perch_smoker", kind: "smoking", ingredient: rawFood.item_perch, result: cookedFood.item_perch_cooked });
defineRecipe({
  id: "r_furnace_skeleton_fish_smoker",
  kind: "smoking",
  ingredient: rawFood.item_skeleton_fish,
  result: vanillaItems.bone,
});
defineRecipe({
  id: "r_furnace_tropical_fish_smoker",
  kind: "smoking",
  ingredient: rawFood.item_tropical_fish,
  result: cookedFood.item_tropical_fish_cooked,
});
defineRecipe({
  id: "r_furnace_zombie_brain_smoker",
  kind: "smoking",
  ingredient: rawFood.item_zombie_brain,
  result: cookedFood.item_cooked_brain,
});
defineRecipe({
  id: "r_furnace_zombie_fish_smoker",
  kind: "smoking",
  ingredient: rawFood.item_zombie_fish,
  result: vanillaItems.rotten_flesh,
});
