import { blockRef } from "@dec-development/rimeweave/resource";
import { box, compound, defineLandmarks, stamp, template } from "@dec-development/rimeweave/worldgen";
import { desertTiles } from "./mistvale-desert.mts";
import { undercity } from "./mistvale-undercity.mts";
import { caveParts, ancientParts, mindParts, guardParts } from "./mistvale-endgame-parts.mts";

const air = "minecraft:air", brick = "minecraft:deepslate_bricks", tile = "minecraft:deepslate_tiles";
const light = "minecraft:verdant_froglight", quartz = "minecraft:smooth_quartz", amethyst = "minecraft:amethyst_block";
// 原场地由传送抵达。入口在原模板内，避免改动邻近区块和迷宫上方的地形。
const descent = template("descent",
  box(air, [-2, 0, 0], [2, 5, 3]),
  box(brick, [-2, -1, 0], [2, 0, 0]), box(brick, [-2, -2, 1], [2, -1, 1]),
  box(brick, [-2, -3, 2], [2, -2, 2]), box(brick, [-2, -4, 3], [2, -3, 3]),
  box(air, [-2, -1, 2], [2, -1, 3]), box(air, [-2, -2, 3], [2, -2, 3]),
  box(light, [-2, 0, 0]), box(light, [2, 0, 0]),
);
const gate = template("gate",
  box(tile, [-4, -1, 0], [4, 7, 2]), box(brick, [-3, 0, 0], [3, 6, 2]),
  box(air, [-2, 1, 0], [2, 5, 2]), box(light, [-3, 4, 0]), box(light, [3, 4, 0]),
  box(light, [0, 6, 0]), box(tile, [-2, 8, 0], [2, 8, 2]),
);
const oldStairs = template("guard_stairs",
  ...stamp(gate, [-26, 63, -64]),
  ...stamp(descent, [-26, 63, -61]), ...stamp(descent, [-26, 59, -57]),
  ...stamp(descent, [-26, 55, -53]), ...stamp(descent, [-26, 51, -49]),
  ...stamp(descent, [-26, 47, -45]), ...stamp(descent, [-26, 43, -41]),
  box(tile, [-28, 38, -37], [-24, 39, -33]), box(air, [-28, 40, -37], [-24, 45, -33]),
  ...stamp(descent, [-23, 38, -35], 3), ...stamp(descent, [-19, 34, -35], 3),
  ...stamp(descent, [-15, 30, -35], 3), ...stamp(descent, [-11, 26, -35], 3),
  ...stamp(descent, [-7, 22, -35], 3), ...stamp(descent, [-3, 18, -35], 3),
  box(tile, [1, 14, -37], [3, 15, -33]), box(air, [1, 16, -37], [3, 21, -33]),
  box(brick, [-1, 14, -33], [3, 15, -29]), box(air, [-1, 16, -33], [3, 20, -29]),
  box(blockRef("headless_cave_summoner"), [0, 14, 0]),
);

const cave = compound("headless_cave", caveParts,
  ...stamp(undercity, [0, 0, -112]),
  // 西街在折返点接入长阶。石门以上的地表入口和向东下行的祭道都保留。
  box(brick, [-28, 38, -16], [-24, 39, 1]), box(air, [-28, 40, -16], [-24, 44, 1]),
  box(tile, [-33, 38, -3], [-29, 39, 15]), box(air, [-33, 40, -3], [-29, 44, 15]),
  box(light, [-28, 39, -10]), box(light, [-30, 39, -2]), box(light, [-32, 39, 10]),
  ...stamp(oldStairs, [0, 0, 48]),
);

const arch = template("stone_arch",
  box(tile, [-3, 0, 0], [-3, 5, 1]), box(tile, [3, 0, 0], [3, 5, 1]),
  box(light, [-3, 4, 0]), box(light, [3, 4, 0]), box(brick, [-3, 6, 0], [3, 6, 1]),
);
const ancient = compound("ancient_temple", ancientParts,
  ...stamp(gate, [0, 14, -64]),
  ...stamp(descent, [0, 14, -61]), ...stamp(descent, [0, 10, -57]), ...stamp(descent, [0, 6, -53]),
  box(brick, [-2, 1, -49], [2, 2, -32]), box(air, [-2, 3, -49], [2, 7, -31]),
  ...stamp(arch, [0, 2, -49]), ...stamp(arch, [0, 2, -41]), ...stamp(arch, [0, 2, -33]),
  box(tile, [-1, 2, -1], [1, 2, 1]), box(air, [-1, 3, -1], [1, 7, 1]),
  box(blockRef("ancient_temple_summoner"), [0, 2, 0]),
);

// 念的黑色外壳、屏障地板和悬空战场保留。白石引路到场心，避免玩家误以为没有地板。
const rim = template("mind_rim",
  box(amethyst, [-30, 37, -30], [30, 37, -30]), box(quartz, [-18, 37, -18], [18, 37, -18]),
  box("minecraft:sea_lantern", [-18, 37, -18]), box("minecraft:sea_lantern", [0, 37, -18]),
  box(amethyst, [-4, 37, -4], [4, 37, -4]), box("minecraft:sea_lantern", [-4, 37, -4]),
  box("minecraft:sea_lantern", [-18, 60, -18]), box("minecraft:sea_lantern", [0, 60, -18]),
);
const mind = compound("mind_sanctuary", mindParts,
  ...stamp(gate, [0, 63, -64]), box(amethyst, [-4, 70, -64], [4, 70, -63]),
  ...stamp(descent, [0, 63, -61]), ...stamp(descent, [0, 59, -57]), ...stamp(descent, [0, 55, -53]),
  ...stamp(descent, [0, 51, -49]), ...stamp(descent, [0, 47, -45]), ...stamp(descent, [0, 43, -41]),
  box(quartz, [-2, 38, -37], [2, 39, -37]), box(quartz, [-2, 37, -36], [2, 38, -36]),
  box(air, [-2, 38, -35], [2, 43, -30]), box(quartz, [-2, 37, -35], [2, 37, -31]),
  box("minecraft:purple_stained_glass", [-1, 37, -30], [1, 37, -2]),
  ...stamp(rim, [0, 0, 0]), ...stamp(rim, [0, 0, 0], 1), ...stamp(rim, [0, 0, 0], 2), ...stamp(rim, [0, 0, 0], 3),
  box(quartz, [-1, 37, -1], [1, 37, 1]), box(blockRef("mind_sanctuary_summoner"), [0, 37, 0]),
);

// 四条主路分别接入战神原竞技场，东西入口与南北入口错开八格。
const sand = "minecraft:smooth_sandstone", gold = "minecraft:cut_sandstone";
const causeway = template("guard_road",
  box(sand, [-2, 1, 0], [2, 3, 34]), box(gold, [0, 3, 0], [0, 3, 34]),
  box(air, [-2, 4, 0], [2, 9, 34]), box(gold, [-3, 3, 0], [-3, 10, 1]),
  box(gold, [3, 3, 0], [3, 10, 1]), box(gold, [-3, 10, 0], [3, 10, 1]),
  box("minecraft:glowstone", [-3, 7, 0]), box("minecraft:glowstone", [3, 7, 0]),
  box("minecraft:glowstone", [0, 3, 8]), box("minecraft:glowstone", [0, 3, 24]),
);
const guard = compound("desert_labyrinth", [...desertTiles, ...guardParts],
  ...stamp(causeway, [-8, 0, -64]), ...stamp(causeway, [8, 0, 63], 2),
  ...stamp(causeway, [-64, 0, -8], 3), ...stamp(causeway, [63, 0, 8], 1),
  box(blockRef("desert_labyrinth_summoner"), [0, 3, 0]),
);

defineLandmarks("mistvale", cave, ancient, mind, guard);
