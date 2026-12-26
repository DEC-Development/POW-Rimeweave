import {
  block_blue_gem_ore,
  block_end_coal_ore,
  block_end_diamond_ore,
  block_end_emerald_ore,
  block_end_gold_ore,
  block_end_iron_ore,
  block_end_lapis_ore,
  block_end_ore,
  block_end_redstone_ore,
  block_nether_coal_ore,
  block_nether_diamond_ore,
  block_nether_emerald_ore,
  block_nether_iron_ore,
  block_nether_lapis_ore,
  block_nether_redstone_ore,
  block_red_gem_ore,
  block_soul_soil_diamond_ore,
  block_stream_ore,
  block_uranium_ore,
} from "../blocks/nature.mts";
import { vanillaBlocks as vanilla } from "@dec-development/rimeweave/vanilla";
import { defineOre } from "@dec-development/rimeweave/worldgen";

const endStone = [vanilla.end_stone] as const;
const netherrack = [vanilla.netherrack] as const;
const stone = [vanilla.stone] as const;
const deepStone = [vanilla.deepslate, vanilla.stone] as const;

defineOre({ id: "end_coal_ore", block: block_end_coal_ore, replaces: endStone, biomes: b => b.end, size: 10, attempts: 2, height: [0, 80] });
defineOre({ id: "end_diamond_ore", block: block_end_diamond_ore, replaces: endStone, biomes: b => b.end, size: 5, attempts: 2, height: [0, 30] });
defineOre({ id: "end_emerald_ore", block: block_end_emerald_ore, replaces: endStone, biomes: b => b.end, size: 4, attempts: 2, height: [0, 30] });
defineOre({ id: "end_gold_ore", block: block_end_gold_ore, replaces: endStone, biomes: b => b.end, size: 7, attempts: 2, height: [0, 30] });
defineOre({ id: "end_iron_ore", block: block_end_iron_ore, replaces: endStone, biomes: b => b.end, size: 8, attempts: 2, height: [0, 40] });
defineOre({ id: "end_lapis_ore", block: block_end_lapis_ore, replaces: endStone, biomes: b => b.end, size: 7, attempts: 2, height: [0, 40] });
defineOre({ id: "end_ore", block: block_end_ore, replaces: endStone, biomes: b => b.end, size: 4, attempts: 2, height: [0, 50] });
defineOre({ id: "end_redstone_ore", block: block_end_redstone_ore, replaces: endStone, biomes: b => b.end, size: 7, attempts: 2, height: [0, 60] });
defineOre({ id: "nether_coal_ore", block: block_nether_coal_ore, replaces: netherrack, biomes: b => b.nether, size: 10, attempts: 3, height: [0, 128] });
defineOre({ id: "nether_diamond_ore", block: block_nether_diamond_ore, replaces: netherrack, biomes: b => b.nether, size: 5, attempts: 0.5, height: [0, 128] });
defineOre({ id: "nether_emerald_ore", block: block_nether_emerald_ore, replaces: netherrack, biomes: b => b.nether, size: 4, attempts: 0.5, height: [0, 128] });
defineOre({ id: "nether_iron_ore", block: block_nether_iron_ore, replaces: netherrack, biomes: b => b.nether, size: 8, attempts: 2, height: [0, 128] });
defineOre({ id: "nether_lapis_ore", block: block_nether_lapis_ore, replaces: netherrack, biomes: b => b.nether, size: 7, attempts: 2, height: [0, 128] });
defineOre({ id: "nether_redstone_ore", block: block_nether_redstone_ore, replaces: netherrack, biomes: b => b.nether, size: 7, attempts: 2, height: [0, 128] });
defineOre({ id: "nether_soul_soil_diamond_ore_underground", block: block_soul_soil_diamond_ore, replaces: netherrack,
    biomes: b => b.soulsandValley, size: 8, attempts: 4, height: [0, 128] });
defineOre({ id: "overworld_underground_blue_gem_ore", block: block_blue_gem_ore, replaces: deepStone, biomes: b => b.overworld, size: 4, attempts: 6, height: [-64, 64] });
defineOre({ id: "overworld_underground_red_gem_ore", block: block_red_gem_ore, replaces: deepStone, biomes: b => b.overworld, size: 4, attempts: 8, height: [-64, 32] });
defineOre({ id: "overworld_underground_stream_ore", block: block_stream_ore, replaces: stone, biomes: b => b.overworld, size: 5, attempts: 7, height: [0, 32] });
defineOre({ id: "overworld_underground_uranium_ore", block: block_uranium_ore, replaces: stone, biomes: b => b.overworld, size: 4, attempts: 7, height: [0, 21] });
