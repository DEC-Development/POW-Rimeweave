import type { BiomeFilter, StructureFeature } from "@dec-development/rimeweave/worldgen";

const undergroundPlacement = { radius: 8, grounded: false } as const;
const cavePieces: readonly StructureFeature[] = [
  { template: "jungle_cave_1", ...undergroundPlacement },
  { template: "jungle_cave_2", ...undergroundPlacement },
  { template: "jungle_cave_3", ...undergroundPlacement },
  { template: "jungle_cave_4", ...undergroundPlacement },
  { template: "jungle_cave_5", ...undergroundPlacement },
  { template: "jungle_cave_6", ...undergroundPlacement },
  { template: "jungle_cave_7", ...undergroundPlacement },
  { template: "jungle_cave_8", ...undergroundPlacement },
  { template: "jungle_cave_9", ...undergroundPlacement },
  { template: "jungle_cave_10", ...undergroundPlacement },
  { template: "jungle_cave_11", ...undergroundPlacement },
  { template: "jungle_cave_12", ...undergroundPlacement },
  { template: "jungle_cave_13", ...undergroundPlacement },
  { template: "jungle_cave_14", ...undergroundPlacement },
  { template: "jungle_cave_15", ...undergroundPlacement },
  { template: "jungle_cave_16", ...undergroundPlacement },
  { template: "jungle_cave_17", ...undergroundPlacement },
  { template: "jungle_cave_18", ...undergroundPlacement },
];
const ruins: readonly StructureFeature[] = [
  { template: "jungle_ruins_1", ...undergroundPlacement },
  { template: "jungle_ruins_2", ...undergroundPlacement },
  { template: "jungle_ruins_3", ...undergroundPlacement },
];

const netherLibrary: StructureFeature = { template: "nether_library", radius: 8, grounded: true };
const tropicalTree1: StructureFeature = { template: "tropical_tree_1", radius: 8, grounded: true };
const tropicalTree2: StructureFeature = { template: "tropical_tree_2", radius: 10, grounded: true };
const tropicalTree3: StructureFeature = { template: "tropical_tree_3", radius: 8, grounded: true };
const tropicalTree4: StructureFeature = { template: "tropical_tree_4", radius: 8, grounded: true };
const zombieCave: StructureFeature = { template: "zombie_cave", radius: 8, grounded: false };

export const structureFeatures: readonly StructureFeature[] = [
  { template: "grave_1", radius: 8, grounded: true },
  ...cavePieces,
  ...ruins,
  netherLibrary,
  { template: "ruined_house/ruined_house_1", radius: 8, grounded: true },
  { template: "ruined_house/ruined_house_2", radius: 8, grounded: true },
  tropicalTree1,
  tropicalTree2,
  tropicalTree3,
  tropicalTree4,
  zombieCave,
];

/** 两个结构池中的各片段等权抽取。 */
const caveChoice = { id: "select_jungle_cave_feature", features: cavePieces };
const ruinsChoice = { id: "select_jungle_ruins_feature", features: ruins };
export const structureChoices = [
  caveChoice,
  ruinsChoice,
] as const;

/** 结构入口：洞穴以顶层地面为上限，海滩树按地表高度放置。 */
const beach: BiomeFilter = b => b.beach && !b.lakes && !b.ocean && !b.river;
const jungle: BiomeFilter = b => b.overworld && b.jungle && !b.lakes && !b.ocean && !b.river;
const inland: BiomeFilter = b => b.overworld && !b.lakes && !b.ocean && !b.river;
const wastes: BiomeFilter = b => b.netherWastes;

export const structureRules = [
  { id: "jungle_cave", target: caveChoice, kind: "underground", biomes: jungle, chance: 36, height: [37, 46], ceilingOffset: 15 },
  { id: "jungle_ruins", target: ruinsChoice, kind: "underground", biomes: jungle, chance: 6, height: [-50, 30], ceilingOffset: 9 },
  { id: "zombie_cave", target: zombieCave, kind: "underground", biomes: inland, chance: 0.5, height: [20, 50], ceilingOffset: 10 },
  { id: "nether_library", target: netherLibrary, kind: "fixed", biomes: wastes, chance: 0.2, height: [64, 100] },
  { id: "tropical_tree_1", target: tropicalTree1, kind: "surface", biomes: beach, chance: 5 },
  { id: "tropical_tree_2", target: tropicalTree2, kind: "surface", biomes: beach, chance: 2 },
  { id: "tropical_tree_3", target: tropicalTree3, kind: "surface", biomes: beach, chance: 2 },
  { id: "tropical_tree_4", target: tropicalTree4, kind: "surface", biomes: beach, chance: 2 },
] as const;
