/** 基岩酿造容器配方：输入的旧版药水数据值与原配方一致。 */
export const brewingRecipes = [
  { id: "brew_shell", input: "minecraft:potion:4", reagent: "dec:shell", output: "dec:resistance_potion" },
  { id: "brew_snailfish", input: "minecraft:potion:4", reagent: "dec:snailfish", output: "minecraft:potion_type:poison" },
  { id: "brew_spiral_shell", input: "minecraft:potion:4", reagent: "dec:spiral_shell", output: "dec:resistance_potion" },
  { id: "brew_steel_ingot", input: "minecraft:potion:4", reagent: "dec:steel_ingot", output: "dec:haste_potion" },
] as const;
