import type { BlockRef } from "@dec-development/rimeweave/runtime";
import { vec } from "@dec-development/rimeweave/runtime";
import type { Dimension, Vector3 } from "@dec-development/rimeweave/runtime";

// 只转换 Dec 法杖和幽灵土墙使用的旧基岩版方块组。
const aliases: Record<string, string[]> = {
  grass: ["grass_block"],
  snow_layer: ["snow"],
  snow: ["snow_block"],
  tallgrass: ["short_grass", "fern"],
  yellow_flower: ["dandelion"],
  red_flower: [
    "poppy",
    "blue_orchid",
    "allium",
    "azure_bluet",
    "red_tulip",
    "orange_tulip",
    "white_tulip",
    "pink_tulip",
    "oxeye_daisy",
    "cornflower",
    "lily_of_the_valley",
  ],
  double_plant: ["sunflower", "lilac", "tall_grass", "large_fern", "rose_bush", "peony"],
  log: ["oak_log", "spruce_log", "birch_log", "jungle_log"],
  log2: ["dark_oak_log", "acacia_log"],
  leaves: ["oak_leaves", "spruce_leaves", "birch_leaves", "jungle_leaves"],
  leaves2: ["dark_oak_leaves", "acacia_leaves"],
};
function matches(id: string, filter: string) {
  return (
    id === "minecraft:" + filter || aliases[filter]?.some((name) => id === "minecraft:" + name)
  );
}

function grid(v: Vector3) {
  return vec.of(Math.floor(v.x), Math.floor(v.y), Math.floor(v.z));
}
export function destroy(dim: Dimension, pos: Vector3) {
  if (dim.destroyBlock) dim.destroyBlock(pos);
  else dim.setBlock(pos, "minecraft:air");
}

/** 两层、每层八个采样点，靠近方块边界时合并落在同一格的点。 */
export function excavate(dim: Dimension, pos: Vector3, filters: string[]) {
  const visited = new Set<string>();
  for (const y of [0, 1])
    for (const x of [-0.4, 0, 0.4])
      for (const z of [-0.4, 0, 0.4]) {
        if (x === 0 && z === 0) continue;
        const cell = grid(vec.add(pos, vec.of(x, y, z))),
          key = JSON.stringify(cell);
        if (visited.has(key)) continue;
        visited.add(key);
        const block = dim.getBlock(cell);
        if (block && filters.some((name) => matches(block.typeId, name))) destroy(dim, cell);
      }
}
/** 四面各宽三格、高五格，冒险模式下只能填充空气。 */
export function wall(dim: Dimension, pos: Vector3, adventure: boolean, material: BlockRef) {
  const filters = adventure ? ["air"] : ["air", "tallgrass", "red_flower", "yellow_flower", "vine"];
  for (const side of [-2, 2])
    for (let i = -1; i <= 1; i++)
      for (let y = -2; y <= 2; y++)
        for (const delta of [vec.of(side, y, i), vec.of(i, y, side)]) {
          const at = grid(vec.add(pos, delta)),
            block = dim.getBlock(at);
          if (block && filters.some((name) => matches(block.typeId, name)))
            dim.setBlock(at, material);
        }
}
