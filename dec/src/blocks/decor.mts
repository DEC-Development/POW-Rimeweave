import { defineBlock } from "@dec-development/rimeweave/block";
import { decor } from "../creative.mts";
import * as loot from "../loot/index.mts";

// 同一组水平朝向用于书架和书架框架。
const shelfRotations = [
  { when: { facing: "north" }, rotation: [0, 0, 0] },
  { when: { facing: "south" }, rotation: [0, 180, 0] },
  { when: { facing: "west" }, rotation: [0, 90, 0] },
  { when: { facing: "east" }, rotation: [0, -90, 0] },
] as const;

// ex_blocks/amethyst_lantern.json
export const block_amethyst_lantern = defineBlock({
  creative: decor,
  mapColor: "#A36FD5",
  lightDampening: 0,
  opacity: "cutout",
  id: "amethyst_lantern",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "紫水晶灯",
  texture: "textures/blocks/amethyst_lantern",
  light: 15,
  destroyTime: 2,
  explosionResistance: 10,
  dropsSelf: true,
});

// ex_blocks/crimson_lamp.json
export const block_crimson_lamp = defineBlock({
  creative: decor,
  mapColor: "#FFA271",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    "north": "sides",
    "south": "sides",
    "east": "sides",
    "west": "sides",
    "sides": { texture: "textures/blocks/crimson_lamp_side" },
    "up": { texture: "textures/blocks/crimson_lamp_top" },
    "down": { texture: "textures/blocks/crimson_lamp_bottom" },
  },
  id: "crimson_lamp",
  redstoneConductor: true,
  displayName: "绯红之灯",
  texture: "textures/blocks/crimson_lamp_side",
  light: 15,
  destroyTime: 2.3,
  explosionResistance: 15,
  dropsSelf: true,
});

// ex_blocks/golden_bookshelf.json
export const block_golden_bookshelf = defineBlock({
  creative: decor,
  mapColor: "#7D5A39",
  lightDampening: 15,
  tags: ["planks","axe_diggable"],
  id: "golden_bookshelf",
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
  displayName: "流金书架",
  texture: "textures/blocks/golden_bookshelf_side",
  light: 3,
  destroyTime: 1.5,
  explosionResistance: 30,
  states: {
    facing: ["south", "north", "east", "west"],
  },
  variants: shelfRotations,
  dropsSelf: false,
  loot: loot.l_blocks_golden_bookshelf_frame,
});

// ex_blocks/golden_bookshelf_frame.json
export const block_golden_bookshelf_frame = defineBlock({
  creative: decor,
  mapColor: "#7D5A39",
  lightDampening: 15,
  tags: ["planks","axe_diggable"],
  id: "golden_bookshelf_frame",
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
  displayName: "流金书架框架",
  texture: "textures/blocks/golden_bookshelf_frame_side",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 30,
  states: {
    facing: ["south", "north", "east", "west"],
  },
  variants: shelfRotations,
  dropsSelf: true,
});

// ex_blocks/golden_chain.json
export const block_golden_chain = defineBlock({
  creative: decor,
  mapColor: "#252C3D",
  lightDampening: 0,
  tags: ["metal"],
  opacity: "cutout",
  mesh: "golden_chain",
  variants: [
    { when: { facing: "vertical_0" }, rotation: [0,0,0] },
    { when: { facing: "vertical_1" }, rotation: [90,90,90] },
    { when: { facing: "south_north_0" }, rotation: [90,0,0] },
    { when: { facing: "south_north_1" }, rotation: [90,0,90] },
    { when: { facing: "east_west_0" }, rotation: [90,90,0] },
    { when: { facing: "east_west_1" }, rotation: [0,0,90] },
  ],
  id: "golden_chain",
  redstoneConductor: false,
  displayName: "流金锁链",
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
  states: {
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

// ex_blocks/golden_fence_block.json
export const block_golden_fence_block = defineBlock({
  creative: decor,
  mapColor: "#7D5A39",
  lightDampening: 0,
  tags: ["metal"],
  id: "golden_fence_block",
  materials: "variants",
  mesh: "variants",
  opacity: "cutout",
  redstoneConductor: false,
  displayName: "流金栏杆",
  texture: "textures/blocks/golden_fence_block",
  light: 0,
  destroyTime: 2,
  explosionResistance: 30,
  states: {
    location: [0, 1],
    facing: ["south", "north", "east", "west"],
  },
  variants: [
    {
      when: {
        location: 0,
      },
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
      when: {
        location: 1,
      },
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
    { when: { facing: "north" }, rotation: [0, 0, 0] },
    { when: { facing: "south" }, rotation: [0, 180, 0] },
    { when: { facing: "west" }, rotation: [0, 90, 0] },
    { when: { facing: "east" }, rotation: [0, -90, 0] },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_golden_fence_block,
});

// ex_blocks/golden_lamp.json
export const block_golden_lamp = defineBlock({
  creative: decor,
  mapColor: "#FFE798",
  lightDampening: 7,
  tags: ["stone"],
  materials: {
    "north": "sides",
    "south": "sides",
    "east": "sides",
    "west": "sides",
    "sides": { texture: "textures/blocks/golden_lamp_side" },
    "up": { texture: "textures/blocks/golden_lamp_top" },
    "down": { texture: "textures/blocks/golden_lamp_bottom" },
  },
  id: "golden_lamp",
  redstoneConductor: true,
  displayName: "流金之灯",
  texture: "textures/blocks/golden_lamp_side",
  light: 15,
  destroyTime: 1.5,
  explosionResistance: 5,
  dropsSelf: true,
});

// ex_blocks/lace_block_black.json
export const block_lace_block_black = defineBlock({
  creative: decor,
  mapColor: "#4F0608",
  lightDampening: 15,
  tags: ["wool"],
  opacity: "cutout",
  variants: [
    { when: { facing: "vertical" }, rotation: [0,0,0] },
    { when: { facing: "south_north" }, rotation: [90,0,0] },
    { when: { facing: "east_west" }, rotation: [90,90,0] },
  ],
  id: "lace_block_black",
  redstoneConductor: true,
  flammability: { spread: 4, burn: 5 },
  displayName: "深红蕾丝块",
  texture: "textures/blocks/lace_block_black_side",
  light: 0,
  destroyTime: 1,
  explosionResistance: 0,
  states: {
    facing: ["vertical", "south_north", "east_west"],
  },
  dropsSelf: true,
});

// ex_blocks/lace_block_light_red.json
export const block_lace_block_light_red = defineBlock({
  creative: decor,
  mapColor: "#4F0608",
  lightDampening: 15,
  tags: ["wool"],
  opacity: "cutout",
  variants: [
    { when: { facing: "vertical" }, rotation: [0,0,0] },
    { when: { facing: "south_north" }, rotation: [90,0,0] },
    { when: { facing: "east_west" }, rotation: [90,90,0] },
  ],
  id: "lace_block_light_red",
  redstoneConductor: true,
  flammability: { spread: 4, burn: 5 },
  displayName: "浅红蕾丝块",
  texture: "textures/blocks/lace_block_light_red_side",
  light: 0,
  destroyTime: 1,
  explosionResistance: 0,
  states: {
    facing: ["vertical", "south_north", "east_west"],
  },
  dropsSelf: true,
});

// ex_blocks/lampshade.json
export const block_lampshade = defineBlock({
  creative: decor,
  mapColor: "#7C8193",
  lightDampening: 0,
  tags: ["metal"],
  opacity: "cutout",
  mesh: "lampshade",
  variants: [
    { when: { facing: "up" }, rotation: [90,0,0] },
    { when: { facing: "down" }, rotation: [-90,0,0] },
    { when: { facing: "north" }, rotation: [0,0,0] },
    { when: { facing: "south" }, rotation: [0,180,0] },
    { when: { facing: "west" }, rotation: [0,90,0] },
    { when: { facing: "east" }, rotation: [0,-90,0] },
  ],
  id: "lampshade",
  pistonReaction: "destroy",
  redstoneConductor: false,
  displayName: "灯罩",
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
  states: {
    facing: ["up", "down", "south", "north", "east", "west"],
  },
  dropsSelf: true,
});

// ex_blocks/light_obsidian.json
export const block_light_obsidian = defineBlock({
  creative: decor,
  mapColor: "#59516C",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  id: "light_obsidian",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "轻质黑曜石",
  texture: "textures/blocks/light_obsidian",
  light: 0,
  destroyTime: 2,
  explosionResistance: 100,
  dropsSelf: true,
});

// ex_blocks/magic_letter_box.json
export const block_magic_letter_box = defineBlock({
  creative: decor,
  mapColor: "#AF8F55",
  lightDampening: 15,
  tags: ["planks","axe_diggable"],
  id: "magic_letter_box",
  materials: "variants",
  redstoneConductor: true,
  flammability: { spread: 5, burn: 5 },
  displayName: "魔法信箱",
  texture: "textures/blocks/magic_letter_box_side",
  light: 0,
  destroyTime: 1,
  explosionResistance: 30,
  states: {
    state: ["empty", "magic_scroll_blue"],
    facing: ["south", "north", "east", "west"],
  },
  variants: [
    { when: { facing: "north" }, rotation: [0, 0, 0] },
    { when: { facing: "south" }, rotation: [0, 180, 0] },
    { when: { facing: "west" }, rotation: [0, 90, 0] },
    { when: { facing: "east" }, rotation: [0, -90, 0] },
    {
      when: {
        state: "empty",
      },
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
      when: {
        state: "magic_scroll_blue",
      },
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
  loot: loot.l_blocks_magic_letter_box_magic_letter_box,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (states.state === "magic_scroll_blue") {
      player.giveLoot(loot.l_blocks_magic_letter_box_magic_scroll_blue);
      dim.setBlock(pos, block.typeId, { ...states, state: "empty" });
      return;
    }
  },
  onRandomTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (states.state === "empty") {
      if (Math.random() >= 5 / 6) {
        dim.setBlock(pos, block.typeId, { ...states, state: "magic_scroll_blue" });
      }
      return;
    }
  },
});

// ex_blocks/red_lantern.json
export const block_red_lantern = defineBlock({
  creative: decor,
  mapColor: "#FF544F",
  lightDampening: 0,
  opacity: "cutout",
  mesh: "red_lantern",
  id: "red_lantern",
  redstoneConductor: true,
  displayName: "红灯笼",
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

// ex_blocks/thin_rope_block.json
export const block_thin_rope_block = defineBlock({
  creative: decor,
  mapColor: "#662D11",
  lightDampening: 7,
  opacity: "cutout",
  id: "thin_rope_block",
  redstoneConductor: true,
  flammability: { spread: 500, burn: 20 },
  displayName: "细绳块",
  texture: "textures/blocks/thin_rope_block",
  light: 0,
  destroyTime: 0.01,
  explosionResistance: 0,
  dropsSelf: false,
  loot: loot.l_empty,
});
