import { defineEntity } from "@dec-development/rimeweave/entity";
import { events, vec, world, type Entity, type EntityResources, type EntityType, type Vector3 } from "@dec-development/rimeweave/runtime";
import { everlastingWinterExplodeParticle, starSpurtParticle } from "../particles/bursts.mts";
import { illagerSwordParticle } from "../particles/slashes.mts";
import { GuardShots, above, barrage, direction, laser, mark, pick, rad, swordMark, type Target } from "./guard-god-projectiles.mts";

// The last blade in a row is destructible. The preceding warning blades are particles.
const bigSword = defineEntity({
  id: "guard_god_big_sword",
  health: 30,
  size: { width: 1, height: 2 },
  knockbackResistance: 1,
  spawnable: false,
  appearance: { model: "geometry" },
  client: { geometry: "geometry.sword", texture: "textures/entity/ghost_diamond_sword" },
  behaviors: [],
  fuse: { ticks: 200, explosion: { power: 0, fire: false, breaksBlocks: false } },
});

export function arenaCenter(tags: readonly string[], fallback: Vector3) {
  const coords = tags.find(tag => tag.startsWith("guard_center="))?.slice(13).split(",").map(Number);
  return coords?.length === 3 && coords.every(Number.isFinite) ? vec.of(coords[0], coords[1], coords[2]) : fallback;
}

function horizontal(from: Vector3, to: Vector3) {
  return Math.atan2(to.z - from.z, to.x - from.x);
}
function move(actor: Entity, point: Vector3) {
  actor.teleport({ ...point, dimension: actor.dimension.id });
}
function ease(from: Vector3, to: Vector3, fraction: number) {
  return vec.add(from, vec.scale(vec.subtract(to, from), 1 - (1 - fraction) ** 2));
}
function restore(actor: Entity, amount: number) {
  if (amount <= 0 || !actor.isAlive) return;
  const health = actor.health;
  if (health && health > 0) actor.health = Math.min(actor.maxHealth ?? 1000, health + amount);
}
export function blast(actor: Entity) {
  world.spawnParticle(everlastingWinterExplodeParticle, { ...above(actor.position), dimension: actor.dimension.id });
  actor.explode({ power: 10, breaksBlocks: false, fire: false });
}
function* wait(ticks: number) { for (let i = 0; i < ticks; i++) yield; }

type Cast = Generator<void, void>;

export function fight(self: Entity, scope: EntityResources, stage: 1 | 2 | 3, shadowType?: EntityType) {
  if (!self.isAlive) return;
  const id = self.id, dimension = self.dimension;
  const center = arenaCenter(self.tags, self.position);
  self.addTag(`guard_center=${center.x},${center.y},${center.z}`);
  const shots = new GuardShots(self);
  const summons = new Set<string>();
  scope.own(() => {
    for (const childId of summons) world.getEntity(childId)?.remove();
  });
  const firstLoad = !self.data.get("guard_started");
  const intro = stage === 1 && firstLoad;
  let tick = 0, layers = 0, stored = 0, lost = 0;
  let targets: Target[] = [];
  let shadow: Entity | undefined;
  let windowTarget: string | undefined, windowEnd = 0;
  let volley: ReturnType<typeof barrage> | undefined, warning: ReturnType<typeof barrage> | undefined;
  const parallel: Cast[] = [];
  function near(actor: Entity) {
    const p = actor.position;
    return targets.reduce((a, b) => vec.distance(a.pos, p) <= vec.distance(b.pos, p) ? a : b);
  }
  function floor(point: Vector3) {
    return vec.of(Math.max(center.x - 31, Math.min(center.x + 31, point.x)), center.y,
      Math.max(center.z - 31, Math.min(center.z + 31, point.z)));
  }
  function charge(amount: number) {
    layers = Math.min(20, layers + 1);
    stored += amount;
  }
  const counter = () => layers ? stored / layers : 0;
  const power = () => (30 + counter()) * (1 + layers / 10);
  function consume() {
    const bonus = counter();
    if (layers) { layers--; stored = layers ? stored - bonus : 0; }
    return 20 + bonus;
  }

  // The zero form used a completely protected seven-second entrance. Keep first's real health.
  const before = events.entity.hurt.before;
  if (intro && before.supported) scope.own(before.subscribe(event => {
    if (event.entity.id === id && tick < 140) event.cancel();
  }));
  else if (intro) self.addEffect("minecraft:resistance", { duration: 140, amplifier: 4, showParticles: false });

  if (shadowType && !self.data.get("guard_shadow_dead")) {
    const previous = self.tags.find(tag => tag.startsWith("guard_shadow="));
    const existing = previous && world.getEntity(previous.slice(13));
    if (existing && existing.isAlive && world.matchesType(existing, shadowType)) shadow = existing;
    else {
      if (previous) self.removeTag(previous);
      shadow = dimension.spawnEntity(shadowType, center, self);
      self.addTag("guard_shadow=" + shadow.id);
    }
    summons.add(shadow.id);
  }
  const after = events.entity.hurt.after;
  if (after.supported) scope.own(after.subscribe(({ entity, amount, source, cause }) => {
    if (amount <= 0 || (entity.id !== id && entity.id !== shadow?.id && source?.id !== id)) return;
    const owner = world.getEntity(id);
    if (!owner?.isAlive || !(owner.health ?? 0)) return;
    if (entity.id === shadow?.id && shadow && cause !== "selfDestruct") {
      if (source?.id === id) return;
      const child = world.getEntity(shadow.id);
      const ranged = ["projectile", "arrow", "trident", "thrown", "fireball"].includes(cause);
      owner.damage(amount * (ranged ? 0.2 : 1), { source: child, cause: "magic" });
    } else if (entity.id === id) {
      const linked = !!shadow && source?.id === shadow.id;
      const refund = linked ? 0 : amount * layers / 20;
      restore(owner, refund);
      lost += amount - refund;
      charge(stage === 2 ? amount + refund : amount);
      if (windowTarget && tick <= windowEnd && source?.id === windowTarget) {
        const attacker = world.getPlayer(windowTarget);
        if (attacker && vec.distance(attacker.position, owner.position) < 5) {
          for (let i = 0; i < 5; i++) consume();
          windowTarget = undefined;
          world.spawnParticle(starSpurtParticle, { ...above(owner.position), dimension: dimension.id });
        }
      }
    } else if (source?.id === id && amount <= 100000 && targets.some(p => p.player.id === entity.id)) {
      restore(owner, amount);
    }
  }));

  const air = new Map<string, number[]>();
  function checkFlight() {
    if (tick % 20 === 0) {
      for (const { player, pos } of targets) {
        const samples = air.get(player.id) ?? [];
        let count = 0;
        for (let i = 1; i <= 4; i++) if (dimension.getBlock(above(pos, -i))?.typeId === "minecraft:air") count++;
        samples.push(count);
        if (samples.length > 15) samples.shift();
        air.set(player.id, samples);
      }
    }
    const flyer = targets.find(p => (air.get(p.player.id)?.reduce((sum, n) => sum + n, 0) ?? 0) > 20);
    if (!flyer) return;
    if (stage === 1 && !warning) warning = barrage(self, shots, center, 0, 15, flyer.player.id);
    if (stage === 2) flyer.player.damage(10, { source: self, cause: "magic" });
  }

  let normal = 0;
  function first() {
    const target = near(self);
    self.lookAt(above(target.pos));
    if (tick % 20) return;
    if (vec.distance(target.pos, self.position) < 2) target.player.damage(50, { source: self, cause: "melee" });
    if (volley) return;
    const d = counter();
    const threshold = (d < 20 ? 3 : d <= 40 ? 2 : d <= 60 ? 1 : 0) + Math.floor(Math.random() * 2);
    const hard = normal >= threshold;
    normal = hard ? 0 : normal + 1;
    self.setState("cast");
    volley = barrage(self, shots, center, hard ? pick([4, 8, 12]) : pick([1, 2, 3, 5, 6, 7, 9, 10]), consume());
  }

  function arc(actor: Entity, angle: number, radius: number, width: number, vulnerable?: string) {
    const at = actor.position;
    let hit = false;
    world.spawnParticle(illagerSwordParticle, { ...at, dimension: dimension.id });
    for (const { player, pos } of targets) {
      if (Math.abs(pos.y - at.y) > 4 || vec.distance(pos, at) > radius ||
        Math.cos(horizontal(at, pos) - angle) < Math.cos(width * rad)) continue;
      hit = true;
      player.damage(actor === self ? (stage === 2 ? 20 : 30) + consume() : power(), { source: actor, cause: "melee" });
    }
    if (!hit && vulnerable) {
      windowTarget = vulnerable;
      windowEnd = tick + 40;
      mark(self, above(at, 2.2));
    }
  }
  function telegraph(actor: Entity, angle: number, radius: number, width: number) {
    const p = above(actor.position, 0.25);
    for (let i = -4; i <= 4; i++) mark(actor, vec.add(p, vec.scale(direction(angle + width * i / 4 * rad), radius)), 0.32);
  }
  function chargeHit(actor: Entity, at: Vector3) {
    for (const { player, pos } of targets) if (vec.distance(pos, at) <= 2)
      player.damage(stage === 2 && actor === self ? 30 : power(), { source: actor, cause: "melee" });
  }
  function* sprint(actor: Entity, point: Vector3) {
    const start = actor.position;
    const end = floor(vec.add(point, vec.scale(direction(horizontal(start, point)), 7)));
    actor.setState("rush");
    actor.lookAt(above(end));
    for (let i = 1; i <= 10; i++) mark(actor, above(ease(start, end, i / 10), 0.35), 0.4);
    yield* wait(21);
    for (let i = 1; i <= 14; i++) {
      const p = ease(start, end, i / 14);
      move(actor, p);
      chargeHit(actor, p);
      yield;
    }
  }
  function* heavy() {
    const start = self.position, peak = above(start, 6);
    self.setState("heavy");
    self.lookAt(near(self).pos);
    swordMark(self, above(start, 2), 1.5, 26);
    yield* wait(26);
    for (let i = 1; i <= 22; i++) { move(self, ease(start, peak, i / 22)); yield; }
    const target = near(self), angle = horizontal(start, target.pos);
    const land = floor(vec.add(target.pos, vec.scale(direction(angle), -2)));
    mark(self, above(land), 1.7);
    for (let i = 1; i <= 13; i++) {
      const p = ease(peak, land, i / 13);
      move(self, p);
      self.lookAt(above(target.pos));
      chargeHit(self, p);
      yield;
    }
    arc(self, angle, stage === 2 ? 6 : 8, stage === 2 ? 90 : 80);
    const r = stage === 2 ? 8 : 10, width = stage === 2 ? 120 : 90;
    telegraph(self, angle, r, width);
    yield* wait(22);
    arc(self, angle, r, width, stage === 3 ? target.player.id : undefined);
    yield* wait(5);
    move(self, floor(vec.add(land, vec.scale(direction(angle), 1.3))));
    yield* wait(6);
  }

  function fan(angle: number, spread: number, speed: number) {
    for (const offset of [-spread, 0, spread])
      shots.sword(self, vec.scale(direction(angle + offset * rad), speed), () => 25 + consume(), 16);
  }
  function* slash(actor: Entity) {
    const target = near(actor), start = actor.position, angle = horizontal(start, target.pos);
    const radius = actor !== self ? 3 : stage === 2 ? 5 : 15, width = actor !== self ? 135 : 90;
    actor.lookAt(above(target.pos));
    actor.setState("slash");
    telegraph(actor, angle, radius, width);
    yield* wait(18);
    arc(actor, angle, radius, width, actor === self ? target.player.id : undefined);
    if (actor === self && stage === 2) fan(angle, 30, 0.6);
    else shots.sword(actor, direction(angle), () => actor === self ? 25 + power() : power() - 5);
    yield* wait(5);
    move(actor, floor(vec.add(start, vec.scale(direction(angle), 1.3))));
    yield* wait(6);
  }

  // Each swap cancels both current actions, but launched swords finish their flights.
  function* role(actor: Entity, melee: boolean): Cast {
    if (melee) {
      if (actor === self) yield* heavy();
      else for (let i = 0; i < 4; i++) { yield* sprint(actor, near(actor).pos); yield* wait(15); }
    } else if (actor === self) {
      const angle = horizontal(actor.position, pick(targets).pos);
      for (let i = -4; i <= 4; i++) {
        shots.sword(actor, vec.scale(direction(angle + 15 * i * rad), 0.9), () => 25 + consume(), 16);
        if (i >= 0) yield* wait(5);
      }
    } else {
      yield* wait(4);
      const target = near(actor), velocity = target.player.velocity;
      for (const time of [20, 40, 60]) {
        const aim = vec.subtract(vec.add(target.pos, vec.scale(velocity, time)), actor.position);
        shots.sword(actor, vec.of(aim.x / time, 0, aim.z / time), () => power() - 5);
      }
    }
    while (true) {
      const target = near(actor), start = actor.position;
      actor.lookAt(above(target.pos));
      if (vec.distance(target.pos, start) >= (melee ? 3 : 32)) {
        const step = vec.scale(direction(horizontal(start, target.pos)), 0.41);
        actor.velocity = { ...step, y: actor.velocity.y };
        yield;
      } else if (melee) yield* slash(actor);
      else {
        actor.setState("cast");
        mark(actor, above(actor.position, 2));
        yield* wait(20);
        const angle = horizontal(actor.position, near(actor).pos);
        if (actor === self) fan(angle, 40, 0.9);
        else shots.sword(actor, vec.scale(direction(angle), 0.9), () => power() - 5);
        yield* wait(20);
      }
    }
  }

  function* rotatingLaser() {
    move(self, center);
    self.velocity = vec.of(0, 0, 0);
    const angle = Math.floor(Math.random() * 120) * 3;
    const rays = (count: number, offset: number) => Array.from({ length: count }, (_, i) => (angle + offset + i * 360 / count) * rad);
    yield* wait(40);
    self.setState("cast");
    for (let i = 0; i < 40; i += 4) { laser(self, targets, rays(5, 0), false); yield* wait(4); }
    layers = 20;
    let dash: Cast | undefined;
    for (let i = 0; i < 360; i++) {
      const part = i * 16 / 360;
      const count = part < 4 ? 5 : part < 8 ? 6 : part < 11 ? 4 : part < 14 ? 2 : 3;
      const warning = (part >= 4 && part < 5) || (part >= 8 && part < 9) || (part >= 11 && part < 12) || (part >= 14 && part < 15);
      laser(self, targets, rays(count, i + (count === 4 || count === 3 ? 45 : 0)), !warning);
      if (shadow) {
        if (i % 50 === 10) dash = sprint(shadow, near(shadow).pos);
        dash?.next();
      }
      yield;
    }
  }

  function* second(): Cast {
    let melee = false, swap = 60;
    let main: Cast | undefined, copy: Cast | undefined;
    while (true) {
      if (lost > 300) {
        lost = 0;
        main = copy = undefined;
        yield* rotatingLaser();
        swap = 60;
      }
      if (swap > 0 && swap <= 40 && swap % 5 === 0) {
        mark(self, above(self.position), 1.4);
        if (shadow) mark(shadow, above(shadow.position), 1.4);
      }
      if (swap-- === 0) {
        melee = !melee;
        if (shadow) {
          const here = self.position;
          move(self, floor(shadow.position));
          move(shadow, floor(here));
          copy = role(shadow, !melee);
        }
        main = role(self, melee);
        swap = 20 * (10 + Math.floor(Math.random() * 6));
      }
      main?.next();
      if (shadow) copy?.next();
      yield;
    }
  }

  function swordHit(point: Vector3, final: boolean) {
    for (const { player, pos } of targets) {
      if (vec.distance(point, pos) > 3) continue;
      player.damage(final ? 200 : power() + 50, { source: self, cause: final ? "magic" : "melee" });
      if (player.isAlive) player.addEffect("minecraft:slowness", { duration: 60, amplifier: 5 });
    }
  }
  function* swordRow(): Cast {
    const start = self.position, end = floor(near(self).pos);
    const step = direction(horizontal(start, end));
    const count = Math.max(36, Math.floor(vec.distance(start, end))) + 1;
    const point = (index: number) => vec.add(start, vec.scale(step, index + 1));
    for (let i = 0; i < count + 40; i++) {
      if (i < count) swordMark(self, above(point(i), 1.5), 1.5, 40);
      if (i >= 40) {
        const p = point(i - 40);
        mark(self, above(p), 1.5);
        swordHit(p, false);
      }
      yield;
    }
    const sword = dimension.spawnEntity(bigSword, end, self);
    summons.add(sword.id);
    swordHit(end, true);
    for (let i = 0; i < 10; i++) {
      yield* wait(20);
      if (!world.getEntity(sword.id)?.isAlive) break;
      charge(20);
      mark(self, above(end), 0.85);
    }
    world.getEntity(sword.id)?.remove();
    summons.delete(sword.id);
  }
  const randomPoint = () => vec.add(center, vec.of(Math.random() * 8 - 4, 0, Math.random() * 8 - 4));
  function* fixedLaser(width: 3 | 5) {
    const pos = randomPoint(), target = near(self).pos;
    move(self, pos);
    self.lookAt(above(target));
    const angle = horizontal(pos, target), rays: number[] = [];
    for (let i = -(width - 1) / 2; i <= (width - 1) / 2; i++) rays.push(angle + 30 * i * rad, angle + Math.PI + 30 * i * rad);
    yield* wait(40);
    self.setState("cast");
    for (let t = 0; t < 40; t += 4) { laser(self, targets, rays, false); yield* wait(4); }
    for (let t = 0; t < 40; t++) { laser(self, targets, rays, true); yield; }
  }
  function castBarrage() {
    self.setState("cast");
    volley = barrage(self, shots, center, pick([11, 12, 13, 14, 15, 16, 17]), consume());
  }
  function* third(): Cast {
    while (true) {
      const combo = Math.floor(Math.random() * 4);
      yield* sprint(self, randomPoint());
      if (combo === 1) {
        for (let i = 0; i < 2; i++) {
          yield* sprint(self, vec.add(near(self).pos, vec.of(Math.random() * 8 - 4, 0, Math.random() * 8 - 4)));
          parallel.push(swordRow());
        }
      } else {
        if (combo === 3) parallel.push(swordRow());
        yield* heavy();
      }
      if (combo <= 1) {
        yield* sprint(self, randomPoint());
        castBarrage();
        yield* fixedLaser(combo === 0 ? 3 : 5);
      } else {
        if (combo === 2) for (let i = 0; i < 2; i++) {
          castBarrage();
          while (volley) yield;
          parallel.push(swordRow());
        }
        for (let i = 0; i < 2; i++) {
          if (vec.distance(self.position, near(self).pos) < 6) yield* slash(self);
          else yield* heavy();
        }
      }
      yield* wait(20);
    }
  }

  const sequence = stage === 2 ? second() : stage === 3 ? third() : undefined;
  self.data.set("guard_started", true);
  scope.interval(() => {
    if (!self.isAlive || !(self.health ?? 0)) return;
    tick++;
    if (intro && tick <= 140) {
      if (tick % 5 === 0) mark(self, above(center, 1), 0.3 + tick / 70);
      return;
    }
    if (firstLoad && ((stage === 1 && tick === 160) || (stage === 3 && tick === 1))) blast(self);
    if (intro && tick <= 160) return;
    if (shadow) {
      if (!world.getEntity(shadow.id)?.isAlive) {
        summons.delete(shadow.id);
        shadow = undefined;
        self.data.set("guard_shadow_dead", true);
      } else if (vec.distance(shadow.position, floor(shadow.position)) > 4) move(shadow, center);
    }
    targets = [];
    for (const player of world.getPlayers()) {
      if (!player.isAlive || player.dimension.id !== dimension.id || player.gameMode === "creative" || player.gameMode === "spectator") continue;
      const pos = player.position;
      if (Math.abs(pos.x - center.x) <= 32 && Math.abs(pos.z - center.z) <= 32 && Math.abs(pos.y - center.y) <= 32)
        targets.push({ player, pos });
    }
    shots.tick(targets);
    if (!targets.length) return;
    if (stage !== 3 && tick % 5 === 0) checkFlight();
    if (sequence) sequence.next();
    else first();
    if (volley?.(targets)) volley = undefined;
    if (warning?.(targets)) warning = undefined;
    for (let i = parallel.length - 1; i >= 0; i--) if (parallel[i].next().done) parallel.splice(i, 1);
  }, 1);
}
