import * as refs from "./references.mts";
import {
  l_blocks_golden_bookshelf_frame,
  l_blocks_golden_fence_block,
  l_blocks_magic_letter_box_magic_letter_box,
  l_blocks_magic_letter_box_magic_scroll_blue,
} from "../loot/blocks.mts";
import { l_empty } from "../loot/empty.mts";
import { block } from "@dec-development/rimeweave/block";
import { decor } from "../creative.mts";

// 同一组水平朝向用于书架和书架框架。
type ShelfView = { readonly state: { readonly facing: "south" | "north" | "east" | "west" } };
const shelfRotations = [
  { when: (self: ShelfView) => self.state.facing === "north", rotation: [0, 0, 0] },
  { when: (self: ShelfView) => self.state.facing === "south", rotation: [0, 180, 0] },
  { when: (self: ShelfView) => self.state.facing === "west", rotation: [0, 90, 0] },
  { when: (self: ShelfView) => self.state.facing === "east", rotation: [0, -90, 0] },
] as const;

export const block_amethyst_lantern = block("amethyst_lantern", {
  creative: decor,
  mapColor: "#A36FD5",
  lightDampening: 0,
  opacity: "cutout",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "紫水晶灯",
  texture: "textures/blocks/amethyst_lantern",
  light: 15,
  destroyTime: 2,
  explosionResistance: 10,
  dropsSelf: true,
});

export const block_crimson_lamp = block("crimson_lamp", {
  creative: decor,
  mapColor: "#FFA271",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    north: "sides",
    south: "sides",
    east: "sides",
    west: "sides",
    sides: { texture: "textures/blocks/crimson_lamp_side" },
    up: { texture: "textures/blocks/crimson_lamp_top" },
    down: { texture: "textures/blocks/crimson_lamp_bottom" },
  },
  redstoneConductor: true,
  name: "绯红之灯",
  texture: "textures/blocks/crimson_lamp_side",
  light: 15,
  destroyTime: 2.3,
  explosionResistance: 15,
  dropsSelf: true,
});

export const block_golden_bookshelf = block(refs.block_golden_bookshelf, {
  creative: decor,
  mapColor: "#7D5A39",
  lightDampening: 15,
  tags: ["planks","axe_diggable"],
  materials: {
    north: "front", south: "back", east: "sides", west: "sides",
    sides: { texture: "textures/blocks/golden_bookshelf_side" },
    front: { texture: "textures/blocks/golden_bookshelf_front" },
    back: { texture: "textures/blocks/golden_bookshelf_back" },
    up: { texture: "textures/blocks/golden_bookshelf_up_down" },
    down: { texture: "textures/blocks/golden_bookshelf_up_down" },
  },
  redstoneConductor: true,
  flammability: { spread: 10, burn: 10 },
  name: "流金书架",
  texture: "textures/blocks/golden_bookshelf_side",
  light: 3,
  destroyTime: 1.5,
  explosionResistance: 30,
  state: {
    facing: ["south", "north", "east", "west"],
  },
  variants: shelfRotations,
  dropsSelf: false,
  loot: l_blocks_golden_bookshelf_frame,
});

export const block_golden_bookshelf_frame = block(refs.block_golden_bookshelf_frame, {
  creative: decor,
  mapColor: "#7D5A39",
  lightDampening: 15,
  tags: ["planks","axe_diggable"],
  materials: {
    north: "front", south: "back", east: "sides", west: "sides",
    sides: { texture: "textures/blocks/golden_bookshelf_frame_side" },
    front: { texture: "textures/blocks/golden_bookshelf_frame_front" },
    back: { texture: "textures/blocks/golden_bookshelf_back" },
    up: { texture: "textures/blocks/golden_bookshelf_up_down" },
    down: { texture: "textures/blocks/golden_bookshelf_up_down" },
  },
  redstoneConductor: true,
  flammability: { spread: 10, burn: 10 },
  name: "流金书架框架",
  texture: "textures/blocks/golden_bookshelf_frame_side",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 30,
  state: {
    facing: ["south", "north", "east", "west"],
  },
  variants: shelfRotations,
  dropsSelf: true,
});

export const block_golden_chain = block("golden_chain", {
  creative: decor,
  mapColor: "#252C3D",
  lightDampening: 0,
  tags: ["metal"],
  opacity: "cutout",
  mesh: "golden_chain",
  variants: [
    { when: self => self.state.facing === "vertical_0", rotation: [0,0,0] },
    { when: self => self.state.facing === "vertical_1", rotation: [90,90,90] },
    { when: self => self.state.facing === "south_north_0", rotation: [90,0,0] },
    { when: self => self.state.facing === "south_north_1", rotation: [90,0,90] },
    { when: self => self.state.facing === "east_west_0", rotation: [90,90,0] },
    { when: self => self.state.facing === "east_west_1", rotation: [0,0,90] },
  ],
  redstoneConductor: false,
  name: "流金锁链",
  texture: "textures/blocks/golden_chain",
  light: 0,
  collision: {
    from: [5.5, 0, 5.5],
    to: [10.5, 16, 10.5],
  },
  selection: {
    from: [5.5, 0, 5.5],
    to: [10.5, 16, 10.5],
  },
  destroyTime: 1.7,
  explosionResistance: 40,
  state: {
    facing: [
      "vertical_0",
      "vertical_1",
      "south_north_0",
      "south_north_1",
      "east_west_0",
      "east_west_1",
    ],
  },
  dropsSelf: true,
});

export const block_golden_fence_block = block("golden_fence_block", {
  creative: decor,
  mapColor: "#7D5A39",
  lightDampening: 0,
  tags: ["metal"],
  materials: "variants",
  mesh: "variants",
  opacity: "cutout",
  redstoneConductor: false,
  name: "流金栏杆",
  texture: "textures/blocks/golden_fence_block",
  light: 0,
  destroyTime: 2,
  explosionResistance: 30,
  state: {
    location: [0, 1],
    facing: ["south", "north", "east", "west"],
  },
  variants: [
    {
      when: self => self.state.location === 0,
      texture: "textures/blocks/golden_fence_block",
      mesh: "golden_fence_block",
      collision: {
        from: [0, 0, 6],
        to: [16, 16, 10],
      },
      selection: {
        from: [0, 0, 6],
        to: [16, 16, 10],
      },
    },
    {
      when: self => self.state.location === 1,
      texture: "textures/blocks/empty",
      mesh: "golden_fence_block",
      collision: {
        from: [0, 0, 6],
        to: [16, 9, 10],
      },
      selection: {
        from: [0, 0, 6],
        to: [16, 9, 10],
      },
    },
    { when: self => self.state.facing === "north", rotation: [0, 0, 0] },
    { when: self => self.state.facing === "south", rotation: [0, 180, 0] },
    { when: self => self.state.facing === "west", rotation: [0, 90, 0] },
    { when: self => self.state.facing === "east", rotation: [0, -90, 0] },
  ],
  dropsSelf: false,
  loot: l_blocks_golden_fence_block,
});

export const block_golden_lamp = block("golden_lamp", {
  creative: decor,
  mapColor: "#FFE798",
  lightDampening: 7,
  tags: ["stone"],
  materials: {
    north: "sides",
    south: "sides",
    east: "sides",
    west: "sides",
    sides: { texture: "textures/blocks/golden_lamp_side" },
    up: { texture: "textures/blocks/golden_lamp_top" },
    down: { texture: "textures/blocks/golden_lamp_bottom" },
  },
  redstoneConductor: true,
  name: "流金之灯",
  texture: "textures/blocks/golden_lamp_side",
  light: 15,
  destroyTime: 1.5,
  explosionResistance: 5,
  dropsSelf: true,
});

export const block_lace_block_black = block("lace_block_black", {
  creative: decor,
  mapColor: "#4F0608",
  lightDampening: 15,
  tags: ["wool"],
  opacity: "cutout",
  variants: [
    { when: self => self.state.facing === "vertical", rotation: [0,0,0] },
    { when: self => self.state.facing === "south_north", rotation: [90,0,0] },
    { when: self => self.state.facing === "east_west", rotation: [90,90,0] },
  ],
  redstoneConductor: true,
  flammability: { spread: 4, burn: 5 },
  name: "深红蕾丝块",
  texture: "textures/blocks/lace_block_black_side",
  light: 0,
  destroyTime: 1,
  explosionResistance: 0,
  state: {
    facing: ["vertical", "south_north", "east_west"],
  },
  dropsSelf: true,
});

export const block_lace_block_light_red = block("lace_block_light_red", {
  creative: decor,
  mapColor: "#4F0608",
  lightDampening: 15,
  tags: ["wool"],
  opacity: "cutout",
  variants: [
    { when: self => self.state.facing === "vertical", rotation: [0,0,0] },
    { when: self => self.state.facing === "south_north", rotation: [90,0,0] },
    { when: self => self.state.facing === "east_west", rotation: [90,90,0] },
  ],
  redstoneConductor: true,
  flammability: { spread: 4, burn: 5 },
  name: "浅红蕾丝块",
  texture: "textures/blocks/lace_block_light_red_side",
  light: 0,
  destroyTime: 1,
  explosionResistance: 0,
  state: {
    facing: ["vertical", "south_north", "east_west"],
  },
  dropsSelf: true,
});

export const block_lampshade = block("lampshade", {
  creative: decor,
  mapColor: "#7C8193",
  lightDampening: 0,
  tags: ["metal"],
  opacity: "cutout",
  mesh: "lampshade",
  variants: [
    { when: self => self.state.facing === "up", rotation: [90,0,0] },
    { when: self => self.state.facing === "down", rotation: [-90,0,0] },
    { when: self => self.state.facing === "north", rotation: [0,0,0] },
    { when: self => self.state.facing === "south", rotation: [0,180,0] },
    { when: self => self.state.facing === "west", rotation: [0,90,0] },
    { when: self => self.state.facing === "east", rotation: [0,-90,0] },
  ],
  pistonReaction: "destroy",
  redstoneConductor: false,
  name: "灯罩",
  texture: "textures/blocks/lampshade",
  light: 0,
  collision: {
    from: [0, 0, 13],
    to: [16, 16, 16],
  },
  selection: {
    from: [0, 0, 13],
    to: [16, 16, 16],
  },
  destroyTime: 1,
  explosionResistance: 20,
  state: {
    facing: ["up", "down", "south", "north", "east", "west"],
  },
  dropsSelf: true,
});

export const block_light_obsidian = block("light_obsidian", {
  creative: decor,
  mapColor: "#59516C",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "轻质黑曜石",
  texture: "textures/blocks/light_obsidian",
  light: 0,
  destroyTime: 2,
  explosionResistance: 100,
  dropsSelf: true,
});

export const block_magic_letter_box = block(refs.block_magic_letter_box, {
  creative: decor,
  mapColor: "#AF8F55",
  lightDampening: 15,
  tags: ["planks","axe_diggable"],
  materials: "variants",
  redstoneConductor: true,
  flammability: { spread: 5, burn: 5 },
  name: "魔法信箱",
  texture: "textures/blocks/magic_letter_box_side",
  light: 0,
  destroyTime: 1,
  explosionResistance: 30,
  state: {
    state: ["empty", "magic_scroll_blue"],
    facing: ["south", "north", "east", "west"],
  },
  variants: [
    { when: self => self.state.facing === "north", rotation: [0, 0, 0] },
    { when: self => self.state.facing === "south", rotation: [0, 180, 0] },
    { when: self => self.state.facing === "west", rotation: [0, 90, 0] },
    { when: self => self.state.facing === "east", rotation: [0, -90, 0] },
    {
      when: self => self.state.state === "empty",
      texture: "textures/blocks/magic_letter_box_side",
      materials: {
        north: "front", south: "sides", east: "sides", west: "sides",
        sides: { texture: "textures/blocks/magic_letter_box_side" },
        front: { texture: "textures/blocks/magic_letter_box_front" },
        up: { texture: "textures/blocks/magic_letter_box_top" },
        down: { texture: "textures/blocks/magic_letter_box_top" },
      },
    },
    {
      when: self => self.state.state === "magic_scroll_blue",
      texture: "textures/blocks/magic_letter_box_side",
      materials: {
        north: "front", south: "sides", east: "sides", west: "sides",
        sides: { texture: "textures/blocks/magic_letter_box_side" },
        front: { texture: "textures/blocks/magic_letter_box_front_with_magic_scroll_blue" },
        up: { texture: "textures/blocks/magic_letter_box_top" },
        down: { texture: "textures/blocks/magic_letter_box_top" },
      },
    },
  ],
  dropsSelf: false,
  loot: l_blocks_magic_letter_box_magic_letter_box,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (states.state === "magic_scroll_blue") {
      player.giveLoot(l_blocks_magic_letter_box_magic_scroll_blue);
      dim.setBlock(pos, block, { ...states, state: "empty" });
      return;
    }
  },
  onRandomTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (states.state === "empty") {
      if (Math.random() >= 5 / 6) {
        dim.setBlock(pos, block, { ...states, state: "magic_scroll_blue" });
      }
      return;
    }
  },
});

export const block_red_lantern = block(refs.block_red_lantern, {
  creative: decor,
  mapColor: "#FF544F",
  lightDampening: 0,
  opacity: "cutout",
  mesh: "red_lantern",
  redstoneConductor: true,
  name: "红灯笼",
  texture: "textures/blocks/red_lantern",
  light: 15,
  collision: {
    from: [3, 1, 3],
    to: [13, 13, 13],
  },
  selection: {
    from: [3, 1, 3],
    to: [13, 13, 13],
  },
  destroyTime: 0.01,
  dropsSelf: true,
});

export const block_thin_rope_block = block(refs.block_thin_rope_block, {
  creative: decor,
  mapColor: "#662D11",
  lightDampening: 7,
  opacity: "cutout",
  redstoneConductor: true,
  flammability: { spread: 500, burn: 20 },
  name: "细绳块",
  texture: "textures/blocks/thin_rope_block",
  light: 0,
  destroyTime: 0.01,
  explosionResistance: 0,
  dropsSelf: false,
  loot: l_empty,
});
