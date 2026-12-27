import { biome, defineDimension, landmark, landmarkRef, portal, terrain } from "@dec-development/rimeweave/worldgen";
import { vanillaBlocks as blocks, vanillaItems as items } from "@dec-development/rimeweave/vanilla";
import { mistvaleFlora } from "./mistvale-flora.mts";
import { mistvaleRuins } from "./mistvale-ruins.mts";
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
    { biome: "meadow", x: -120, z: -648, uplift: 2 },
    { biome: "frost", x: 296, z: -1656, uplift: 18 },
    { biome: "mystic_forest", x: 1032, z: -888, uplift: 8 },
    { biome: "verdant", x: 1208, z: 280, uplift: 1 },
    { biome: "crimson", x: 1224, z: 1352, uplift: 10 },
    { biome: "soul_valley", x: 104, z: 1256, uplift: -4 },
    { biome: "cinders", x: -1176, z: 1176, uplift: 26 },
    { biome: "badlands", x: -1048, z: 152, uplift: 18 },
    { biome: "lagoon", x: -1192, z: -1096, uplift: -35 },
    { biome: "hollow", x: -1960, z: -392, uplift: 26 },
    { biome: "ancient", x: 1960, z: 856, uplift: 21 },
    { biome: "mind", x: -696, z: -1912, uplift: 24 },
    { biome: "guard_desert", x: 2008, z: -1848, uplift: 6 },
  ],
  // [X, Z, 山脚半宽, 相对抬升]。主峰之间的低鞍部留作山口，支脉向平原收尖。
  ridges: [
    // 北部雪线在永冬城南面分叉，城址留在背山盆地。
    [[-1270, -1750, 260, 15], [-780, -1570, 440, 56], [-400, -1630, 510, 78],
      [-180, -1380, 460, 50], [110, -1250, 390, 26], [470, -1310, 520, 91],
      [760, -1500, 480, 76], [1180, -1430, 380, 43], [1480, -1090, 260, 8]],
    [[-400, -1630, 350, 65], [-510, -1280, 270, 44], [-290, -960, 180, 3]],
    [[470, -1310, 350, 77], [640, -960, 330, 56], [465, -680, 250, 29], [525, -290, 130, 0]],
    // 由两岸伸进潟湖的岬角和水下浅脊。
    [[-1890, -1330, 300, 14], [-1510, -1220, 225, 29], [-1310, -975, 145, 22]],
    [[-700, -1440, 210, 38], [-775, -1120, 240, 26], [-1040, -1180, 160, 27]],
    [[-1440, -575, 240, 24], [-1100, -805, 185, 33], [-890, -890, 114, 9]],
    // 西缘分水岭由深板岩山地入赤岩，绕过蝠洞后折向灰烬山脊。
    [[-1840, -1070, 340, 9], [-1560, -530, 500, 72], [-1600, -80, 510, 49],
      [-1340, 370, 410, 67], [-980, 630, 530, 30], [-705, 870, 610, 77],
      [-800, 1310, 460, 50], [-1130, 1700, 490, 70], [-1510, 1740, 290, 4]],
    [[-1560, -530, 350, 61], [-1040, -300, 400, 27], [-600, -180, 390, 54],
      [-475, 180, 350, 37], [-670, 540, 430, 64], [-705, 870, 460, 69]],
    [[-800, 1310, 340, 49], [-420, 1560, 275, 31], [-180, 1880, 180, 2]],
    // 东侧山脊跨过周期边沿，与下一片深板岩山地相接。
    [[1390, -1190, 245, 9], [1590, -760, 410, 51], [1880, -530, 440, 73],
      [-1960, -30, 410, 52], [1680, 370, 360, 42], [1620, 815, 260, 8]],
    [[1590, -760, 310, 43], [1240, -420, 360, 39], [805, -320, 270, 15], [590, -90, 170, 0]],
    // 绯红渊谷北壁和南壁夹出开口朝西的盆地。
    [[-2000, 1220, 350, 22], [1550, 1030, 500, 59], [1210, 820, 430, 73],
      [845, 815, 340, 39], [440, 520, 300, 25], [160, 420, 180, 0]],
    [[1550, 1030, 360, 42], [1650, 1490, 430, 65], [1160, 1760, 445, 48],
      [800, 1560, 350, 57], [560, 1030, 390, 61], [350, 800, 235, 5]],
  ],
  // [X, Z, 河谷半宽]。潟湖向东南穿过赤岩峡谷，在亡魂谷与东侧水系汇合。
  rivers: [
    [[-1060, -1040, 290], [-800, -680, 220], [-820, -390, 125], [-600, -180, 86],
      [-640, 110, 116], [-390, 345, 155], [-465, 650, 92], [-330, 900, 130],
      [-165, 990, 195], [180, 835, 256], [420, 1050, 148], [525, 1430, 198], [270, 1740, 325]],
    [[-800, -680, 150], [-520, -645, 92], [-430, -410, 55], [-178, -308, 130],
      [40, -388, 93], [158, -342, 75], [230, -370, 61], [350, -520, 85], [600, -850, 53]],
    [[180, 835, 225], [305, 585, 97], [264, 482, 78], [301, 388, 94], [440, 310, 149],
      [660, 350, 210], [798, 240, 100], [813, 144, 99], [753, 9, 79], [820, -101, 80],
      [946, -120, 84], [1080, -107, 109], [1210, -196, 88], [1321, -227, 75], [1475, -173, 54]],
    [[420, 1050, 120], [735, 1140, 81], [1030, 930, 76], [1350, 960, 106], [1520, 770, 62]],
    [[-165, 990, 152], [-350, 1230, 75], [-246, 1440, 98], [-72, 1500, 87],
      [10, 1650, 178], [270, 1740, 325]],
    [[-1190, -1090, 244], [-1430, -945, 113], [-1690, -980, 118], [-1970, -1100, 204],
      [1820, -1010, 94], [1510, -1170, 75], [1300, -1130, 46]],
  ],
} as const;

const bank = { beach: blocks.gravel, cliff: blocks.stone };
const settlement = { spacing: 352, chance: 0.83, maxSlope: 20, depth: 9, blend: 22 };
const dungeon = { spacing: 368, chance: 0.82, maxSlope: 24, depth: 49, blend: 16 };
export const mistvale = defineDimension(
  "mistvale",
  terrain({
    regions, sea: 64, scale: 1.3, warp: 40, relief: 0.95,
    caves: 0.068, caverns: 0.19, floor: blocks.bedrock,
    radius: 5, writesPerTick: 24,
  }),
  biome("meadow", blocks.grass_block, bank),
  biome("frost", blocks.snow, { elevation: 2.3, soil: blocks.packed_ice, cliff: blocks.stone, beach: blocks.gravel, ice: blocks.ice }),
  biome("mystic_forest", blocks.podzol, { elevation: 0.6, ...bank, beach: blocks.moss_block }),
  biome("verdant", blocks.moss_block, { elevation: 0.1, ...bank, beach: blocks.clay }),
  biome("crimson", blocks.crimson_nylium, { elevation: 1.2, soil: blocks.netherrack, beach: blocks.blackstone, cliff: blocks.basalt }),
  biome("soul_valley", blocks.soul_soil, { elevation: -0.15, soil: blocks.deepslate, beach: blocks.soul_sand, cliff: blocks.basalt }),
  biome("cinders", blocks.blackstone, { elevation: 1.6, soil: blocks.basalt, beach: blocks.gravel, cliff: blocks.smooth_basalt }),
  biome("badlands", blocks.red_sand, { elevation: 1.15, soil: blocks.red_sandstone, beach: blocks.terracotta, cliff: blocks.orange_terracotta }),
  biome("lagoon", blocks.sand, { elevation: -0.9, soil: blocks.sandstone, beach: blocks.sand, cliff: blocks.prismarine }),
  biome("hollow", blocks.cobbled_deepslate, { elevation: 1.9, soil: blocks.deepslate, cliff: blocks.smooth_basalt, beach: blocks.gravel }),
  biome("ancient", blocks.moss_block, { elevation: 0.85, soil: blocks.mossy_cobblestone, cliff: blocks.tuff, beach: blocks.clay }),
  biome("mind", blocks.calcite, { elevation: 1.2, soil: blocks.smooth_basalt, cliff: blocks.blackstone, beach: blocks.amethyst_block }),
  biome("guard_desert", blocks.sand, { elevation: 0.4, soil: blocks.sandstone, cliff: blocks.cut_sandstone, beach: blocks.smooth_sandstone }),
  landmark("watch_fort", { region: "meadow", depth: 13, blend: 30 }, meadowTower),
  landmark("winter_city", { region: "frost", depth: 12, maxSurfaceY: 84, blend: 64 }, winterCity),
  landmark("arcane_hall", { region: "mystic_forest", depth: 1, blend: 34 }, enchantedHouse),
  landmark("heartwood", { region: "verdant", depth: 11, blend: 44 }, magicForest),
  landmark("deep_garden", { region: "crimson", depth: 2, blend: 36 }, crimsonGarden),
  landmark("soul_labyrinth", { region: "soul_valley", depth: 55, blend: 32 }, soulLabyrinth),
  landmark("ash_keep", { region: "cinders", depth: 6, blend: 42 }, ashCastle),
  landmark("predator_den", { region: "badlands", depth: 23, blend: 28 }, predatorDen),
  landmark("tide_shrine", { region: "lagoon", waterDepth: 28, depth: 32, blend: 56 }, deepPrison),

  // 附加包持有结构分片与召唤方块。未安装时这些位置保留自然地形。
  landmark("headless_cave", { region: "hollow", depth: 64, blend: 48 },
    landmarkRef("headless_cave", "wb:headless_cave_summoner", [128, 80, 128])),
  landmark("ancient_temple", { region: "ancient", depth: 15, blend: 44 },
    landmarkRef("ancient_temple", "wb:ancient_temple_summoner", [128, 64, 128])),
  landmark("mind_sanctuary", { region: "mind", depth: 64, blend: 40 },
    landmarkRef("mind_sanctuary", "wb:mind_sanctuary_summoner", [128, 90, 128])),
  landmark("desert_labyrinth", { region: "guard_desert", depth: 4, blend: 64 },
    landmarkRef("desert_labyrinth", "wb:desert_labyrinth_summoner", [512, 130, 512])),

  // 大遗址先择址，地下城只将入口附近削平，余下空间留给沿途的小遗迹。
  landmark("mist_mill", { ...settlement, biomes: ["meadow"] }, millVillage),
  landmark("mist_archive", { ...settlement, biomes: ["mystic_forest", "verdant"] }, lostArchive),
  landmark("mist_observatory", { ...settlement, biomes: ["frost"] }, observatory),
  landmark("mist_harbor", { ...settlement, waterDepth: 6, depth: 1, biomes: ["lagoon"] }, lostHarbor),
  landmark("mist_quarry", { ...settlement, depth: 14, biomes: ["badlands", "cinders"] }, redQuarry),
  landmark("mist_necropolis", { ...settlement, depth: 14, biomes: ["soul_valley", "crimson"] }, necropolis),
  landmark("mist_mines", { ...dungeon, biomes: ["meadow", "badlands", "soul_valley", "cinders", "frost"] }, abandonedMines),
  landmark("mist_cavern", { ...dungeon, biomes: ["mystic_forest", "verdant", "crimson", "lagoon", "frost"] }, crystalCavern),
  ...mistvaleRuins,
  ...mistvaleFlora,
  portal(blocks.mossy_stone_bricks, items.amethyst_shard, 60),
);
