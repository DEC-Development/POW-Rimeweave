import {
  block_fan_flower_crop,
  block_gold_flower_crop,
  block_leaves_flower_crop,
  block_nether_dandelion_crop,
  block_nether_stick_flower_crop,
} from "../blocks/crops.mts";
import { vanillaBlocks as vanilla } from "@dec-development/rimeweave/vanilla";
import { defineFeature, type UndergroundFeature } from "@dec-development/rimeweave/worldgen";

const lushCaves = {
  biomes: b => b.lushCaves && !b.river && !b.lakes, height: [-63, 64],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.clay, vanilla.moss_block],
} as const satisfies Omit<UndergroundFeature, "block" | "attempts">;
const crimsonForest = {
  biomes: b => b.crimsonForest, height: [0, 128],
  ground: [vanilla.netherrack, vanilla.nether_wart_block, vanilla.crimson_nylium],
} as const satisfies Omit<UndergroundFeature, "block" | "attempts">;

defineFeature({ block: block_fan_flower_crop, ...lushCaves, attempts: 50 });
defineFeature({ block: block_leaves_flower_crop, ...lushCaves, attempts: 50 });
defineFeature({ block: block_gold_flower_crop, ...crimsonForest, attempts: 10 });
defineFeature({ block: block_nether_dandelion_crop, ...crimsonForest, attempts: 20 });
defineFeature({ block: block_nether_stick_flower_crop, ...crimsonForest, attempts: 20 });
