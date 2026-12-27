import type { ActionActor } from "@dec-development/rimeweave/entity";
import { defineParticle } from "@dec-development/rimeweave/particles";
import { entityRef } from "@dec-development/rimeweave/resource";
import { events, vec, world, type Entity, type EntityRef, type EntityResources, type Vector3 } from "@dec-development/rimeweave/runtime";
import { vanillaEntities, vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { cannonShot, heavyShot, magma, shard } from "./stone-guardians-projectiles.mts";

type Caster = Entity & { waitTicks(ticks: number): Promise<void> };
const cannon = entityRef("cannon_ancient_stone");
const headless = entityRef("headless_guard");
const magic = [headless, entityRef("magic_puppet")];
const ancient = [entityRef("ancient_stone"), entityRef("ancient_stone_1"), cannon];

function nearestPlayer(self: Entity) {
  const center = self.position, dimension = self.dimension.id;
  return world.getPlayers().filter(p => p.isAlive && p.dimension.id === dimension)
    .sort((a, b) => vec.distance(center, a.position) - vec.distance(center, b.position))[0];
}

function living(self: Entity, radius: number, location = self.position) {
  return self.dimension.getEntities({ location, radius, predicate: e => e.isAlive && e.health !== undefined });
}

function shockwave(self: Entity, radius: number, damage: number, force: number, immune: readonly EntityRef[] = ancient) {
  const center = self.position;
  for (const target of living(self, radius)) {
    if (target.id === self.id || immune.some(type => world.matchesType(target, type))) continue;
    const { x, z } = vec.subtract(target.position, center);
    const scale = force / (Math.hypot(x, z) || 1);
    target.damage(damage, { source: self, cause: "melee" });
    if (target.isAlive) target.applyImpulse(vec.of(x * scale, 0.4, z * scale));
  }
}

export function guardImpact(self: Entity) {
  shockwave(self, 10, 40, 2, magic);
}

export function guardCombat(self: ActionActor, scope: EntityResources) {
  let close: boolean | undefined, cooldown = 0;
  scope.interval(() => {
    if (cooldown > 0) cooldown--;
    const target = self.attackTarget, state = self.state;
    if (!target?.isAlive || state === "cast" || state === "jump") return;
    const distance = vec.distance(self.position, target.position);
    if (distance > 64) return;
    const inside = distance <= 10 ? true : distance >= 11 ? false : close;
    if (inside === undefined && state !== "attack") return;
    // attack_jump and attackb both dispatch attack. Only a sensor crossing changes the pool mid-action.
    if (inside !== close || state === "idle" || state === "attack") {
      close = inside;
      const melee = state === "attack" || inside;
      const roll = Math.floor(Math.random() * (melee ? 2 : 3));
      if (roll) {
        self.actions.start(melee ? "melee" : roll === 1 ? "range" : "barrage", { interrupt: true });
        return;
      }
      // The 15-second cooldown belongs to the summon goal, not to the randomize event.
      if (cooldown) self.actions.start("prepare_cast", { interrupt: true });
    } else if (state !== "prepare_cast") return;
    if (!cooldown && self.actions.start("cast", { interrupt: true })) cooldown = 300;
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
      const shot = self.dimension.spawnEntity(shard, origin, self);
      shot.velocity = vec.scale(direction, 0.7);
      await self.waitTicks(1);
    }
  }
}

// Bedrock and Java register the same native fang under different identifiers.
let bedrockFangs: boolean | undefined;
export async function fangCast(self: Caster) {
  const base = self.position, dimension = self.dimension;
  function fang(x: number, z: number) {
    const point = vec.add(base, vec.of(x, 0, z));
    if (!bedrockFangs) {
      try {
        dimension.spawnEntity(vanillaEntities.evoker_fangs, point, self);
        bedrockFangs = false;
        return;
      } catch (error) {
        if (bedrockFangs === false) throw error;
      }
    }
    world.spawnEntity("minecraft:evocation_fang", { ...point, dimension: dimension.id });
    bedrockFangs = true;
  }
  self.addEffect("minecraft:levitation", { duration: 40, amplifier: 4, showParticles: false });
  for (let i = 0; i < 8; i++) {
    await self.waitTicks(i === 0 ? 1 : 2);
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
    const { x, z } = target?.isAlive ? vec.subtract(target.position, base) : self.viewDirection;
    const angle = Math.atan2(z, x);
    for (let i = 1; i <= 48; i++) {
      const range = i * 30 / 48;
      fang(Math.cos(angle) * range, Math.sin(angle) * range);
    }
  }
}

const vaultRing = defineParticle("wb:headless_guard_vault", { radius: 6, speed: 0, life: 1.3 }, {
  texture: "textures/particle/white_star", material: "additive",
  emitter: {
    rate: { kind: "instant", count: 64 },
    shape: { kind: "disc", surface: true, radius: ({ vars }) => vars.radius, direction: "inwards" },
  },
  particle: {
    lifetime: ({ vars }) => vars.life, speed: ({ vars }) => vars.speed,
    appearance: { size: [0.21, 0.28], color: [1, ({ vars }) => 0.26 + vars.speed * 0.12, 0.06, 1] },
  },
});

const down = vec.of(0, -1, 0);
function fitsGuard(self: Entity, point: Vector3) {
  if (self.findFreePosition) return !!self.findFreePosition(point, point, point);
  // Check the four corners of the 0.9 x 2.9 body where the native box query is unavailable.
  for (const x of [-0.44, 0.44]) for (const z of [-0.44, 0.44]) {
    const top = vec.add(point, vec.of(x, 2.88, z));
    if (self.dimension.raycastBlock(top, down, 2.86)) return false;
  }
  return true;
}

export async function guardVault(self: Caster) {
  const player = nearestPlayer(self);
  if (!player) return;
  const dimension = self.dimension, origin = self.position, aim = player.position;
  const { x, z } = vec.subtract(aim, origin);
  const distance = Math.hypot(x, z), angle = Math.atan2(z, x);
  // Land three blocks short, or pass a close target. The original inner two blocks are safe.
  const travel = Math.min(24, distance < 6 ? distance + 3 : distance - 3);
  const probe = vec.of(origin.x + Math.cos(angle) * travel, aim.y + 1.5, origin.z + Math.sin(angle) * travel);
  const landing = dimension.raycastBlock(probe, down, 8)?.position;
  if (!landing || Math.abs(landing.y - origin.y) > 16 || !fitsGuard(self, landing)) return;
  self.velocity = vec.of(0, 0, 0);
  self.lookAt({ ...landing, y: self.eyePosition.y });
  const marker = { ...landing, y: landing.y + 0.16, dimension: dimension.id };
  for (const radius of [2, 6]) world.spawnParticle(vaultRing, marker, { radius });
  dimension.playSound(vanillaSounds["block.note_block.chime"], landing, { pitch: 0.7, volume: 1.5 });

  await self.waitTicks(10);
  if (self.dimension.id !== dimension.id) return;
  const start = self.position, delta = vec.subtract(landing, start);
  const flight = 16;
  // Try a lower arc under cave ceilings. Each velocity advances one physics tick with native collision.
  function arc(rise: number) {
    return Array.from({ length: flight }, (_, i) => {
      const t = (i + 1) / flight;
      return vec.add(start, vec.of(delta.x * t, delta.y * t + 4 * rise * t * (1 - t), delta.z * t));
    });
  }
  const minimum = Math.abs(delta.y) / 4 + 0.8;
  let path = arc(minimum + 2.4);
  if (!path.every(point => fitsGuard(self, point))) {
    path = arc(minimum);
    if (!path.every(point => fitsGuard(self, point))) return;
  }
  world.spawnParticle(vaultRing, marker, { life: flight / 20, speed: 5 });
  let previous = start;
  for (const point of path) {
    if (self.dimension.id !== dimension.id) return;
    const position = self.position;
    const step = vec.subtract(point, position), speed = vec.length(step);
    // Stop on collision or displacement instead of catching up through a wall.
    if (vec.distance(position, previous) > 0.75 || !fitsGuard(self, point) ||
        (speed > 0 && dimension.raycastBlock(vec.add(position, vec.of(0, 1.45, 0)), step, speed))) {
      self.velocity = vec.of(0, 0, 0);
      return;
    }
    self.velocity = step;
    previous = point;
    await self.waitTicks(1);
  }

  // Tick 26 is the only impact. Missing support or being knocked off course cancels it.
  if (self.dimension.id !== dimension.id) return;
  self.velocity = vec.of(0, 0, 0);
  const floor = dimension.raycastBlock(vec.add(self.position, vec.of(0, 0.2, 0)), down, 0.5);
  if (!floor || vec.distance(floor.position, landing) > 0.75) return;
  dimension.playSound(vanillaSounds["block.anvil.land"], landing, { pitch: 0.65, volume: 1.5 });
  for (const victim of living(self, 6, landing)) {
    if (world.matchesType(victim, headless) || vec.distance(landing, victim.position) < 2) continue;
    victim.addEffect("minecraft:levitation", { duration: 40, amplifier: 15, showParticles: false });
  }
}

export async function awaken(self: Caster) {
  await self.waitTicks(60);
  shockwave(self, 16, 140, 5);
}

export async function roar(self: Caster) {
  await self.waitTicks(40);
  shockwave(self, 6, 80, 12);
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

function lightningStorm(self: Entity, rain: number[][], strikeItems: boolean) {
  const base = self.position;
  for (const [x, y, z] of lightning)
    self.dimension.spawnEntity(vanillaEntities.lightning_bolt, vec.add(base, vec.of(x, y, z)), self);
  if (strikeItems) {
    for (const item of self.dimension.getEntities({ typeId: vanillaEntities.item }))
      self.dimension.spawnEntity(vanillaEntities.lightning_bolt, item.position, self);
  }
  for (const [x, y, z] of rain)
    self.dimension.spawnEntity(magma, vec.add(base, vec.of(x, y, z)), self).velocity = vec.of(0, -0.04, 0);
}

export function storm(self: Entity) {
  lightningStorm(self, magmaRain, false);
}

export function secondStorm(self: Entity) {
  lightningStorm(self, secondRain, true);
}

// The base controller clears ball_ancient_stonea on re-entering default, leaving the guns alive.
export function clearCannonShots(self: Entity) {
  for (const shot of self.dimension.getEntities({ typeId: cannonShot })) shot.remove();
}

function placeCannon(self: Entity, position: Vector3, yaw?: number) {
  const gun = self.dimension.spawnEntity(cannon, position);
  if (yaw === undefined) gun.setState("free");
  else gun.rotation = { yaw: (yaw + 360) % 360, pitch: 0 };
}

export function cannonLife(self: Entity, scope: EntityResources) {
  let age = 0;
  scope.interval(() => {
    age += 100;
    if (age >= (self.state === "free" ? 200 : 100)) self.remove();
  }, 100);
  // Fixed guns warm up for 3.5 s, then fire after the original 0.9–1.2 s spawn delay.
  const fire = scope.interval(() => {
    fire();
    if (self.state === "free") return;
    const muzzle = vec.add(self.position, vec.of(0, 1, 0));
    self.dimension.spawnEntity(cannonShot, muzzle, self).velocity = vec.scale(self.viewDirection, 3);
  }, 88 + Math.floor(Math.random() * 7));
}

// animation.ancient_stone.wb loops from spawn. Variant 1 (gja) gates just these eight cues.
const crossTicks = [20, 40, 60, 80, 100, 105, 110, 115];
const cross = [[0, 5], [5, 0], [-5, 0], [0, -5]];
const excluded = [...ancient, cannonShot, magma, heavyShot,
  vanillaEntities.item, vanillaEntities.fireball, vanillaEntities.small_fireball, vanillaEntities.arrow] as const;
function summonCannon(self: Entity, age: number) {
  const i = crossTicks.indexOf(age % 240);
  if (i < 0) return;
  const location = self.position;
  const target = self.dimension.getEntities({ location, radius: 64, predicate: e =>
    !excluded.some(type => world.matchesType(e, type)) })
    .sort((a, b) => vec.distance(location, a.position) - vec.distance(location, b.position))[0];
  if (!target) return;
  const [x, z] = cross[i % 4];
  placeCannon(self, vec.add(target.position, vec.of(x, 0, z)), Math.atan2(x, -z) * 180 / Math.PI);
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
    if (event.entity.id === self.id && ancient.some(type => world.matchesType(event.source, type))) event.cancel();
  }));
  clearCannonShots(self);
  if (second && !self.data.get("stone_awakened")) {
    self.data.set("stone_awakened", true);
    self.actions.start("awaken", { interrupt: true });
  }
  let age = 0, pattern = 0;
  function prepareFormation() {
    pattern = Math.floor(Math.random() * 4.9);
    self.addTag("cannon");
  }
  if (second) prepareFormation();
  scope.interval(() => {
    if (!self.isAlive) return;
    age++;
    // spawn_entity and both controller clocks run independently of the AI attack target.
    if (age % 100 === 0) placeCannon(self, self.position);
    if (second && age % 300 === 0) prepareFormation();
    if (second && age % 300 === 20) {
      const player = nearestPlayer(self);
      if (player) cannonFormation(self, player.position, pattern);
      self.removeTag("cannon");
    }
    let action = self.state;
    if (age >= 20 && action === "idle") {
      for (const victim of living(self, 4))
        victim.addEffect("minecraft:weakness", { duration: 100, amplifier: 5, showParticles: false });
      const roll = Math.floor(Math.random() * 3);
      action = (second ? ["charge", "charge_big", "roar"] : ["charge", "summon", "charge_big"])[roll];
      self.actions.start(action);
    }
    if (!second && action === "summon") summonCannon(self, age);
  }, 1);
}
