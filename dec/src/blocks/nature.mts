import { block_lurk_end_stone } from "./construction.mts";
import { wildflower } from "./plants.mts";
import { defineBlock } from "@dec-development/rimeweave/block";
import { nature } from "../creative.mts";
import * as loot from "../loot/index.mts";

// ex_blocks/ancient_ice.json
export const block_ancient_ice = defineBlock({
  creative: nature,
  mapColor: "#547CC6",
  lightDampening: 10,
  tags: ["stone"],
  opacity: "cutout",
  id: "ancient_ice",
  preferredTool: "pickaxe",
  friction: 0.43,
  redstoneConductor: true,
  displayName: "远古冰块",
  texture: "textures/blocks/ancient_ice",
  light: 0,
  destroyTime: 5,
  explosionResistance: 15,
  dropsSelf: true,
});

// ex_blocks/black_flower_block.json
export const block_black_flower_block = defineBlock({
  creative: nature,
  mapColor: "#150F0F",
  lightDampening: 0,
  opacity: "cutout",
  id: "black_flower_block",
  redstoneConductor: false,
  displayName: "黑花团",
  texture: "textures/blocks/black_flower_block",
  light: 0,
  destroyTime: 0.2,
  explosionResistance: 0,
  dropsSelf: true,
});

// ex_blocks/blue_flower_block.json
export const block_blue_flower_block = defineBlock({
  creative: nature,
  mapColor: "#1C92D6",
  lightDampening: 0,
  opacity: "cutout",
  id: "blue_flower_block",
  redstoneConductor: false,
  displayName: "蓝花团",
  texture: "textures/blocks/blue_flower_block",
  light: 0,
  destroyTime: 0.2,
  explosionResistance: 0,
  dropsSelf: true,
});

// ex_blocks/blue_gem_ore.json
export const block_blue_gem_ore = defineBlock({
  creative: nature,
  mapColor: "#747474",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "blue_gem_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "蓝宝石矿",
  texture: "textures/blocks/blue_gem_ore",
  light: 0,
  destroyTime: 1.2,
  explosionResistance: 8,
  dropsSelf: false,
  loot: loot.l_blocks_blue_gem_ore,
});

// ex_blocks/blue_ice_brick_block.json
export const block_blue_ice_brick_block = defineBlock({
  creative: nature,
  mapColor: "#BBDBFF",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "blue_ice_brick_block",
  preferredTool: "pickaxe",
  friction: 0.48,
  redstoneConductor: true,
  displayName: "蓝冰砖块",
  texture: "textures/blocks/blue_ice_brick_block",
  light: 0,
  destroyTime: 3.5,
  explosionResistance: 20,
  dropsSelf: true,
});

// ex_blocks/chiseled_ice_brick.json
export const block_chiseled_ice_brick = defineBlock({
  creative: nature,
  mapColor: "#BBDBFF",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "chiseled_ice_brick",
  preferredTool: "pickaxe",
  friction: 0.45,
  redstoneConductor: true,
  displayName: "雕文冰砖",
  texture: "textures/blocks/chiseled_ice_brick",
  light: 0,
  destroyTime: 1.9,
  explosionResistance: 10,
  dropsSelf: true,
});

// ex_blocks/compress_flower_block.json
export const block_compress_flower_block = defineBlock({
  creative: nature,
  mapColor: "#184123",
  lightDampening: 7,
  opacity: "cutout",
  id: "compress_flower_block",
  redstoneConductor: true,
  displayName: "压缩花团",
  texture: "textures/blocks/compress_flower_block",
  light: 0,
  destroyTime: 0.3,
  explosionResistance: 5,
  dropsSelf: true,
});

// ex_blocks/compressed_ice.json
export const block_compressed_ice = defineBlock({
  creative: nature,
  mapColor: "#6A8ABD",
  lightDampening: 8,
  tags: ["stone"],
  opacity: "cutout",
  id: "compressed_ice",
  preferredTool: "pickaxe",
  friction: 0.5,
  redstoneConductor: true,
  displayName: "压缩冰",
  texture: "textures/blocks/compressed_ice",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 10,
  dropsSelf: true,
});

// ex_blocks/end_coal_ore.json
export const block_end_coal_ore = defineBlock({
  creative: nature,
  mapColor: "#EEF6B4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "end_coal_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "末影煤矿",
  texture: "textures/blocks/end_coal_ore",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_end_coal_ore,
});

// ex_blocks/end_diamond_ore.json
export const block_end_diamond_ore = defineBlock({
  creative: nature,
  mapColor: "#EEF6B4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "end_diamond_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "末影钻石矿",
  texture: "textures/blocks/end_diamond_ore",
  light: 0,
  destroyTime: 1.8,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_end_diamond_ore,
});

// ex_blocks/end_emerald_ore.json
export const block_end_emerald_ore = defineBlock({
  creative: nature,
  mapColor: "#EEF6B4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "end_emerald_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "末影绿宝石矿",
  texture: "textures/blocks/end_emerald_ore",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_end_emerald_ore,
});

// ex_blocks/end_gold_ore.json
export const block_end_gold_ore = defineBlock({
  creative: nature,
  mapColor: "#EEF6B4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "end_gold_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "末影金矿",
  texture: "textures/blocks/end_gold_ore",
  light: 0,
  destroyTime: 1.3,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_end_gold_ore,
});

// ex_blocks/end_iron_ore.json
export const block_end_iron_ore = defineBlock({
  creative: nature,
  mapColor: "#EEF6B4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "end_iron_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "末影铁矿",
  texture: "textures/blocks/end_iron_ore",
  light: 0,
  destroyTime: 1.6,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_end_iron_ore,
});

// ex_blocks/end_lapis_ore.json
export const block_end_lapis_ore = defineBlock({
  creative: nature,
  mapColor: "#EEF6B4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "end_lapis_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "末影青金石矿",
  texture: "textures/blocks/end_lapis_ore",
  light: 0,
  destroyTime: 1.3,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_end_lapis_ore,
});

// ex_blocks/end_ore.json
export const block_end_ore = defineBlock({
  creative: nature,
  mapColor: "#F6FABD",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "end_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "末影矿",
  texture: "textures/blocks/end_ore",
  light: 0,
  destroyTime: 3.5,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_end_ore,
});

// ex_blocks/end_redstone_ore.json
export const block_end_redstone_ore = defineBlock({
  creative: nature,
  mapColor: "#EEF6B4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "end_redstone_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "末影红石矿",
  texture: "textures/blocks/end_redstone_ore",
  light: 0,
  destroyTime: 1.4,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_end_redstone_ore,
});

// ex_blocks/ice_bookshelf.json
export const block_ice_bookshelf = defineBlock({
  creative: nature,
  mapColor: "#BBDBFF",
  lightDampening: 15,
  tags: ["stone"],
  id: "ice_bookshelf",
  preferredTool: "pickaxe",
  materials: {
    north: "sides", south: "sides", east: "sides", west: "sides",
    sides: { texture: "textures/blocks/ice_bookshelf_side" },
    up: { texture: "textures/blocks/ice_brick_block" },
    down: { texture: "textures/blocks/ice_brick_block" },
  },
  friction: 0.45,
  redstoneConductor: true,
  displayName: "冰书架",
  texture: "textures/blocks/ice_bookshelf_side",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_ice_bookshelf,
});

// ex_blocks/ice_brick_block.json
export const block_ice_brick_block = defineBlock({
  creative: nature,
  mapColor: "#BBDBFF",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "ice_brick_block",
  preferredTool: "pickaxe",
  friction: 0.48,
  redstoneConductor: true,
  displayName: "冰砖块",
  texture: "textures/blocks/ice_brick_block",
  light: 0,
  destroyTime: 1.7,
  explosionResistance: 10,
  dropsSelf: true,
});

// ex_blocks/ice_lantern.json
export const block_ice_lantern = defineBlock({
  creative: nature,
  mapColor: "#BBDBFF",
  lightDampening: 0,
  opacity: "cutout",
  id: "ice_lantern",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "冰灯",
  texture: "textures/blocks/ice_lantern",
  light: 15,
  destroyTime: 2,
  explosionResistance: 10,
  dropsSelf: true,
});

// ex_blocks/ice_mixed_brick.json
export const block_ice_mixed_brick = defineBlock({
  creative: nature,
  mapColor: "#BBDBFF",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "ice_mixed_brick",
  preferredTool: "pickaxe",
  friction: 0.46,
  redstoneConductor: true,
  displayName: "混合冰砖",
  texture: "textures/blocks/ice_mixed_brick",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 10,
  dropsSelf: true,
});

// ex_blocks/lava_ore.json
export const block_lava_ore = defineBlock({
  creative: nature,
  mapColor: "#511515",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "lava_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "岩浆矿石",
  texture: "textures/blocks/lava_ore",
  light: 0,
  destroyTime: 2.5,
  explosionResistance: 8,
  dropsSelf: true,
});

// ex_blocks/lurk_grass.json
export const block_lurk_grass = defineBlock({
  creative: nature,
  mapColor: "#00847D",
  lightDampening: 0,
  ...wildflower,
  id: "lurk_grass",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:end_stone", block_lurk_end_stone] },
  displayName: "潜影草",
  texture: "textures/blocks/lurk_grass",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  destroyTime: 0.001,
  dropsSelf: true,
});

// ex_blocks/lurk_log.json
export const block_lurk_log = defineBlock({
  creative: nature,
  mapColor: "#27C3C2",
  lightDampening: 15,
  tags: ["wood"],
  materials: {
    "north": "sides",
    "south": "sides",
    "east": "sides",
    "west": "sides",
    "sides": { texture: "textures/blocks/lurk_log_side" },
    "up": { texture: "textures/blocks/lurk_log_up" },
    "down": { texture: "textures/blocks/lurk_log_up" },
  },
  id: "lurk_log",
  preferredTool: "axe",
  redstoneConductor: true,
  displayName: "潜影木",
  texture: "textures/blocks/lurk_log_side",
  light: 0,
  destroyTime: 1,
  explosionResistance: 20,
  dropsSelf: true,
});

// ex_blocks/nether_coal_ore.json
export const block_nether_coal_ore = defineBlock({
  creative: nature,
  mapColor: "#EEF6B4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "nether_coal_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "地狱煤矿",
  texture: "textures/blocks/nether_coal_ore",
  light: 0,
  destroyTime: 1.2,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_nether_coal_ore,
});

// ex_blocks/nether_diamond_ore.json
export const block_nether_diamond_ore = defineBlock({
  creative: nature,
  mapColor: "#EEF6B4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "nether_diamond_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "地狱钻石矿",
  texture: "textures/blocks/nether_diamond_ore",
  light: 0,
  destroyTime: 1.6,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_nether_diamond_ore,
});

// ex_blocks/nether_emerald_ore.json
export const block_nether_emerald_ore = defineBlock({
  creative: nature,
  mapColor: "#EEF6B4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "nether_emerald_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "地狱绿宝石矿",
  texture: "textures/blocks/nether_emerald_ore",
  light: 0,
  destroyTime: 1.3,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_nether_emerald_ore,
});

// ex_blocks/nether_iron_ore.json
export const block_nether_iron_ore = defineBlock({
  creative: nature,
  mapColor: "#EEF6B4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "nether_iron_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "地狱铁矿",
  texture: "textures/blocks/nether_iron_ore",
  light: 0,
  destroyTime: 1.3,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_nether_iron_ore,
});

// ex_blocks/nether_lapis_ore.json
export const block_nether_lapis_ore = defineBlock({
  creative: nature,
  mapColor: "#EEF6B4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "nether_lapis_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "地狱青金石矿",
  texture: "textures/blocks/nether_lapis_ore",
  light: 0,
  destroyTime: 1.1,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_nether_lapis_ore,
});

// ex_blocks/nether_redstone_ore.json
export const block_nether_redstone_ore = defineBlock({
  creative: nature,
  mapColor: "#EEF6B4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "nether_redstone_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "地狱红石矿",
  texture: "textures/blocks/nether_redstone_ore",
  light: 0,
  destroyTime: 1.2,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_nether_redstone_ore,
});

// ex_blocks/pink_flower_block.json
export const block_pink_flower_block = defineBlock({
  creative: nature,
  mapColor: "#DDA1F7",
  lightDampening: 0,
  opacity: "cutout",
  id: "pink_flower_block",
  redstoneConductor: false,
  displayName: "粉花团",
  texture: "textures/blocks/pink_flower_block",
  light: 0,
  destroyTime: 0.2,
  explosionResistance: 0,
  dropsSelf: true,
});

// ex_blocks/red_flower_block.json
export const block_red_flower_block = defineBlock({
  creative: nature,
  mapColor: "#ED302C",
  lightDampening: 15,
  opacity: "cutout",
  id: "red_flower_block",
  redstoneConductor: true,
  displayName: "红花团",
  texture: "textures/blocks/red_flower_block",
  light: 0,
  destroyTime: 0.2,
  explosionResistance: 0,
  dropsSelf: true,
});

// ex_blocks/red_gem_ore.json
export const block_red_gem_ore = defineBlock({
  creative: nature,
  mapColor: "#747474",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "red_gem_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "红宝石矿",
  texture: "textures/blocks/red_gem_ore",
  light: 0,
  destroyTime: 1.2,
  explosionResistance: 8,
  dropsSelf: false,
  loot: loot.l_blocks_red_gem_ore,
});

// ex_blocks/soul_soil_diamond_ore.json
export const block_soul_soil_diamond_ore = defineBlock({
  creative: nature,
  mapColor: "#49372C",
  lightDampening: 15,
  opacity: "cutout",
  id: "soul_soil_diamond_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "镶钻的灵魂土",
  texture: "textures/blocks/soul_soil_diamond_ore",
  light: 0,
  destroyTime: 1.6,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_soul_soil_diamond_ore,
});

// ex_blocks/stream_ore.json
export const block_stream_ore = defineBlock({
  creative: nature,
  mapColor: "#747474",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "stream_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "溪流矿",
  texture: "textures/blocks/stream_ore",
  light: 0,
  destroyTime: 1.2,
  explosionResistance: 8,
  dropsSelf: true,
});

// ex_blocks/uranium_ore.json
export const block_uranium_ore = defineBlock({
  creative: nature,
  mapColor: "#747474",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "uranium_ore",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "铀矿石",
  texture: "textures/blocks/uranium_ore",
  light: 0,
  destroyTime: 1.6,
  explosionResistance: 10,
  dropsSelf: true,
});

// ex_blocks/white_flower_block.json
export const block_white_flower_block = defineBlock({
  creative: nature,
  mapColor: "#9BBDBD",
  lightDampening: 15,
  opacity: "cutout",
  id: "white_flower_block",
  redstoneConductor: true,
  displayName: "白花团",
  texture: "textures/blocks/white_flower_block",
  light: 0,
  destroyTime: 0.2,
  explosionResistance: 0,
  dropsSelf: true,
});

// ex_blocks/yellow_flower_block.json
export const block_yellow_flower_block = defineBlock({
  creative: nature,
  mapColor: "#FED639",
  lightDampening: 15,
  opacity: "cutout",
  id: "yellow_flower_block",
  redstoneConductor: false,
  displayName: "黄花团",
  texture: "textures/blocks/yellow_flower_block",
  light: 0,
  destroyTime: 0.2,
  explosionResistance: 0,
  dropsSelf: true,
});
