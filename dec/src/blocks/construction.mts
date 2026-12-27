import * as refs from "./references.mts";
import {
  l_blocks_ash,
  l_blocks_christmas_gift_block,
  l_blocks_lurk_block,
  l_blocks_lurk_end_stone,
  l_blocks_patterned_vase_red,
  l_blocks_small_stone,
  l_blocks_snow_brick_block,
  l_blocks_stone_heap,
} from "../loot/blocks.mts";
import { wildflower } from "./plants.mts";
import { block } from "@dec-development/rimeweave/block";
import { construction } from "../creative.mts";

export const block_ash = block(refs.block_ash, {
  creative: construction,
  mapColor: "#383429",
  lightDampening: 15,
  opacity: "cutout",
  redstoneConductor: true,
  name: "灰烬",
  texture: "textures/blocks/ash",
  light: 0,
  destroyTime: 0.5,
  explosionResistance: 0,
  dropsSelf: false,
  loot: l_blocks_ash,
});

export const block_candy_block = block("candy_block", {
  creative: construction,
  mapColor: "#D6A0CF",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "糖果块",
  texture: "textures/blocks/candy_block",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 5,
  dropsSelf: true,
});

export const block_christmas_gift_block = block(refs.block_christmas_gift_block, {
  creative: construction,
  mapColor: "#79180C",
  lightDampening: 7,
  opacity: "cutout",
  redstoneConductor: false,
  name: "圣诞礼物",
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
  loot: l_blocks_christmas_gift_block,
});

export const block_end_altar = block("end_altar", {
  creative: construction,
  mapColor: "#F6FABD",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    north: "sides",
    south: "sides",
    east: "sides",
    west: "sides",
    sides: { texture: "textures/blocks/end_altar_side" },
    up: { texture: "textures/blocks/end_altar_up" },
    down: { texture: "textures/blocks/end_altar_down" },
  },
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "终末祭坛",
  texture: "textures/blocks/end_altar_side",
  light: 0,
  destroyTime: 3,
  explosionResistance: 100,
  dropsSelf: true,
});

export const block_fuse = block("fuse", {
  creative: construction,
  mapColor: "#8B573D",
  lightDampening: 15,
  opacity: "cutout",
  redstoneConductor: true,
  flammability: { spread: 600, burn: 10 },
  name: "导火索",
  texture: "textures/blocks/fuse",
  light: 0,
  destroyTime: 0.3,
  explosionResistance: 0,
  dropsSelf: true,
});

export const block_lurk_block = block("lurk_block", {
  creative: construction,
  mapColor: "#27C3C2",
  lightDampening: 15,
  opacity: "cutout",
  redstoneConductor: true,
  name: "潜影块",
  texture: "textures/blocks/lurk_block",
  light: 0,
  destroyTime: 0.5,
  explosionResistance: 20,
  dropsSelf: false,
  loot: l_blocks_lurk_block,
});

export const block_lurk_end_stone = block(refs.block_lurk_end_stone, {
  creative: construction,
  mapColor: "#00847D",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    north: "sides",
    south: "sides",
    east: "sides",
    west: "sides",
    sides: { texture: "textures/blocks/lurk_end_stone_side" },
    up: { texture: "textures/blocks/lurk_end_stone_up" },
    down: { textureKey: "end_stone" },
  },
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "潜影末地石",
  texture: "textures/blocks/lurk_end_stone_side",
  light: 0,
  destroyTime: 3,
  explosionResistance: 30,
  dropsSelf: false,
  loot: l_blocks_lurk_end_stone,
});

export const block_lurk_mushroom = block(refs.block_lurk_mushroom, {
  creative: construction,
  mapColor: "#00847D",
  lightDampening: 0,
  ...wildflower,
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:end_stone", block_lurk_end_stone] },
  name: "潜影蘑菇",
  texture: "textures/blocks/lurk_mushroom",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 9, 13],
  },
  destroyTime: 0.001,
  dropsSelf: true,
});

export const block_lurk_spring = block(refs.block_lurk_spring, {
  creative: construction,
  mapColor: "#00847D",
  lightDampening: 0,
  ...wildflower,
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:end_stone", block_lurk_end_stone] },
  name: "潜影树苗",
  texture: "textures/blocks/lurk_spring",
  collision: false,
  selection: {
    from: [2, 0, 2],
    to: [14, 15, 14],
  },
  destroyTime: 0.001,
  dropsSelf: true,
});

export const block_monitor = block(refs.block_monitor, {
  creative: construction,
  mapColor: "#27C3C2",
  lightDampening: 15,
  tags: ["wood"],
  materials: {
    north: "sides",
    south: "sides",
    east: "sides",
    west: "sides",
    sides: { texture: "textures/blocks/monitor" },
    up: { texture: "textures/blocks/lurk_log_up" },
    down: { texture: "textures/blocks/lurk_log_up" },
  },
  preferredTool: "axe",
  redstoneConductor: true,
  name: "监察者",
  texture: "textures/blocks/monitor",
  light: 0,
  destroyTime: 3,
  explosionResistance: 50,
  dropsSelf: true,
});

export const block_patterned_vase_red_block = block("patterned_vase_red_block", {
  creative: construction,
  mapColor: "#D8C5C4",
  tags: ["stone"],
  opacity: "cutout",
  pistonReaction: "destroy",
  redstoneConductor: false,
  name: "红色纹饰花瓶",
  texture: "textures/blocks/patterned_vase_red_block",
  model: {
    geometry: "models/dec/geometry.patterned_vase_red.geo.json",
  },
  light: 0,
  destroyTime: 0,
  state: {
    location: [0, 1],
  },
  variants: [
    {
      when: self => self.state.location === 0,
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
      when: self => self.state.location === 1,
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
  loot: l_blocks_patterned_vase_red,
});

export const block_red_patterned_stonebrick = block("red_patterned_stonebrick", {
  creative: construction,
  mapColor: "#291D10",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "红色纹饰瓷砖",
  texture: "textures/blocks/red_patterned_stonebrick_side",
  light: 0,
  destroyTime: 2.1,
  explosionResistance: 10,
  state: {
    facing: ["vertical", "south_north", "east_west"],
  },
  variants: [
    { when: self => self.state.facing === "vertical", rotation: [0, 0, 0] },
    { when: self => self.state.facing === "south_north", rotation: [90, 0, 0] },
    { when: self => self.state.facing === "east_west", rotation: [90, 90, 0] },
  ],
  dropsSelf: true,
});

export const block_red_stonebrick = block("red_stonebrick", {
  creative: construction,
  mapColor: "#711B13",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "红色石砖",
  texture: "textures/blocks/red_stonebrick",
  light: 0,
  destroyTime: 2.1,
  explosionResistance: 10,
  dropsSelf: true,
});

export const block_rotten_flesh_block = block("rotten_flesh_block", {
  creative: construction,
  mapColor: "#532D11",
  lightDampening: 15,
  opacity: "cutout",
  redstoneConductor: true,
  name: "腐肉块",
  texture: "textures/blocks/rotten_flesh_block",
  light: 0,
  destroyTime: 2,
  explosionResistance: 0,
  dropsSelf: true,
});

export const block_scale_block = block(refs.block_scale_block, {
  creative: construction,
  mapColor: "#7BE2D4",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "鱼鳞块",
  texture: "textures/blocks/scale_block",
  light: 3,
  destroyTime: 4,
  explosionResistance: 0,
  dropsSelf: true,
});

export const block_small_stone_block_entity = block(refs.block_small_stone_block_entity, {
  creative: construction,
  mapColor: "#A36FD5",
  lightDampening: 0,
  opacity: "cutout",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up" },
  name: "小石子",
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
  loot: l_blocks_small_stone,
});

export const block_smooth_amethyst_block = block("smooth_amethyst_block", {
  creative: construction,
  mapColor: "#A36FD5",
  lightDampening: 7,
  tags: ["stone"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "磨制紫水晶块",
  texture: "textures/blocks/smooth_amethyst_block",
  light: 1,
  destroyTime: 2.3,
  explosionResistance: 10,
  dropsSelf: true,
});

export const block_snow_brick_block = block(refs.block_snow_brick_block, {
  creative: construction,
  mapColor: "#E0ECEC",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  friction: 0.5,
  redstoneConductor: true,
  name: "雪砖块",
  texture: "textures/blocks/snow_brick_block",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 10,
  dropsSelf: false,
  loot: l_blocks_snow_brick_block,
});

export const block_solidified_lava_block = block("solidified_lava_block", {
  creative: construction,
  mapColor: "#FF9643",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "凝固岩浆块",
  texture: "textures/blocks/solidified_lava_block",
  light: 0,
  destroyTime: 2.5,
  explosionResistance: 10,
  dropsSelf: true,
});

export const block_steel_block = block("steel_block", {
  creative: construction,
  mapColor: "#565656",
  lightDampening: 15,
  tags: ["metal"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "钢块",
  texture: "textures/blocks/steel_block",
  light: 0,
  destroyTime: 3.5,
  explosionResistance: 10,
  dropsSelf: true,
});

export const block_stone_heap = block("stone_heap", {
  creative: construction,
  mapColor: "#A36FD5",
  lightDampening: 0,
  tags: ["stone"],
  opacity: "cutout",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up" },
  name: "石堆",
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
  loot: l_blocks_stone_heap,
});

export const block_stone_road = block("stone_road", {
  creative: construction,
  mapColor: "#A36FD5",
  lightDampening: 0,
  tags: ["stone"],
  opacity: "cutout",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up" },
  name: "石子路",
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
  loot: l_blocks_stone_heap,
});

export const block_sweet_berries_block = block("sweet_berries_block", {
  creative: construction,
  mapColor: "#184123",
  lightDampening: 15,
  opacity: "cutout",
  redstoneConductor: false,
  name: "甜浆果块",
  texture: "textures/blocks/sweet_berries_block",
  light: 0,
  destroyTime: 0.3,
  explosionResistance: 0,
  dropsSelf: true,
});

export const block_uranium_block = block("uranium_block", {
  creative: construction,
  mapColor: "#005900",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "铀块",
  texture: "textures/blocks/uranium_block",
  light: 0,
  destroyTime: 3.5,
  explosionResistance: 10,
  dropsSelf: true,
});
