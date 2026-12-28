import { blockRef } from "@dec-development/rimeweave/resource";
import { box, compound, stamp, template } from "@dec-development/rimeweave/worldgen";
import { watchFort } from "./mistvale-citadels.mts";
import { arcaneHall } from "./mistvale-sanctums.mts";
import { ashKeep, deepGarden } from "./mistvale-nether.mts";
import { denRifts } from "./mistvale-rifts.mts";
import { undergrowth } from "./mistvale-flora.mts";

// 按原召唤台的 X、Z 定位主楼。围寨、书院和外堡独立落在楼外，保留旧楼层与机关。
const cache = blockRef("mist_cache");
export const meadowTower = compound("plain_tower", [
  { path: "plain_tower", at: [-24, 0, -19], size: [49, 45, 39] },
],
  ...stamp(watchFort, [0, 12, 49]),
  box("minecraft:packed_mud", [-2, 12, 20], [2, 12, 27]),
);
export const enchantedHouse = compound("enchanted_house", [
  { path: "enchanted_house", at: [-16, 0, -9], size: [33, 28, 25] },
],
  ...stamp(arcaneHall, [0, 0, -35]),
  box("minecraft:stone_bricks", [-1, 0, -18], [1, 0, -10]),
);
// 灰烬城下层是熔池。沿北面外壁架两跑石阶，进上层城门，留下原来的地下宝库。
const air = "minecraft:air", basalt = "minecraft:polished_basalt", brick = "minecraft:polished_blackstone_bricks";
const ramp = template("castle_ramp",
  box(brick, [0, -1, -1], [0, 0, 1]), box(brick, [1, 0, -1], [1, 1, 1]),
  box(brick, [2, 1, -1], [2, 2, 1]), box(brick, [3, 2, -1], [3, 3, 1]),
  box(basalt, [0, -1, -2], [0, 1, -2]), box(basalt, [0, -1, 2], [0, 1, 2]),
  box("minecraft:shroomlight", [0, 2, -2]), box("minecraft:shroomlight", [0, 2, 2]),
);
export const ashCastle = compound("ash_castle", [
  { path: "ash_castle", at: [-32, 0, -31], size: [64, 82, 64] },
],
  ...stamp(ashKeep, [0, 5, -69]),
  box(brick, [-2, 5, -45], [2, 5, -34]), box(brick, [-29, 5, -38], [0, 5, -34]),
  box(basalt, [-23, 5, -35], [-22, 9, -33]), box(basalt, [-15, 5, -35], [-14, 17, -33]),
  box(basalt, [-11, 5, -35], [-10, 21, -33]), box(basalt, [-3, 5, -35], [-2, 29, -33]),
  ...stamp(ramp, [-27, 6, -33]), ...stamp(ramp, [-23, 10, -33]), ...stamp(ramp, [-19, 14, -33]),
  box(brick, [-15, 16, -34], [-12, 18, -32]),
  ...stamp(ramp, [-11, 19, -33]), ...stamp(ramp, [-7, 23, -33]), ...stamp(ramp, [-3, 27, -33]),
  box(brick, [1, 29, -34], [3, 31, -25]), box(air, [1, 32, -30], [3, 35, -24]),
);
export const crimsonGarden = compound("deep_garden", [
  { path: "deep_garden", at: [-30, 0, -30], size: [61, 45, 61] },
],
  ...stamp(deepGarden, [0, 1, 63]),
  box("minecraft:crimson_nylium", [-4, 1, 31], [4, 1, 42]),
  box("minecraft:red_nether_brick", [-2, 1, 19], [2, 1, 29]),
  box(air, [-1, 2, 20], [1, 5, 24]), box("minecraft:shroomlight", [0, 6, 24]),
);

// 根系沿原树四个拼图口延伸，穿过地下接到四棵卫树。
const giant = "magic_forest/giant_tree", treeSize = [24, 44, 20] as const;
const oak = "minecraft:dark_oak_wood", board = "minecraft:dark_oak_planks";
const limb = template("canopy_steps",
  box(air, [-1, 1, -3], [1, 6, 0]),
  box(board, [-1, -1, 0], [1, 0, 0]), box(board, [-1, 0, -1], [1, 1, -1]),
  box(board, [-1, 1, -2], [1, 2, -2]), box(board, [-1, 2, -3], [1, 3, -3]),
  box(oak, [1, -1, -1], [6, -1, 0]), box(oak, [-2, -1, 0], [-2, 1, 0]),
  box("minecraft:shroomlight", [-2, 2, 0]),
);
export const magicForest = compound("magic_forest", [
  { path: "magic_forest/magic_tree", at: [-28, 1, -28], size: [60, 59, 61] },
  { path: "magic_forest/root_1", at: [16, 1, -11], size: [64, 1, 4] },
  { path: "magic_forest/root_2", at: [-63, 2, 0], size: [48, 1, 17] },
  { path: "magic_forest/root_3", at: [-13, 3, -74], size: [27, 1, 62] },
  { path: "magic_forest/root_3", at: [-10, 1, 18], size: [27, 1, 62] },
  { path: giant, at: [78, 0, -19], size: treeSize },
  { path: giant, at: [-80, 1, -3], size: treeSize },
  { path: giant, at: [-6, 3, -90], size: treeSize },
  { path: giant, at: [-27, 0, 76], size: treeSize },
],
  ...stamp(undergrowth, [30, 11, 25]), ...stamp(undergrowth, [-46, 11, -16], 1),
  ...stamp(undergrowth, [28, 11, -47], 2), ...stamp(undergrowth, [-26, 11, 37], 3),
  ...stamp(undergrowth, [47, 11, 4], 3), ...stamp(undergrowth, [-13, 11, -49]),
  ...stamp(limb, [-13, 11, 0]), ...stamp(limb, [-13, 15, -4]), ...stamp(limb, [-13, 19, -8]),
  box(air, [-14, 24, -14], [-12, 27, -12]),
  box(oak, [-14, 21, -14], [-12, 23, -12]), box(oak, [-14, 10, -14], [-13, 20, -13]),
  ...stamp(limb, [-11, 24, -13], 1), ...stamp(limb, [-7, 28, -13], 1), ...stamp(limb, [-3, 32, -13], 1),
  box(board, [-1, 35, -12], [1, 36, -5]), box(air, [-1, 37, -14], [1, 39, -4]),
  box(cache, [14, 11, -9]),
);

// 赤岩荒地独立的蝙蝠洞。沿北侧红砂岩坡降到原洞底，保持原祭台上方开敞。
const lamp = "minecraft:sea_lantern", cut = "minecraft:cut_red_sandstone", sand = "minecraft:smooth_red_sandstone";
const step = template("den_step",
  box(cut, [-1, 0, 0], [1, 0, 0]), box(air, [-1, 1, 0], [1, 5, 0]),
);
const approach = template("den_walk",
  box(sand, [-10, 0, -31], [-6, 0, -23]), box(cut, [-8, 0, -31], [-8, 0, -23]),
  box(sand, [-25, 0, -25], [24, 0, -22]), box(cut, [-22, 0, -23], [21, 0, -23]),
  box(lamp, [-8, 0, -23]), box(lamp, [-23, 0, -23]),
);
const tusk = template("den_tusk",
  box("minecraft:red_sandstone", [-3, 0, -2], [3, 3, 2]),
  box("minecraft:orange_terracotta", [-2, 4, -2], [2, 6, 2]),
  box("minecraft:red_sandstone", [-2, 7, -1], [2, 9, 2]),
  box("minecraft:calcite", [-2, 10, 0], [1, 12, 3]),
  box("minecraft:calcite", [-2, 12, 3], [0, 14, 5]),
  box("minecraft:calcite", [-1, 14, 6], [0, 15, 7]),
  box("minecraft:calcite", [0, 15, 8], [0, 15, 9]),
);
export const predatorDen = compound("predator_den", [
  { path: "bat_cave", at: [-22, 34, -14], size: [42, 31, 41] },
],
  ...denRifts,
  ...stamp(template("den_rim",
    ...stamp(approach, [0, 22, 0]), ...stamp(approach, [0, 22, 0], 1),
    ...stamp(approach, [0, 22, 0], 2), ...stamp(approach, [0, 22, 0], 3),
    box(air, [-21, 23, 22], [21, 27, 25]),
    ...stamp(tusk, [-11, 22, -15]), ...stamp(tusk, [11, 22, -15]),
    ...stamp(tusk, [16, 22, 14], 2), ...stamp(tusk, [-16, 22, 14], 2),
    box(sand, [-2, 22, -22], [2, 22, -13]), box(air, [-2, 23, -15], [2, 27, -13]),
    ...stamp(step, [0, 22, -12]), ...stamp(step, [0, 21, -11]), ...stamp(step, [0, 20, -10]),
    ...stamp(step, [0, 19, -9]), ...stamp(step, [0, 18, -8]), ...stamp(step, [0, 17, -7]),
    ...stamp(step, [0, 16, -6]), ...stamp(step, [0, 15, -5]), ...stamp(step, [0, 14, -4]),
    box(cache, [-4, 23, -23]), box(cache, [22, 23, 15]),
  ), [0, 34, 0]),
);
