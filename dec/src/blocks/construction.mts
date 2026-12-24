import { wildflower } from "./plants.mts";
import { defineBlock } from "@dec-development/rimeweave/block";
import { construction } from "../creative.mts";
import * as loot from "../loot/index.mts";

// ex_blocks/ash.json
export const block_ash = defineBlock({
  creative: construction,
  mapColor: "#383429",
  lightDampening: 15,
  opacity: "cutout",
  id: "ash",
  redstoneConductor: true,
  displayName: "灰烬",
  texture: "textures/blocks/ash",
  light: 0,
  destroyTime: 0.5,
  explosionResistance: 0,
  dropsSelf: false,
  loot: loot.l_blocks_ash,
});

// ex_blocks/candy_block.json
export const block_candy_block = defineBlock({
  creative: construction,
  mapColor: "#D6A0CF",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "candy_block",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "糖果块",
  texture: "textures/blocks/candy_block",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 5,
  dropsSelf: true,
});

// ex_blocks/christmas_gift.json
export const block_christmas_gift_block = defineBlock({
  creative: construction,
  mapColor: "#79180C",
  lightDampening: 7,
  opacity: "cutout",
  id: "christmas_gift_block",
  redstoneConductor: false,
  displayName: "圣诞礼物",
  texture: "textures/blocks/christmas_gift_block",
  model: {
    geometry: "models/dec/geometry.christmas_gift_block.geo.json",
  },
  light: 0,
  collision: {
    from: [4, 0, 4],
    to: [12, 8, 12],
  },
  selection: {
    from: [4, 0, 4],
    to: [12, 8, 12],
  },
  destroyTime: 0.3,
  dropsSelf: false,
  loot: loot.l_blocks_christmas_gift_block,
});

// ex_blocks/end_altar.json
export const block_end_altar = defineBlock({
  creative: construction,
  mapColor: "#F6FABD",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    "north": "sides",
    "south": "sides",
    "east": "sides",
    "west": "sides",
    "sides": { texture: "textures/blocks/end_altar_side" },
    "up": { texture: "textures/blocks/end_altar_up" },
    "down": { texture: "textures/blocks/end_altar_down" },
  },
  id: "end_altar",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "终末祭坛",
  texture: "textures/blocks/end_altar_side",
  light: 0,
  destroyTime: 3,
  explosionResistance: 100,
  dropsSelf: true,
});

// ex_blocks/fuse.json
export const block_fuse = defineBlock({
  creative: construction,
  mapColor: "#8B573D",
  lightDampening: 15,
  opacity: "cutout",
  id: "fuse",
  redstoneConductor: true,
  flammability: { spread: 600, burn: 10 },
  displayName: "导火索",
  texture: "textures/blocks/fuse",
  light: 0,
  destroyTime: 0.3,
  explosionResistance: 0,
  dropsSelf: true,
});

// ex_blocks/lurk_block.json
export const block_lurk_block = defineBlock({
  creative: construction,
  mapColor: "#27C3C2",
  lightDampening: 15,
  opacity: "cutout",
  id: "lurk_block",
  redstoneConductor: true,
  displayName: "潜影块",
  texture: "textures/blocks/lurk_block",
  light: 0,
  destroyTime: 0.5,
  explosionResistance: 20,
  dropsSelf: false,
  loot: loot.l_blocks_lurk_block,
});

// ex_blocks/lurk_end_stone.json
export const block_lurk_end_stone = defineBlock({
  creative: construction,
  mapColor: "#00847D",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    "north": "sides",
    "south": "sides",
    "east": "sides",
    "west": "sides",
    "sides": { texture: "textures/blocks/lurk_end_stone_side" },
    "up": { texture: "textures/blocks/lurk_end_stone_up" },
    "down": { textureKey: "end_stone" },
  },
  id: "lurk_end_stone",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "潜影末地石",
  texture: "textures/blocks/lurk_end_stone_side",
  light: 0,
  destroyTime: 3,
  explosionResistance: 30,
  dropsSelf: false,
  loot: loot.l_blocks_lurk_end_stone,
});

// ex_blocks/lurk_mushroom.json
export const block_lurk_mushroom = defineBlock({
  creative: construction,
  mapColor: "#00847D",
  lightDampening: 0,
  ...wildflower,
  id: "lurk_mushroom",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:end_stone", block_lurk_end_stone] },
  displayName: "潜影蘑菇",
  texture: "textures/blocks/lurk_mushroom",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 9, 13],
  },
  destroyTime: 0.001,
  dropsSelf: true,
});

// ex_blocks/lurk_spring.json
export const block_lurk_spring = defineBlock({
  creative: construction,
  mapColor: "#00847D",
  lightDampening: 0,
  ...wildflower,
  id: "lurk_spring",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:end_stone", block_lurk_end_stone] },
  displayName: "潜影树苗",
  texture: "textures/blocks/lurk_spring",
  collision: false,
  selection: {
    from: [2, 0, 2],
    to: [14, 15, 14],
  },
  destroyTime: 0.001,
  dropsSelf: true,
});

// ex_blocks/monitor.json
export const block_monitor = defineBlock({
  creative: construction,
  mapColor: "#27C3C2",
  lightDampening: 15,
  tags: ["wood"],
  materials: {
    "north": "sides",
    "south": "sides",
    "east": "sides",
    "west": "sides",
    "sides": { texture: "textures/blocks/monitor" },
    "up": { texture: "textures/blocks/lurk_log_up" },
    "down": { texture: "textures/blocks/lurk_log_up" },
  },
  id: "monitor",
  preferredTool: "axe",
  redstoneConductor: true,
  displayName: "监察者",
  texture: "textures/blocks/monitor",
  light: 0,
  destroyTime: 3,
  explosionResistance: 50,
  dropsSelf: true,
});

// ex_blocks/patterned_vase_red_block.json
export const block_patterned_vase_red_block = defineBlock({
  creative: construction,
  mapColor: "#D8C5C4",
  tags: ["stone"],
  opacity: "cutout",
  id: "patterned_vase_red_block",
  pistonReaction: "destroy",
  redstoneConductor: false,
  displayName: "红色纹饰花瓶",
  texture: "textures/blocks/patterned_vase_red_block",
  model: {
    geometry: "models/dec/geometry.patterned_vase_red.geo.json",
  },
  light: 0,
  destroyTime: 0,
  states: {
    location: [0, 1],
  },
  variants: [
    {
      when: {
        location: 0,
      },
      lightDampening: 15,
      model: {
        geometry: "models/dec/geometry.patterned_vase_red.geo.json",
      },
      collision: {
        from: [0, 0, 0],
        to: [16, 16, 16],
      },
      selection: {
        from: [0, 0, 0],
        to: [16, 16, 16],
      },
    },
    {
      when: {
        location: 1,
      },
      lightDampening: 3,
      model: {
        geometry: "models/dec/geometry.patterned_vase_red_up.geo.json",
      },
      collision: {
        from: [0, 0, 0],
        to: [16, 16, 16],
      },
      selection: {
        from: [0, 0, 0],
        to: [16, 16, 16],
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_patterned_vase_red,
});

// ex_blocks/red_patterned_stonebrick.json
export const block_red_patterned_stonebrick = defineBlock({
  creative: construction,
  mapColor: "#291D10",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "red_patterned_stonebrick",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "红色纹饰瓷砖",
  texture: "textures/blocks/red_patterned_stonebrick_side",
  light: 0,
  destroyTime: 2.1,
  explosionResistance: 10,
  states: {
    facing: ["vertical", "south_north", "east_west"],
  },
  variants: [
    { when: { facing: "vertical" }, rotation: [0, 0, 0] },
    { when: { facing: "south_north" }, rotation: [90, 0, 0] },
    { when: { facing: "east_west" }, rotation: [90, 90, 0] },
  ],
  dropsSelf: true,
});

// ex_blocks/red_stonebrick.json
export const block_red_stonebrick = defineBlock({
  creative: construction,
  mapColor: "#711B13",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "red_stonebrick",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "红色石砖",
  texture: "textures/blocks/red_stonebrick",
  light: 0,
  destroyTime: 2.1,
  explosionResistance: 10,
  dropsSelf: true,
});

// ex_blocks/rotten_flesh_block.json
export const block_rotten_flesh_block = defineBlock({
  creative: construction,
  mapColor: "#532D11",
  lightDampening: 15,
  opacity: "cutout",
  id: "rotten_flesh_block",
  redstoneConductor: true,
  displayName: "腐肉块",
  texture: "textures/blocks/rotten_flesh_block",
  light: 0,
  destroyTime: 2,
  explosionResistance: 0,
  dropsSelf: true,
});

// ex_blocks/scale_block.json
export const block_scale_block = defineBlock({
  creative: construction,
  mapColor: "#7BE2D4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "scale_block",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "鱼鳞块",
  texture: "textures/blocks/scale_block",
  light: 3,
  destroyTime: 4,
  explosionResistance: 0,
  dropsSelf: true,
});

// ex_blocks/small_stone_block_entity.json
export const block_small_stone_block_entity = defineBlock({
  creative: construction,
  mapColor: "#A36FD5",
  lightDampening: 0,
  opacity: "cutout",
  id: "small_stone_block_entity",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up" },
  displayName: "小石子",
  texture: "textures/blocks/small_stone",
  model: {
    geometry: "models/dec/geometry.small_stone.geo.json",
  },
  light: 0,
  collision: {
    from: [6, 0, 6],
    to: [9, 2, 9],
  },
  selection: {
    from: [6, 0, 6],
    to: [9, 2, 9],
  },
  destroyTime: 0.01,
  dropsSelf: false,
  loot: loot.l_blocks_small_stone,
});

// ex_blocks/smooth_amethyst_block.json
export const block_smooth_amethyst_block = defineBlock({
  creative: construction,
  mapColor: "#A36FD5",
  lightDampening: 7,
  tags: ["stone"],
  opacity: "cutout",
  id: "smooth_amethyst_block",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "磨制紫水晶块",
  texture: "textures/blocks/smooth_amethyst_block",
  light: 1,
  destroyTime: 2.3,
  explosionResistance: 10,
  dropsSelf: true,
});

// ex_blocks/snow_brick_block.json
export const block_snow_brick_block = defineBlock({
  creative: construction,
  mapColor: "#E0ECEC",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "snow_brick_block",
  preferredTool: "pickaxe",
  friction: 0.5,
  redstoneConductor: true,
  displayName: "雪砖块",
  texture: "textures/blocks/snow_brick_block",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_snow_brick_block,
});

// ex_blocks/solidified_lava_block.json
export const block_solidified_lava_block = defineBlock({
  creative: construction,
  mapColor: "#FF9643",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "solidified_lava_block",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "凝固岩浆块",
  texture: "textures/blocks/solidified_lava_block",
  light: 0,
  destroyTime: 2.5,
  explosionResistance: 10,
  dropsSelf: true,
});

// ex_blocks/steel_block.json
export const block_steel_block = defineBlock({
  creative: construction,
  mapColor: "#565656",
  lightDampening: 15,
  tags: ["metal"],
  opacity: "cutout",
  id: "steel_block",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "钢块",
  texture: "textures/blocks/steel_block",
  light: 0,
  destroyTime: 3.5,
  explosionResistance: 10,
  dropsSelf: true,
});

// ex_blocks/stone_heap.json
export const block_stone_heap = defineBlock({
  creative: construction,
  mapColor: "#A36FD5",
  lightDampening: 0,
  tags: ["stone"],
  opacity: "cutout",
  id: "stone_heap",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up" },
  displayName: "石堆",
  texture: "textures/blocks/small_stone",
  model: {
    geometry: "models/dec/geometry.stone_heap.geo.json",
  },
  light: 0,
  collision: {
    from: [2, 0, 2],
    to: [15, 2, 15],
  },
  selection: {
    from: [1, 0, 1],
    to: [14, 2, 14],
  },
  destroyTime: 0.2,
  dropsSelf: false,
  loot: loot.l_blocks_stone_heap,
});

// ex_blocks/stone_road.json
export const block_stone_road = defineBlock({
  creative: construction,
  mapColor: "#A36FD5",
  lightDampening: 0,
  tags: ["stone"],
  opacity: "cutout",
  id: "stone_road",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up" },
  displayName: "石子路",
  texture: "textures/blocks/small_stone",
  model: {
    geometry: "models/dec/geometry.stone_road.geo.json",
  },
  light: 0,
  collision: {
    from: [0, 0, 0],
    to: [16, 2, 16],
  },
  selection: {
    from: [0, 0, 0],
    to: [16, 2, 16],
  },
  destroyTime: 0.2,
  dropsSelf: false,
  loot: loot.l_blocks_stone_heap,
});

// ex_blocks/sweet_berries_block.json
export const block_sweet_berries_block = defineBlock({
  creative: construction,
  mapColor: "#184123",
  lightDampening: 15,
  opacity: "cutout",
  id: "sweet_berries_block",
  redstoneConductor: false,
  displayName: "甜浆果块",
  texture: "textures/blocks/sweet_berries_block",
  light: 0,
  destroyTime: 0.3,
  explosionResistance: 0,
  dropsSelf: true,
});

// ex_blocks/uranium_block.json
export const block_uranium_block = defineBlock({
  creative: construction,
  mapColor: "#005900",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "uranium_block",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "铀块",
  texture: "textures/blocks/uranium_block",
  light: 0,
  destroyTime: 3.5,
  explosionResistance: 10,
  dropsSelf: true,
});
