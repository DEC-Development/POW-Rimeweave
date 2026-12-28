import { biome, defineDimension, landmark, landmarkRef, portal, terrain } from "@dec-development/rimeweave/worldgen";
import { vanillaBlocks as blocks, vanillaItems as items } from "@dec-development/rimeweave/vanilla";
import { mistvaleFlora } from "./mistvale-flora.mts";
import { mistvaleOutcrops } from "./mistvale-outcrops.mts";
import { mistvaleRuins } from "./mistvale-ruins.mts";
import { villageResidents } from "./mistvale-village.mts";
import { millVillage, lostArchive } from "./mistvale-estates.mts";
import { observatory, lostHarbor } from "./mistvale-shores.mts";
import { redQuarry, necropolis } from "./mistvale-wastes.mts";
import { abandonedMines, crystalCavern } from "./mistvale-depths.mts";
import { meadowTower, enchantedHouse, magicForest, ashCastle, crimsonGarden, predatorDen } from "./mistvale-monuments.mts";
import { winterCity } from "./mistvale-winter.mts";
import { soulLabyrinth } from "./mistvale-crypt.mts";
import { deepPrison } from "./mistvale-vault.mts";

// 这些坐标指向群系腹地。实际战场在附近按种子择址，保留各方向的探索路线。
export const regions = {
  size: 4096,
  searchRadius: 192,
  centers: [
    { biome: "meadow", x: -120, z: -648, uplift: 0 },
    { biome: "frost", x: 296, z: -1656, uplift: 34, landform: "alpine" },
    { biome: "mystic_forest", x: 1032, z: -888, uplift: 12, landform: "karst" },
    { biome: "verdant", x: 1208, z: 280, uplift: 1, landform: "terraces" },
    { biome: "crimson", x: 1224, z: 1352, uplift: -1, landform: "basin" },
    { biome: "soul_valley", x: 104, z: 1256, uplift: -7, landform: "basin" },
    { biome: "cinders", x: -1176, z: 1176, uplift: 44, landform: "caldera" },
    { biome: "badlands", x: -1048, z: 152, uplift: 38, landform: "mesa" },
    { biome: "lagoon", x: -1192, z: -1096, uplift: -38, landform: "karst" },
    { biome: "hollow", x: -1960, z: -392, uplift: 53, landform: "crags" },
    { biome: "ancient", x: 1960, z: 856, uplift: 54, landform: "terraces" },
    { biome: "mind", x: -696, z: -1912, uplift: 52, landform: "crags" },
    { biome: "guard_desert", x: 2008, z: -1848, uplift: 11, landform: "dunes" },
  ],
  // [X, Z, 山脚半宽, 相对抬升]。宽山脚连接主峰，支脉在谷地前降到零。
  ridges: [
    // 城南两座雪峰之间留出低鞍。东支向花林逐渐放缓。
    [[-1270, -1750, 300, 10], [-780, -1570, 450, 52], [-400, -1630, 505, 101],
      [-180, -1380, 420, 43], [84, -1230, 340, 12], [540, -1350, 434, 135],
      [830, -1500, 425, 93], [1200, -1430, 367, 39], [1480, -1090, 260, 0]],
    [[-400, -1630, 350, 49], [-510, -1280, 315, 32], [-290, -960, 195, 0]],
    [[540, -1350, 360, 82], [705, -960, 330, 31], [530, -650, 240, 7], [525, -290, 180, 0]],
    [[-630, -715, 190, 0], [-350, -615, 235, 19], [-130, -490, 185, 0]],
    [[-58, -186, 155, 0], [170, -175, 190, 14], [376, 30, 155, 0]],
    // 潟湖沿岸的岬角和水下浅脊。
    [[-1890, -1330, 300, 14], [-1510, -1220, 250, 29], [-1310, -975, 205, 22]],
    [[-700, -1440, 260, 28], [-775, -1120, 240, 26], [-1040, -1180, 190, 27]],
    [[-1440, -575, 255, 24], [-1100, -805, 225, 33], [-890, -890, 175, 9]],
    // 西缘分水岭由深板岩山地入赤岩。主河切开中间的红岩台地。
    [[-1840, -1070, 340, 5], [-1560, -530, 500, 48], [-1600, -80, 510, 35],
      [-1340, 370, 440, 65], [-980, 630, 480, 14], [-745, 885, 510, 97],
      [-800, 1310, 460, 28], [-1130, 1700, 490, 47], [-1510, 1740, 290, 0]],
    [[-1560, -530, 350, 42], [-1040, -300, 400, 20], [-600, -180, 420, 91],
      [-508, 180, 360, 34], [-690, 540, 410, 38], [-745, 885, 465, 66]],
    [[-800, 1310, 340, 31], [-420, 1560, 305, 18], [-180, 1880, 180, 0]],
    // 火山西肩与谷底之间留下开阔的熔岩台地。
    [[-1840, 865, 320, 0], [-1480, 1150, 433, 48], [-1100, 1370, 418, 57], [-700, 1580, 250, 0]],
    // 东侧山脊跨过周期边沿，与下一片深板岩山地相接。
    [[1390, -1190, 245, 0], [1590, -760, 410, 31], [1880, -530, 470, 85],
      [-1960, -30, 410, 33], [1680, 370, 360, 24], [1620, 815, 260, 0]],
    [[1590, -760, 310, 36], [1240, -420, 360, 21], [805, -320, 270, 9], [590, -90, 170, 0]],
    [[934, -48, 190, 0], [930, 320, 260, 17], [1348, 646, 325, 38], [1594, 730, 224, 12]],
    // 绯红渊谷两侧留有低缓的出口。
    [[-2000, 1220, 350, 15], [1550, 1030, 500, 38], [1210, 820, 465, 106],
      [845, 815, 340, 20], [440, 520, 300, 13], [160, 420, 180, 0]],
    [[1550, 1030, 360, 32], [1650, 1490, 465, 78], [1160, 1760, 405, 14],
      [800, 1560, 350, 40], [560, 1030, 390, 46], [350, 800, 235, 0]],
  ],
  // [X, Z, 河谷半宽]。潟湖向东南穿过赤岩峡谷，在亡魂谷与东侧水系汇合。
  rivers: [
    [[-1060, -1040, 290], [-800, -680, 220], [-820, -390, 164], [-600, -180, 86],
      [-640, 110, 165], [-390, 345, 155], [-465, 650, 155], [-330, 900, 130],
      [-165, 990, 195], [180, 835, 256], [420, 1050, 148], [525, 1430, 198], [270, 1740, 325]],
    [[-800, -680, 150], [-520, -645, 92], [-430, -410, 110], [-178, -308, 130],
      [40, -388, 93], [112, -342, 75]],
    // 草甸北面和花林西面各留一道分水鞍，陆路可以绕过溪头。
    [[310, -440, 87], [415, -620, 105], [600, -850, 132]],
    [[180, 835, 225], [305, 585, 97], [264, 482, 78], [301, 388, 94], [440, 310, 149],
      [660, 350, 165], [798, 267, 105]],
    [[753, -9, 100], [820, -101, 95],
      [946, -120, 84], [1080, -107, 109], [1210, -196, 88], [1321, -227, 75], [1475, -173, 54]],
    [[420, 1050, 120], [735, 1140, 81], [1030, 930, 148], [1350, 960, 186], [1520, 770, 132]],
    [[-165, 990, 152], [-350, 1230, 75], [-246, 1440, 98], [-72, 1500, 87],
      [10, 1650, 178], [270, 1740, 325]],
    [[-1190, -1090, 244], [-1430, -945, 113], [-1690, -980, 118], [-1970, -1100, 204],
      [1820, -1010, 148], [1510, -1170, 75], [1300, -1130, 104]],
  ],
} as const;

const bank = { beach: blocks.gravel, cliff: blocks.stone, patches: [blocks.moss_block, blocks.coarse_dirt] };
const settlement = { spacing: 352, chance: 0.83, maxSlope: 20, depth: 9, blend: 22 };
const dungeon = { spacing: 368, chance: 0.82, maxSlope: 24, depth: 49, blend: 16 };
export const mistvale = defineDimension(
  "mistvale",
  terrain({
    regions, sea: 64, scale: 1.3, warp: 22, relief: 0.95,
    caves: 0.038, caverns: 0.11, floor: blocks.bedrock, undergroundDepth: 64,
    radius: 10, writesPerTick: 24,
  }),
  biome("meadow", blocks.grass_block, bank),
  biome("frost", blocks.snow, { patches: [blocks.packed_ice, blocks.blue_ice], elevation: 2.3, soil: blocks.packed_ice, cliff: blocks.stone, beach: blocks.gravel, ice: blocks.ice }),
  biome("mystic_forest", blocks.podzol, { patches: [blocks.moss_block, blocks.grass_block], elevation: 0.6, cliff: blocks.tuff, beach: blocks.moss_block }),
  biome("verdant", blocks.moss_block, { patches: [blocks.grass_block, blocks.podzol], elevation: 0.1, cliff: blocks.mossy_cobblestone, beach: blocks.clay }),
  biome("crimson", blocks.crimson_nylium, { patches: [blocks.netherrack, blocks.blackstone], elevation: 1.2, soil: blocks.netherrack, beach: blocks.blackstone, cliff: blocks.basalt }),
  biome("soul_valley", blocks.soul_soil, { patches: [blocks.soul_sand, blocks.gravel], elevation: -0.15, soil: blocks.deepslate, beach: blocks.soul_sand, cliff: blocks.basalt }),
  biome("cinders", blocks.blackstone, { patches: [blocks.basalt, blocks.smooth_basalt], elevation: 1.6, soil: blocks.basalt, beach: blocks.gravel, cliff: blocks.smooth_basalt }),
  biome("badlands", blocks.red_sand, { patches: [blocks.red_sandstone, blocks.yellow_terracotta], elevation: 1.15, soil: blocks.red_sandstone, beach: blocks.terracotta, cliff: blocks.orange_terracotta }),
  biome("lagoon", blocks.sand, { patches: [blocks.moss_block, blocks.sandstone], elevation: -0.9, soil: blocks.sandstone, beach: blocks.sand, cliff: blocks.calcite }),
  biome("hollow", blocks.cobbled_deepslate, { patches: [blocks.deepslate, blocks.tuff], elevation: 1.9, soil: blocks.deepslate, cliff: blocks.smooth_basalt, beach: blocks.gravel }),
  biome("ancient", blocks.moss_block, { patches: [blocks.podzol, blocks.grass_block], elevation: 0.85, soil: blocks.mossy_cobblestone, cliff: blocks.tuff, beach: blocks.clay }),
  biome("mind", blocks.calcite, { patches: [blocks.tuff, blocks.amethyst_block], elevation: 1.2, soil: blocks.smooth_basalt, cliff: blocks.blackstone, beach: blocks.amethyst_block }),
  biome("guard_desert", blocks.sand, { patches: [blocks.smooth_sandstone, blocks.sandstone], elevation: 0.4, soil: blocks.sandstone, cliff: blocks.cut_sandstone, beach: blocks.smooth_sandstone }),
  landmark("watch_fort", { region: "meadow", depth: 13, blend: 30 }, meadowTower),
  landmark("winter_city", { region: "frost", depth: 12, maxSurfaceY: 84, blend: 64 }, winterCity),
  landmark("arcane_hall", { region: "mystic_forest", depth: 1, blend: 34 }, enchantedHouse),
  landmark("heartwood", { region: "verdant", depth: 11, blend: 44 }, magicForest),
  landmark("deep_garden", { region: "crimson", depth: 2, blend: 36 }, crimsonGarden),
  landmark("soul_labyrinth", { region: "soul_valley", depth: 55, blend: 32 }, soulLabyrinth),
  landmark("ash_keep", { region: "cinders", depth: 6, blend: 42 }, ashCastle),
  landmark("predator_den", { region: "badlands", depth: 57, blend: 46 }, predatorDen),
  landmark("tide_shrine", { region: "lagoon", waterDepth: 28, depth: 32, blend: 56 }, deepPrison),

  // 附加包持有结构分片与召唤方块。未安装时这些位置保留自然地形。
  // 沉灯城沿两岸绕过守卫洞窟。外缘按整区块切片，城和洞窟共用一次山地选址。
  landmark("headless_cave", { region: "hollow", depth: 64, blend: 48 },
    landmarkRef("headless_cave", "wb:headless_cave_summoner", [400, 96, 304])),
  landmark("ancient_temple", { region: "ancient", depth: 15, blend: 44 },
    landmarkRef("ancient_temple", "wb:ancient_temple_summoner", [128, 64, 128])),
  landmark("mind_sanctuary", { region: "mind", depth: 64, blend: 40 },
    landmarkRef("mind_sanctuary", "wb:mind_sanctuary_summoner", [128, 90, 128])),
  landmark("desert_labyrinth", { region: "guard_desert", depth: 4, blend: 64 },
    landmarkRef("desert_labyrinth", "wb:desert_labyrinth_summoner", [512, 130, 512])),

  // 大遗址先择址，地下城只将入口附近削平，余下空间留给沿途的小遗迹。
  // 水车聚落沿河选址，林地书院偏好避风地，观测营地留在开阔的山肩。
  landmark("mist_mill", { ...settlement, blend: 36, biomes: ["meadow"], habitat: "bank",
    residents: villageResidents }, millVillage),
  landmark("mist_archive", { ...settlement, biomes: ["mystic_forest", "verdant", "ancient"], habitat: "shelter", residents: [
    { typeId: "dec:doctor", at: [-3, 9, -7] }, { typeId: "minecraft:cat", at: [-6, 9, -7] },
  ] }, lostArchive),
  landmark("mist_observatory", { ...settlement, biomes: ["frost", "mind"], habitat: "open", residents: [
    { typeId: "dec:doctor", at: [0, 9, -6] },
  ] }, observatory),
  landmark("mist_harbor", { ...settlement, waterDepth: 6, depth: 1, biomes: ["lagoon"], residents: [
    { typeId: "minecraft:villager", at: [1, 8, -7] }, { typeId: "minecraft:villager", at: [-4, 8, -6] },
  ] }, lostHarbor),
  landmark("mist_quarry", { ...settlement, depth: 14, biomes: ["badlands", "cinders", "guard_desert"], habitat: "slope", residents: [
    { typeId: "minecraft:villager", at: [-6, 14, 4] }, { typeId: "minecraft:villager", at: [-2, 14, 4] },
  ] }, redQuarry),
  landmark("mist_necropolis", { ...settlement, depth: 14, biomes: ["soul_valley", "crimson"] }, necropolis),
  landmark("mist_mines", { ...dungeon, biomes: ["meadow", "badlands", "soul_valley", "cinders", "frost", "hollow", "guard_desert"] }, abandonedMines),
  landmark("mist_cavern", { ...dungeon, biomes: ["mystic_forest", "verdant", "crimson", "lagoon", "frost", "mind", "ancient"] }, crystalCavern),
  ...mistvaleRuins,
  ...mistvaleOutcrops,
  ...mistvaleFlora,
  portal(blocks.mossy_stone_bricks, items.amethyst_shard, { surface: "dec:mist_portal" }),
);
