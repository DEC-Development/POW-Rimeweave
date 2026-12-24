import {
  entity_mine,
} from "../content.mts";
import {
  vec,
  type Player,
  type BlockSnapshot,
  type Vector3,
} from "@dec-development/rimeweave/runtime";
import { destroy } from "../terrain.mts";

// SDK 的 onPlace 不携带放置者。仅以下带方向的方块需要玩家视角。
export function orientBlock(block: BlockSnapshot, p?: Player) {
  if (!p) return;
  const pos = vec.of(block.x, block.y, block.z);
  const { pitch, yaw } = p.rotation;
  const side =
    Math.abs(pitch) > 60 ? (pitch > 0 ? 0 : 1) : [3, 4, 2, 5][((Math.round(yaw / 90) % 4) + 4) % 4];
  let facing: string;
  switch (block.typeId) {
    case "dec:golden_bookshelf":
    case "dec:golden_bookshelf_frame":
    case "dec:magic_letter_box":
    case "dec:golden_fence_block": {
      const angle = Math.atan2(p.position.x - pos.x, p.position.z - pos.z);
      facing = ["south", "east", "north", "west"][Math.floor((angle * 2) / Math.PI + 4.5) % 4];
      break;
    }
    case "dec:golden_chain":
      facing = [
        "vertical_0",
        "vertical_1",
        "south_north_0",
        "south_north_1",
        "east_west_0",
        "east_west_1",
      ][side];
      break;
    case "dec:lampshade":
      facing = ["up", "down", "south", "north", "east", "west"][side];
      break;
    case "dec:lace_block_light_red":
    case "dec:lace_block_black":
    case "dec:red_patterned_stonebrick":
      facing = ["vertical", "south_north", "east_west"][Math.floor(side / 2)];
      break;
    default:
      return;
  }
  const cell = p.dimension.getBlock(pos);
  if (cell?.typeId === block.typeId)
    p.dimension.setBlock(pos, block.typeId, { ...cell.states, facing });
}

// 同一格内站立只触发一次，离开再进入才重新判定。
export function stepOn(p: Player, block: { typeId: string; position: Vector3 }) {
  const { position } = block;
  switch (block.typeId) {
    case "dec:mine":
      p.dimension.spawnEntity(entity_mine, vec.add(position, vec.of(0, 0.1, 0)));
      destroy(p.dimension, position);
      break;
    case "dec:broken_dirt":
      destroy(p.dimension, position);
      break;
    case "dec:radiate_dirt":
    case "dec:radiate_stone":
    case "dec:radiate_stonebrick":
      p.addEffect("minecraft:poison", { duration: 100, amplifier: 1 });
      break;
  }
}
