import { vanillaBlocks as b } from "@dec-development/rimeweave/vanilla";
import { box, grove, stamp, template } from "@dec-development/rimeweave/worldgen";

// 赤岩的软层向内收，硬层形成挑檐。短岩柱也会独立生长在主塔之间。
const stack = template(
  "mv_stack",
  box(b.red_sandstone, [-2, 0, -1], [1, 4, 1]),
  box(b.orange_terracotta, [-1, 1, -2], [2, 3, 0]),
  box(b.brown_terracotta, [-2, 5, -1], [1, 5, 1]),
  box(b.orange_terracotta, [-1, 6, -1], [1, 9, 1]),
  box(b.red_terracotta, [-2, 7, 0], [-2, 10, 1]),
  box(b.yellow_terracotta, [-1, 10, -1], [1, 10, 1]),
  box(b.red_sandstone, [-1, 11, -1], [0, 14, 1]),
  box(b.red_terracotta, [-2, 15, -1], [1, 16, 1]),
  box(b.brown_terracotta, [-2, 17, -2], [1, 17, 1]),
  box(b.orange_terracotta, [-1, 18, -1], [1, 18, 0]),
);
const chimney = template(
  "mv_chimney",
  ...stamp(stack, [0, 0, 0]),
  ...stamp(stack, [-3, 0, 1], 2),
  box(b.red_sandstone, [-2, 1, 1], [1, 8, 3]),
  box(b.orange_terracotta, [1, 1, -2], [3, 6, 0]),
  box(b.red_terracotta, [1, 7, -2], [2, 16, 0]),
  box(b.red_sandstone, [-1, 18, -2], [2, 23, 1]),
  box(b.red_terracotta, [0, 24, -2], [2, 26, 0]),
  box(b.yellow_terracotta, [-1, 27, -2], [2, 27, 1]),
  box(b.orange_terracotta, [-2, 28, -2], [3, 31, 1]),
  box(b.red_terracotta, [-1, 29, -3], [2, 32, 2]),
  box(b.brown_terracotta, [-2, 33, -3], [3, 33, 2]),
  box(b.red_sandstone, [-1, 34, -2], [1, 35, 1]),
);

// 裂隙两侧高低不同的柱节。只让火光从剥落的柱面露出。
const basaltCluster = template(
  "mv_basalt_cluster",
  box(b.basalt, [-1, 0, 0], [0, 13, 1]),
  box(b.smooth_basalt, [0, 1, -1], [1, 18, 0]),
  box(b.basalt, [-1, 1, -2], [0, 8, -1]),
  box(b.blackstone, [-2, 0, -1], [-1, 5, 0]),
  box(b.smooth_basalt, [1, 1, 1], [2, 6, 1]),
  box(b.shroomlight, [0, 6, -1], [0, 11, -1]),
  box(b.shroomlight, [-1, 3, 1], [-1, 5, 1]),
  box(b.glowstone, [0, 9, -1]),
);
const basaltSpire = template(
  "mv_basalt_spire",
  ...stamp(basaltCluster, [0, 0, 0]),
  ...stamp(basaltCluster, [2, 2, 2], 1),
  ...stamp(basaltCluster, [-2, 1, -2], 3),
  box(b.basalt, [-2, 4, 0], [-1, 26, 1]),
  box(b.smooth_basalt, [-1, 10, -2], [0, 35, -1]),
  box(b.blackstone, [0, 12, 0], [1, 30, 1]),
  box(b.basalt, [1, 8, -2], [2, 22, -1]),
  box(b.shroomlight, [-1, 10, 0], [-1, 21, 0]),
  box(b.shroomlight, [0, 17, 0], [0, 24, 0]),
  box(b.glowstone, [0, 22, 0]),
);

// 魂谷的肋骨向脊柱弯回。残段只留一侧，完整的骨架中间可以穿行。
const tusk = template(
  "mv_tusk",
  box(b.bone_block, [-1, 0, -1], [0, 5, 1]),
  box(b.bone_block, [-2, 4, -1], [-1, 11, 0]),
  box(b.bone_block, [-1, 10, -1], [0, 14, 0]),
  box(b.bone_block, [0, 14, 0], [1, 16, 0]),
  box(b.bone_block, [2, 16, 0], [2, 17, 0]),
  box(b.soul_soil, [1, 0, 0]),
  box(b.warped_roots, [1, 1, 0]),
);
const ribArch = template(
  "mv_rib_arch",
  box(b.soul_soil, [-4, 0, -1], [4, 0, 1]),
  box(b.bone_block, [0, 0, -4], [0, 1, 4]),
  ...stamp(tusk, [-4, 0, 0]),
  ...stamp(tusk, [4, 0, 0], 2),
  box(b.bone_block, [-2, 17, 0], [0, 19, 0]),
  box(b.bone_block, [1, 18, 0], [2, 20, 0]),
  box(b.bone_block, [2, 17, 0]),
  box(b.bone_block, [-4, 1, 2], [0, 1, 2]),
  box(b.bone_block, [-5, 1, 2], [-4, 7, 2]),
  box(b.bone_block, [-4, 8, 2], [-4, 10, 2]),
  box(b.bone_block, [0, 1, -2], [4, 1, -2]),
  box(b.bone_block, [4, 2, -2], [4, 5, -2]),
);

// 紫晶向不同方向分叉，方解石镶边只留在一面和尖端。
const shard = template(
  "mv_shard",
  box(b.smooth_basalt, [-1, 0, -1], [1, 2, 1]),
  box(b.amethyst_block, [-1, 2, -1], [1, 6, 1]),
  box(b.calcite, [1, 3, -1], [1, 6, -1]),
  box(b.amethyst_block, [0, 7, -1], [2, 10, 1]),
  box(b.calcite, [2, 7, -1], [2, 10, -1]),
  box(b.amethyst_block, [1, 11, 0], [2, 13, 1]),
  box(b.amethyst_block, [2, 14, 0], [2, 15, 0]),
  box(b.calcite, [2, 16, 0]),
);
const fan = template(
  "mv_crystal_fan",
  ...stamp(shard, [-2, 0, 0], 2),
  ...stamp(shard, [1, 2, -2], 3),
  ...stamp(shard, [0, 1, 2], 1),
  box(b.smooth_basalt, [-1, 0, -2], [2, 3, 1]),
  box(b.amethyst_block, [-1, 4, -1], [2, 14, 1]),
  box(b.amethyst_block, [0, 14, -1], [3, 24, 1]),
  box(b.amethyst_block, [1, 25, -1], [4, 30, 1]),
  box(b.calcite, [2, 8, 1], [2, 13, 1]),
  box(b.calcite, [3, 14, 1], [3, 24, 1]),
  box(b.calcite, [4, 25, 1], [4, 30, 1]),
  box(b.amethyst_block, [2, 31, -1], [4, 33, 0]),
  box(b.amethyst_block, [3, 34, 0], [4, 35, 0]),
  box(b.calcite, [4, 36, 0]),
);

// 深板岩顺一条裂理向上倾斜，石片之间露出缝隙。
const blade = template(
  "mv_slate_blade",
  box(b.cobbled_deepslate, [-1, 0, -2], [0, 4, 2]),
  box(b.deepslate, [0, 3, -1], [1, 9, 2]),
  box(b.smooth_basalt, [1, 6, -2], [1, 13, 0]),
  box(b.deepslate, [1, 10, 0], [2, 16, 1]),
  box(b.cobbled_deepslate, [2, 17, 0], [2, 19, 0]),
  box(b.tuff, [-1, 4, 1], [-1, 7, 2]),
);
const fault = template(
  "mv_slate_fault",
  ...stamp(blade, [-3, 0, 0]),
  ...stamp(blade, [1, 1, -2]),
  box(b.cobbled_deepslate, [-2, 0, -1], [1, 8, 1]),
  box(b.deepslate, [-1, 8, -2], [0, 16, 3]),
  box(b.smooth_basalt, [0, 10, 1], [1, 22, 3]),
  box(b.deepslate, [0, 16, -2], [1, 26, 1]),
  box(b.deepslate, [1, 26, -1], [2, 32, 1]),
  box(b.cobbled_deepslate, [2, 32, 0], [2, 34, 1]),
);

// 沙海保留沙丘的长轮廓，风蚀窗和半截砂岩翼沿坡零星出现。
const sail = template(
  "mv_sand_sail",
  box(b.sandstone, [-1, 0, -2], [1, 3, 1]),
  box(b.smooth_sandstone, [-1, 4, -1], [0, 6, 1]),
  box(b.sandstone, [-1, 7, -2], [0, 10, 1]),
  box(b.sandstone, [-2, 8, -1], [-2, 11, 0]),
  box(b.smooth_sandstone, [-1, 11, -1], [0, 13, 0]),
);
const window = template(
  "mv_sand_window",
  ...stamp(sail, [-3, 0, 0]),
  ...stamp(sail, [3, 0, 0], 2),
  box(b.sandstone, [-3, 0, 0], [3, 1, 0]),
  box(b.sandstone, [-4, 11, -1], [-2, 15, 1]),
  box(b.sandstone, [2, 9, -1], [4, 14, 1]),
  box(b.smooth_sandstone, [-3, 14, -1], [3, 16, 1]),
  box(b.sandstone, [-5, 17, -2], [4, 18, 1]),
  box(b.smooth_sandstone, [-3, 19, -2], [3, 20, 0]),
  box(b.sandstone, [-4, 19, -1], [-2, 23, 1]),
  box(b.sandstone, [-3, 24, 0], [-2, 25, 0]),
);

export const mistvaleOutcrops = [
  grove("mv_hoodoos", { form: "rock", habitat: "ridge", biomes: ["badlands"], attempts: 2, chance: 0.29, maxSlope: 4 }, chimney),
  grove("mv_red_stacks", { form: "rock", habitat: "slope", biomes: ["badlands"], attempts: 3, chance: 0.52, maxSlope: 3 }, stack),
  grove("mv_lava_spires", { form: "rock", habitat: "slope", biomes: ["cinders"], attempts: 2, chance: 0.38, maxSlope: 5 }, basaltSpire),
  grove("mv_fissures", { form: "rock", habitat: "ridge", biomes: ["cinders"], attempts: 5, chance: 0.5, maxSlope: 3 }, basaltCluster),
  grove("mv_skeletons", { form: "rock", habitat: "open", biomes: ["soul_valley"], attempts: 2, chance: 0.32, maxSlope: 2 }, ribArch),
  grove("mv_tusks", { form: "rock", habitat: "slope", biomes: ["soul_valley"], attempts: 3, chance: 0.31, maxSlope: 3 }, tusk),
  grove("mv_crystal_gardens", { form: "rock", habitat: "slope", biomes: ["mind"], attempts: 3, chance: 0.57, maxSlope: 6 }, fan),
  grove("mv_crystal_beds", { form: "rock", habitat: "ridge", biomes: ["mind"], attempts: 5, chance: 0.57, maxSlope: 4 }, shard),
  grove("mv_faults", { form: "rock", habitat: "ridge", biomes: ["hollow"], attempts: 2, chance: 0.51, maxSlope: 6 }, fault),
  grove("mv_slabs", { form: "rock", habitat: "slope", biomes: ["hollow"], attempts: 5, chance: 0.56, maxSlope: 4 }, blade),
  grove("mv_sand_arches", { form: "rock", habitat: "open", biomes: ["guard_desert"], attempts: 2, chance: 0.15, maxSlope: 3 }, window),
  grove("mv_sails", { form: "rock", habitat: "slope", biomes: ["guard_desert"], attempts: 3, chance: 0.23, maxSlope: 3 }, sail),
] as const;
