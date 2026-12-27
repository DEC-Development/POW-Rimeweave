import { block } from "@dec-development/rimeweave/block";
import { system, world, type Dimension, type GameEvents, type Vector3 } from "@dec-development/rimeweave/runtime";
import { vanillaBlocks, vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { mistvale } from "../worldgen/mistvale.mts";
import { l_empty } from "../loot/empty.mts";

const gate = mistvale.portal!;
const edge = (u: number, v: number) => u === 0 || u === 3 || v === 0 || v === 4;

// 点火从玩家点到的任意一块框砖找起。未加载的格子不能当作空气，也不能判定门已损坏。
function opening(dim: Dimension, at: Vector3, lit: boolean) {
  let unloaded = false;
  for (const alongZ of [false, true]) {
    for (let a = 0; a < 4; a++) candidate: for (let b = 0; b < 5; b++) {
      if (edge(a, b) === lit) continue;
      const inside: Vector3[] = [];
      for (let u = 0; u < 4; u++) for (let v = 0; v < 5; v++) {
        const pos = { x: at.x + (alongZ ? 0 : u - a), y: at.y + v - b, z: at.z + (alongZ ? u - a : 0) };
        const cell = dim.getBlock(pos);
        if (!cell) {
          unloaded = true;
          continue candidate;
        }
        if (edge(u, v)) {
          if (cell.typeId !== gate.frame) continue candidate;
        } else {
          if (cell.typeId !== (lit ? gate.surface : vanillaBlocks.air)) continue candidate;
          inside.push(pos);
        }
      }
      return { inside, alongZ };
    }
  }
  return unloaded ? undefined : null;
}

export const mistPortal = block("mist_portal", {
  name: "雾境传送门", texture: "textures/blocks/mist_portal", opacity: "translucent",
  model: { geometry: "models/dec/geometry.mist_portal.geo.json" },
  mapColor: "#689BD1", light: 12, lightDampening: 0, collision: false,
  selection: { from: [0, 0, 7], to: [16, 16, 9] },
  state: { along_z: [false, true] },
  variants: [{ when: self => self.state.along_z, rotation: [0, 90, 0] }],
  destroyTime: 0.05, pistonReaction: "destroy", dropsSelf: false, loot: l_empty,
  tickInterval: 12,
  onTick({ dimension, position }) {
    if (opening(dimension, position, true) === null && dimension.getBlock(position)?.typeId === gate.surface)
      dimension.setBlock(position, vanillaBlocks.air);
  },
});

function lightMistGate(dim: Dimension, at: Vector3) {
  const portal = opening(dim, at, false);
  if (!portal) return;
  for (const pos of portal.inside) dim.setBlock(pos, mistPortal, { along_z: portal.alongZ });
  dim.playSound(vanillaSounds["block.conduit.activate"], at);
}

export function useMistGate(event: GameEvents["block.interact.before"]) {
  const at = event.block;
  if (event.canceled || at.typeId !== gate.frame || (at.dimensionId !== "overworld" && at.dimensionId !== "minecraft:overworld" && !world.matchesType(at.dimensionId, mistvale))) return;
  const player = world.getPlayer(event.player.id);
  if (!player || player.equipment.get("mainhand")?.typeId !== gate.key) return;
  event.cancel();
  // 基岩版的交互前事件为只读，下一刻再核对门框和门内净空。
  const handle = system.runInterval(() => {
    system.clearRun(handle);
    lightMistGate(world.getDimension(at.dimensionId), at);
  }, 1);
}
