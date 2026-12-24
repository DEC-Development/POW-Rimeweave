/** 主世界单方块地物。概率为每次尝试的百分比。 */
export interface SurfaceFeature {
  readonly id: string;
  readonly block: `dec:${string}`;
  readonly biome?: string;
  readonly excludeBiomes?: readonly string[];
  readonly avoidWater?: boolean;
  readonly atOriginHeight?: boolean;
  readonly enforceSurvival?: boolean;
  readonly placedFeature?: `dec:${string}`;
  readonly attempts: number;
  readonly chance: number;
  readonly replace: readonly string[];
  readonly ground: readonly string[];
}

/** 鱼腥草地物先在区块内抽样，再使用单方块的放置与生存限制。 */
export const houttuyniaScatter = {
  id: "scatter_houttuynia_crop_feature", target: "dec:houttuynia_crop_feature",
  attempts: 10, chance: 20, horizontalRange: [0, 15],
} as const;

// 地表散布规则分别指定尝试次数、群系和水下放置限制。
export const surfaceFeatures: readonly SurfaceFeature[] = [
  {
    id: "frozen_crate", block: "dec:frozen_crate", biome: "frozen", avoidWater: false,
    attempts: 30, chance: 3,
    replace: ["minecraft:air", "minecraft:snow", "minecraft:snow_layer"],
    ground: ["minecraft:grass", "minecraft:sand", "minecraft:stone", "minecraft:snow"],
  },
  {
    // 原规则使用固定 y=0，不能替换成地表高度采样。
    id: "houttuynia_crop", block: "dec:houttuynia_crop", biome: "forest", atOriginHeight: true,
    placedFeature: "dec:scatter_houttuynia_crop_feature",
    attempts: 1, chance: 2, replace: ["minecraft:air"], ground: ["minecraft:grass"],
  },
  {
    id: "small_stone", block: "dec:small_stone_block_entity", avoidWater: false, enforceSurvival: false,
    excludeBiomes: ["beach", "ocean", "river", "lakes", "nether", "the_end"],
    attempts: 60, chance: 4, replace: ["minecraft:air"], ground: ["minecraft:grass", "minecraft:sand", "minecraft:stone"],
  },
  {
    id: "stone_heap", block: "dec:stone_heap", avoidWater: false,
    excludeBiomes: ["beach", "ocean", "river", "lakes", "nether", "the_end"],
    attempts: 40, chance: 2, replace: ["minecraft:air"], ground: ["minecraft:grass", "minecraft:sand", "minecraft:stone"],
  },
  {
    id: "baby_blue_eyes_flower_crop", block: "dec:baby_blue_eyes_flower_crop", biome: "plains",
    attempts: 1, chance: 0.5,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "balloon_flower_crop", block: "dec:balloon_flower_crop", biome: "mountain",
    attempts: 1, chance: 3,
    replace: ["minecraft:air", "minecraft:snow_layer"],
    ground: ["minecraft:grass", "minecraft:dirt", "minecraft:stone", "minecraft:snow", "minecraft:gravel"],
  },
  {
    id: "bracken_crop", block: "dec:bracken_crop", biome: "forest",
    attempts: 30, chance: 40,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass"],
  },
  {
    id: "breeze_flower_crop", block: "dec:breeze_flower_crop", biome: "plains",
    attempts: 1, chance: 0.5,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "butter_flower_crop", block: "dec:butter_flower_crop", biome: "flower_forest",
    attempts: 1, chance: 0.6,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "butterfly_pea_crop", block: "dec:butterfly_pea_crop", biome: "flower_forest",
    attempts: 1, chance: 0.6,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "cloud_flower_crop", block: "dec:cloud_flower_crop", biome: "mountain",
    attempts: 1, chance: 3,
    replace: ["minecraft:air", "minecraft:snow_layer"],
    ground: ["minecraft:grass", "minecraft:dirt", "minecraft:stone", "minecraft:snow", "minecraft:gravel"],
  },
  {
    id: "crate", block: "dec:crate", biome: "plains",
    attempts: 30, chance: 2,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:sand", "minecraft:stone"],
  },
  {
    id: "crinum_crop", block: "dec:crinum_crop", biome: "flower_forest",
    attempts: 1, chance: 0.6,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "dandelion_crop", block: "dec:dandelion_crop", biome: "savanna",
    attempts: 1, chance: 10,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "depart_grass_crop", block: "dec:depart_grass_crop", biome: "plains",
    attempts: 1, chance: 0.5,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "desert_fan_flower_crop", block: "dec:desert_fan_flower_crop", biome: "desert",
    attempts: 1, chance: 0.6,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt", "minecraft:sand", "minecraft:gravel"],
  },
  {
    id: "frozen_mirror_flower_crop", block: "dec:frozen_mirror_flower_crop", biome: "frozen",
    attempts: 1, chance: 0.5,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt", "minecraft:snow"],
  },
  {
    id: "hammer_flower_crop", block: "dec:hammer_flower_crop", biome: "plains",
    attempts: 1, chance: 0.5,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "lamp_flower_crop", block: "dec:lamp_flower_crop", biome: "flower_forest",
    attempts: 1, chance: 0.6,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "maple_flower_crop", block: "dec:maple_flower_crop", biome: "frozen",
    attempts: 1, chance: 0.5,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt", "minecraft:snow"],
  },
  {
    id: "mock_strawberry_crop", block: "dec:mock_strawberry_crop", biome: "swamp",
    attempts: 1, chance: 9,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt", "minecraft:mud", "minecraft:muddy_mangrove_roots"],
  },
  {
    id: "mouth_flower_crop", block: "dec:mouth_flower_crop", biome: "flower_forest",
    attempts: 1, chance: 0.6,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "pink_dandelion_crop", block: "dec:pink_dandelion_crop", biome: "cherry_grove",
    attempts: 1, chance: 5,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "pink_fan_flower_crop", block: "dec:pink_fan_flower_crop", biome: "flower_forest",
    attempts: 1, chance: 0.6,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "rosemary_crop", block: "dec:rosemary_crop", biome: "plains",
    attempts: 1, chance: 0.5,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "russet_grass_crop", block: "dec:russet_grass_crop", biome: "desert",
    attempts: 1, chance: 0.6,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt", "minecraft:sand", "minecraft:gravel"],
  },
  {
    id: "snow_flower_crop", block: "dec:snow_flower_crop", biome: "frozen",
    attempts: 1, chance: 0.5,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt", "minecraft:snow"],
  },
  {
    id: "snow_lotus_crop", block: "dec:snow_lotus_crop", biome: "mountain",
    attempts: 1, chance: 3,
    replace: ["minecraft:air", "minecraft:snow_layer"],
    ground: ["minecraft:grass", "minecraft:dirt", "minecraft:stone", "minecraft:snow", "minecraft:gravel"],
  },
  {
    id: "spark_flower_crop", block: "dec:spark_flower_crop", biome: "plains",
    attempts: 1, chance: 0.5,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "spell_flower_crop", block: "dec:spell_flower_crop", biome: "desert",
    attempts: 1, chance: 0.6,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt", "minecraft:sand", "minecraft:gravel"],
  },
  {
    id: "star_flower_crop", block: "dec:star_flower_crop", biome: "mountain",
    attempts: 1, chance: 3,
    replace: ["minecraft:air", "minecraft:snow_layer"],
    ground: ["minecraft:grass", "minecraft:dirt", "minecraft:stone", "minecraft:snow", "minecraft:gravel"],
  },
  {
    id: "stick_flower_crop", block: "dec:stick_flower_crop", biome: "flower_forest",
    attempts: 1, chance: 0.6,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "thyme_crop", block: "dec:thyme_crop", biome: "plains",
    attempts: 1, chance: 0.5,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt"],
  },
  {
    id: "wither_cone_crop", block: "dec:wither_cone_crop", biome: "desert",
    attempts: 1, chance: 0.6,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt", "minecraft:sand", "minecraft:gravel"],
  },
  {
    id: "yellow_butterfly_flower_crop", block: "dec:yellow_butterfly_flower_crop", biome: "desert",
    attempts: 1, chance: 0.6,
    replace: ["minecraft:air"],
    ground: ["minecraft:grass", "minecraft:dirt", "minecraft:sand", "minecraft:gravel"],
  },
];
