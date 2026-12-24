import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import * as content from "../content.mts";
import { defineRecipe } from "@dec-development/rimeweave/recipe";

defineRecipe({
  id: "r_furnace_bamboo_katana_campfire",
  kind: "campfire",
  ingredient: content.item_bamboo_katana,
  result: content.item_hard_bamboo_katana,
});
defineRecipe({ id: "r_furnace_coal_campfire", kind: "campfire", ingredient: vanillaItems.coal, result: content.item_waste });
defineRecipe({
  id: "r_furnace_coal_fish_campfire",
  kind: "campfire",
  ingredient: content.item_coal_fish,
  result: vanillaItems.coal,
});
defineRecipe({
  id: "r_furnace_compress_flower_block_campfire",
  kind: "campfire",
  ingredient: content.block_compress_flower_block,
  result: content.item_flower_essence,
});
defineRecipe({
  id: "r_furnace_crab_leg_campfire",
  kind: "campfire",
  ingredient: content.item_crab_leg,
  result: content.item_crab_leg_cooked,
});
defineRecipe({
  id: "r_furnace_diamond_fish_campfire",
  kind: "campfire",
  ingredient: content.item_diamond_fish,
  result: vanillaItems.diamond,
});
defineRecipe({
  id: "r_furnace_egg_campfire",
  kind: "campfire",
  ingredient: vanillaItems.egg,
  result: content.item_fried_egg,
});
defineRecipe({
  id: "r_furnace_emerald_fish_campfire",
  kind: "campfire",
  ingredient: content.item_emerald_fish,
  result: vanillaItems.emerald,
});
defineRecipe({
  id: "r_furnace_ender_bone_campfire",
  kind: "campfire",
  ingredient: content.item_ender_bone,
  result: vanillaItems.bone,
});
defineRecipe({
  id: "r_furnace_frozen_fish_campfire",
  kind: "campfire",
  ingredient: content.item_frozen_fish,
  result: vanillaItems.cod,
});
defineRecipe({
  id: "r_furnace_gold_fish_campfire",
  kind: "campfire",
  ingredient: content.item_gold_fish,
  result: vanillaItems.gold_ingot,
});
defineRecipe({
  id: "r_furnace_iron_fish_campfire",
  kind: "campfire",
  ingredient: content.item_iron_fish,
  result: vanillaItems.iron_ingot,
});
defineRecipe({ id: "r_furnace_leek_campfire", kind: "campfire", ingredient: content.item_leek, result: content.item_leek_cooked });
defineRecipe({
  id: "r_furnace_melon_seed_campfire",
  kind: "campfire",
  ingredient: vanillaItems.melon_seeds,
  result: content.item_fried_melon_seed,
});
defineRecipe({
  id: "r_furnace_perch_campfire",
  kind: "campfire",
  ingredient: content.item_perch,
  result: content.item_perch_cooked,
});
defineRecipe({
  id: "r_furnace_skeleton_fish_campfire",
  kind: "campfire",
  ingredient: content.item_skeleton_fish,
  result: vanillaItems.bone,
});
defineRecipe({
  id: "r_furnace_straw_rope_campfire",
  kind: "campfire",
  ingredient: content.item_straw_rope,
  result: content.item_hemp_rope,
});
defineRecipe({
  id: "r_furnace_tropical_fish_campfire",
  kind: "campfire",
  ingredient: content.item_tropical_fish,
  result: content.item_tropical_fish_cooked,
});
defineRecipe({
  id: "r_furnace_zombie_brain_campfire",
  kind: "campfire",
  ingredient: content.item_zombie_brain,
  result: content.item_cooked_brain,
});
defineRecipe({
  id: "r_furnace_zombie_fish_campfire",
  kind: "campfire",
  ingredient: content.item_zombie_fish,
  result: vanillaItems.rotten_flesh,
});
