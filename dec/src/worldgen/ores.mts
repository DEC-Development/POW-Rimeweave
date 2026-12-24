/** 原生矿脉：每次生成数量、区块尝试次数与高度均独立声明。 */
export interface OreFeature {
  readonly id: string;
  readonly block: `dec:${string}`;
  readonly replaces: readonly `minecraft:${string}`[];
  readonly biome: "the_end" | "nether" | "overworld" | "soulsand_valley";
  readonly size: number;
  readonly attempts: number;
  readonly height: readonly [number, number];
  readonly featureVersion?: "1.13.0" | "1.16.200";
  readonly ruleVersion?: "1.13.0" | "1.16.200";
  readonly ruleSuffix?: "rules";
}

const endStone = ["minecraft:end_stone"] as const;
const netherrack = ["minecraft:netherrack"] as const;
const stone = ["minecraft:stone"] as const;
const deepStone = ["minecraft:deepslate", "minecraft:stone"] as const;

export const oreFeatures: readonly OreFeature[] = [
  { id: "end_coal_ore", block: "dec:end_coal_ore", replaces: endStone, biome: "the_end", size: 10, attempts: 2, height: [0, 80] },
  { id: "end_diamond_ore", block: "dec:end_diamond_ore", replaces: endStone, biome: "the_end", size: 5, attempts: 2, height: [0, 30], featureVersion: "1.13.0" },
  { id: "end_emerald_ore", block: "dec:end_emerald_ore", replaces: endStone, biome: "the_end", size: 4, attempts: 2, height: [0, 30] },
  { id: "end_gold_ore", block: "dec:end_gold_ore", replaces: endStone, biome: "the_end", size: 7, attempts: 2, height: [0, 30] },
  { id: "end_iron_ore", block: "dec:end_iron_ore", replaces: endStone, biome: "the_end", size: 8, attempts: 2, height: [0, 40], featureVersion: "1.13.0", ruleVersion: "1.13.0" },
  { id: "end_lapis_ore", block: "dec:end_lapis_ore", replaces: endStone, biome: "the_end", size: 7, attempts: 2, height: [0, 40], featureVersion: "1.13.0" },
  { id: "end_ore", block: "dec:end_ore", replaces: endStone, biome: "the_end", size: 4, attempts: 2, height: [0, 50], featureVersion: "1.13.0" },
  { id: "end_redstone_ore", block: "dec:end_redstone_ore", replaces: endStone, biome: "the_end", size: 7, attempts: 2, height: [0, 60] },
  { id: "nether_coal_ore", block: "dec:nether_coal_ore", replaces: netherrack, biome: "nether", size: 10, attempts: 3, height: [0, 128] },
  { id: "nether_diamond_ore", block: "dec:nether_diamond_ore", replaces: netherrack, biome: "nether", size: 5, attempts: 0.5, height: [0, 128] },
  { id: "nether_emerald_ore", block: "dec:nether_emerald_ore", replaces: netherrack, biome: "nether", size: 4, attempts: 0.5, height: [0, 128] },
  { id: "nether_iron_ore", block: "dec:nether_iron_ore", replaces: netherrack, biome: "nether", size: 8, attempts: 2, height: [0, 128] },
  { id: "nether_lapis_ore", block: "dec:nether_lapis_ore", replaces: netherrack, biome: "nether", size: 7, attempts: 2, height: [0, 128] },
  { id: "nether_redstone_ore", block: "dec:nether_redstone_ore", replaces: netherrack, biome: "nether", size: 7, attempts: 2, height: [0, 128] },
  { id: "nether_soul_soil_diamond_ore_underground", block: "dec:soul_soil_diamond_ore", replaces: netherrack,
    biome: "soulsand_valley", size: 8, attempts: 4, height: [0, 128],
    featureVersion: "1.13.0", ruleVersion: "1.13.0", ruleSuffix: "rules" },
  { id: "overworld_underground_blue_gem_ore", block: "dec:blue_gem_ore", replaces: deepStone, biome: "overworld", size: 4, attempts: 6, height: [-64, 64], featureVersion: "1.16.200", ruleVersion: "1.16.200" },
  { id: "overworld_underground_red_gem_ore", block: "dec:red_gem_ore", replaces: deepStone, biome: "overworld", size: 4, attempts: 8, height: [-64, 32], featureVersion: "1.16.200", ruleVersion: "1.16.200" },
  { id: "overworld_underground_stream_ore", block: "dec:stream_ore", replaces: stone, biome: "overworld", size: 5, attempts: 7, height: [0, 32], featureVersion: "1.16.200", ruleVersion: "1.16.200" },
  { id: "overworld_underground_uranium_ore", block: "dec:uranium_ore", replaces: stone, biome: "overworld", size: 4, attempts: 7, height: [0, 21], featureVersion: "1.13.0", ruleVersion: "1.13.0" },
];
