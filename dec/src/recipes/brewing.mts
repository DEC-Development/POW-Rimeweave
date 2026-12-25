import { defineRecipe } from "@dec-development/rimeweave/recipe";
import { vanillaPotions } from "@dec-development/rimeweave/vanilla";
import * as items from "../items/references.mts";

export const brewingRecipes = [
  defineRecipe({
    id: "brew_shell",
    kind: "brewing",
    input: vanillaPotions.awkward,
    reagent: items.item_shell,
    result: items.item_resistance_potion,
  }),
  defineRecipe({
    id: "brew_snailfish",
    kind: "brewing",
    input: vanillaPotions.awkward,
    reagent: items.item_snailfish,
    result: vanillaPotions.poison,
  }),
  defineRecipe({
    id: "brew_spiral_shell",
    kind: "brewing",
    input: vanillaPotions.awkward,
    reagent: items.item_spiral_shell,
    result: items.item_resistance_potion,
  }),
  defineRecipe({
    id: "brew_steel_ingot",
    kind: "brewing",
    input: vanillaPotions.awkward,
    reagent: items.item_steel_ingot,
    result: items.item_haste_potion,
  }),
] as const;
