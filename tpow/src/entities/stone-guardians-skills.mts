import type { ActionActor } from "@dec-development/rimeweave/entity";
import { entityRef } from "@dec-development/rimeweave/resource";
import { events, vec, world, type Entity, type EntityResources, type Vector3 } from "@dec-development/rimeweave/runtime";
import { vanillaEntities } from "@dec-development/rimeweave/vanilla";
import { cannonShot, heavyShot, magma, shard } from "./stone-guardians-projectiles.mts";

type Caster = Entity & { waitTicks(ticks: number): Promise<void> };
const cannon = entityRef("cannon_ancient_stone");

function nearby(self: Entity, location: Vector3, radius: number) {
  return self.dimension.getEntities({ location, radius, exclude: [self], predicate: e =>
    e.isAlive && e.health !== undefined && e.typeId !== self.typeId && !world.matchesType(e, cannon) });
}

function shockwave(self: Entity, center: Vector3, radius: number, damage: number, force: number, cause: "magic" | "melee" = "melee") {
  for (const target of nearby(self, center, radius)) {
    const { x, z } = vec.subtract(target.position, center);
    const scale = force / (Math.hypot(x, z) || 1);
    target.damage(damage, { source: self, cause });
    if (target.isAlive) target.applyImpulse(vec.of(x * scale, 0.4, z * scale));
  }
}

export function guardImpact(self: Entity) {
  const center = self.position;
  self.run(async actor => {
    await actor.waitTicks(10);
    // A secondary melee hit would schedule another blast through on.hit.
    shockwave(actor, center, 10, 40, 2, "magic");
  }, { channel: "impact" });
}

export function guardCombat(self: ActionActor, scope: EntityResources) {
  let close = false, cooldown = 0;
  scope.interval(() => {
    if (cooldown > 0) cooldown--;
    const target = self.attackTarget;
    if (!target?.isAlive || self.state === "cast") return;
    const distance = vec.distance(self.position, target.position);
    if (distance > 64) return;
    const inside = close ? distance < 11 : distance <= 10;
    if (inside === close && self.state !== "idle") return;
    close = inside;
    if (!cooldown && Math.random() < (close ? 1 / 2 : 1 / 3)) {
      cooldown = 300;
      self.actions.start("cast", { interrupt: true });
    } else {
      self.actions.start(close ? "melee" : Math.random() < 0.5 ? "range" : "barrage", { interrupt: true });
    }
  }, 1);
}

// The original small stones have 35 degrees of spread. One tick is the shortest firing interval.
export async function stoneBarrage(self: Caster) {
  const spread = Math.tan(35 * Math.PI / 180);
  let remaining = 140;
  while (remaining > 0) {
    const pause = 20 + Math.floor(Math.random() * 11);
    if (pause >= remaining) return;
    await self.waitTicks(pause);
    remaining -= pause;
    for (let i = 0; i < 60 && remaining > 0; i++, remaining--) {
      const target = self.attackTarget;
      if (!target?.isAlive || vec.distance(self.position, target.position) > 64) return;
      const origin = vec.add(self.position, vec.of(0, 2.5, 0));
      const aim = vec.normalize(vec.subtract(target.eyePosition, origin));
      const side = vec.normalize(vec.of(aim.z, 0, -aim.x));
      const up = vec.of(aim.y * side.z, aim.z * side.x - aim.x * side.z, -aim.y * side.x);
      const angle = Math.random() * 2 * Math.PI, radius = Math.sqrt(Math.random()) * spread;
      const offset = vec.add(vec.scale(side, Math.cos(angle) * radius), vec.scale(up, Math.sin(angle) * radius));
      const direction = vec.normalize(vec.add(aim, offset));
      const shot = self.dimension.spawnEntity(shard, vec.add(origin, direction), self);
      shot.velocity = vec.scale(direction, 0.7);
      await self.waitTicks(1);
    }
  }
}

export async function fangCast(self: Caster) {
  const base = self.position, dimension = self.dimension;
  let victims: Set<Entity> | undefined;
  function fang(x: number, z: number) {
    const point = vec.add(base, vec.of(x, 0, z));
    if (!victims) {
      try {
        dimension.spawnEntity(vanillaEntities.evoker_fangs, point, self);
        return;
      } catch {
        // Some hosts do not resolve the SDK's evoker_fangs identifier. Keep the cast and its landing alive.
        victims = new Set(nearby(self, base, 31));
      }
    }
    for (const victim of victims) {
      if (!victim.isAlive || vec.distance(point, victim.position) > 0.8) continue;
      victims.delete(victim);
      victim.damage(6, { source: self, cause: "magic" });
    }
  }
  self.addEffect("minecraft:levitation", { duration: 40, amplifier: 4, showParticles: false });
  for (let i = 0; i < 8; i++) {
    await self.waitTicks(2);
    const angle = i * Math.PI / 4;
    fang(2 * Math.cos(angle), 2 * Math.sin(angle));
  }
  await self.waitTicks(1);
  for (let i = 0; i < 18; i++) {
    const angle = i * Math.PI / 9;
    fang(4 * Math.cos(angle), 4 * Math.sin(angle));
  }
  for (let line = 0; line < 2; line++) {
    await self.waitTicks(1);
    const target = self.attackTarget;
    if (!target?.isAlive) return;
    const { x, z } = vec.subtract(target.position, base);
    const angle = Math.atan2(z, x);
    for (let i = 1; i <= 48; i++) {
      const range = i * 30 / 48;
      fang(Math.cos(angle) * range, Math.sin(angle) * range);
    }
  }
  await self.waitTicks(21);
  const target = self.attackTarget;
  if (!target?.isAlive) return;
  self.teleport({ ...vec.add(target.position, vec.of(0, 6, 0)), dimension: self.dimension.id });
  await self.waitTicks(20);
  const center = self.position;
  for (const victim of nearby(self, center, 6)) {
    if (vec.distance(center, victim.position) >= 2)
      victim.addEffect("minecraft:levitation", { duration: 40, amplifier: 15, showParticles: false });
  }
}

export async function awaken(self: Caster) {
  await self.waitTicks(60);
  shockwave(self, self.position, 16, 140, 5);
}

export async function roar(self: Caster) {
  await self.waitTicks(40);
  shockwave(self, self.position, 6, 80, 12);
}

// Fixed offsets from the three original lightning and magma functions, rounded to 0.001 blocks.
const lightning = [
  [-16.732, 0.568, -15.989], [-28.262, -0.033, 1.502], [-29.891, -1.233, -31.077],
  [19.726, 1.609, -18.319], [16.602, 0.985, -21.768], [3.365, 0.479, -21.415],
  [-30.188, -1.53, -2.742], [26.798, 0.527, 21.046], [29.534, 0.438, -9.62],
];
const magmaRain = [
  [-4.008, 5.548, -18.793], [11.453, 10.763, -20.931], [27.07, 10.787, -28.049],
  [-28.58, 9.486, -18.579], [-31.146, 13.523, 30.138], [20.698, 3.691, 21.419],
  [26.349, 14.576, 17.296], [25.742, 14.912, 22.354], [27.103, 11.405, 12.985],
];
const secondRain = [
  [26.472, 19.773, -3.303], [-30.38, 3.49, -8.147], [10.887, 23.774, -7.533],
  [12.362, 9.943, -27.979], [30.479, 21.868, 26.816], [-11.316, 16.278, -12.938],
  [-0.923, 9.446, -22.119], [-25.266, 16.874, -29.463], [-18.819, 4.612, 22.393],
];

function lightningStorm(self: Entity, rain: number[][]) {
  const base = self.position;
  for (const [x, y, z] of lightning)
    self.dimension.spawnEntity(vanillaEntities.lightning_bolt, vec.add(base, vec.of(x, y, z)), self);
  for (const [x, y, z] of rain)
    self.dimension.spawnEntity(magma, vec.add(base, vec.of(x, y, z)), self).velocity = vec.of(0, -0.04, 0);
}

export function storm(self: Entity) {
  lightningStorm(self, magmaRain);
}

export function secondStorm(self: Entity) {
  lightningStorm(self, secondRain);
  for (const item of self.dimension.getEntities({ typeId: vanillaEntities.item, location: self.position, radius: 32 }))
    self.dimension.spawnEntity(vanillaEntities.lightning_bolt, item.position, self);
}

function placeCannon(self: Entity, position: Vector3, yaw?: number) {
  const gun = self.dimension.spawnEntity(cannon, position, self);
  gun.data.set("dec_boss_owner", self.id);
  if (yaw === undefined) gun.setState("free");
  else gun.rotation = { yaw: (yaw + 360) % 360, pitch: 0 };
}

export function cannonLife(self: Entity, scope: EntityResources) {
  const owner = self.data.get<string>("dec_boss_owner");
  let age = 0;
  scope.interval(() => {
    age += 10;
    if (age >= (self.state === "free" ? 200 : 100) || (owner && !world.getEntity(owner)?.isAlive)) self.remove();
  }, 10);
  // Fixed guns warm up for 3.5 s, then fire after the original 0.9–1.2 s spawn delay.
  const fire = scope.interval(() => {
    fire();
    if (self.state === "free" || (owner && !world.getEntity(owner)?.isAlive)) return;
    const direction = self.viewDirection;
    const muzzle = vec.add(self.position, vec.add(vec.of(0, 1, 0), direction));
    self.dimension.spawnEntity(cannonShot, muzzle, self).velocity = vec.scale(direction, 3);
  }, 88 + Math.floor(Math.random() * 7));
}

const cross = [[0, 5], [5, 0], [-5, 0], [0, -5]];
export async function summonCannons(self: Caster) {
  for (let i = 0; i < 8; i++) {
    await self.waitTicks(i < 5 ? 20 : 5);
    const target = self.attackTarget;
    if (!target?.isAlive || vec.distance(self.position, target.position) > 64) continue;
    const [x, z] = cross[i % 4];
    placeCannon(self, vec.add(target.position, vec.of(x, 0, z)), Math.atan2(x, -z) * 180 / Math.PI);
  }
}

// cannon_ancient_stone_a … e use Minecraft yaw (0 faces +Z, -90 faces +X).
function cannonFormation(self: Entity, center: Vector3, pattern: number) {
  const gun = (x: number, z: number, yaw: number) => placeCannon(self, vec.add(center, vec.of(x, 0, z)), yaw);
  if (pattern === 0) {
    for (let yaw = 20; yaw <= 360; yaw += 20) gun(0, 0, yaw);
  } else if (pattern === 3) {
    for (const r of [6, 2, 4, 8]) {
      gun(r, r, 90);
      gun(-r, r, 180);
      gun(-r, -r, -90);
      gun(r, -r, 0);
    }
    for (let yaw = 45; yaw < 360; yaw += 90) gun(0, 0, yaw);
  } else {
    for (let d = -32; d <= 32; d += 4) {
      if (pattern === 1) {
        gun(-32, d, -90);
        gun(d, -32, 0);
      } else if (pattern === 2) gun(-32, d, -45);
      else gun(-32, d, Math.atan2(-32, -d) * 180 / Math.PI);
    }
    if (pattern === 2) gun(32, -32, 45);
  }
}

export function stoneCombat(self: ActionActor, scope: EntityResources, second: boolean) {
  const before = events.entity.hurt.before;
  if (before.supported) scope.own(before.subscribe(event => {
    const source = event.source;
    if (event.entity.id !== self.id || !source) return;
    if (source.typeId === self.typeId || [cannon, cannonShot, magma, heavyShot].some(type => world.matchesType(source, type)))
      event.cancel();
  }));
  if (second && !self.data.get("stone_awakened")) {
    self.data.set("stone_awakened", true);
    self.actions.start("awaken", { interrupt: true });
  }
  let age = 0;
  scope.interval(() => {
    age++;
    const target = self.attackTarget;
    if (!target?.isAlive || vec.distance(self.position, target.position) > 128) return;
    if (age % 100 === 0) placeCannon(self, vec.add(self.position, vec.of(0, 4, 0)));
    if (second && age % 300 === 20) {
      // The five formations are centered on the nearest player, even if a mob has aggro.
      const center = self.position;
      const player = world.getPlayers().filter(p => p.isAlive && p.dimension.id === self.dimension.id &&
        p.gameMode !== "spectator" && p.gameMode !== "creative" && vec.distance(center, p.position) <= 128)
        .sort((a, b) => vec.distance(center, a.position) - vec.distance(center, b.position))[0];
      if (player) cannonFormation(self, player.position, Math.floor(Math.random() * 4.9));
    }
    if (age < 20 || self.state !== "idle") return;
    for (const victim of nearby(self, self.position, 4))
      victim.addEffect("minecraft:weakness", { duration: 100, amplifier: 5, showParticles: false });
    const roll = Math.random() * 3;
    self.actions.start(roll < 1 ? "charge" : roll < 2 ? "charge_big" : second ? "roar" : "summon");
  }, 1);
}
