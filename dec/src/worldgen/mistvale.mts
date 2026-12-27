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
    { biome: "meadow", x: -120, z: -648, uplift: 4 },
    { biome: "frost", x: 296, z: -1656, uplift: 26 },
    { biome: "mystic_forest", x: 1032, z: -888, uplift: 7 },
    { biome: "verdant", x: 1208, z: 280, uplift: 3 },
    { biome: "crimson", x: 1224, z: 1352, uplift: 5 },
    { biome: "soul_valley", x: 104, z: 1256, uplift: -1 },
    { biome: "cinders", x: -1176, z: 1176, uplift: 16 },
    { biome: "badlands", x: -1048, z: 152, uplift: 13 },
    { biome: "lagoon", x: -1192, z: -1096, uplift: -19 },
    { biome: "hollow", x: -1960, z: -392, uplift: 23 },
    { biome: "ancient", x: 1960, z: 856, uplift: 9 },
    { biome: "mind", x: -696, z: -1912, uplift: 16 },
    { biome: "guard_desert", x: 2008, z: -1848, uplift: 10 },
  ],
} as const;

const bank = { beach: blocks.gravel, cliff: blocks.stone };
const settlement = { spacing: 352, chance: 0.83, maxSlope: 20, depth: 9, blend: 22 };
const dungeon = { spacing: 368, chance: 0.82, maxSlope: 24, depth: 49, blend: 16 };
export const mistvale = defineDimension(
  "mistvale",
  terrain({
    regions, sea: 64, scale: 1.3, warp: 32, relief: 0.95,
    caves: 0.068, caverns: 0.19, floor: blocks.bedrock,
    radius: 5, writesPerTick: 24,
  }),
  biome("meadow", blocks.grass_block, bank),
  biome("frost", blocks.snow, { soil: blocks.packed_ice, cliff: blocks.stone, beach: blocks.gravel, ice: blocks.ice }),
  biome("mystic_forest", blocks.podzol, { ...bank, beach: blocks.moss_block }),
  biome("verdant", blocks.moss_block, { ...bank, beach: blocks.clay }),
  biome("crimson", blocks.crimson_nylium, { soil: blocks.netherrack, beach: blocks.blackstone, cliff: blocks.basalt }),
  biome("soul_valley", blocks.soul_soil, { soil: blocks.deepslate, beach: blocks.soul_sand, cliff: blocks.basalt }),
  biome("cinders", blocks.blackstone, { soil: blocks.basalt, beach: blocks.gravel, cliff: blocks.smooth_basalt }),
  biome("badlands", blocks.red_sand, { soil: blocks.red_sandstone, beach: blocks.terracotta, cliff: blocks.orange_terracotta }),
  biome("lagoon", blocks.sand, { soil: blocks.sandstone, beach: blocks.sand, cliff: blocks.prismarine }),
  biome("hollow", blocks.cobbled_deepslate, { soil: blocks.deepslate, cliff: blocks.smooth_basalt, beach: blocks.gravel }),
  biome("ancient", blocks.moss_block, { soil: blocks.mossy_cobblestone, cliff: blocks.tuff, beach: blocks.clay }),
  biome("mind", blocks.calcite, { soil: blocks.smooth_basalt, cliff: blocks.blackstone, beach: blocks.amethyst_block }),
  biome("guard_desert", blocks.sand, { soil: blocks.sandstone, cliff: blocks.cut_sandstone, beach: blocks.smooth_sandstone }),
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
