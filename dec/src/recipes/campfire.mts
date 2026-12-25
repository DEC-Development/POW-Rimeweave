import { block_compress_flower_block } from "../blocks/nature.mts";
import * as cookedFood from "../items/food/cooked-food.mts";
import { item_leek } from "../items/food/crop.mts";
import { item_leek_cooked } from "../items/food/misc-food.mts";
import * as rawFood from "../items/food/raw-food.mts";
import { item_bamboo_katana, item_hard_bamboo_katana } from "../items/melee/katanas.mts";
import {
  item_ender_bone,
  item_flower_essence,
  item_hemp_rope,
  item_straw_rope,
  item_waste,
} from "../items/supplies/decorations.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import { defineRecipe } from "@dec-development/rimeweave/recipe";

defineRecipe({
  id: "r_furnace_bamboo_katana_campfire",
  kind: "campfire",
  ingredient: item_bamboo_katana,
  result: item_hard_bamboo_katana,
});
defineRecipe({ id: "r_furnace_coal_campfire", kind: "campfire", ingredient: vanillaItems.coal, result: item_waste });
defineRecipe({
  id: "r_furnace_coal_fish_campfire",
  kind: "campfire",
  ingredient: rawFood.item_coal_fish,
  result: vanillaItems.coal,
});
defineRecipe({
  id: "r_furnace_compress_flower_block_campfire",
  kind: "campfire",
  ingredient: block_compress_flower_block,
  result: item_flower_essence,
});
defineRecipe({
  id: "r_furnace_crab_leg_campfire",
  kind: "campfire",
  ingredient: rawFood.item_crab_leg,
  result: cookedFood.item_crab_leg_cooked,
});
defineRecipe({
  id: "r_furnace_diamond_fish_campfire",
  kind: "campfire",
  ingredient: rawFood.item_diamond_fish,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_egg_campfire",
  kind: "campfire",
  ingredient: vanillaItems.egg,
  result: cookedFood.item_fried_egg,
});
defineRecipe({
  id: "r_furnace_emerald_fish_campfire",
  kind: "campfire",
  ingredient: rawFood.item_emerald_fish,
  result: vanillaItems.emerald,
});
defineRecipe({
  id: "r_furnace_ender_bone_campfire",
  kind: "campfire",
  ingredient: item_ender_bone,
  result: vanillaItems.bone,
});
defineRecipe({
  id: "r_furnace_frozen_fish_campfire",
  kind: "campfire",
  ingredient: rawFood.item_frozen_fish,
  result: vanillaItems.cod,
});
defineRecipe({
  id: "r_furnace_gold_fish_campfire",
  kind: "campfire",
  ingredient: rawFood.item_gold_fish,
  result: vanillaItems.gold_ingot,
});
defineRecipe({
  id: "r_furnace_iron_fish_campfire",
  kind: "campfire",
  ingredient: rawFood.item_iron_fish,
  result: vanillaItems.iron_ingot,
});
defineRecipe({ id: "r_furnace_leek_campfire", kind: "campfire", ingredient: item_leek, result: item_leek_cooked });
defineRecipe({
  id: "r_furnace_melon_seed_campfire",
  kind: "campfire",
  ingredient: vanillaItems.melon_seeds,
  result: cookedFood.item_fried_melon_seed,
});
defineRecipe({
  id: "r_furnace_perch_campfire",
  kind: "campfire",
  ingredient: rawFood.item_perch,
  result: cookedFood.item_perch_cooked,
});
defineRecipe({
  id: "r_furnace_skeleton_fish_campfire",
  kind: "campfire",
  ingredient: rawFood.item_skeleton_fish,
  result: vanillaItems.bone,
});
defineRecipe({
  id: "r_furnace_straw_rope_campfire",
  kind: "campfire",
  ingredient: item_straw_rope,
  result: item_hemp_rope,
});
defineRecipe({
  id: "r_furnace_tropical_fish_campfire",
  kind: "campfire",
  ingredient: rawFood.item_tropical_fish,
  result: cookedFood.item_tropical_fish_cooked,
});
defineRecipe({
  id: "r_furnace_zombie_brain_campfire",
  kind: "campfire",
  ingredient: rawFood.item_zombie_brain,
  result: cookedFood.item_cooked_brain,
});
defineRecipe({
  id: "r_furnace_zombie_fish_campfire",
  kind: "campfire",
  ingredient: rawFood.item_zombie_fish,
  result: vanillaItems.rotten_flesh,
});
