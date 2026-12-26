import {
  block_mine,
  block_flowing_block,
  block_lurk_mushroom_lit,
  block_monitor_activated,
  block_broken_dirt,
  block_radiate_dirt,
  block_radiate_stone,
  block_radiate_stonebrick,
} from "./devices.mts";
import {
  block_end_altar,
  block_lurk_end_stone,
  block_lurk_mushroom,
  block_monitor,
  block_red_patterned_stonebrick,
} from "./construction.mts";
import { block_stream_ore } from "./nature.mts";
import {
  block_golden_bookshelf,
  block_golden_bookshelf_frame,
  block_magic_letter_box,
  block_golden_fence_block,
  block_golden_chain,
  block_lampshade,
  block_lace_block_light_red,
  block_lace_block_black,
} from "./decor.mts";
import { entity_mine } from "../entities/devices.mts";
import { entity_dark_werewolf, entity_radiate_skeleton, entity_werewolf } from "../entities/references.mts";
import { entity_radiate_spider } from "../entities/creatures/animals.mts";
import { entity_radiate_creeper, entity_radiate_enderman } from "../entities/creatures/monsters.mts";
import { whiteStarParticle } from "../particles/bursts.mts";
import { particle } from "../effects.mts";
import { score, setScore } from "../player/stats.mts";
import {
  events,
  system,
  vec,
  type BlockRef,
  type Dimension,
  type Player,
  type BlockSnapshot,
  type Vector3,
  world,
} from "@dec-development/rimeweave/runtime";
import { destroy } from "./terrain.mts";

// SDK 的 onPlace 不携带放置者。仅以下带方向的方块需要玩家视角。
export function orientBlock(block: BlockSnapshot, p?: Player) {
  if (!p) return;
  const pos = vec.of(block.x, block.y, block.z);
  const { pitch, yaw } = p.rotation;
  const horizontal = [3, 4, 2, 5][((Math.round(yaw / 90) % 4) + 4) % 4];
  const side = Math.abs(pitch) > 60 ? (pitch > 0 ? 0 : 1) : horizontal;
  let facing: string;
  switch (block.typeId) {
    case world.typeId(block_golden_bookshelf):
    case world.typeId(block_golden_bookshelf_frame):
    case world.typeId(block_magic_letter_box):
    case world.typeId(block_golden_fence_block):
      facing = ["south", "north", "east", "west"][horizontal - 2];
      break;
    case world.typeId(block_golden_chain):
      facing = [
        "vertical_0",
        "vertical_1",
        "south_north_0",
        "south_north_1",
        "east_west_0",
        "east_west_1",
      ][side];
      break;
    case world.typeId(block_lampshade):
      facing = ["up", "down", "south", "north", "east", "west"][side];
      break;
    case world.typeId(block_lace_block_light_red):
    case world.typeId(block_lace_block_black):
    case world.typeId(block_red_patterned_stonebrick):
      facing = ["vertical", "south_north", "east_west"][Math.floor(side / 2)];
      break;
    default:
      return;
  }
  const dim = world.getDimension(block.dimensionId);
  const cell = dim.getBlock(pos);
  if (cell?.typeId === block.typeId)
    dim.setBlock(pos, block, { ...cell.states, facing });
}

// 同一格内站立只触发一次，离开再进入才重新判定。
export function stepOn(p: Player, block: { typeId: string; position: Vector3 }) {
  const { position } = block;
  switch (block.typeId) {
    case world.typeId(block_mine):
      p.dimension.spawnEntity(entity_mine, vec.add(position, vec.of(0, 0.1, 0)));
      destroy(p.dimension, position);
      break;
    case world.typeId(block_broken_dirt):
      destroy(p.dimension, position);
      break;
    case world.typeId(block_radiate_dirt):
    case world.typeId(block_radiate_stone):
    case world.typeId(block_radiate_stonebrick):
      p.addEffect("minecraft:poison", { duration: 100, amplifier: 1 });
      break;
  }
}

const energyRewards = [undefined, [20, 10], [30, 25], [35, 40], [35, 60]] as const;

function replaceNearby(dim: Dimension, center: Vector3, radius: number, from: string, to: BlockRef) {
  const x = Math.floor(center.x), y = Math.floor(center.y), z = Math.floor(center.z);
  for (let dx = -radius; dx <= radius; dx++)
    for (let dy = -radius; dy <= radius; dy++)
      for (let dz = -radius; dz <= radius; dz++) {
        const pos = vec.of(x + dx, y + dy, z + dz);
        let cell;
        try {
          cell = dim.getBlock(pos);
        } catch {
          // 体积查询可能跨过已加载区块或世界高度。
          continue;
        }
        if (cell?.typeId === from) dim.setBlock(pos, to);
      }
}

// 归档的全局方块命令。每秒合并一次附近方块和生物扫描。
function tickBlockEffects() {
  const players = world.getPlayers();
  const dimensions = new Map(players.map((player) => [player.dimension.id, player.dimension]));
  const radiation = new Set([block_radiate_dirt, block_radiate_stone, block_radiate_stonebrick].map((block) => world.typeId(block)));
  const immune = new Set([
    "minecraft:zombie", world.typeId(entity_werewolf), world.typeId(entity_dark_werewolf),
    world.typeId(entity_radiate_creeper), world.typeId(entity_radiate_skeleton),
    world.typeId(entity_radiate_enderman), world.typeId(entity_radiate_spider),
  ]);
  for (const player of players) {
    const { dimension: dim, position: pos } = player;
    const feet = dim.getBlock(vec.add(pos, vec.of(0, -0.1, 0)));
    const mana = score(player, "magicpoint");
    if (world.matchesType(feet, block_end_altar) && mana >= 20) {
      try {
        player.runCommand("spreadplayers ~ ~ 1 64 @s");
        setScore(player, "magicpoint", mana - 20);
      } catch {
        // 搜索范围内可能没有可用落点。
      }
    } else if (feet && world.matchesType(feet, block_flowing_block)) {
      const energy = energyRewards[Number(feet.states.energy)];
      if (energy && mana <= energy[0]) {
        dim.setBlock(feet.position, block_flowing_block, { ...feet.states, energy: 0 });
        setScore(player, "magicpoint", mana + energy[1]);
        for (let i = 0; i < 5; i++) particle(dim, pos, whiteStarParticle.id);
      }
    }
    replaceNearby(dim, player.position, 5, world.typeId(block_lurk_mushroom), block_lurk_mushroom_lit);
    if (player.tags.includes("gaming"))
      replaceNearby(dim, player.position, 4, world.typeId(block_monitor), block_monitor_activated);
  }
  for (const dim of dimensions.values()) {
    for (const entity of dim.getEntities()) {
      if (entity.health === undefined) continue;
      const feet = dim.getBlock(vec.add(entity.position, vec.of(0, -0.1, 0)));
      if (world.matchesType(feet, block_lurk_end_stone))
        entity.addEffect("minecraft:slowness", { duration: 40, amplifier: 0 });
      if (!feet || !radiation.has(feet.typeId)) continue;
      if (!immune.has(entity.typeId))
        entity.addEffect("minecraft:poison", { duration: 100, amplifier: 0 });
      const player = world.getPlayer(entity.id);
      if (!player) continue;
      const mana = score(player, "magicpoint");
      if (mana >= 1) setScore(player, "magicpoint", mana - 1);
    }
  }
}

system.runInterval(tickBlockEffects, 20);
if (events.entity.spawn.supported)
  events.entity.spawn.subscribe(({ entity }) => {
    if (entity.typeId !== "minecraft:lightning_bolt") return;
    const bolt = world.getEntity(entity.id);
    if (bolt) replaceNearby(bolt.dimension, bolt.position, 1, "minecraft:iron_ore", block_stream_ore);
  });
