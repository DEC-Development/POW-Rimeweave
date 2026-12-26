import { defineSpawn } from "@dec-development/rimeweave/spawning";
import { vanillaEntities as vanilla, vanillaBlocks as blocks } from "@dec-development/rimeweave/vanilla";
import {
  entity_ash_blaze,
  entity_ash_pufferfish,
  entity_crimson_slime,
  entity_ender_snail,
  entity_ender_snake,
  entity_lava_lizard,
  entity_nether_creeper,
  entity_nether_phantom,
  entity_nether_skeleton,
  entity_nether_skeleton_wizard,
  entity_warped_skeleton,
} from "./creatures/nether-and-end.mts";
import {
  entity_bomber,
  entity_chest_monster,
  entity_mushroom_monster,
  entity_pumpkin_slime,
  entity_stone_golem,
  entity_tnt_creeper,
} from "./creatures/monsters.mts";
import {
  entity_brown_bear,
  entity_clam,
  entity_crab,
  entity_jungle_spider,
  entity_nautilus,
  entity_sardine,
  entity_sea_urchin,
  entity_vampire_bat,
  entity_werewolf,
} from "./creatures/animals.mts";
import {
  entity_carnager,
  entity_goblin,
  entity_goblin_sniper,
  entity_goblin_wizard,
  entity_illusioner,
  entity_murloc,
  entity_murloc_wizard,
  entity_rumorer,
} from "./creatures/humanoids.mts";
import {
  entity_dark_snow_man,
  entity_evil_snow_man,
  entity_frozen_spider,
  entity_ice_zombie,
  entity_polar_wolf,
  entity_tnt_snow_man,
} from "./creatures/winter.mts";
import {
  entity_dark_werewolf,
  entity_life_insect,
  entity_nether_golem,
  entity_obsidian_golem,
  entity_star,
  entity_swamp_golem,
} from "./bosses.mts";
import {
  entity_mummy,
  entity_mummy_skeleton,
  entity_mushroom_zombie,
  entity_mystical_skeleton,
  entity_skeleton_knight,
  entity_skeleton_warrior,
  entity_skeleton_wizard,
  entity_soul_skeleton,
  entity_soul_zombie,
  entity_swamp_drowned,
  entity_zombie_fish,
  entity_zombie_summoner,
  entity_zombie_warrior,
} from "./creatures/undead.mts";
import {
  entity_saucer,
} from "./creatures/devices.mts";
import {
  entity_shadow_of_sea,
  entity_soul_blaze,
  entity_soul_insect,
} from "./creatures/spirits.mts";
import {
  entity_empty,
} from "./devices.mts";

/* @__PURE__ */ defineSpawn({
  entity: entity_ash_blaze,
  population: "monster",
  rules: [
    {
      biomes: b => b.basaltDeltas,
      underground: true,
      light: { range: [0, 15], weatherAdjusted: true },
      difficulty: ["easy", "hard"],
      weight: 10,
      density: { surface: 5, underground: 0 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_ash_pufferfish,
  population: "aquatic",
  rules: [
    {
      biomes: b => b.ocean,
      surface: true,
      water: true,
      weight: 2,
      herd: { size: [2, 4] },
      density: { surface: 1, underground: 7 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_bomber,
  population: "monster",
  rules: [
    {
      biomes: b => b.netherWastes,
      underground: true,
      difficulty: ["easy", "hard"],
      weight: 1,
      density: { surface: 4, underground: 3 },
      herd: { size: [1, 2] },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_brown_bear,
  population: "animal",
  rules: [
    {
      biomes: b => b.taiga,
      surface: true,
      light: { range: [7, 15], weatherAdjusted: false },
      weight: 5,
      density: { surface: 4, underground: 0 },
      herd: { size: [1, 2], adults: 1 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_carnager,
  population: "animal",
  rules: [
    {
      biomes: b => b.taiga,
      surface: true,
      light: { range: [0, 7], weatherAdjusted: false },
      weight: 1,
      density: { surface: 1, underground: 0 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_chest_monster,
  population: "monster",
  rules: [
    {
      biomes: b => b.deepDark,
      underground: true,
      light: { range: [0, 7], weatherAdjusted: true },
      height: [-64, 16],
      density: { surface: 1, underground: 4 },
      weight: 1,
      herd: { size: [1, 1] },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_clam,
  population: "animal",
  rules: [
    {
      biomes: b => b.ocean,
      surface: true,
      water: true,
      weight: 100,
      herd: { size: [1, 3] },
      density: { surface: 3, underground: 3 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_crab,
  population: "animal",
  rules: [
    {
      biomes: b => b.ocean,
      surface: true,
      underground: true,
      water: true,
      difficulty: ["easy", "hard"],
      weight: 40,
      herd: { size: [1, 2] },
      density: { surface: 4, underground: 4 },
    },
    {
      biomes: b => b.river,
      underground: true,
      water: true,
      difficulty: ["easy", "hard"],
      weight: 60,
      herd: { size: [1, 2] },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_crimson_slime,
  population: "monster",
  rules: [
    {
      biomes: b => b.crimsonForest,
      underground: true,
      difficulty: ["easy", "hard"],
      weight: 6,
      herd: { size: [0, 4] },
      density: { surface: 3, underground: 0 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_dark_snow_man,
  population: "monster",
  rules: [
    {
      biomes: b => b.frozen,
      surface: true,
      underground: true,
      light: { range: [0, 7], weatherAdjusted: true },
      difficulty: ["easy", "hard"],
      weight: 1,
      density: { surface: 4, underground: 3 },
      variants: [{ weight: 5 }, { weight: 5, entity: entity_evil_snow_man }, { weight: 2, entity: entity_tnt_snow_man }],
      herd: { size: [1, 3] },
    },
    {
      biomes: b => b.cold && b.forest,
      surface: true,
      underground: true,
      light: { range: [0, 7], weatherAdjusted: true },
      difficulty: ["easy", "hard"],
      weight: 2,
      variants: [{ weight: 5 }, { weight: 5, entity: entity_evil_snow_man }, { weight: 1, entity: entity_tnt_snow_man }],
      herd: { size: [1, 3] },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_ender_snail,
  population: "monster",
  rules: [
    {
      biomes: b => b.end,
      surface: true,
      weight: 1,
      variants: [{ weight: 1 }, { weight: 4, entity: vanilla.enderman }],
      density: { surface: 6, underground: 0 },
      herd: { size: [1, 1] },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_ender_snake,
  population: "monster",
  rules: [
    {
      biomes: b => b.end,
      surface: true,
      weight: 1,
      variants: [{ weight: 1 }, { weight: 4, entity: vanilla.enderman }],
      density: { surface: 6, underground: 0 },
      herd: { size: [1, 1] },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_frozen_spider,
  population: "monster",
  rules: [
    {
      biomes: b => b.frozen,
      surface: true,
      underground: true,
      light: { range: [0, 5], weatherAdjusted: true },
      difficulty: ["easy", "hard"],
      weight: 1,
      herd: { size: [1, 1] },
      density: { surface: 2, underground: 4 },
      variants: [{ weight: 1 }, { weight: 5, entity: entity_empty }],
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_goblin,
  population: "monster",
  rules: [
    {
      biomes: b => b.monster,
      underground: true,
      height: [-64, 62],
      light: { range: [0, 7], weatherAdjusted: true },
      weight: 2,
      density: { surface: 1, underground: 9 },
      variants: [{ weight: 25 }, { weight: 10, entity: entity_goblin_wizard }, { weight: 5, entity: entity_goblin_sniper }],
      herd: { size: [5, 10] },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_ice_zombie,
  population: "monster",
  rules: [
    {
      biomes: b => b.frozen,
      surface: true,
      light: { range: [0, 7], weatherAdjusted: true },
      difficulty: ["easy", "hard"],
      weight: 150,
      density: { surface: 5, underground: 5 },
      herd: { size: [2, 4] },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_illusioner,
  population: "monster",
  rules: [
    {
      biomes: b => b.jungle,
      surface: true,
      underground: true,
      light: { range: [0, 7], weatherAdjusted: true },
      herd: { size: [0, 1] },
      density: { surface: 5, underground: 3 },
      difficulty: ["easy", "hard"],
      weight: 1,
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_jungle_spider,
  population: "monster",
  rules: [
    {
      biomes: b => b.jungle,
      surface: true,
      underground: true,
      light: { range: [0, 7], weatherAdjusted: true },
      herd: { size: [4, 6] },
      density: { surface: 10, underground: 12 },
      difficulty: ["easy", "hard"],
      weight: 200,
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_lava_lizard,
  population: "animal",
  rules: [
    {
      biomes: b => b.nether,
      lava: true,
      underground: true,
      weight: 2,
      herd: { size: [1, 3] },
      density: { surface: 3 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_life_insect,
  population: "monster",
  rules: [
    {
      biomes: b => b.netherWastes,
      underground: true,
      difficulty: ["easy", "hard"],
      weight: 3,
      herd: { size: [1, 1] },
      density: { surface: 1, underground: 1 },
    },
    {
      biomes: b => b.crimsonForest,
      underground: true,
      difficulty: ["easy", "hard"],
      weight: 5,
      density: { surface: 2, underground: 1 },
      herd: { size: [1, 1] },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_mummy,
  population: "monster",
  rules: [
    {
      biomes: b => b.desert,
      surface: true,
      underground: true,
      light: { range: [0, 7], weatherAdjusted: true },
      difficulty: ["easy", "hard"],
      density: { surface: 5, underground: 0 },
      weight: 180,
      herd: { size: [1, 2] },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_mummy_skeleton,
  population: "monster",
  rules: [
    {
      biomes: b => b.desert,
      surface: true,
      underground: true,
      light: { range: [0, 7], weatherAdjusted: true },
      density: { surface: 5, underground: 0 },
      difficulty: ["easy", "hard"],
      weight: 80,
      herd: { size: [1, 1] },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_murloc,
  population: "monster",
  rules: [
    {
      biomes: b => b.ocean,
      surface: true,
      underground: true,
      water: true,
      difficulty: ["easy", "hard"],
      weight: 1,
      herd: { size: [1, 2] },
      density: { surface: 3, underground: 0 },
      variants: [{ weight: 95 }, { weight: 5, entity: entity_murloc_wizard }],
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_mushroom_zombie,
  population: "animal",
  rules: [
    {
      biomes: b => b.mushroomIsland,
      surface: true,
      light: { range: [9, 7], weatherAdjusted: false },
      weight: 3,
      herd: { size: [4, 8] },
      density: { surface: 5, underground: 0 },
      variants: [{ weight: 1 }, { weight: 2, entity: entity_mushroom_monster }],
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_mystical_skeleton,
  population: "monster",
  rules: [
    {
      biomes: b => b.jungle,
      surface: true,
      underground: true,
      light: { range: [0, 7], weatherAdjusted: true },
      herd: { size: [1, 2] },
      density: { surface: 4, underground: 2 },
      difficulty: ["easy", "hard"],
      weight: 10,
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_nautilus,
  population: "animal",
  rules: [
    {
      biomes: b => b.ocean,
      surface: true,
      underground: true,
      water: true,
      weight: 2,
      herd: { size: [1, 2] },
      density: { surface: 2, underground: 2 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_nether_creeper,
  population: "monster",
  rules: [
    {
      biomes: b => b.netherWastes,
      underground: true,
      difficulty: ["easy", "hard"],
      weight: 20,
      herd: { size: [1, 3] },
      density: { surface: 3, underground: 3 },
      variants: [{ weight: 25 }, { weight: 5, entity: entity_tnt_creeper }],
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_nether_golem,
  population: "monster",
  rules: [
    {
      biomes: b => b.netherWastes,
      underground: true,
      difficulty: ["easy", "hard"],
      weight: 2,
      herd: { size: [1, 1] },
      density: { surface: 3, underground: 3 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_nether_phantom,
  population: "monster",
  rules: [
    {
      biomes: b => b.netherWastes,
      underground: true,
      difficulty: ["easy", "hard"],
      weight: 1,
      herd: { size: [1, 1] },
      density: { surface: 3, underground: 0 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_nether_skeleton,
  population: "monster",
  rules: [
    {
      biomes: b => b.netherWastes,
      underground: true,
      difficulty: ["easy", "hard"],
      weight: 10,
      herd: { size: [1, 2] },
      density: { surface: 6, underground: 3 },
      variants: [{ weight: 25 }, { weight: 5, entity: entity_nether_skeleton_wizard }],
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_obsidian_golem,
  population: "monster",
  rules: [
    {
      biomes: b => b.monster,
      underground: true,
      light: { range: [0, 7], weatherAdjusted: true },
      height: [-64, 16],
      weight: 5,
      herd: { size: [1, 1] },
      density: { surface: 0, underground: 1 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_polar_wolf,
  population: "animal",
  rules: [
    {
      biomes: b => b.frozen,
      surface: true,
      light: { range: [7, 15], weatherAdjusted: false },
      weight: 2,
      herd: { size: [1, 3] },
      density: { surface: 3, underground: 0 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_pumpkin_slime,
  population: "monster",
  rules: [
    {
      biomes: b => b.swamp,
      surface: true,
      underground: true,
      difficulty: ["easy", "hard"],
      weight: 2,
      density: { surface: 2, underground: 2 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_rumorer,
  population: "monster",
  rules: [
    {
      biomes: b => b.swamp,
      surface: true,
      underground: true,
      difficulty: ["easy", "hard"],
      light: { range: [0, 7], weatherAdjusted: true },
      density: { surface: 2, underground: 2 },
      weight: 2,
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_sardine,
  population: "aquatic",
  rules: [
    {
      biomes: b => b.ocean && b.warm,
      surface: true,
      water: true,
      distance: [12, 32],
      weight: 2,
      density: { surface: 20 },
      herd: { size: [2, 3] },
    },
    {
      biomes: b => b.ocean && b.cold,
      surface: true,
      water: true,
      distance: [12, 32],
      weight: 2,
      density: { surface: 20 },
      herd: { size: [2, 3] },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_saucer,
  population: "monster",
  rules: [
    {
      biomes: b => b.mountain,
      surface: true,
      light: { range: [1, 10], weatherAdjusted: false },
      density: { surface: 2, underground: 0 },
      weight: 5,
      herd: { size: [1, 1] },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_sea_urchin,
  population: "animal",
  rules: [
    {
      biomes: b => b.ocean,
      surface: true,
      water: true,
      weight: 50,
      herd: { size: [1, 2] },
      density: { surface: 5, underground: 0 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_shadow_of_sea,
  population: "aquatic",
  rules: [
    {
      biomes: b => b.ocean,
      surface: true,
      water: true,
      weight: 1,
      herd: { size: [1, 2] },
      density: { surface: 2, underground: 2 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_soul_blaze,
  population: "monster",
  rules: [
    {
      biomes: b => b.soulSandValley,
      underground: true,
      weight: 2,
      herd: { size: [1, 2] },
      density: { surface: 3, underground: 2 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_soul_insect,
  population: "monster",
  rules: [
    {
      biomes: b => b.soulsandValley,
      underground: true,
      weight: 10,
      herd: { size: [1, 1] },
      density: { surface: 3, underground: 2 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_soul_skeleton,
  population: "monster",
  rules: [
    {
      biomes: b => b.soulsandValley,
      underground: true,
      weight: 5,
      herd: { size: [1, 2] },
      density: { surface: 7, underground: 0 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_soul_zombie,
  population: "monster",
  rules: [
    {
      biomes: b => b.soulsandValley,
      underground: true,
      weight: 40,
      herd: { size: [1, 3] },
      density: { surface: 7, underground: 0 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_star,
  population: "monster",
  rules: [
    {
      biomes: b => b.basaltDeltas,
      underground: true,
      light: { range: [0, 15], weatherAdjusted: true },
      difficulty: ["easy", "hard"],
      weight: 2,
      density: { surface: 2, underground: 2 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_stone_golem,
  population: "monster",
  rules: [
    {
      biomes: b => b.monster,
      underground: true,
      height: [-64, 62],
      light: { range: [0, 7], weatherAdjusted: true },
      weight: 15,
      herd: { size: [1, 1] },
      density: { surface: 2, underground: 0 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_swamp_drowned,
  population: "monster",
  rules: [
    {
      biomes: b => b.swamp,
      surface: true,
      underground: true,
      water: true,
      difficulty: ["easy", "hard"],
      light: { range: [0, 7], weatherAdjusted: true },
      weight: 10,
      density: { surface: 7, underground: 0 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_swamp_golem,
  population: "monster",
  rules: [
    {
      biomes: b => b.swamp,
      surface: true,
      underground: true,
      water: true,
      difficulty: ["easy", "hard"],
      light: { range: [0, 7], weatherAdjusted: true },
      density: { surface: 2 },
      weight: 2,
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_vampire_bat,
  population: "ambient",
  rules: [
    {
      biomes: b => b.animal,
      underground: true,
      light: { range: [0, 7], weatherAdjusted: true },
      height: [-64, 32],
      weight: 1,
      herd: { size: [1, 1] },
      density: { surface: 1, underground: 5 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_warped_skeleton,
  population: "monster",
  rules: [
    {
      biomes: b => b.warpedForest,
      underground: true,
      light: { range: [0, 15] },
      weight: 1,
      density: { surface: 3, underground: 4 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_werewolf,
  population: "monster",
  rules: [
    {
      biomes: b => b.mesa,
      surface: true,
      underground: true,
      light: { range: [0, 7], weatherAdjusted: true },
      difficulty: ["easy", "hard"],
      weight: 10,
      herd: { size: [1, 2] },
      variants: [{ weight: 49 }, { weight: 1, entity: entity_dark_werewolf }],
      density: { surface: 2, underground: 1 },
    },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: entity_zombie_fish,
  population: "aquatic",
  rules: [
    {
      biomes: b => b.river && b.jungle,
      density: { surface: 3, underground: 4 },
      surface: true,
      water: true,
      distance: [12, 32],
      weight: 3,
      herd: { size: [1, 2] },
    },
  ],
});

const hostile = {
  light: { range: [0, 7], weatherAdjusted: true },
  difficulty: ["easy", "hard"],
} as const;

/* @__PURE__ */ defineSpawn({
  entity: vanilla.drowned,
  population: "monster",
  rules: [
    { ...hostile, biomes: b => b.ocean, surface: true, water: true, weight: 100, density: { surface: 5 }, herd: { size: [2, 4] } },
    { ...hostile, biomes: b => b.river, surface: true, water: true, weight: 5, density: { surface: 2 }, herd: { size: [2, 4] } },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: vanilla.enderman,
  population: "monster",
  rules: [
    { ...hostile, biomes: b => b.monster, surface: true, underground: true, weight: 10, herd: { size: [1, 2] } },
    { ...hostile, biomes: b => b.nether && b.spawnEndermen, underground: true, weight: 6, herd: { size: [1, 1] } },
    { biomes: b => b.warpedForest, underground: true, difficulty: hostile.difficulty, weight: 10, herd: { size: [1, 1] } },
    { biomes: b => b.end, surface: true, weight: 10, herd: { size: [4, 4] } },
  ],
});

/* @__PURE__ */ defineSpawn({
  entity: vanilla.skeleton,
  population: "monster",
  rules: [{
    ...hostile, biomes: b => (b.monster && !b.frozen) || b.soulsandValley,
    surface: true, underground: true, weight: 80, herd: { size: [1, 2] },
    density: { surface: 10, underground: 0 },
    excludedFloor: [blocks.nether_wart_block, blocks.shroomlight],
    variants: [
      { weight: 25 }, { weight: 10, entity: entity_skeleton_warrior },
      { weight: 5, entity: entity_skeleton_wizard }, { weight: 10, entity: entity_skeleton_knight },
    ],
  }],
});

/* @__PURE__ */ defineSpawn({
  entity: vanilla.zombie,
  population: "monster",
  rules: [{
    ...hostile, biomes: b => b.monster, surface: true, underground: true, weight: 100,
    density: { surface: 7, underground: 5 }, herd: { size: [2, 4] },
    variants: [
      { weight: 74 }, { weight: 1, entity: entity_zombie_summoner },
      { weight: 20, entity: entity_zombie_warrior }, { weight: 5, entity: vanilla.zombie_villager },
    ],
  }],
});
