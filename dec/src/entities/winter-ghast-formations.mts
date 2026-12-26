import { vec, world, type Entity, type Vector3 } from "@dec-development/rimeweave/runtime";
import { frozenLaserSmallParticle } from "../particles/bursts.mts";
import { entity_ice_thorn } from "./devices.mts";
import { projectile_blizzard_by_laser } from "./projectiles.mts";

// The thorn and laser functions use the same ordered offsets (patterns 1–8).
const formations = [
  [
    [2, 0], [-2, 0], [0, -2], [0, 2], [2, 2], [-2, 2], [2, -2], [-2, -2],
    [4, 0], [-4, 0], [0, 4], [0, -4], [4, 2], [-4, 2], [2, 4], [2, -4],
    [4, -2], [-4, -2], [-2, 4], [-2, -4], [4, 4], [-4, -4], [4, -4], [-4, -4],
    [6, 0], [-6, 0], [0, 6], [0, -6], [6, 2], [-6, 2], [2, 6], [2, -6],
    [6, -2], [-6, -2], [-2, 6], [-2, -6],
  ],
  [
    [3, 0], [-3, 0], [0, 3], [0, -3], [6, 0], [9, 0], [12, 0], [15, 0],
    [18, 0], [-6, 0], [-9, 0], [-12, 0], [-15, 0], [-18, 0], [0, 6], [0, 9],
    [0, 12], [0, 15], [0, 18], [0, -6], [0, -9], [0, -12], [0, -15], [0, -18],
  ],
  [
    [2, 2], [5, 5], [8, 8], [11, 11], [14, 14], [-2, 2], [-5, 5], [-8, 8],
    [-11, 11], [-14, 14], [2, -2], [5, -5], [8, -8], [11, -11], [14, -14], [-2, -2],
    [-5, -5], [-8, -8], [-11, -11], [-14, -14],
  ],
  [
    [4, 0], [-4, 0], [0, 4], [0, -4], [3, 2], [-3, 2], [2, 3], [2, -3],
    [3, -2], [-3, -2], [-2, 3], [-2, -3],
  ],
  [
    [8, 0], [-8, 0], [0, 8], [0, -8], [8, 2], [-8, 2], [2, 8], [2, -8],
    [8, -2], [-8, -2], [-2, 8], [-2, -8], [7, 5], [-7, 5], [5, 7], [5, -7],
    [7, -5], [-7, -5], [-5, 7], [-5, -7],
  ],
  [
    [12, 0], [-12, 0], [0, 12], [0, -12], [12, 2], [-12, 2], [2, 12], [2, -12],
    [12, -2], [-12, -2], [-2, 12], [-2, -12], [12, 4], [-12, 4], [4, 12], [4, -12],
    [12, -4], [-12, -4], [-4, 12], [-4, -12], [11, 6], [-11, 6], [6, 11], [6, -11],
    [11, -6], [-11, -6], [-6, 11], [-6, -11], [10, 8], [-10, 8], [8, 10], [8, -10],
    [10, -8], [-10, -8], [-8, 10], [-8, -10],
  ],
  [
    [6, 0], [-6, 0], [0, 6], [0, -6], [6, 2], [-6, 2], [2, 6], [2, -6],
    [6, -2], [-6, -2], [-2, 6], [-2, -6], [6, 4], [-6, 4], [4, 6], [4, -6],
    [6, -4], [-6, -4], [-4, 6], [-4, -6], [6, 6], [-6, 6], [6, -6], [-6, -6],
  ],
  [
    [11, 0], [-11, 0], [0, 11], [0, -11], [11, 2], [-11, 2], [2, 11], [2, -11],
    [11, -2], [-11, -2], [-2, 11], [-2, -11], [11, 4], [-11, 4], [4, 11], [4, -11],
    [11, -4], [-11, -4], [-4, 11], [-4, -11], [11, 6], [-11, 6], [6, 11], [6, -11],
    [11, -6], [-11, -6], [-6, 11], [-6, -11], [11, 8], [-11, 8], [8, 11], [8, -11],
    [11, -8], [-11, -8], [-8, 11], [-8, -11], [11, 10], [-11, 10], [10, 11], [10, -11],
    [11, -10], [-11, -10], [-10, 11], [-10, -11],
  ],
] as const;

const laserDrops = [
  [[0.1, 14, 0], [0, 10, 0.1], [0, 6, 0]],
  [[0.1, 14, 0], [-0.1, 12, 0], [-0.1, 8, 0]],
  [[0.1, 14, 0], [0, 10, 0.1]],
  [[0.1, 16, 0], [0, 12, 0.1]],
] as const;

function spawnLaser(self: Entity, origin: Vector3) {
  world.spawnParticle(frozenLaserSmallParticle.id, { ...origin, dimension: self.dimension.id });
  const roll = Math.random() * 9;
  const drops = laserDrops[roll < 2 ? 0 : roll < 4 ? 1 : roll < 7 ? 2 : 3];
  for (const [x, y, z] of drops) {
    self.dimension.spawnEntity(projectile_blizzard_by_laser, vec.add(origin, vec.of(x, y, z)), self);
  }
}

export function winterFormation(self: Entity, origin: Vector3, laser: boolean, pattern: number) {
  for (const [x, z] of formations[pattern - 1]) {
    const location = vec.add(origin, vec.of(x, 0, z));
    if (laser) spawnLaser(self, location);
    else self.dimension.spawnEntity(entity_ice_thorn, location, self);
  }
}

const formationGroups = [
  { count: 3, patterns: [2] },
  { count: 3, patterns: [3] },
  { count: 2, patterns: [1] },
  { count: 3, patterns: [4, 5, 6] },
  { count: 3, patterns: [7, 8] },
] as const;

// Resolve each independently spread group onto terrain through the shared dimension API.
function spreadOrigin(self: Entity, center: Vector3) {
  const { dimension } = self;
  const x = Math.floor(center.x + Math.random() * 16 - 8) + 0.5;
  const z = Math.floor(center.z + Math.random() * 16 - 8) + 0.5;
  const top = dimension.id === "overworld" ? 319.999 : 255.999;
  const hit = dimension.raycastBlock(vec.of(x, top, z), vec.of(0, -1, 0), dimension.id === "overworld" ? 384 : 256);
  if (!hit) return;
  const location = vec.of(x, hit.block.position.y + 1, z);
  const above = dimension.getBlock(location);
  if (!above || above.typeId !== "minecraft:air") return;
  if (["minecraft:water", "minecraft:flowing_water", "minecraft:lava", "minecraft:flowing_lava", "minecraft:fire"].includes(hit.block.typeId)) return;
  return location;
}

export function winterSpreadFormation(self: Entity, center: Vector3, laser: boolean) {
  const group = formationGroups[Math.floor(Math.random() * formationGroups.length)];
  for (let i = 0; i < group.count; i++) {
    const pattern = group.patterns.length === 1 ? group.patterns[0] : group.patterns[Math.floor(Math.random() * group.patterns.length)];
    const origin = spreadOrigin(self, center);
    if (origin) winterFormation(self, origin, laser, pattern);
  }
}
