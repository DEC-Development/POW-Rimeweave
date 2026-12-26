import { item_steel_ingot } from "../items/supplies/ingots.mts";
import { item_snailfish } from "../items/food/raw-food.mts";
import { item_haste_potion, item_resistance_potion } from "../items/food/potion.mts";
import { item_shell, item_spiral_shell } from "../items/supplies/decorations.mts";
import { defineRecipe } from "@dec-development/rimeweave/recipe";
import { vanillaPotions } from "@dec-development/rimeweave/vanilla";

export const brewingRecipes = [
  defineRecipe({
    id: "brew_shell",
    kind: "brewing",
    input: vanillaPotions.awkward,
    reagent: item_shell,
    result: item_resistance_potion,
  }),
  defineRecipe({
    id: "brew_snailfish",
    kind: "brewing",
    input: vanillaPotions.awkward,
    reagent: item_snailfish,
    result: vanillaPotions.poison,
  }),
  defineRecipe({
    id: "brew_spiral_shell",
    kind: "brewing",
    input: vanillaPotions.awkward,
    reagent: item_spiral_shell,
    result: item_resistance_potion,
  }),
  defineRecipe({
    id: "brew_steel_ingot",
    kind: "brewing",
    input: vanillaPotions.awkward,
    reagent: item_steel_ingot,
    result: item_haste_potion,
  }),
] as const;
