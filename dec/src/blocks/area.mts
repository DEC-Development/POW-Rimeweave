import { block_scale_block } from "./construction.mts";
import { item_dust_ring } from "../items/magic/rings.mts";
import { vec, world, type Dimension, type Vector3 } from "@dec-development/rimeweave/runtime";
import { destroy } from "./terrain.mts";
type Corner = [number, number, number];
// 召唤台按原结构的包围盒清场。铺设地基时只填空格。
export function clearArea(dim: Dimension, pos: Vector3, a: Corner, b: Corner, foundation?: import("@dec-development/rimeweave/runtime").BlockType) {
  for (let x = Math.min(a[0], b[0]); x <= Math.max(a[0], b[0]); x++)
    for (let y = Math.min(a[1], b[1]); y <= Math.max(a[1], b[1]); y++)
      for (let z = Math.min(a[2], b[2]); z <= Math.max(a[2], b[2]); z++) {
        const at = vec.add(pos, vec.of(x, y, z)),
          cell = dim.getBlock(at);
        if (!cell) continue;
        if (foundation) {
          if (cell.typeId === "minecraft:air") dim.setBlock(at, foundation);
        } else if (cell.typeId !== "minecraft:air") destroy(dim, at);
      }
}
const rock = new Set(
  [
    "gravel",
    "stone",
    "dirt",
    "sand",
    "sandstone",
    "red_sandstone",
    "end_stone",
    "grass",
    "grass_block",
    "netherrack",
  ].map((id) => "minecraft:" + id),
);
// 采矿机只清理 3×3 竖井内的普通岩土，保留矿石，不产生岩土掉落。
export function mining(dim: Dimension, pos: Vector3) {
  for (let y = pos.y - 1; y >= 0; y--)
    for (let x = -1; x <= 1; x++)
      for (let z = -1; z <= 1; z++) {
        const at = vec.of(pos.x + x, y, pos.z + z),
          cell = dim.getBlock(at);
        if (cell && rock.has(cell.typeId)) dim.setBlock(at, "minecraft:air");
      }
}
export function abyssOpen(dim: Dimension, pos: Vector3) {
  // 深海塔与潟湖神殿的三重封印都随台座高度移动。
  for (const [depth, r] of [[12, 3], [18, 2], [24, 3]])
    for (const x of [-r, r])
      for (const z of [-r, r])
        if (world.matchesType(dim.getBlock(vec.of(pos.x + x, pos.y - depth, pos.z + z)), block_scale_block))
          return false;
  return true;
}
export function cage(dim: Dimension, pos: Vector3, kind: "ash" | "frozen") {
  const ash = kind === "ash",
    center = vec.add(pos, vec.of(0, 10, 0));
  for (const entity of dim.getEntities(ash ? { location: center, radius: 40 } : {})) {
    if (entity.health === undefined) continue;
    if (
      !ash &&
      (Math.abs(pos.x - entity.position.x) > 35 || Math.abs(pos.z - entity.position.z) > 35)
    )
      continue;
    if (ash) entity.removeEffect("minecraft:fire_resistance");
    const p = world.getPlayer(entity.id);
    if (!p || p.gameMode !== "survival") continue;
    if (
      ash
        ? p.inventory?.has(item_dust_ring)
        : (["head", "chest", "legs", "feet"] as const).some((slot) =>
            world.matchesTypePrefix(p.equipment.get(slot), "everlasting_winter_"),
          )
    )
      continue;
    p.addEffect("minecraft:weakness", { duration: 300, amplifier: 0 });
    if (ash) p.addEffect("minecraft:slowness", { duration: 300, amplifier: 0 });
  }
}
