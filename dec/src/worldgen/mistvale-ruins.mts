import { blockRef } from "@dec-development/rimeweave/resource";
import { box, landmark, stamp, template } from "@dec-development/rimeweave/worldgen";

const air = "minecraft:air";
const brick = "minecraft:stone_bricks";
const worn = "minecraft:mossy_cobblestone";
const moss = "minecraft:moss_block";
const paving = "minecraft:polished_andesite";
const slate = "minecraft:deepslate_bricks";
const cracked = "minecraft:cracked_deepslate_bricks";
const carved = "minecraft:chiseled_deepslate";
const black = "minecraft:polished_blackstone_bricks";
const red = "minecraft:red_sandstone";
const pale = "minecraft:calcite";
const prism = "minecraft:prismarine";
const glass = "minecraft:glass";
const cold = "minecraft:sea_lantern";
const warm = "minecraft:shroomlight";

// 地面方块在 Y44。门前朝 -Z，过门沿 +Z 下第一级，四段各降 11 格。
const buried = { depth: 45, blend: 14, maxSlope: 16, chance: 0.76 };
const stairGate = template(
  "mist_stair_gate",
  box(worn, [-2, 0, -6], [2, 0, 1]),
  box(paving, [-1, 0, -5], [1, 0, 1]),
  box(air, [-1, 1, -6], [1, 4, 1]),
  box(slate, [-2, 1, -2], [-2, 5, 1]),
  box(slate, [2, 1, -2], [2, 5, 1]),
  box(carved, [-2, 2, -2]),
  box(carved, [2, 2, -2]),
  box(cracked, [-3, 5, -2], [3, 5, 1]),
  box(slate, [-2, 6, -2], [1, 6, 0]),
  box(carved, [0, 7, -2]),
  box(warm, [0, 5, -2]),
  box(worn, [-3, 1, -5], [-2, 2, -4]),
  box(cracked, [2, 1, -6]),
);

// 每一级连同两侧墙和顶板一起切出，四格净空供反向跳上一级。
const step = template(
  "mist_step",
  box(slate, [-2, 0, 0], [2, 5, 0]),
  box(paving, [-1, 0, 0], [1, 0, 0]),
  box(air, [-1, 1, 0], [1, 4, 0]),
);
const flight = template(
  "mist_flight",
  ...stamp(step, [0, 10, -5]),
  ...stamp(step, [0, 9, -4]),
  ...stamp(step, [0, 8, -3]),
  ...stamp(step, [0, 7, -2]),
  ...stamp(step, [0, 6, -1]),
  ...stamp(step, [0, 5, 0]),
  ...stamp(step, [0, 4, 1]),
  ...stamp(step, [0, 3, 2]),
  ...stamp(step, [0, 2, 3]),
  ...stamp(step, [0, 1, 4]),
  ...stamp(step, [0, 0, 5]),
  box(cracked, [-2, 10, -4], [-2, 12, -3]),
  box(carved, [-2, 6, 0], [-2, 9, 0]),
  box(warm, [-2, 7, 0]),
  box(cracked, [-1, 2, 3], [0, 2, 3]),
);

// 本地 +Z 通向地标边界。外端保留地板，敞开侧壁和拱口以接入洞穴。
const breach = template(
  "mist_breach",
  box(cracked, [-2, 0, 0], [2, 5, 6]),
  box(slate, [-2, 0, 0], [2, 5, 1]),
  box(air, [-1, 1, 0], [1, 4, 6]),
  box(air, [-2, 1, 4], [-2, 3, 6]),
  box(air, [2, 1, 5], [2, 4, 6]),
  box(carved, [0, 4, 0]),
  box("minecraft:cobbled_deepslate", [-2, 0, 4], [0, 0, 6]),
);

// 星镜井。楼梯内侧开窗，井沿每过一个转角便低一层。
const quarter = template(
  "mist_quarter",
  ...stamp(flight, [0, 0, 0]),
  box(glass, [2, 8, -2], [2, 10, -1]),
  box(glass, [2, 6, 0], [2, 8, 1]),
  box(glass, [2, 4, 2], [2, 6, 3]),
  box(slate, [-2, 0, 6], [1, 5, 9]),
  box(air, [-1, 1, 6], [1, 4, 8]),
  box(prism, [-2, 1, 9], [1, 1, 9]),
  box(carved, [0, 2, 9]),
);
const lensRim = template(
  "mist_lens_rim",
  box(prism, [-4, 0, -4], [4, 0, 4]),
  box(air, [-3, 0, -3], [3, 0, 3]),
  box(pale, [-3, 0, -3]),
  box(pale, [3, 0, 3]),
  box(cold, [-3, 0, 3]),
  box(pale, [3, 0, -3]),
);
const lensCourt = template(
  "mist_lens_court",
  box(worn, [-5, 0, -5], [5, 1, 5]),
  box(glass, [-4, 0, -4], [4, 0, 4]),
  box(air, [-4, 1, -4], [4, 1, 4]),
  box(prism, [-5, 1, -1], [-4, 3, 1]),
  box(prism, [4, 1, -1], [5, 3, 1]),
  box(pale, [-4, 4, 0], [4, 8, 0]),
  box(pale, [-3, 3, 0], [3, 9, 0]),
  box(prism, [-2, 2, 0], [2, 10, 0]),
  box(air, [-2, 4, 0], [2, 8, 0]),
  box(air, [-3, 5, 0], [3, 7, 0]),
  box("minecraft:amethyst_block", [0, 8, 0], [0, 9, 0]),
  box(cold, [0, 7, 0]),
  box(moss, [3, 8, 0]),
  box(air, [2, 10, 0]),
  box(worn, [-5, 1, 4], [-4, 4, 5]),
  box(moss, [-5, 5, 5]),
  box(worn, [5, 1, -5], [9, 2, -4]),
  box(brick, [8, 3, -5], [9, 6, -4]),
  box(moss, [9, 7, -5]),
  box(worn, [8, 1, 2], [9, 1, 6]),
  box(prism, [7, 1, 7], [8, 2, 8]),
);
const colonnade = template(
  "mist_colonnade",
  box(slate, [-1, 1, -1], [1, 1, 1]),
  box(prism, [0, 2, 0], [0, 6, 0]),
  box(carved, [0, 3, 0]),
  box(brick, [-1, 6, -1], [1, 7, 1]),
);
const lensVault = template(
  "mist_lens_vault",
  box(brick, [-5, 8, -5], [5, 44, 5]),
  box(air, [-4, 9, -4], [4, 43, 4]),
  ...stamp(lensRim, [0, 33, 0]),
  ...stamp(lensRim, [0, 22, 0], 3),
  ...stamp(lensRim, [0, 11, 0], 2),
  ...stamp(lensCourt, [0, 44, 0]),
  ...stamp(stairGate, [-7, 44, -7]),

  // 先砌大厅北墙，末段梯道的侧窗才能透过墙面望入大厅。
  box(slate, [-9, 0, -5], [9, 8, 9]),
  box(air, [-8, 1, -4], [8, 6, 8]),
  box(air, [-6, 7, -3], [6, 7, 7]),
  ...stamp(quarter, [-7, 33, 0]),
  ...stamp(quarter, [0, 22, 7], 3),
  ...stamp(quarter, [7, 11, 0], 2),
  ...stamp(quarter, [0, 0, -7], 1),

  // 西北角最后一级后向南进殿。天窗的光落在中央星盘，柱后通向两侧暗道。
  box(air, [-8, 1, -5], [-6, 4, -5]),
  box(glass, [-2, 8, -2], [2, 8, 2]),
  box(paving, [-7, 0, -3], [7, 0, 7]),
  box(prism, [-3, 0, -2], [3, 0, 2]),
  box(prism, [-2, 0, -3], [2, 0, 3]),
  box(pale, [-1, 0, -2], [1, 0, 2]),
  box(pale, [-2, 0, -1], [2, 0, 1]),
  box(carved, [-1, 1, -1], [1, 1, 1]),
  box("minecraft:amethyst_block", [0, 2, 0]),
  ...stamp(colonnade, [-4, 0, -2]),
  ...stamp(colonnade, [4, 0, -2]),
  ...stamp(colonnade, [-4, 0, 6]),
  ...stamp(colonnade, [4, 0, 6]),
  box(air, [4, 3, 6], [4, 5, 6]),
  box(cracked, [5, 1, 5], [6, 2, 6]),
  box(cold, [-4, 4, 6]),
  ...stamp(breach, [-9, 0, 2], 1),
  ...stamp(breach, [9, 0, 2], 3),
  ...stamp(breach, [-7, 0, -9], 2),
  box("minecraft:iron_ore", [-12, 2, 0]),

  // 南侧藏书间只剩两架书，矿石嵌在倒下的书架后。
  box(brick, [-4, 0, 9], [4, 5, 15]),
  box(air, [-3, 1, 10], [3, 4, 14]),
  box(air, [-1, 1, 9], [1, 3, 9]),
  box("minecraft:bookshelf", [-3, 1, 12], [-3, 2, 12]),
  box("minecraft:bookshelf", [2, 1, 13], [3, 1, 13]),
  box(worn, [-3, 1, 14], [0, 1, 14]),
  box("minecraft:lapis_ore", [2, 2, 15]),
  box(blockRef("mist_cache"), [6, 1, 4]),
);

// 废熔坊。两条平行梯道交替折返，南平台 Y11 分出一条看台支路。
const switchback = template(
  "mist_switchback",
  ...stamp(flight, [-10, 11, 0]),
  box(black, [-12, 11, 6], [-3, 16, 9]),
  box(air, [-11, 12, 6], [-4, 15, 8]),
  box(red, [-11, 11, 7], [-4, 11, 7]),
  box(cracked, [-9, 12, 9], [-7, 14, 9]),
  ...stamp(flight, [-5, 0, 0], 2),
  box(black, [-12, 0, -9], [-3, 5, -6]),
  box(air, [-11, 1, -8], [-4, 4, -6]),
  box(red, [-11, 0, -7], [-4, 0, -7]),
  box(carved, [-10, 2, -9]),
);
const chimney = template(
  "mist_chimney",
  box(black, [-2, 0, -2], [2, 2, 2]),
  box(red, [-2, 3, -2], [2, 3, 2]),
  box(black, [-1, 4, -1], [1, 10, 1]),
  box(cracked, [-2, 9, -2], [2, 9, 2]),
  box(air, [0, 3, 0], [0, 10, 0]),
  box(air, [-2, 9, 1], [0, 10, 2]),
  box(air, [0, 1, -2], [0, 2, -1]),
  box(warm, [0, 1, 0]),
);
const smeltery = template(
  "mist_smeltery",
  ...stamp(stairGate, [-10, 44, -7]),
  ...stamp(chimney, [3, 44, -1]),
  ...stamp(chimney, [9, 44, 4], 3),
  box(air, [7, 51, 2], [11, 54, 6]),
  box(air, [8, 49, 3], [9, 50, 4]),
  box(cracked, [2, 44, -6], [4, 47, -4]),
  box(black, [-8, 49, -7], [4, 49, -6]),
  box(red, [-5, 44, -7], [-4, 48, -6]),
  box(black, [2, 48, -7], [4, 48, -4]),
  box(cracked, [0, 45, 2], [1, 46, 6]),
  box(red, [2, 45, 5], [4, 45, 6]),
  ...stamp(switchback, [0, 22, 0]),
  ...stamp(switchback, [0, 0, 0]),

  box(black, [-2, 0, -9], [9, 16, 9]),
  box(air, [-1, 1, -8], [8, 15, 8]),
  box(air, [-3, 1, -8], [-2, 4, -6]),
  box(air, [-3, 12, 6], [-2, 15, 8]),
  box(cracked, [-1, 11, 5], [8, 11, 8]),
  box(red, [-1, 12, 5], [8, 12, 5]),
  box(glass, [-1, 13, 5], [8, 13, 5]),
  box(black, [0, 1, 5], [0, 10, 5]),
  box(black, [7, 1, 5], [7, 10, 5]),
  box(warm, [0, 8, 5]),
  box("minecraft:iron_ore", [8, 12, 8]),
  box(cracked, [-1, 14, -6], [8, 15, -5]),
  box(red, [-1, 4, -9], [8, 4, -9]),
  box(cracked, [6, 1, -8], [8, 2, -7]),
  box("minecraft:coal_ore", [7, 2, -7]),

  // 炉膛朝向看台，两侧都能绕行。地砖上的红线通往南侧矿道。
  box(red, [1, 0, 2], [1, 0, 8]),
  box(red, [5, 0, 2], [5, 0, 8]),
  box(slate, [1, 1, -3], [5, 6, 1]),
  box(red, [1, 4, -3], [5, 4, 1]),
  box(air, [2, 2, 0], [4, 3, 1]),
  box(warm, [2, 2, -1], [4, 2, -1]),
  box("minecraft:gold_ore", [3, 1, 0]),
  box(black, [2, 7, -2], [4, 15, 0]),
  box(red, [2, 10, -2], [4, 10, 0]),
  box(warm, [3, 11, 0]),
  ...stamp(breach, [-9, 0, -9], 2),
  ...stamp(breach, [9, 0, 3], 3),
  ...stamp(breach, [3, 0, 9]),
  box(blockRef("mist_cache"), [5, 1, 2]),
);

// 草甸和海岸。半边屋顶还在的驿舍，以及只剩一孔完整桥拱的引水渠。
const gable = template(
  "mist_gable",
  box(brick, [-4, 1, 0], [4, 4, 0]),
  box(pale, [-3, 5, 0], [3, 5, 0]),
  box(pale, [-2, 6, 0], [2, 6, 0]),
  box(pale, [-1, 7, 0], [1, 7, 0]),
  box(air, [0, 5, 0], [0, 6, 0]),
  box(worn, [-4, 1, 0], [-3, 2, 0]),
);
const wayhouse = template(
  "mist_wayhouse",
  box(worn, [-4, 0, -5], [4, 0, 5]),
  box("minecraft:spruce_planks", [-3, 0, -4], [3, 0, 4]),
  box(paving, [-1, 0, -7], [1, 0, -4]),
  box(brick, [-4, 1, -4], [-4, 4, 4]),
  box(worn, [4, 1, -4], [4, 4, 4]),
  ...stamp(gable, [0, 0, -5]),
  ...stamp(gable, [0, 0, 5], 2),
  box(air, [-1, 1, -5], [1, 3, -5]),
  box(air, [-4, 2, -2], [-4, 3, 1]),
  box(air, [4, 2, 2], [4, 3, 3]),
  box(slate, [-5, 4, -6], [-4, 4, 6]),
  box(slate, [-3, 5, -6], [-3, 5, 6]),
  box(slate, [-2, 6, -6], [-2, 6, 6]),
  box(slate, [-1, 7, -6], [1, 7, 6]),
  box(slate, [2, 6, 2], [2, 6, 6]),
  box(slate, [3, 5, 1], [3, 5, 6]),
  box(slate, [4, 4, 0], [5, 4, 6]),
  box(air, [3, 2, -5], [4, 5, -2]),
  box(cracked, [3, 0, -3], [5, 1, -2]),
  box(moss, [4, 2, -2]),
  box(warm, [0, 4, -5]),
  box("minecraft:bookshelf", [-3, 1, 3], [-3, 2, 3]),
  box(worn, [1, 1, 4], [3, 1, 4]),
  box("minecraft:coal_ore", [2, 1, 4]),
);
const pier = template(
  "mist_pier",
  box(worn, [-1, 0, -2], [1, 1, 2]),
  box(brick, [0, 2, -1], [0, 5, 1]),
  box(prism, [-1, 5, -1], [1, 5, 1]),
);
const aqueduct = template(
  "mist_aqueduct",
  ...stamp(pier, [-6, 0, 0]),
  ...stamp(pier, [0, 0, 0]),
  ...stamp(pier, [6, 0, 0]),
  box(brick, [-7, 6, -1], [7, 7, 1]),
  box(prism, [-7, 6, 0], [7, 6, 0]),
  box(air, [-7, 7, 0], [7, 7, 0]),
  box(air, [3, 3, -1], [6, 7, 1]),
  box(air, [7, 5, -1], [7, 7, 1]),
  box(cold, [-3, 6, -1]),
  box(moss, [-6, 8, -1], [-4, 8, -1]),
  box(moss, [1, 6, 1], [1, 7, 1]),
  box(worn, [3, 0, 1], [5, 1, 3]),
  box(prism, [4, 2, 2], [6, 2, 2]),
  box("minecraft:copper_ore", [5, 1, 3]),
  box(paving, [-4, 0, -3], [-2, 0, 4]),
);

// 林中石首。口部是入口，右眼被根系封住，背面残缺处可穿出。
const stoneMask = template(
  "mist_stone_mask",
  box(worn, [-4, 0, -3], [4, 7, 3]),
  box(brick, [-3, 1, -4], [3, 7, 3]),
  box(moss, [-4, 8, -3], [4, 8, 3]),
  box(worn, [-3, 9, -2], [2, 9, 2]),
  box(moss, [-2, 10, -1], [0, 10, 2]),
  box(prism, [-5, 2, -2], [-5, 6, 0]),
  box(prism, [5, 2, -2], [5, 6, 0]),
  box(air, [-2, 1, -2], [2, 6, 2]),
  box(air, [1, 1, 3], [3, 4, 3]),
  box(air, [-1, 1, -4], [1, 3, -2]),
  box(paving, [-1, 0, -6], [1, 0, 2]),
  box(prism, [-4, 7, -5], [4, 7, -4]),
  box(prism, [0, 4, -5], [0, 6, -4]),
  box(air, [-3, 5, -4], [-1, 6, -4]),
  box(air, [1, 5, -4], [3, 6, -4]),
  box(cold, [-2, 5, -3]),
  box(moss, [2, 4, -4], [2, 8, -3]),
  box(moss, [3, 2, -4], [4, 4, -3]),
  box(worn, [3, 0, -5], [5, 1, -3]),
  box(carved, [-2, 1, 1], [-1, 1, 2]),
  box("minecraft:lapis_ore", [-2, 2, 2]),
);

// 荒地祭台。正面沿浅色石阶登顶，背面的豁口通往台基下的小室。
const sunTerrace = template(
  "mist_sun_terrace",
  box(red, [-6, 0, -6], [6, 0, 6]),
  box(red, [-5, 1, -5], [5, 1, 5]),
  box(red, [-4, 2, -4], [4, 2, 4]),
  box(red, [-3, 3, -3], [3, 3, 3]),
  box(red, [-2, 4, -2], [2, 4, 2]),
  box(pale, [-1, 0, -6], [1, 0, -6]),
  box(pale, [-1, 1, -5], [1, 1, -5]),
  box(pale, [-1, 2, -4], [1, 2, -4]),
  box(pale, [-1, 3, -3], [1, 3, -3]),
  box(pale, [-1, 4, -2], [1, 4, -2]),
  box(black, [-2, 5, 1], [-2, 8, 1]),
  box(black, [2, 5, 1], [2, 8, 1]),
  box(red, [-3, 8, 1], [3, 8, 1]),
  box(carved, [-1, 9, 1], [1, 9, 1]),
  box(warm, [0, 8, 1]),
  box(air, [-5, 1, 1], [-3, 3, 5]),
  box(cracked, [-5, 1, 3], [-4, 2, 3]),
  box(air, [-2, 1, -2], [2, 3, 2]),
  box(air, [-1, 1, 3], [1, 2, 5]),
  box(carved, [-1, 1, -2], [1, 1, -2]),
  box("minecraft:copper_ore", [0, 2, -2]),
);

// 冻在冰里的帆船，破舷留在右侧，穿过缺口可走到桅杆下。
const hull = "minecraft:dark_oak_planks";
const ice = "minecraft:packed_ice";
const skiff = template(
  "mist_icebound_skiff",
  box(ice, [-4, 0, -4], [1, 0, 4]),
  box(ice, [-2, 0, -6], [2, 0, 6]),
  box(hull, [-2, 0, -4], [2, 0, 4]),
  box(hull, [-2, 1, -4], [-2, 2, 4]),
  box(hull, [2, 1, -4], [2, 2, 4]),
  box(air, [2, 1, 1], [2, 2, 3]),
  box(hull, [-1, 1, -6], [1, 3, -5]),
  box(hull, [0, 2, -7], [0, 4, -7]),
  box(cold, [0, 4, -6]),
  box(hull, [-2, 1, 4], [2, 2, 5]),
  box(ice, [-4, 1, 2], [-3, 2, 5]),
  box(ice, [-3, 3, 3], [-2, 5, 4]),
  box("minecraft:blue_ice", [-2, 3, 4], [0, 3, 5]),
  box(hull, [0, 1, 0], [0, 11, 0]),
  box(hull, [-4, 10, 0], [4, 10, 0]),
  box("minecraft:snow", [-3, 6, -1], [3, 9, -1]),
  box(prism, [-3, 8, -1], [3, 8, -1]),
  box("minecraft:snow", [-3, 4, -1], [-2, 5, -1]),
  box(air, [1, 6, -1], [1, 8, -1]),
  box(air, [2, 6, -1], [3, 6, -1]),
  box("minecraft:iron_ore", [-1, 1, -4]),
);

// 魂谷的肋骨长廊，一端断裂，灯只留在另一端的脊骨下。
const rib = template(
  "mist_rib",
  box(black, [-1, 0, -1], [1, 1, 1]),
  box(pale, [0, 2, 0], [0, 5, 0]),
  box(pale, [1, 5, 0], [1, 7, 0]),
  box(pale, [2, 7, 0], [3, 7, 0]),
  box(pale, [3, 8, 0]),
);
const ribWalk = template(
  "mist_rib_walk",
  box(cracked, [-2, 0, -7], [2, 0, 7]),
  box(black, [0, 0, -6], [0, 0, 6]),
  ...stamp(rib, [-4, 0, -5]),
  ...stamp(rib, [4, 0, -5], 2),
  ...stamp(rib, [-4, 0, 0]),
  ...stamp(rib, [4, 0, 0], 2),
  ...stamp(rib, [-4, 0, 5]),
  ...stamp(rib, [4, 0, 5], 2),
  box(black, [0, 8, -6], [0, 8, 1]),
  box(carved, [0, 7, -5]),
  box(cold, [0, 6, -5]),
  box(air, [-4, 4, 5], [-1, 8, 5]),
  box(pale, [-3, 1, 4], [-1, 1, 4]),
  box(pale, [-1, 1, 5], [-1, 1, 6]),
  box(carved, [1, 1, 1], [2, 1, 3]),
  box("minecraft:gold_ore", [2, 1, 2]),
);

// 地表小遗迹的 Y0 嵌入地面，让残墙间的路与周围地形齐平。
const surface = { depth: 1, blend: 7, maxSlope: 10, chance: 0.75 };
export const mistvaleRuins = [
  landmark(
    "mist_star_wells",
    { ...buried, spacing: 224, biomes: ["meadow", "mystic_forest", "verdant", "frost", "lagoon"] },
    lensVault,
  ),
  landmark(
    "mist_foundries",
    { ...buried, spacing: 240, biomes: ["badlands", "cinders", "soul_valley", "crimson"] },
    smeltery,
  ),
  landmark(
    "mist_waysides",
    { ...surface, spacing: 160, biomes: ["meadow", "lagoon"] },
    wayhouse,
    aqueduct,
  ),
  landmark(
    "mist_watchers",
    { ...surface, spacing: 176, biomes: ["mystic_forest", "verdant"] },
    stoneMask,
  ),
  landmark(
    "mist_sun_altars",
    { ...surface, spacing: 176, biomes: ["badlands", "cinders"] },
    sunTerrace,
  ),
  landmark("mist_wrecks", { ...surface, spacing: 160, biomes: ["frost"] }, skiff),
  landmark(
    "mist_boneyards",
    { ...surface, spacing: 176, biomes: ["soul_valley", "crimson"] },
    ribWalk,
  ),
];
