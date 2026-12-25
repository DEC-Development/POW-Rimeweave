import { vanillaBlocks as vanilla } from "@dec-development/rimeweave/vanilla";
import * as blocks from "../blocks/references.mts";
import type { CavePlant } from "@dec-development/rimeweave/worldgen";

const lushCaves = {
  biomes: b => b.lushCaves, height: [-63, 64], avoidWater: true,
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.clay, vanilla.moss_block],
} as const satisfies Omit<CavePlant, "block" | "attempts">;
const crimsonForest = {
  biomes: b => b.crimsonForest, height: [0, 128],
  ground: [vanilla.netherrack, vanilla.nether_wart_block, vanilla.crimson_nylium],
} as const satisfies Omit<CavePlant, "block" | "attempts">;

export const cavePlants: readonly CavePlant[] = [
  { block: blocks.block_fan_flower_crop, ...lushCaves, attempts: 50 },
  { block: blocks.block_leaves_flower_crop, ...lushCaves, attempts: 50 },
  { block: blocks.block_gold_flower_crop, ...crimsonForest, attempts: 10 },
  { block: blocks.block_nether_dandelion_crop, ...crimsonForest, attempts: 20 },
  { block: blocks.block_nether_stick_flower_crop, ...crimsonForest, attempts: 20 },
];
