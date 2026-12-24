/** 结构地物引用项目内的二进制模板，朝向随机。 */
export interface StructureFeature {
  readonly template: string;
  readonly radius: number;
  readonly grounded: boolean;
}

const cavePieces: readonly StructureFeature[] = Array.from({ length: 18 }, (_, i) => ({
  template: `jungle_cave_${i + 1}`, radius: 8, grounded: false,
}));
const ruins: readonly StructureFeature[] = Array.from({ length: 3 }, (_, i) => ({
  template: `jungle_ruins_${i + 1}`, radius: 8, grounded: false,
}));

export const structureFeatures: readonly StructureFeature[] = [
  { template: "grave_1", radius: 8, grounded: true },
  ...cavePieces,
  ...ruins,
  { template: "nether_library", radius: 8, grounded: true },
  { template: "ruined_house_1", radius: 8, grounded: true },
  { template: "ruined_house_2", radius: 8, grounded: true },
  { template: "tropical_tree_1", radius: 8, grounded: true },
  { template: "tropical_tree_2", radius: 10, grounded: true },
  { template: "tropical_tree_3", radius: 8, grounded: true },
  { template: "tropical_tree_4", radius: 8, grounded: true },
  { template: "zombie_cave", radius: 8, grounded: false },
];

/** 两个结构池中的各片段等权抽取。 */
export const structureChoices = [
  { id: "select_jungle_cave_feature", features: cavePieces.map(piece => piece.template) },
  { id: "select_jungle_ruins_feature", features: ruins.map(piece => piece.template) },
] as const;

/** 结构入口：洞穴以顶层地面为上限，海滩树按地表高度放置。 */
export const structureRules = [
  { id: "jungle_cave", target: "select_jungle_cave_feature", kind: "underground", biome: "jungle", chance: 36, height: [37, 46], ceilingOffset: 15 },
  { id: "jungle_ruins", target: "select_jungle_ruins_feature", kind: "underground", biome: "jungle", chance: 6, height: [30, -50], ceilingOffset: 9 },
  { id: "zombie_cave", target: "zombie_cave_mcstructure", kind: "underground", biome: "overworld", chance: 0.5, height: [50, 20], ceilingOffset: 10 },
  { id: "nether_library", target: "nether_library_mcstructure", kind: "nether", biome: "nether_wastes", chance: 0.2, height: [64, 100] },
  { id: "tropical_tree_1", target: "tropical_tree_1_mcstructure", kind: "beach", chance: 5 },
  { id: "tropical_tree_2", target: "tropical_tree_2_mcstructure", kind: "beach", chance: 2 },
  { id: "tropical_tree_3", target: "tropical_tree_3_mcstructure", kind: "beach", chance: 2 },
  { id: "tropical_tree_4", target: "tropical_tree_4_mcstructure", kind: "beach", chance: 2 },
] as const;
