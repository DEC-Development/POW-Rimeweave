import { block_smooth_amethyst_block, block_stone_road } from "../blocks/construction.mts";
import { block_broken_dirt } from "../blocks/devices.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import { defineRecipe } from "@dec-development/rimeweave/recipe";

defineRecipe({
  id: "r_smooth_amethyst_block",
  kind: "stonecutting",
  ingredient: vanillaItems.amethyst_block,
  result: block_smooth_amethyst_block,
});
defineRecipe({
  id: "r_stonecutter_broken_dirt",
  kind: "stonecutting",
  ingredient: vanillaItems.coarse_dirt,
  result: { item: block_broken_dirt, count: 2 },
});
defineRecipe({
  id: "r_stonecutter_stone_road",
  kind: "stonecutting",
  ingredient: vanillaItems.granite,
  result: { item: block_stone_road, count: 8 },
});
