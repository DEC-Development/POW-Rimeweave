/** 每个内层数组是同一个有序处理器；不同处理器顺序应用。 */
type Block = `${string}:${string}`;
type Rule = readonly [input: Block, output: Block, chance: number];
type Processor = { readonly id: string; readonly groups: readonly (readonly Rule[])[] };

const blackstone: readonly Rule[] = [
  ["minecraft:blackstone", "minecraft:gilded_blackstone", 0.1],
  ["minecraft:blackstone", "minecraft:polished_blackstone", 0.3],
  ["minecraft:blackstone", "minecraft:polished_blackstone_bricks", 0.2],
  ["minecraft:blackstone", "minecraft:cracked_polished_blackstone_bricks", 0.1],
];
const ice: readonly Rule[] = [
  ["minecraft:packed_ice", "minecraft:blue_ice", 0.1],
  ["minecraft:ice", "minecraft:packed_ice", 0.4],
  ["minecraft:ice", "minecraft:blue_ice", 0.1],
];
const iceBrick: readonly Rule[] = [
  ["dec:ice_brick_block", "dec:ice_mixed_brick", 0.2],
  ["dec:ice_brick_block", "dec:snow_brick_block", 0.1],
];
const individual = (rules: readonly Rule[]) => rules.map(rule => [rule]);

export const structureProcessors: readonly Processor[] = [
  { id: "blackstone_processor", groups: individual(blackstone) },
  { id: "cemetery_road_processor", groups: [[
    ["minecraft:grass_block", "minecraft:gravel", 0.2],
    ["minecraft:grass_block", "minecraft:cobblestone", 0.2],
    ["minecraft:grass_block", "minecraft:mossy_cobblestone", 0.2],
    ["minecraft:grass_block", "minecraft:podzol", 0.05],
  ]] },
  { id: "empty", groups: [[["minecraft:air", "minecraft:air", 0]]] },
  { id: "ice_and_brick_and_shelf_processor", groups: [[...ice, ...iceBrick,
    ["minecraft:bookshelf", "dec:ice_bookshelf", 0.7],
  ]] },
  { id: "ice_brick_block_processor", groups: [iceBrick] },
  { id: "ice_processor", groups: [ice] },
  { id: "soul_room_way_blocked_processor", groups: [
    [blackstone[0]],
    ...individual([
      ["minecraft:soul_soil", "minecraft:blackstone", 0.5],
      ["minecraft:soul_soil", "minecraft:gilded_blackstone", 0.1],
      ["minecraft:soul_soil", "minecraft:soul_sand", 0.2],
      ["minecraft:soul_soil", "dec:soul_soil_diamond_ore", 0.1],
    ]),
    ...individual(blackstone.slice(1)),
  ] },
  { id: "stone_bricks_processor", groups: [[
    ["minecraft:stone_bricks", "minecraft:cobblestone", 0.2],
    ["minecraft:stone_bricks", "minecraft:mossy_cobblestone", 0.1],
    ["minecraft:stone_bricks", "minecraft:mossy_stone_bricks", 0.1],
    ["minecraft:stone_bricks", "minecraft:cracked_stone_bricks", 0.1],
    ["minecraft:stone_bricks", "minecraft:moss_block", 0.05],
    ["minecraft:cobblestone_wall", "minecraft:mossy_cobblestone_wall", 0.1],
    ["minecraft:stone_brick_wall", "minecraft:mossy_stone_brick_wall", 0.1],
  ]] },
];
