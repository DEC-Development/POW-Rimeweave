import { blockRef } from "@dec-development/rimeweave/resource";
import { vec, world, type Dimension, type EntityRef, type Vector3 } from "@dec-development/rimeweave/runtime";
import { vanillaBlocks } from "@dec-development/rimeweave/vanilla";

export const purpurSummoner = blockRef("purpur_summoner");

export function shadowAltar(dim: Dimension, position: Vector3) {
  const x = Math.floor(position.x), y = Math.floor(position.y) - 1, z = Math.floor(position.z);
  const at = (dx: number, dz: number) => dim.getBlock(vec.of(x + dx, y, z + dz));
  if (!world.matchesType(at(0, 0), purpurSummoner) ||
      !world.matchesType(dim.getBlock(vec.of(x, y - 1, z)), vanillaBlocks.reinforced_deepslate)) return false;
  const stairs = [[-1, 0, "east"], [1, 0, "west"], [0, -1, "south"], [0, 1, "north"]] as const;
  for (const [direction, [dx, dz, facing]] of stairs.entries()) {
    const stair = at(dx, dz);
    if (!stair || !world.matchesType(stair, vanillaBlocks.purpur_stairs)) return false;
    const states = stair.states;
    if (states.facing !== undefined ? states.facing !== facing : states.weirdo_direction !== direction) return false;
  }
  // shadow_altar 模板中四角的 stone_slab_type_3 均为 end_stone_brick。
  for (const dx of [-1, 1]) for (const dz of [-1, 1]) {
    const slab = at(dx, dz);
    if (!world.matchesType(slab, vanillaBlocks.end_stone_brick_slab) || slab?.states.type === "double") return false;
  }
  return true;
}

// 放置回调和原生放置的坐标可能分别落在格角、格心。只检查同维度的同一格。
export function crystalAt(dim: Dimension, position: Vector3, type: EntityRef) {
  const x = Math.floor(position.x), y = Math.floor(position.y), z = Math.floor(position.z);
  return dim.getEntities({ typeId: type, location: vec.of(x + 0.5, y + 0.5, z + 0.5), radius: 1 })
    .filter(entity => {
      const pos = entity.position;
      return entity.isAlive && Math.floor(pos.x) === x && Math.floor(pos.y) === y && Math.floor(pos.z) === z;
    });
}
