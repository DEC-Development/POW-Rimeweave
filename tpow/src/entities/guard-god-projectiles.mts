import { defineParticle } from "@dec-development/rimeweave/particles";
import { vec, world, type DamageCause, type Entity, type Player, type Vector3 } from "@dec-development/rimeweave/runtime";

// Like the original shoot centers, one particle carries the entire flight. The server sweeps
// the same trajectory in ticks, without creating hundreds of native actors per volley.
const bolt = defineParticle("guard_god:bolt", { vx: 0, vy: 0, vz: 0, life: 1, size: 0.24, blue: 1 }, {
  texture: "textures/particle/white_star",
  material: "additive",
  emitter: { rate: { kind: "instant", count: 1 } },
  particle: {
    lifetime: ({ vars }) => vars.life,
    speed: [({ vars }) => vars.vx, ({ vars }) => vars.vy, ({ vars }) => vars.vz],
    appearance: {
      size: [({ vars }) => vars.size, ({ vars }) => vars.size],
      color: [1, 0.75, ({ vars }) => vars.blue, 1],
    },
  },
});
const blade = defineParticle("guard_god:blade", { vx: 0, vy: 0, vz: 0, life: 1, size: 0.8 }, {
  texture: "textures/items/dust_destroyer",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 } },
  particle: {
    lifetime: ({ vars }) => vars.life,
    speed: [({ vars }) => vars.vx, ({ vars }) => vars.vy, ({ vars }) => vars.vz],
    spin: { angle: 45 },
    appearance: { size: [({ vars }) => vars.size, ({ vars }) => vars.size] },
  },
});
const beam = defineParticle("guard_god:beam", { dx: 1, dz: 0, active: 0 }, {
  texture: "textures/particle/white_star",
  material: "additive",
  emitter: {
    rate: { kind: "instant", count: 96 },
    shape: { kind: "point", offset: [({ particle, vars }) => particle.random[0] * vars.dx, 0,
      ({ particle, vars }) => particle.random[0] * vars.dz] },
  },
  particle: {
    lifetime: ({ vars }) => 0.23 - vars.active * 0.15,
    speed: 0,
    appearance: {
      size: [({ vars }) => 0.14 + vars.active * 0.58, ({ vars }) => 0.14 + vars.active * 0.58],
      color: [1, ({ vars }) => 0.9 - vars.active * 0.65, 0.12, 1],
    },
  },
});

export type Target = { player: Player; pos: Vector3; body?: { width: number; height: number } };
export const rad = Math.PI / 180;
export function direction(angle: number, y = 0) { return vec.of(Math.cos(angle), y, Math.sin(angle)); }
export function above(p: Vector3, height = 1) { return vec.of(p.x, p.y + height, p.z); }
export function pick<T>(list: readonly T[]) { return list[Math.floor(Math.random() * list.length)]; }

export function mark(self: Entity, point: Vector3, size = 0.65) {
  world.spawnParticle(bolt, { ...point, dimension: self.dimension.id }, { life: 0.45, size, blue: 0.05 });
}

export function swordMark(self: Entity, point: Vector3, size: number, ticks: number) {
  world.spawnParticle(blade, { ...point, dimension: self.dimension.id }, { size, life: ticks / 20 });
}

export function laser(self: Entity, targets: Target[], angles: number[], active: boolean) {
  const origin = self.position;
  const rays = angles.map(angle => direction(angle));
  for (const ray of rays) {
    world.spawnParticle(beam, { ...above(origin, 2), dimension: self.dimension.id },
      { dx: ray.x * 64, dz: ray.z * 64, active: active ? 1 : 0 });
  }
  if (!active) return;
  for (const { player, pos } of targets) {
    const delta = vec.subtract(pos, origin);
    if (Math.abs(delta.y) > 1.2 || vec.length(delta) > 64) continue;
    for (const ray of rays) {
      const distance = vec.dot(delta, ray);
      if (distance >= 0 && distance <= 64 && Math.abs(delta.x * ray.z - delta.z * ray.x) <= 1.2 && player.isAlive)
        player.damage(100, { source: self, cause: "magic" });
    }
  }
}

type Shot = {
  origin: Vector3; step: Vector3; age: number; life: number; source: Entity;
} & (
  | { cause: DamageCause | "void"; damage: number; sword?: undefined }
  | { cause: "projectile"; sword: "p" | "s"; damage: () => number; hit: Set<string>; onHit?: () => void }
);

// Sweep the sword's own collision box against the player's body. A short P blade
// and a two-block S blade must not share the barrage's point test.
function swordIntersects(shot: Shot, age: number, target: Target) {
  const body = target.body ??= target.player.getBody?.() ?? { width: 0.6, height: 1.8 };
  const radius = (body.width + (shot.sword === "p" ? 0.1 : 0.2)) / 2;
  const height = shot.sword === "p" ? 0.1 : 2;
  let enter = age, exit = Math.min(age + 1, shot.life);
  for (const axis of ["x", "y", "z"] as const) {
    const d = target.pos[axis] - shot.origin[axis], speed = shot.step[axis];
    const min = d - (axis === "y" ? height : radius), max = d + (axis === "y" ? body.height : radius);
    if (!speed) {
      if (min > 0 || max < 0) return false;
    } else {
      enter = Math.max(enter, (speed > 0 ? min : max) / speed);
      exit = Math.min(exit, (speed > 0 ? max : min) / speed);
      if (enter > exit) return false;
    }
  }
  return true;
}

export class GuardShots {
  private shots: Shot[] = [];
  private self: Entity;
  private dimension: Entity["dimension"]["id"];
  constructor(self: Entity) { this.self = self; this.dimension = self.dimension.id; }

  private show(shot: Shot) {
    const { step, life, origin, cause } = shot;
    const motion = { vx: step.x * 20, vy: step.y * 20, vz: step.z * 20, life: life / 20 };
    const point = { ...origin, dimension: this.dimension };
    if (shot.sword) world.spawnParticle(blade, point, motion);
    else world.spawnParticle(bolt, point, { ...motion, blue: cause === "melee" ? 1 : 0.05 });
  }

  fire(origin: Vector3, aim: Vector3, speed: number, life: number, damage: number, cause: DamageCause | "void" = "melee") {
    const step = vec.scale(vec.normalize(aim), speed / 20);
    const shot = { origin, step, age: 0, life, damage, cause, source: this.self };
    this.shots.push(shot);
    this.show(shot);
  }

  sword(source: Entity, kind: "p" | "s", origin: Vector3, step: Vector3, damage: () => number, onHit?: () => void) {
    const delay = kind === "p" ? 16 : 0, speed = vec.length(step);
    if (!speed) return;
    const life = kind === "p" ? 80 : 60;
    const block = source.dimension.raycastBlock(origin, vec.normalize(step), speed * life);
    const shot: Shot = { origin, step, age: -delay, life: block ? block.distance / speed : life,
      damage, source, sword: kind, cause: "projectile", hit: new Set(), onHit };
    if (shot.life <= 0) return;
    this.shots.push(shot);
    if (delay) swordMark(source, origin, 0.8, delay);
    else this.show(shot);
  }

  tick(targets: Target[]) {
    const struck = new Map<Vector3, Set<string>>();
    let live = 0;
    for (const shot of this.shots) {
      const { age, step, origin, source } = shot;
      if (shot.sword && !source.isAlive) continue;
      if (++shot.age < shot.life) this.shots[live++] = shot;
      if (age < 0) {
        if (shot.age === 0) this.show(shot);
        continue;
      }
      for (const target of targets) {
        const { player, pos } = target;
        if (shot.sword) {
          if (shot.hit.has(player.id) || !player.isAlive || !swordIntersects(shot, age, target)) continue;
          shot.hit.add(player.id);
          // Combine the 25 impact and its on-hit bonus to avoid a second hurt cooldown.
          if (player.damage(25 + shot.damage(), { source, cause: "projectile" })) shot.onHit?.();
          continue;
        }
        if (struck.get(origin)?.has(player.id)) continue;
        const x = pos.x - origin.x - step.x * age;
        const y = pos.y + 0.5 - origin.y - step.y * age;
        const z = pos.z - origin.z - step.z * age;
        const t = Math.max(0, Math.min(1, (x * step.x + y * step.y + z * step.z) / (vec.dot(step, step) || 1)));
        if ((x - t * step.x) ** 2 + (y - t * step.y) ** 2 + (z - t * step.z) ** 2 > 0.36 || !player.isAlive) continue;
        if (!struck.has(origin)) struck.set(origin, new Set());
        struck.get(origin)!.add(player.id);
        player.damage(shot.damage, shot.cause === "void"
          ? { source, cause: "magic", damageType: "minecraft:out_of_world" } : { source, cause: shot.cause });
        if (player.isAlive) player.applyImpulse(vec.of(0, 0.5, 0));
      }
    }
    this.shots.length = live;
  }
}

// Numbering follows PomGodOfGuardBossState. Pattern 0 runs concurrently against airborne players.
const durations = [100, 100, 20, 40, 20, 60, 30, 30, 60, 60, 10, 80, 60, 80, 120, 100, 40, 50];
export function barrage(self: Entity, shots: GuardShots, center: Vector3, pattern: number, damage: number, flyer?: string) {
  // States 15–17 register the primary center before raising the satellite plane.
  const origin = above(self.position, 0), plane = pattern >= 15 ? above(origin) : origin;
  const nodes: Vector3[] = [];
  const offset = () => pattern === 12 ? Math.floor(Math.random() * 61) - 30 : Math.random() * 64 - 32;
  const randomPoint = () => vec.of(center.x + offset(), plane.y, center.z + offset());
  if (pattern >= 11 && pattern <= 14) {
    nodes.push(pattern === 12 ? randomPoint() : vec.of(2 * center.x - origin.x,
      origin.y + (pattern === 13 ? 30 : 0), 2 * center.z - origin.z));
  } else if (pattern === 15) {
    for (let i = 0; i < 10; i++) nodes.push(randomPoint());
  } else if (pattern >= 16) {
    for (const side of [-32, 32]) for (let i = -32; i < 32; i += pattern === 16 ? 8 : 16) {
      nodes.push(vec.of(plane.x + i, plane.y, plane.z + side), vec.of(plane.x + side, plane.y, plane.z + i));
    }
  }
  let t = 0;
  function ring(at: Vector3, count: number, speed: number, life: number, offset: number,
    lift: number | ((a: number) => number) = 0, cause: DamageCause = "melee") {
    for (let i = 0; i < count; i++) {
      const a = offset + 2 * Math.PI * i / count;
      shots.fire(at, direction(a, typeof lift === "number" ? lift : lift(a)), speed, life, damage, cause);
    }
  }
  return (targets: Target[], clock: number) => {
    // The original checks tickNum++ > limit before emitting, then exits on the following tick.
    if (t++ > durations[pattern]) return true;
    const target = flyer ? targets.find(p => p.player.id === flyer) : pick(targets);
    if (!target) return true;
    if (t <= 20 && nodes.length) {
      if (t % 2 === 0) for (const node of nodes) mark(self, vec.add(plane, vec.scale(vec.subtract(node, plane), t / 20)));
      return false;
    }
    const x = t * Math.PI / 10;
    const aim = vec.subtract(target.pos, origin);
    const other = nodes[0];
    switch (pattern) {
      case 0: case 4: { // Anti-flight and cube sniper
        const warn = pattern === 0;
        if (t % (warn ? 10 : 6)) break;
        const r = warn ? 4 : 12, step = warn ? 2 : 4;
        mark(self, above(target.pos));
        for (let i = -r; i <= r; i += step) for (let j = -r; j <= r; j += step) for (let k = -r; k <= r; k += step)
          shots.fire(origin, vec.add(aim, vec.of(i, j, k)), warn ? 40 : 10, warn ? 40 : 100, damage, warn ? "void" : "melee");
        break;
      }
      case 1: case 3: {
        const a = t * Math.PI / 100 + Math.random() * Math.PI * 2;
        shots.fire(origin, direction(x, pattern === 1 ? 0 : Math.sin(5 * x)), 8, 120, damage);
        shots.fire(origin, direction(a), 8, 120, damage);
        if (pattern === 1) shots.fire(origin, direction(x), 4, 200, damage);
        else shots.fire(origin, direction(Math.PI / 2 - a), 8, 120, damage);
        break;
      }
      case 2:
        if (t === 1) mark(self, above(origin), 1.6);
        if (t === 10) for (let i = 0; i < 360; i += 10) for (let j = 2.5; j < 360; j += 10) {
          const r = Math.sin(j * rad);
          shots.fire(origin, vec.of(r * Math.cos(i * rad), Math.cos(j * rad), r * Math.sin(i * rad)), 7, 80, damage);
        }
        break;
      case 5:
        for (const a of [2 * clock * Math.PI / 15, (2 * clock + 1) * Math.PI / 15]) {
          shots.fire(origin, direction(a), 2, 200, damage);
          for (let i = 1; i <= 3; i++) shots.fire(origin, direction(a, Math.sin(a / 4 + i * Math.PI / 4)), [5, 15, 8][i - 1], 160, damage);
          shots.fire(origin, direction(a, Math.cos(a / 2)), 20, 160, damage);
        }
        break;
      case 6: case 7: ring(origin, 4, 20, 60, 0.4 * t * t * rad); break;
      case 8:
        for (let i = 0; i < 24; i++) {
          const r = 10 + 5 * Math.sin(clock * 0.3 + i / 3);
          shots.fire(origin, direction(i * 15 * rad + clock, 2 * Math.abs(Math.sin(clock / 10 + i / 18)) / r), 10, i % 2 ? 120 : 60, damage);
        }
        break;
      case 9: ring(origin, 6, 8, 80, t * rad, 0.4 * Math.abs(Math.sin(t / 8)) / (1 + 2 * Math.sin(t / 30))); break;
      case 10:
        if (t === 1) mark(self, above(vec.add(target.pos, vec.scale(vec.normalize(aim), -2))));
        shots.fire(origin, aim, 20, 60, damage);
        for (const i of [0, 1]) {
          const v = vec.normalize(vec.of(Math.random() * 2 - 1, 0, Math.random() * 2 - 1));
          shots.fire(origin, above(v, i ? Math.random() * 5 : 0), 5 + i, 200 + 20 * i, damage);
        }
        break;
      case 11:
        for (const at of [origin, other]) ring(at, 24, 10, 100, 3 * t * rad, a => Math.abs(Math.sin(a * 3)) / 10);
        break;
      case 12:
        if (t % 10 === 0) {
          const point = vec.add(target.pos, vec.scale(target.player.velocity, 40));
          mark(self, above(point));
          shots.fire(other, vec.subtract(point, other), vec.distance(point, other) / 2, 80, damage);
          if (t % 30 === 0) ring(origin, 36, 15, 80, 0);
        }
        break;
      case 13:
        ring(origin, 18, 10, 100, 6 * t * rad, 0.02);
        ring(other, 4, 15, 100, 10 * t * rad, () => -2 * Math.random());
        break;
      case 14:
        if (t % 20 < 10) ring(origin, 24, 10, 64, 3 * t * rad, a => Math.abs(Math.sin(a * 3)) / 10);
        else ring(other, 20, 15, 50, 3 * t * rad, a => Math.abs(Math.sin(a * 3)) / 20);
        if (t % 60 === 0) { ring(origin, 36, 10, 64, 0); ring(other, 36, 15, 50, 0); }
        break;
      case 15:
        for (const node of nodes) {
          if (t > 60) ring(node, 4, 4, 60, 6 * t * rad);
          else if (t % 4 === 0) {
            shots.fire(origin, vec.subtract(node, plane), 30, 40, damage, "magic");
            shots.fire(node, vec.subtract(plane, node), 30, 40, damage, "magic");
          }
        }
        break;
      case 16: case 17: {
        const cross = pattern === 16;
        if (t > (cross ? 30 : 40)) ring(origin, 4, 20, 60, (cross ? 10 : 30) * t * rad, 0, "magic");
        else if (t % (cross ? 4 : 2) === 0) nodes.forEach((node, i) => {
          const horizontal = i % 2 === 1;
          if (!cross && horizontal !== (t <= 30)) return;
          const axis = horizontal ? vec.of(plane.x - node.x, 0, 0) : vec.of(0, 0, plane.z - node.z);
          shots.fire(node, cross ? axis : vec.subtract(target.pos, node), 30, cross ? 40 : 60, damage, "magic");
        });
        break;
      }
    }
    return false;
  };
}
