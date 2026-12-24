import { brewingRecipes } from "../src/recipes/brewing.mts";

// 基岩版原生酿造容器使用其专门的配方格式。
export function addBrewingRecipes(output, prefix) {
  const seen = new Set();
  for (const recipe of brewingRecipes) {
    if (!/^[a-z][a-z0-9_]*$/.test(recipe.id) || seen.has(recipe.id))
      throw Error("无效或重复的酿造配方：" + recipe.id);
    seen.add(recipe.id);
    output[prefix + "recipes/" + recipe.id + ".json"] = JSON.stringify({
      format_version: "1.12",
      "minecraft:recipe_brewing_container": {
        description: { identifier: "dec:" + recipe.id }, tags: ["brewing_stand"],
        input: recipe.input, reagent: recipe.reagent, output: recipe.output,
      },
    }, null, 2);
  }
}

export const brewingRecipeIds = new Set(brewingRecipes.map(recipe => recipe.id));
