import { blockRef } from "@dec-development/rimeweave/resource";
import { box, compound, stamp, template } from "@dec-development/rimeweave/worldgen";
import { frostCourt } from "./mistvale-citadels.mts";

const brick = blockRef("ice_brick_block"), cobalt = blockRef("blue_ice_brick_block"),
  lantern = blockRef("ice_lantern"), seal = blockRef("chiseled_ice_brick"), snow = blockRef("snow_brick_block");
const white = "minecraft:calcite", blue = "minecraft:blue_ice", pack = "minecraft:packed_ice";

// 原塔的四条冰臂在塔内 Y136 出挑。只向外续桥，保留塔内的机关和登塔路线。
const bridge = template("winter_span",
  box(cobalt, [-1, 0, -52], [1, 0, -31]),
  box(blue, [0, 0, -52], [0, 0, -31]),
  box(white, [-2, 0, -50], [-2, 1, -34]), box(white, [2, 0, -50], [2, 1, -34]),
  box(brick, [-2, 1, -45], [-2, 1, -39]), box(brick, [2, 1, -45], [2, 1, -39]),
  box(seal, [-2, 1, -49], [-2, 2, -49]), box(seal, [2, 1, -49], [2, 2, -49]),
  box(lantern, [-2, 3, -49]), box(lantern, [2, 3, -49]),
  box(lantern, [-2, 1, -42]), box(lantern, [2, 1, -42]),
  box(lantern, [-2, 2, -35]), box(lantern, [2, 2, -35]),
);
const icicle = template("winter_rime",
  box(pack, [-3, 0, -2], [3, 2, 2]), box(pack, [-2, 0, -3], [2, 3, 3]),
  box(blue, [-2, 2, -1], [0, 7, 1]), box(blue, [-1, 7, -1], [0, 11, 0]),
  box(pack, [-2, 8, 0], [-1, 15, 0]), box(white, [-1, 16, 0]),
  box(pack, [2, 2, 0], [3, 7, 1]), box(blue, [3, 7, 1], [3, 10, 1]),
  box(blue, [0, 0, -4], [1, 5, -2]), box(white, [1, 6, -3]), box(lantern, [-1, 4, -2]),
);
const waymark = template("winter_waymark",
  box(cobalt, [-1, 0, -1], [1, 1, 1]), box(seal, [0, 2, 0]),
  box(brick, [0, 3, 0], [0, 5, 0]), box(white, [-1, 6, 0], [1, 6, 0]),
  box(lantern, [0, 7, 0]), box(blue, [0, 8, 0], [0, 9, 0]),
  box(pack, [-1, 5, 0]), box(pack, [1, 5, 0]),
);
// 塔基周围保留雪原，断开的步道朝四个入口延伸。角上的冰脊分隔地面庭院。
const approach = template("winter_approach",
  box(snow, [-3, 0, -49], [3, 0, -32]), box(brick, [-1, 0, -48], [1, 0, -32]),
  box(cobalt, [0, 0, -46], [0, 0, -33]), box(seal, [0, 0, -40]),
  box(blue, [4, 0, -44], [9, 0, -41]), box(pack, [8, 0, -45], [17, 0, -42]),
  box(blue, [13, 0, -43], [18, 0, -39]), box(pack, [17, 0, -41], [25, 0, -38]),
  box(blue, [23, 0, -39], [28, 0, -36]), box(pack, [26, 0, -37], [32, 0, -35]),
  ...stamp(waymark, [-5, 0, -35]), ...stamp(waymark, [5, 0, -35]),
  ...stamp(waymark, [21, 0, -40]), ...stamp(icicle, [34, 0, -30]),
  ...stamp(icicle, [31, 0, -32], 1), ...stamp(icicle, [39, 0, -20], 2),
  ...stamp(icicle, [42, 0, -15], 3), ...stamp(icicle, [45, 0, -17]),
);

// 地表 Y11。迁移版拆出了 10 层地基和 236 层主塔，地基的上接点对齐主塔 (32,0,31)。
// 雪花塔和亭子底面的雪花分别在 Y15，北面祭坛在 Y29，均与冰臂齐平。
export const winterCity = compound("winter_city", [
  { path: "everlasting_winter_city/beard", at: [-25, 1, -27], size: [52, 10, 54] },
  { path: "everlasting_winter_city/everlasting_winter_tower", at: [-31, 11, -31], size: [64, 236, 64] },
  { path: "everlasting_winter_city/tower_4", at: [-12, 118, -72], size: [25, 88, 25] },
  { path: "everlasting_winter_city/tower_1", at: [-73, 132, -13], size: [27, 67, 27] },
  { path: "everlasting_winter_city/top_1_reward_2", at: [-62, 176, -2], size: [5, 8, 5] },
  { path: "everlasting_winter_city/tower_1", at: [47, 132, -13], size: [27, 67, 27] },
  { path: "everlasting_winter_city/top_1_monster_1", at: [58, 176, -2], size: [5, 8, 5] },
  { path: "everlasting_winter_city/tower_2", at: [-13, 132, 47], size: [27, 37, 27] },
  { path: "everlasting_winter_city/top_2_reward_2", at: [-2, 149, 58], size: [5, 6, 5] },

  // 下层漂浮带沿主塔的高低错开的拼图口分布。内侧从半空吊下，外侧留出信标的轮廓。
  { path: "everlasting_winter_city/tower_3", at: [-62, 50, -47], size: [24, 46, 24] },
  { path: "everlasting_winter_city/tower_3", at: [38, 76, 25], size: [24, 46, 24] },
  { path: "everlasting_winter_city/tower_2", at: [-56, 82, 29], size: [27, 37, 27] },
  { path: "everlasting_winter_city/top_2_monster_2", at: [-45, 99, 40], size: [5, 6, 5] },
  { path: "everlasting_winter_city/snow_beacon", at: [31, 44, -59], size: [25, 69, 25] },
  { path: "everlasting_winter_city/snow_torch", at: [-43, 41, 11], size: [16, 41, 16] },
  { path: "everlasting_winter_city/snow_torch", at: [18, 56, 35], size: [16, 41, 16] },
  { path: "everlasting_winter_city/ice_crystal_1", at: [35, 53, -12], size: [15, 21, 15] },
  { path: "everlasting_winter_city/ice_crystal_2", at: [34, 106, -22], size: [15, 25, 15] },
  { path: "everlasting_winter_city/ice_crystal_3", at: [-46, 108, -22], size: [15, 23, 15] },
  { path: "everlasting_winter_city/ice_crystal_3", at: [-21, 71, -49], size: [15, 23, 15] },
  { path: "everlasting_winter_city/ice_crystal_1", at: [-19, 112, 36], size: [15, 21, 15] },
],
  ...stamp(bridge, [0, 147, 0]), ...stamp(bridge, [0, 147, 0], 1),
  ...stamp(bridge, [0, 147, 0], 2), ...stamp(bridge, [0, 147, 0], 3),
  ...stamp(approach, [0, 11, 0]), ...stamp(approach, [0, 11, 0], 1),
  ...stamp(approach, [0, 11, 0], 2), ...stamp(approach, [0, 11, 0], 3),
  ...stamp(frostCourt, [0, 11, -68]),
  box("minecraft:air", [-2, 12, -49], [2, 17, -47]),
  box(snow, [-2, 11, -49], [2, 11, -45]),
  box(brick, [0, 11, -48], [0, 11, -32]),
  box(blockRef("mist_cache"), [-4, 12, -41]),
);
