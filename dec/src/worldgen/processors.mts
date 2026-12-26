import { block_snow_brick_block } from "../blocks/construction.mts";
import {
  block_ice_bookshelf,
  block_ice_brick_block,
  block_ice_mixed_brick,
  block_soul_soil_diamond_ore,
} from "../blocks/nature.mts";
import { vanillaBlocks as vanilla } from "@dec-development/rimeweave/vanilla";
import type { Processor, Rule } from "@dec-development/rimeweave/worldgen";

const blackstone: readonly Rule[] = [
  [vanilla.blackstone, vanilla.gilded_blackstone, 0.1],
  [vanilla.blackstone, vanilla.polished_blackstone, 0.3],
  [vanilla.blackstone, vanilla.polished_blackstone_bricks, 0.2],
  [vanilla.blackstone, vanilla.cracked_polished_blackstone_bricks, 0.1],
];
const ice: readonly Rule[] = [
  [vanilla.packed_ice, vanilla.blue_ice, 0.1],
  [vanilla.ice, vanilla.packed_ice, 0.4],
  [vanilla.ice, vanilla.blue_ice, 0.1],
];
const iceBrick: readonly Rule[] = [
  [block_ice_brick_block, block_ice_mixed_brick, 0.2],
  [block_ice_brick_block, block_snow_brick_block, 0.1],
];

export const blackstoneProcessor: Processor = { id: "blackstone_processor", groups: [[blackstone[0]], [blackstone[1]], [blackstone[2]], [blackstone[3]]] };

export const cemeteryRoadProcessor: Processor = { id: "cemetery_road_processor", groups: [[
    [vanilla.grass_block, vanilla.gravel, 0.2],
    [vanilla.grass_block, vanilla.cobblestone, 0.2],
    [vanilla.grass_block, vanilla.mossy_cobblestone, 0.2],
    [vanilla.grass_block, vanilla.podzol, 0.05],
  ]] };

export const empty: Processor = { id: "empty", groups: [[[vanilla.air, vanilla.air, 0]]] };

export const iceAndBrickAndShelfProcessor: Processor = { id: "ice_and_brick_and_shelf_processor", groups: [[...ice, ...iceBrick,
    [vanilla.bookshelf, block_ice_bookshelf, 0.7],
  ]] };

export const iceBrickBlockProcessor: Processor = { id: "ice_brick_block_processor", groups: [iceBrick] };

export const iceProcessor: Processor = { id: "ice_processor", groups: [ice] };

export const soulRoomWayBlockedProcessor: Processor = { id: "soul_room_way_blocked_processor", groups: [
    [blackstone[0]],
    [[vanilla.soul_soil, vanilla.blackstone, 0.5]],
    [[vanilla.soul_soil, vanilla.gilded_blackstone, 0.1]],
    [[vanilla.soul_soil, vanilla.soul_sand, 0.2]],
    [[vanilla.soul_soil, block_soul_soil_diamond_ore, 0.1]],
    [blackstone[1]], [blackstone[2]], [blackstone[3]],
  ] };

export const stoneBricksProcessor: Processor = { id: "stone_bricks_processor", groups: [[
    [vanilla.stone_bricks, vanilla.cobblestone, 0.2],
    [vanilla.stone_bricks, vanilla.mossy_cobblestone, 0.1],
    [vanilla.stone_bricks, vanilla.mossy_stone_bricks, 0.1],
    [vanilla.stone_bricks, vanilla.cracked_stone_bricks, 0.1],
    [vanilla.stone_bricks, vanilla.moss_block, 0.05],
    [vanilla.cobblestone_wall, vanilla.mossy_cobblestone_wall, 0.1],
    [vanilla.stone_brick_wall, vanilla.mossy_stone_brick_wall, 0.1],
  ]] };

export const structureProcessors = [
  blackstoneProcessor,
  cemeteryRoadProcessor,
  empty,
  iceAndBrickAndShelfProcessor,
  iceBrickBlockProcessor,
  iceProcessor,
  soulRoomWayBlockedProcessor,
  stoneBricksProcessor,
];
