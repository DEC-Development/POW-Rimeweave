import { world, vec, type Player, type BlockRef, type EntityRef, type ItemSnapshot, type BlockSnapshot } from "@dec-development/rimeweave/runtime";

const qualified = (id: string) => (id.includes(":") ? id : "minecraft:" + id);

export function consume(player: Player, id: string) {
  if (player.gameMode !== "creative") player.inventory?.take({ typeId: id }, 1);
}

export function place(
  item: ItemSnapshot,
  p: Player,
  block: BlockSnapshot,
  target: { block: BlockRef } | { entity: EntityRef },
  substrates: readonly (string | BlockRef)[],
) {
  const ground = block.typeId === "minecraft:grass_block" ? "minecraft:grass" : block.typeId;
  if (
    substrates.length &&
    !substrates.some((v) =>
      typeof v === "string"
        ? qualified(v) === ground || qualified(v) === block.typeId
        : world.matchesType(block, v),
    )
  )
    return;
  const pos = vec.of(block.x, block.y + 1, block.z);
  if (p.dimension.getBlock(pos)?.typeId !== "minecraft:air") return;
  if ("entity" in target) p.dimension.spawnEntity(target.entity, pos);
  else p.dimension.setBlock(pos, target.block);
  consume(p, item.typeId);
}
