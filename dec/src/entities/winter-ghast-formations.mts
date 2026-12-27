import { system, vec, world, type Entity, type Vector3 } from "@dec-development/rimeweave/runtime";
import { frozenLaserSmallParticle } from "../particles/bursts.mts";
import { spawnThorns } from "./summon-skills.mts";
import { projectile_blizzard_by_laser, type projectile_blizzard_energy } from "./projectiles.mts";

// ExEntityQuery.getFacingMatrix and the local ^x ^y axes of the second phase.
export function winterAxes(forward: Vector3) {
  const left = forward.x || forward.z ? vec.normalize(vec.of(forward.z, 0, -forward.x)) : vec.of(1, 0, 0);
  const up = vec.of(forward.y * left.z, forward.z * left.x - forward.x * left.z, -forward.y * left.x);
  return { left, up };
}

// ExEntity.shootProj overrides air inertia per shot. Keep the registered projectile and
// compensate for its native multiplier only in air, including after the caster moves on.
const blizzardShots = new Map<Entity, number>();
function winterAirInertia(shot: Entity, ratio: number) {
  if (ratio === 1) return;
  blizzardShots.set(shot, ratio);
  if (blizzardShots.size > 1) return;
  const timer = system.runInterval(() => {
    for (const [projectile, factor] of blizzardShots) {
      if (!projectile.isAlive) { blizzardShots.delete(projectile); continue; }
      const block = projectile.dimension.getBlock(projectile.position)?.typeId;
      if (block !== "minecraft:water" && block !== "minecraft:flowing_water" && block !== "minecraft:bubble_column")
        projectile.velocity = vec.scale(projectile.velocity, factor);
    }
    if (!blizzardShots.size) system.clearRun(timer);
  }, 1);
}

// DecServer.everlastingWinterGhastBlizzardExe fixes the plane once per round.
export function winterBlizzardRings(self: Entity, projectile: typeof projectile_blizzard_energy, forward: Vector3, round: number) {
  const { left, up } = winterAxes(forward);
  const inner = Math.min(3 + round * 0.5, 6), outer = Math.min(5 + round, 8);
  const inertia = 1.1 + round * 0.05;
  const jitter = () => Math.tan(20 * Math.PI / 180) * (Math.random() - 0.5);
  return (tick: number, target: Vector3) => {
    const center = vec.add(self.position, vec.of(0, 1, 0));
    const end = vec.add(target, vec.of(0, 1, 0));
    const fire = (radius: number, degrees: number, speed: number, air: number, scatter: boolean) => {
      const angle = tick * degrees * Math.PI / 180;
      const offset = vec.add(vec.scale(left, radius * Math.cos(angle)), vec.scale(up, radius * Math.sin(angle)));
      const start = vec.add(center, offset);
      let aim = vec.normalize(vec.subtract(end, start));
      if (scatter) aim = vec.normalize(vec.add(aim, vec.of(jitter(), jitter(), jitter())));
      const shot = self.dimension.spawnEntity(projectile, start, self);
      shot.velocity = vec.scale(aim, speed);
      winterAirInertia(shot, air / projectile.inertia!);
    };
    fire(inner, 13, Math.min(0.05 + round * 0.01, 0.08), Math.min(inertia, 1.5), false);
    fire(outer, -30, Math.min(0.04 + round * 0.01, 0.07), Math.min(inertia, 1.4), true);
  };
}

// Blackstone, ice and laser attacks use the same eight sets of ordered offsets.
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
    const drop = self.dimension.spawnEntity(projectile_blizzard_by_laser, vec.add(origin, vec.of(x, y, z)), self);
    drop.velocity = vec.of(0, -0.1, 0);
  }
}

type Formation = "laser" | "ice" | "blackstone";

export function winterFormation(self: Entity, origin: Vector3, kind: Formation, pattern: number) {
  const positions = formations[pattern - 1].map(([x, z]) => vec.add(origin, vec.of(x, 0, z)));
  if (kind === "laser") for (const position of positions) spawnLaser(self, position);
  else spawnThorns(self, positions, kind);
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
  // A roof over the fight (notably in the Nether) must not take the whole formation.
  const hit = dimension.raycastBlock(vec.of(x, center.y + 2, z), vec.of(0, -1, 0), 16);
  if (!hit) return;
  const location = vec.of(x, hit.block.position.y + 1, z);
  const above = dimension.getBlock(location);
  if (!above || above.typeId !== "minecraft:air") return;
  if (["minecraft:water", "minecraft:flowing_water", "minecraft:lava", "minecraft:flowing_lava", "minecraft:fire"].includes(hit.block.typeId)) return;
  return location;
}

export function winterSpreadFormation(self: Entity, center: Vector3, kind: Formation) {
  const group = formationGroups[Math.floor(Math.random() * formationGroups.length)];
  for (let i = 0; i < group.count; i++) {
    const pattern = group.patterns.length === 1 ? group.patterns[0] : group.patterns[Math.floor(Math.random() * group.patterns.length)];
    const origin = spreadOrigin(self, center);
    // A failed spreadplayers leaves the group at the selected player's position.
    if (origin || kind !== "blackstone") winterFormation(self, origin ?? center, kind, pattern);
  }
}

const crystalRing = [
  [3, 0], [3, 1], [2, 2], [1, 3], [0, 3], [-1, 3], [-2, 2], [-3, 1],
  [-3, 0], [-3, -1], [-2, -2], [-1, -3], [0, -3], [1, -3], [2, -2], [3, -1],
] as const;

export function winterCrystal({ id }: Entity) {
  let age = 0;
  const timer = system.runInterval(() => {
    age += 2;
    const crystal = world.getEntity(id);
    if (!crystal?.isAlive || age >= 3600) { system.clearRun(timer); return; }
    if (age % 6 === 4) {
      const [x, z] = crystalRing[((age - 4) % 96) / 6];
      spawnThorns(crystal, [vec.add(crystal.position, vec.of(x, 0, z))], "ice");
    }
    if (age % 200 === 0) winterFormation(crystal, crystal.position, "laser", 1 + Math.floor(Math.random() * 8));
  }, 2);
}
