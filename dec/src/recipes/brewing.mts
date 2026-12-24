import { brewingItems } from "../items/brewing-ids.mts";
import { vanillaPotions } from "@dec-development/rimeweave/vanilla";

export const brewingRecipes = [
  { id: "brew_shell", input: vanillaPotions.awkward, reagent: brewingItems.shell, output: brewingItems.resistance_potion },
  { id: "brew_snailfish", input: vanillaPotions.awkward, reagent: brewingItems.snailfish, output: vanillaPotions.poison },
  { id: "brew_spiral_shell", input: vanillaPotions.awkward, reagent: brewingItems.spiral_shell, output: brewingItems.resistance_potion },
  { id: "brew_steel_ingot", input: vanillaPotions.awkward, reagent: brewingItems.steel_ingot, output: brewingItems.haste_potion },
] as const;
