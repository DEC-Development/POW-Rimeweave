import { block_small_stone_block_entity, block_stone_heap } from "../blocks/construction.mts";
import {
  block_baby_blue_eyes_flower_crop,
  block_balloon_flower_crop,
  block_bracken_crop,
  block_breeze_flower_crop,
  block_butter_flower_crop,
  block_butterfly_pea_crop,
  block_cloud_flower_crop,
  block_crinum_crop,
  block_dandelion_crop,
  block_depart_grass_crop,
  block_desert_fan_flower_crop,
  block_frozen_mirror_flower_crop,
  block_hammer_flower_crop,
  block_houttuynia_crop,
  block_lamp_flower_crop,
  block_maple_flower_crop,
  block_mock_strawberry_crop,
  block_mouth_flower_crop,
  block_pink_dandelion_crop,
  block_pink_fan_flower_crop,
  block_rosemary_crop,
  block_russet_grass_crop,
  block_snow_flower_crop,
  block_snow_lotus_crop,
  block_spark_flower_crop,
  block_spell_flower_crop,
  block_star_flower_crop,
  block_stick_flower_crop,
  block_thyme_crop,
  block_wither_cone_crop,
  block_yellow_butterfly_flower_crop,
} from "../blocks/crops.mts";
import { block_crate, block_frozen_crate } from "../blocks/devices.mts";
import { vanillaBlocks as vanilla } from "@dec-development/rimeweave/vanilla";
import { defineFeature, type BiomeFilter } from "@dec-development/rimeweave/worldgen";

const inland: BiomeFilter = b => !b.beach && !b.ocean && !b.river && !b.lakes && !b.nether && !b.end;

// 地表散布规则分别指定尝试次数、群系和水下放置限制。
defineFeature({
  id: "frozen_crate", block: block_frozen_crate, biomes: b => b.frozen,
  attempts: 30, chance: 3,
  replace: [vanilla.air, vanilla.snow_block, vanilla.snow],
  ground: [vanilla.grass_block, vanilla.sand, vanilla.stone, vanilla.snow_block],
});

defineFeature({
  // 原规则使用固定 y=0，不能替换成地表高度采样。
  id: "houttuynia_crop", block: block_houttuynia_crop, biomes: b => b.forest && !b.river && !b.lakes, atOriginHeight: true,
  scatter: { attempts: 10, chance: 20, horizontalRange: [0, 15] },
  attempts: 1, chance: 2, replace: [vanilla.air], ground: [vanilla.grass_block],
});

defineFeature({
  id: "small_stone", block: block_small_stone_block_entity, enforceSurvival: false,
  biomes: inland,
  attempts: 60, chance: 4, replace: [vanilla.air], ground: [vanilla.grass_block, vanilla.sand, vanilla.stone],
});

defineFeature({
  id: "stone_heap", block: block_stone_heap,
  biomes: inland,
  attempts: 40, chance: 2, replace: [vanilla.air], ground: [vanilla.grass_block, vanilla.sand, vanilla.stone],
});

defineFeature({
  id: "baby_blue_eyes_flower_crop", block: block_baby_blue_eyes_flower_crop, biomes: b => b.plains && !b.river && !b.lakes,
  attempts: 1, chance: 0.5,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "balloon_flower_crop", block: block_balloon_flower_crop, biomes: b => b.mountain && !b.river && !b.lakes,
  attempts: 1, chance: 3,
  replace: [vanilla.air, vanilla.snow],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.stone, vanilla.snow_block, vanilla.gravel],
});

defineFeature({
  id: "bracken_crop", block: block_bracken_crop, biomes: b => b.forest && !b.river && !b.lakes,
  attempts: 30, chance: 40,
  replace: [vanilla.air],
  ground: [vanilla.grass_block],
});

defineFeature({
  id: "breeze_flower_crop", block: block_breeze_flower_crop, biomes: b => b.plains && !b.river && !b.lakes,
  attempts: 1, chance: 0.5,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "butter_flower_crop", block: block_butter_flower_crop, biomes: b => b.flowerForest && !b.river && !b.lakes,
  attempts: 1, chance: 0.6,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "butterfly_pea_crop", block: block_butterfly_pea_crop, biomes: b => b.flowerForest && !b.river && !b.lakes,
  attempts: 1, chance: 0.6,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "cloud_flower_crop", block: block_cloud_flower_crop, biomes: b => b.mountain && !b.river && !b.lakes,
  attempts: 1, chance: 3,
  replace: [vanilla.air, vanilla.snow],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.stone, vanilla.snow_block, vanilla.gravel],
});

defineFeature({
  id: "crate", block: block_crate, biomes: b => b.plains && !b.river && !b.lakes,
  attempts: 30, chance: 2,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.sand, vanilla.stone],
});

defineFeature({
  id: "crinum_crop", block: block_crinum_crop, biomes: b => b.flowerForest && !b.river && !b.lakes,
  attempts: 1, chance: 0.6,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "dandelion_crop", block: block_dandelion_crop, biomes: b => b.savanna && !b.river && !b.lakes,
  attempts: 1, chance: 10,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "depart_grass_crop", block: block_depart_grass_crop, biomes: b => b.plains && !b.river && !b.lakes,
  attempts: 1, chance: 0.5,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "desert_fan_flower_crop", block: block_desert_fan_flower_crop, biomes: b => b.desert && !b.river && !b.lakes,
  attempts: 1, chance: 0.6,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.sand, vanilla.gravel],
});

defineFeature({
  id: "frozen_mirror_flower_crop", block: block_frozen_mirror_flower_crop, biomes: b => b.frozen && !b.river && !b.lakes,
  attempts: 1, chance: 0.5,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.snow_block],
});

defineFeature({
  id: "hammer_flower_crop", block: block_hammer_flower_crop, biomes: b => b.plains && !b.river && !b.lakes,
  attempts: 1, chance: 0.5,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "lamp_flower_crop", block: block_lamp_flower_crop, biomes: b => b.flowerForest && !b.river && !b.lakes,
  attempts: 1, chance: 0.6,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "maple_flower_crop", block: block_maple_flower_crop, biomes: b => b.frozen && !b.river && !b.lakes,
  attempts: 1, chance: 0.5,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.snow_block],
});

defineFeature({
  id: "mock_strawberry_crop", block: block_mock_strawberry_crop, biomes: b => b.swamp && !b.river && !b.lakes,
  attempts: 1, chance: 9,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.mud, vanilla.muddy_mangrove_roots],
});

defineFeature({
  id: "mouth_flower_crop", block: block_mouth_flower_crop, biomes: b => b.flowerForest && !b.river && !b.lakes,
  attempts: 1, chance: 0.6,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "pink_dandelion_crop", block: block_pink_dandelion_crop, biomes: b => b.cherryGrove && !b.river && !b.lakes,
  attempts: 1, chance: 5,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "pink_fan_flower_crop", block: block_pink_fan_flower_crop, biomes: b => b.flowerForest && !b.river && !b.lakes,
  attempts: 1, chance: 0.6,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "rosemary_crop", block: block_rosemary_crop, biomes: b => b.plains && !b.river && !b.lakes,
  attempts: 1, chance: 0.5,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "russet_grass_crop", block: block_russet_grass_crop, biomes: b => b.desert && !b.river && !b.lakes,
  attempts: 1, chance: 0.6,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.sand, vanilla.gravel],
});

defineFeature({
  id: "snow_flower_crop", block: block_snow_flower_crop, biomes: b => b.frozen && !b.river && !b.lakes,
  attempts: 1, chance: 0.5,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.snow_block],
});

defineFeature({
  id: "snow_lotus_crop", block: block_snow_lotus_crop, biomes: b => b.mountain && !b.river && !b.lakes,
  attempts: 1, chance: 3,
  replace: [vanilla.air, vanilla.snow],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.stone, vanilla.snow_block, vanilla.gravel],
});

defineFeature({
  id: "spark_flower_crop", block: block_spark_flower_crop, biomes: b => b.plains && !b.river && !b.lakes,
  attempts: 1, chance: 0.5,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "spell_flower_crop", block: block_spell_flower_crop, biomes: b => b.desert && !b.river && !b.lakes,
  attempts: 1, chance: 0.6,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.sand, vanilla.gravel],
});

defineFeature({
  id: "star_flower_crop", block: block_star_flower_crop, biomes: b => b.mountain && !b.river && !b.lakes,
  attempts: 1, chance: 3,
  replace: [vanilla.air, vanilla.snow],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.stone, vanilla.snow_block, vanilla.gravel],
});

defineFeature({
  id: "stick_flower_crop", block: block_stick_flower_crop, biomes: b => b.flowerForest && !b.river && !b.lakes,
  attempts: 1, chance: 0.6,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "thyme_crop", block: block_thyme_crop, biomes: b => b.plains && !b.river && !b.lakes,
  attempts: 1, chance: 0.5,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt],
});

defineFeature({
  id: "wither_cone_crop", block: block_wither_cone_crop, biomes: b => b.desert && !b.river && !b.lakes,
  attempts: 1, chance: 0.6,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.sand, vanilla.gravel],
});

defineFeature({
  id: "yellow_butterfly_flower_crop", block: block_yellow_butterfly_flower_crop, biomes: b => b.desert && !b.river && !b.lakes,
  attempts: 1, chance: 0.6,
  replace: [vanilla.air],
  ground: [vanilla.grass_block, vanilla.dirt, vanilla.sand, vanilla.gravel],
});
