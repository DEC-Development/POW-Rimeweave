import { recipeResources } from "../../framework/lib/platforms/recipes.mts";
import { declarations } from "./declarations.mjs";
const brewingRecipes = declarations.recipes.filter(recipe => recipe.kind === "brewing");

export function addBrewingRecipes(output, prefix) {
  const files = {};
  recipeResources({ id: "dec" }, { recipes: brewingRecipes }, "bedrock", files);
  for (const [path, data] of Object.entries(files)) {
    const dest = prefix + path.slice("dec_BP/".length);
    if (Object.hasOwn(output, dest)) throw Error("重复的酿造配方：" + dest);
    output[dest] = data;
  }
}
