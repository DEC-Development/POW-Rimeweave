import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import * as content from "../content.mts";
import { defineRecipe } from "@dec-development/rimeweave/recipe";

defineRecipe({ id: "r_furnace_coal_smoker", kind: "smoking", ingredient: vanillaItems.coal, result: content.item_waste });
defineRecipe({
  id: "r_furnace_coal_fish_smoker",
  kind: "smoking",
  ingredient: content.item_coal_fish,
  result: vanillaItems.coal,
});
defineRecipe({
  id: "r_furnace_crab_leg_smoker",
  kind: "smoking",
  ingredient: content.item_crab_leg,
  result: content.item_crab_leg_cooked,
});
defineRecipe({
  id: "r_furnace_diamond_fish_smoker",
  kind: "smoking",
  ingredient: content.item_diamond_fish,
  result: vanillaItems.diamond,
});
defineRecipe({ id: "r_furnace_egg_smoker", kind: "smoking", ingredient: vanillaItems.egg, result: content.item_fried_egg });
defineRecipe({
  id: "r_furnace_emerald_fish_smoker",
  kind: "smoking",
  ingredient: content.item_emerald_fish,
  result: vanillaItems.emerald,
});
defineRecipe({
  id: "r_furnace_ender_bone_smoker",
  kind: "smoking",
  ingredient: content.item_ender_bone,
  result: vanillaItems.bone,
});
defineRecipe({
  id: "r_furnace_frozen_fish_smoker",
  kind: "smoking",
  ingredient: content.item_frozen_fish,
  result: vanillaItems.cod,
});
defineRecipe({
  id: "r_furnace_gold_fish_smoker",
  kind: "smoking",
  ingredient: content.item_gold_fish,
  result: vanillaItems.gold_ingot,
});
defineRecipe({
  id: "r_furnace_iron_fish_smoker",
  kind: "smoking",
  ingredient: content.item_iron_fish,
  result: vanillaItems.iron_ingot,
});
defineRecipe({ id: "r_furnace_leek_smoker", kind: "smoking", ingredient: content.item_leek, result: content.item_leek_cooked });
defineRecipe({
  id: "r_furnace_melon_seed_smoker",
  kind: "smoking",
  ingredient: vanillaItems.melon_seeds,
  result: content.item_fried_melon_seed,
});
defineRecipe({ id: "r_furnace_perch_smoker", kind: "smoking", ingredient: content.item_perch, result: content.item_perch_cooked });
defineRecipe({
  id: "r_furnace_skeleton_fish_smoker",
  kind: "smoking",
  ingredient: content.item_skeleton_fish,
  result: vanillaItems.bone,
});
defineRecipe({
  id: "r_furnace_tropical_fish_smoker",
  kind: "smoking",
  ingredient: content.item_tropical_fish,
  result: content.item_tropical_fish_cooked,
});
defineRecipe({
  id: "r_furnace_zombie_brain_smoker",
  kind: "smoking",
  ingredient: content.item_zombie_brain,
  result: content.item_cooked_brain,
});
defineRecipe({
  id: "r_furnace_zombie_fish_smoker",
  kind: "smoking",
  ingredient: content.item_zombie_fish,
  result: vanillaItems.rotten_flesh,
});
