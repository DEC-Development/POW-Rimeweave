import { defineBlock } from "@dec-development/rimeweave/block";
import { reward } from "../rewards.mts";
import { decor } from "../creative.mts";
import * as loot from "../generated/loot.mts";

// 同一组水平朝向用于书架和书架框架。
const shelfRotations = [
  { when: { facing: "north" }, bedrockRotation: [0, 0, 0] },
  { when: { facing: "south" }, bedrockRotation: [0, 180, 0] },
  { when: { facing: "west" }, bedrockRotation: [0, 90, 0] },
  { when: { facing: "east" }, bedrockRotation: [0, -90, 0] },
] as const;

// ex_blocks/amethyst_lantern.json
defineBlock({
  creative: decor,
  mapColor: "#A36FD5",
  lightDampening: 0,
  renderMethod: "alpha_test",
  id: "amethyst_lantern",
  redstoneConductor: true,
  displayName: "紫水晶灯",
  texture: "textures/blocks/amethyst_lantern",
  light: 15,
  destroyTime: 2,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_amethyst_lantern,
});

// ex_blocks/crimson_lamp.json
defineBlock({
  creative: decor,
  mapColor: "#FFA271",
  lightDampening: 15,
  tags: ["stone"],
  bedrockMaterials: {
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
  dropsSelf: false,
  loot: loot.l_blocks_crimson_lamp,
});

// ex_blocks/golden_bookshelf.json
defineBlock({
  creative: decor,
  mapColor: "#7D5A39",
  lightDampening: 15,
  tags: ["planks","axe_diggable"],
  id: "golden_bookshelf",
  bedrockFlammabilityStyle: "legacy",
  bedrockMaterials: {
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
defineBlock({
  creative: decor,
  mapColor: "#7D5A39",
  lightDampening: 15,
  tags: ["planks","axe_diggable"],
  id: "golden_bookshelf_frame",
  bedrockFlammabilityStyle: "legacy",
  bedrockMaterials: {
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
  dropsSelf: false,
  loot: loot.l_blocks_golden_bookshelf_frame,
});

// ex_blocks/golden_chain.json
defineBlock({
  creative: decor,
  mapColor: "#252C3D",
  lightDampening: 0,
  tags: ["metal"],
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.golden_chain",
  variants: [
    { when: { facing: "vertical_0" }, bedrockRotation: [0,0,0] },
    { when: { facing: "vertical_1" }, bedrockRotation: [90,90,90] },
    { when: { facing: "south_north_0" }, bedrockRotation: [90,0,0] },
    { when: { facing: "south_north_1" }, bedrockRotation: [90,0,90] },
    { when: { facing: "east_west_0" }, bedrockRotation: [90,90,0] },
    { when: { facing: "east_west_1" }, bedrockRotation: [0,0,90] },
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
  dropsSelf: false,
  loot: loot.l_blocks_golden_chain,
});

// ex_blocks/golden_fence_block.json
defineBlock({
  creative: decor,
  mapColor: "#7D5A39",
  lightDampening: 0,
  tags: ["metal"],
  id: "golden_fence_block",
  bedrockVariantMaterialsOnly: true,
  bedrockVariantGeometryOnly: true,
  renderMethod: "alpha_test",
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
      bedrockGeometry: "geometry.golden_fence_block",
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
      bedrockGeometry: "geometry.golden_fence_block",
      collision: {
        from: [0, 0, 6],
        to: [16, 9, 10],
      },
      selection: {
        from: [0, 0, 6],
        to: [16, 9, 10],
      },
    },
    { when: { facing: "north" }, bedrockRotation: [0, 0, 0] },
    { when: { facing: "south" }, bedrockRotation: [0, 180, 0] },
    { when: { facing: "west" }, bedrockRotation: [0, 90, 0] },
    { when: { facing: "east" }, bedrockRotation: [0, -90, 0] },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_golden_fence_block,
});

// ex_blocks/golden_lamp.json
defineBlock({
  creative: decor,
  mapColor: "#FFE798",
  lightDampening: 7,
  tags: ["stone"],
  bedrockMaterials: {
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
  dropsSelf: false,
  loot: loot.l_blocks_golden_lamp,
});

// ex_blocks/lace_block_black.json
defineBlock({
  creative: decor,
  mapColor: "#4F0608",
  lightDampening: 15,
  tags: ["wool"],
  renderMethod: "alpha_test",
  bedrockFlammabilityStyle: "legacy",
  variants: [
    { when: { facing: "vertical" }, bedrockRotation: [0,0,0] },
    { when: { facing: "south_north" }, bedrockRotation: [90,0,0] },
    { when: { facing: "east_west" }, bedrockRotation: [90,90,0] },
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
  dropsSelf: false,
  loot: loot.l_blocks_lace_block_black,
});

// ex_blocks/lace_block_light_red.json
defineBlock({
  creative: decor,
  mapColor: "#4F0608",
  lightDampening: 15,
  tags: ["wool"],
  renderMethod: "alpha_test",
  bedrockFlammabilityStyle: "legacy",
  variants: [
    { when: { facing: "vertical" }, bedrockRotation: [0,0,0] },
    { when: { facing: "south_north" }, bedrockRotation: [90,0,0] },
    { when: { facing: "east_west" }, bedrockRotation: [90,90,0] },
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
  dropsSelf: false,
  loot: loot.l_blocks_lace_block_light_red,
});

// ex_blocks/lampshade.json
defineBlock({
  creative: decor,
  mapColor: "#7C8193",
  lightDampening: 0,
  tags: ["metal"],
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.lampshade",
  variants: [
    { when: { facing: "up" }, bedrockRotation: [90,0,0] },
    { when: { facing: "down" }, bedrockRotation: [-90,0,0] },
    { when: { facing: "north" }, bedrockRotation: [0,0,0] },
    { when: { facing: "south" }, bedrockRotation: [0,180,0] },
    { when: { facing: "west" }, bedrockRotation: [0,90,0] },
    { when: { facing: "east" }, bedrockRotation: [0,-90,0] },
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
  dropsSelf: false,
  loot: loot.l_blocks_lampshade,
});

// ex_blocks/light_obsidian.json
defineBlock({
  creative: decor,
  mapColor: "#59516C",
  lightDampening: 15,
  tags: ["stone"],
  renderMethod: "alpha_test",
  id: "light_obsidian",
  redstoneConductor: true,
  displayName: "轻质黑曜石",
  texture: "textures/blocks/light_obsidian",
  light: 0,
  destroyTime: 2,
  explosionResistance: 100,
  dropsSelf: false,
  loot: loot.l_blocks_light_obsidian,
});

// ex_blocks/magic_letter_box.json
defineBlock({
  creative: decor,
  mapColor: "#AF8F55",
  lightDampening: 15,
  tags: ["planks","axe_diggable"],
  id: "magic_letter_box",
  bedrockVariantMaterialsOnly: true,
  bedrockFlammabilityStyle: "legacy",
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
    { when: { facing: "north" }, bedrockRotation: [0, 0, 0] },
    { when: { facing: "south" }, bedrockRotation: [0, 180, 0] },
    { when: { facing: "west" }, bedrockRotation: [0, 90, 0] },
    { when: { facing: "east" }, bedrockRotation: [0, -90, 0] },
    {
      when: {
        state: "empty",
      },
      texture: "textures/blocks/magic_letter_box_side",
      bedrockMaterials: {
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
      bedrockMaterials: {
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
      reward(player, loot.l_blocks_magic_letter_box_magic_scroll_blue);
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
defineBlock({
  creative: decor,
  mapColor: "#FF544F",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockDefaultExplosion: true,
  bedrockGeometry: "geometry.red_lantern",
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
  dropsSelf: false,
  loot: loot.l_blocks_red_lantern,
});

// ex_blocks/thin_rope_block.json
defineBlock({
  creative: decor,
  mapColor: "#662D11",
  lightDampening: 7,
  renderMethod: "alpha_test",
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
