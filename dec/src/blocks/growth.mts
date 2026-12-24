import {
  block_flesh_block,
} from "../content.mts";
import { vec, type Dimension, type Vector3 } from "@dec-development/rimeweave/runtime";
const sides = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 0, 1],
  [0, 0, -1],
];
export function spreadFlesh(dim: Dimension, pos: Vector3, age: number) {
  if (age >= 15) {
    dim.setBlock(pos, "minecraft:air");
    return;
  }
  const cells = [...sides, [0, 1, 0], [0, -1, 0]]
    .map(([x, y, z]) => dim.getBlock(vec.add(pos, vec.of(x, y, z))))
    .filter(
      (b) =>
        b &&
        [
          "minecraft:air",
          "minecraft:grass",
          "minecraft:short_grass",
          "minecraft:tall_grass",
          "minecraft:water",
          "minecraft:flowing_water",
        ].includes(b.typeId),
    );
  // 草和水参与抽签，但仅空气可以长出新方块。
  const cell = cells[Math.floor(Math.random() * cells.length)];
  if (cell?.typeId === "minecraft:air")
    dim.setBlock(cell.position, block_flesh_block, { age: age + 1 });
}

export function vines(
  dim: Dimension,
  pos: Vector3,
  phase: "wither" | "wither_spread" | "grow_spread",
) {
  const above = vec.add(pos, vec.of(0, 1, 0));
  if (phase === "wither") {
    // 剪去根部时，向上标记所有失去支撑的藤蔓。
    for (let y = above.y; y <= 320; y++) {
      const cell = dim.getBlock({ ...pos, y });
      if (cell?.typeId !== "dec:trellis") break;
      dim.setBlock(cell.position, cell.typeId, { ...cell.states, may_wither: true });
    }
    return;
  }
  const covers = sides
    .map(([x, y, z]) => dim.getBlock(vec.add(pos, vec.of(x, y, z))))
    .filter((b) => b?.typeId === "dec:trellis_cover");
  if (phase === "wither_spread") {
    for (const cell of covers)
      if (cell && cell.states.crop_type !== "empty")
        dim.setBlock(cell.position, cell.typeId, { ...cell.states, may_wither: true });
    return;
  }
  const top = dim.getBlock(above);
  if (top?.typeId === "dec:trellis") covers.push(top);
  const available = covers.filter((b) => b?.states.crop_type === "empty");
  const cell = available[Math.floor(Math.random() * available.length)];
  if (cell)
    dim.setBlock(cell.position, cell.typeId, {
      ...cell.states,
      crop_type: "grape",
      growth_stage: 0,
      may_wither: false,
    });
}
