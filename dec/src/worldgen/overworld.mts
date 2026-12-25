import { vanillaBlocks as vanilla } from "@dec-development/rimeweave/vanilla";
import * as blocks from "../blocks/references.mts";
import type { SurfaceFeature } from "@dec-development/rimeweave/worldgen";

const inland: SurfaceFeature["biomes"] = b => !b.beach && !b.ocean && !b.river && !b.lakes && !b.nether && !b.end;

// 地表散布规则分别指定尝试次数、群系和水下放置限制。
export const surfaceFeatures: readonly SurfaceFeature[] = [
  {
    id: "frozen_crate", block: blocks.block_frozen_crate, biomes: b => b.frozen, avoidWater: false,
    attempts: 30, chance: 3,
    replace: [vanilla.air, vanilla.snow_block, vanilla.snow],
    ground: [vanilla.grass_block, vanilla.sand, vanilla.stone, vanilla.snow_block],
  },
  {
    // 原规则使用固定 y=0，不能替换成地表高度采样。
    id: "houttuynia_crop", block: blocks.block_houttuynia_crop, biomes: b => b.forest, atOriginHeight: true,
    scatter: { attempts: 10, chance: 20, horizontalRange: [0, 15] },
    attempts: 1, chance: 2, replace: [vanilla.air], ground: [vanilla.grass_block],
  },
  {
    id: "small_stone", block: blocks.block_small_stone_block_entity, avoidWater: false, enforceSurvival: false,
    biomes: inland,
    attempts: 60, chance: 4, replace: [vanilla.air], ground: [vanilla.grass_block, vanilla.sand, vanilla.stone],
  },
  {
    id: "stone_heap", block: blocks.block_stone_heap, avoidWater: false,
    biomes: inland,
    attempts: 40, chance: 2, replace: [vanilla.air], ground: [vanilla.grass_block, vanilla.sand, vanilla.stone],
  },
  {
    id: "baby_blue_eyes_flower_crop", block: blocks.block_baby_blue_eyes_flower_crop, biomes: b => b.plains,
    attempts: 1, chance: 0.5,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "balloon_flower_crop", block: blocks.block_balloon_flower_crop, biomes: b => b.mountain,
    attempts: 1, chance: 3,
    replace: [vanilla.air, vanilla.snow],
    ground: [vanilla.grass_block, vanilla.dirt, vanilla.stone, vanilla.snow_block, vanilla.gravel],
  },
  {
    id: "bracken_crop", block: blocks.block_bracken_crop, biomes: b => b.forest,
    attempts: 30, chance: 40,
    replace: [vanilla.air],
    ground: [vanilla.grass_block],
  },
  {
    id: "breeze_flower_crop", block: blocks.block_breeze_flower_crop, biomes: b => b.plains,
    attempts: 1, chance: 0.5,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "butter_flower_crop", block: blocks.block_butter_flower_crop, biomes: b => b.flowerForest,
    attempts: 1, chance: 0.6,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "butterfly_pea_crop", block: blocks.block_butterfly_pea_crop, biomes: b => b.flowerForest,
    attempts: 1, chance: 0.6,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "cloud_flower_crop", block: blocks.block_cloud_flower_crop, biomes: b => b.mountain,
    attempts: 1, chance: 3,
    replace: [vanilla.air, vanilla.snow],
    ground: [vanilla.grass_block, vanilla.dirt, vanilla.stone, vanilla.snow_block, vanilla.gravel],
  },
  {
    id: "crate", block: blocks.block_crate, biomes: b => b.plains,
    attempts: 30, chance: 2,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.sand, vanilla.stone],
  },
  {
    id: "crinum_crop", block: blocks.block_crinum_crop, biomes: b => b.flowerForest,
    attempts: 1, chance: 0.6,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "dandelion_crop", block: blocks.block_dandelion_crop, biomes: b => b.savanna,
    attempts: 1, chance: 10,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "depart_grass_crop", block: blocks.block_depart_grass_crop, biomes: b => b.plains,
    attempts: 1, chance: 0.5,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "desert_fan_flower_crop", block: blocks.block_desert_fan_flower_crop, biomes: b => b.desert,
    attempts: 1, chance: 0.6,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt, vanilla.sand, vanilla.gravel],
  },
  {
    id: "frozen_mirror_flower_crop", block: blocks.block_frozen_mirror_flower_crop, biomes: b => b.frozen,
    attempts: 1, chance: 0.5,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt, vanilla.snow_block],
  },
  {
    id: "hammer_flower_crop", block: blocks.block_hammer_flower_crop, biomes: b => b.plains,
    attempts: 1, chance: 0.5,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "lamp_flower_crop", block: blocks.block_lamp_flower_crop, biomes: b => b.flowerForest,
    attempts: 1, chance: 0.6,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "maple_flower_crop", block: blocks.block_maple_flower_crop, biomes: b => b.frozen,
    attempts: 1, chance: 0.5,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt, vanilla.snow_block],
  },
  {
    id: "mock_strawberry_crop", block: blocks.block_mock_strawberry_crop, biomes: b => b.swamp,
    attempts: 1, chance: 9,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt, vanilla.mud, vanilla.muddy_mangrove_roots],
  },
  {
    id: "mouth_flower_crop", block: blocks.block_mouth_flower_crop, biomes: b => b.flowerForest,
    attempts: 1, chance: 0.6,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "pink_dandelion_crop", block: blocks.block_pink_dandelion_crop, biomes: b => b.cherryGrove,
    attempts: 1, chance: 5,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "pink_fan_flower_crop", block: blocks.block_pink_fan_flower_crop, biomes: b => b.flowerForest,
    attempts: 1, chance: 0.6,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "rosemary_crop", block: blocks.block_rosemary_crop, biomes: b => b.plains,
    attempts: 1, chance: 0.5,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "russet_grass_crop", block: blocks.block_russet_grass_crop, biomes: b => b.desert,
    attempts: 1, chance: 0.6,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt, vanilla.sand, vanilla.gravel],
  },
  {
    id: "snow_flower_crop", block: blocks.block_snow_flower_crop, biomes: b => b.frozen,
    attempts: 1, chance: 0.5,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt, vanilla.snow_block],
  },
  {
    id: "snow_lotus_crop", block: blocks.block_snow_lotus_crop, biomes: b => b.mountain,
    attempts: 1, chance: 3,
    replace: [vanilla.air, vanilla.snow],
    ground: [vanilla.grass_block, vanilla.dirt, vanilla.stone, vanilla.snow_block, vanilla.gravel],
  },
  {
    id: "spark_flower_crop", block: blocks.block_spark_flower_crop, biomes: b => b.plains,
    attempts: 1, chance: 0.5,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "spell_flower_crop", block: blocks.block_spell_flower_crop, biomes: b => b.desert,
    attempts: 1, chance: 0.6,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt, vanilla.sand, vanilla.gravel],
  },
  {
    id: "star_flower_crop", block: blocks.block_star_flower_crop, biomes: b => b.mountain,
    attempts: 1, chance: 3,
    replace: [vanilla.air, vanilla.snow],
    ground: [vanilla.grass_block, vanilla.dirt, vanilla.stone, vanilla.snow_block, vanilla.gravel],
  },
  {
    id: "stick_flower_crop", block: blocks.block_stick_flower_crop, biomes: b => b.flowerForest,
    attempts: 1, chance: 0.6,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "thyme_crop", block: blocks.block_thyme_crop, biomes: b => b.plains,
    attempts: 1, chance: 0.5,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt],
  },
  {
    id: "wither_cone_crop", block: blocks.block_wither_cone_crop, biomes: b => b.desert,
    attempts: 1, chance: 0.6,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt, vanilla.sand, vanilla.gravel],
  },
  {
    id: "yellow_butterfly_flower_crop", block: blocks.block_yellow_butterfly_flower_crop, biomes: b => b.desert,
    attempts: 1, chance: 0.6,
    replace: [vanilla.air],
    ground: [vanilla.grass_block, vanilla.dirt, vanilla.sand, vanilla.gravel],
  },
];
