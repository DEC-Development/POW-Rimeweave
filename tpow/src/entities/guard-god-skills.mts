import { entity } from "@dec-development/rimeweave/entity";
import { events, vec, world, type Entity, type EntityResources, type EntityType, type Vector3 } from "@dec-development/rimeweave/runtime";
import { everlastingWinterExplodeParticle, starSpurtParticle } from "../particles/bursts.mts";
import { illagerSwordParticle } from "../particles/slashes.mts";
import { GuardShots, above, barrage, direction, laser, mark, pick, rad, swordMark, type Target } from "./guard-god-projectiles.mts";

// The last blade in a row is destructible. The preceding warning blades are particles.
const bigSword = entity("guard_god_big_sword", {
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

export const windupTicks = 21, dashTicks = 14;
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
  const breaks: { target: string; end: number }[] = [];
  let volley: ReturnType<typeof barrage> | undefined, warning: ReturnType<typeof barrage> | undefined;
  const parallel: Cast[] = [];
  function focus(actor: Entity) {
    const current = actor.attackTarget?.id;
    const locked = current && targets.find(t => t.player.id === current);
    if (locked) return locked;
    const p = actor.position;
    return targets.reduce((a, b) => vec.distance(a.pos, p) <= vec.distance(b.pos, p) ? a : b);
  }
  function inside(point: Vector3) {
    return Math.abs(point.x - center.x) <= 32 && Math.abs(point.z - center.z) <= 32 && Math.abs(point.y - center.y) <= 32;
  }
  // Keep the original barrier roster through transformations. New arrivals may
  // spend a few ticks in the arena before the shared barrier sets spectator mode.
  const party = self.tags.filter(tag => tag.startsWith("guard_player=")).map(tag => tag.slice(13));
  if (!party.length) for (const player of world.getPlayers()) {
    if (!player.isAlive || player.dimension.id !== dimension.id || player.gameMode === "spectator" || !inside(player.position)) continue;
    party.push(player.id);
    self.addTag("guard_player=" + player.id);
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
  if (before.supported && (intro || shadowType)) scope.own(before.subscribe(event => {
    if (intro && event.entity.id === id && tick < 140) event.cancel();
    if (shadow && ((event.entity.id === shadow.id && event.source?.id === id) ||
      (event.entity.id === id && event.source?.id === shadow.id))) event.cancel();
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
  // The original charging damage keeps the attacker's identity and bypasses the layer refund.
  // Rimeweave has no charging cause. Track the matching redirected hurt event instead.
  const redirects: { source?: string; tick: number }[] = [];
  const after = events.entity.hurt.after;
  if (after.supported) scope.own(after.subscribe(({ entity, amount, source, cause }) => {
    if (amount <= 0 || (entity.id !== id && entity.id !== shadow?.id && source?.id !== id)) return;
    const owner = world.getEntity(id);
    if (!owner?.isAlive || !(owner.health ?? 0)) return;
    if (entity.id === shadow?.id) {
      if (source?.id === id || cause === "selfDestruct") return;
      const ranged = ["projectile", "arrow", "trident", "thrown", "fireball"].includes(cause);
      const attacker = source && world.getEntity(source.id);
      const transfer = { source: attacker?.id, tick };
      redirects.push(transfer);
      if (!owner.damage(amount * (ranged ? 0.2 : 1), { source: attacker, cause: "magic" })) {
        const index = redirects.indexOf(transfer);
        if (index >= 0) redirects.splice(index, 1);
      }
    } else if (entity.id === id) {
      const index = cause === "magic" || cause === "indirectMagic" ? redirects.findIndex(e => e.source === source?.id) : -1;
      if (index >= 0) redirects.splice(index, 1);
      const refund = index >= 0 ? 0 : amount * layers / 20;
      restore(owner, refund);
      lost += amount - refund;
      charge(stage === 2 ? amount + refund : amount);
      for (let i = breaks.length - 1; i >= 0; i--) {
        if (source?.id !== breaks[i].target || tick > breaks[i].end) continue;
        const attacker = world.getPlayer(source.id);
        if (!attacker?.isAlive || attacker.dimension.id !== dimension.id || vec.distance(attacker.position, owner.position) >= 5) continue;
        breaks.splice(i, 1);
        for (let j = 0; j < 5; j++) consume();
        world.spawnParticle(starSpurtParticle, { ...above(owner.position), dimension: dimension.id });
      }
    } else if (source?.id === id && amount <= 100000 && targets.some(p => p.player.id === entity.id)) {
      restore(owner, amount);
    }
  }));

  const air = new Map<string, number[]>();
  function passive() {
    for (const { player, pos } of targets) {
      if (!player.isAlive) continue;
      player.actionBar(`反击额外伤害 ${counter().toFixed(2)}  防御层数 ${layers}`);
      if (tick % 20) continue;
      for (const hand of ["mainhand", "offhand"] as const) {
        if (player.equipment.get(hand)?.typeId === "minecraft:shield") player.equipment.set(hand);
      }
      if (stage === 3) continue;
      const samples = air.get(player.id) ?? [];
      let count = 0;
      for (let i = 1; i <= 4; i++) if (dimension.getBlock(above(pos, -i))?.typeId === "minecraft:air") count++;
      samples.push(count);
      if (samples.length > 15) samples.shift();
      air.set(player.id, samples);
    }
    if (stage === 3 || (stage === 1 && (tick % 20 || warning))) return;
    const flyer = targets.find(p => (air.get(p.player.id)?.reduce((sum, n) => sum + n, 0) ?? 0) > 20);
    if (!flyer) return;
    if (stage === 1) warning = barrage(self, shots, center, 0, 15, flyer.player.id);
    else flyer.player.damage(10, { source: self, cause: "magic", damageType: "minecraft:out_of_world" });
  }

  let normal = 0;
  function first() {
    self.lookAt(above(focus(self).pos));
    if (tick % 20 || volley) return;
    const d = counter();
    const threshold = (d < 20 ? 3 : d <= 40 ? 2 : d <= 60 ? 1 : 0) + Math.floor(Math.random() * 2);
    const hard = normal >= threshold;
    normal = hard ? 0 : normal + 1;
    volley = barrage(self, shots, center, hard ? pick([4, 8, 12]) : pick([1, 2, 3, 5, 6, 7, 9, 10]), consume());
  }

  function arc(actor: Entity, angle: number, radius: number, width: number, vulnerable?: string) {
    const at = actor.position;
    let hit = false;
    world.spawnParticle(illagerSwordParticle, { ...at, dimension: dimension.id });
    for (const { player, pos } of targets) {
      if (!player.isAlive || Math.abs(pos.y - at.y) > 4 || vec.distance(pos, at) > radius ||
        Math.cos(horizontal(at, pos) - angle) < Math.cos(width * rad)) continue;
      hit = true;
      // Scripted sectors and rushes use applyDamage(amount) without a damaging entity.
      player.damage(actor === self ? (stage === 2 ? 20 : 30) + consume() : power());
    }
    if (!hit && vulnerable) {
      breaks.push({ target: vulnerable, end: tick + 40 });
      mark(self, above(at, 2.2));
    }
  }
  function telegraph(actor: Entity, angle: number, radius: number, width: number) {
    const p = above(actor.position, 0.25);
    for (let i = -4; i <= 4; i++) mark(actor, vec.add(p, vec.scale(direction(angle + width * i / 4 * rad), radius)), 0.32);
  }
  // Sweep the 0.9 x 1.8 body, shortening the path along the locked heading.
  // Clamp the distance, not each coordinate, so the warning line cannot bend.
  function clearEnd(start: Vector3, goal: Vector3) {
    const path = vec.subtract(goal, start), unit = vec.normalize(path);
    let length = vec.length(path);
    for (const axis of ["x", "z"] as const) {
      if (Math.abs(unit[axis]) < 1e-6) continue;
      const limit = center[axis] + Math.sign(unit[axis]) * (32 - 0.45);
      length = Math.min(length, (limit - start[axis]) / unit[axis]);
    }
    for (const x of [-0.45, 0.45]) for (const z of [-0.45, 0.45]) for (const y of [0.04, 0.9, 1.76]) {
      if (length < 0.01) return start;
      const hit = dimension.raycastBlock(vec.add(start, vec.of(x, y, z)), unit, length);
      if (hit) length = Math.min(length, hit.distance - 0.05);
    }
    return vec.add(start, vec.scale(unit, Math.max(0, length)));
  }
  function chargeHit(actor: Entity, from: Vector3, to: Vector3, struck: Set<string>) {
    const span = vec.subtract(to, from), squared = vec.dot(span, span);
    for (const { player, pos } of targets) {
      if (struck.has(player.id)) continue;
      const t = squared ? Math.max(0, Math.min(1, vec.dot(vec.subtract(pos, from), span) / squared)) : 0;
      const nearest = vec.add(from, vec.scale(span, t));
      const distance = vec.distance(nearest, pos);
      if (distance > 2 || !player.isAlive) continue;
      if (distance > 0.001 && dimension.raycastBlock(above(nearest, 0.9), vec.subtract(pos, nearest), distance)) continue;
      struck.add(player.id);
      player.damage(stage === 2 && actor === self ? 30 : power());
    }
  }
  function faceMove(actor: Entity, point: Vector3, angle: number) {
    actor.teleport({ ...point, dimension: dimension.id }, { yaw: angle / rad - 90, pitch: 0 });
  }
  function* sprint(actor: Entity, point: Vector3) {
    const start = actor.position, delta = vec.subtract(point, start);
    const distance = Math.hypot(delta.x, delta.z);
    const angle = distance > 0.001 ? horizontal(start, point) : Math.atan2(actor.viewDirection.z, actor.viewDirection.x);
    const forward = direction(angle);
    const goal = clearEnd(start, vec.add(start, vec.scale(forward, distance + 7)));
    const range = vec.distance(start, goal), advance = Math.min(2.1, range * 0.25);
    actor.velocity = vec.of(0, 0, 0);
    actor.setState("windup");
    let last = start;
    for (let i = 1; i <= windupTicks; i++) {
      if ((i - 1) % 7 === 0) {
        for (let j = 1; j <= 10; j++) mark(actor, above(vec.add(start, vec.scale(forward, range * j / 10)), 0.35), 0.4);
        mark(actor, above(goal), 0.6 + i / windupTicks);
      }
      last = vec.add(start, vec.scale(forward, advance * (i / windupTicks) ** 2));
      faceMove(actor, last, angle);
      yield;
    }
    // Recheck after the windup without following a player who dodged the warning.
    const launch = last, end = clearEnd(launch, goal), struck = new Set<string>();
    actor.setState("dash");
    for (let i = 1; i <= dashTicks; i++) {
      const t = i / dashTicks;
      const next = vec.add(launch, vec.scale(vec.subtract(end, launch), t * t * (3 - 2 * t)));
      faceMove(actor, next, angle);
      chargeHit(actor, last, next, struck);
      last = next;
      yield;
    }
  }
  function* heavy() {
    const start = self.position, target = focus(self);
    const angle = horizontal(start, target.pos), forward = direction(angle);
    const distance = Math.hypot(target.pos.x - start.x, target.pos.z - start.z);
    const aim = vec.add(start, vec.scale(forward, Math.max(0, distance - 2)));
    const peak = clearEnd(start, above(start, 6));
    const landing = clearEnd(peak, vec.of(aim.x, target.pos.y + 0.1, aim.z));
    // Keep the full jump, spin and both swings on the original 94-tick animation clock.
    self.setState("heavy");
    self.lookAt(above(target.pos));
    swordMark(self, above(start, 2), 1.5, 26);
    for (let i = 0; i < 48; i++) {
      if (i % 8 === 0) mark(self, above(landing), 0.7 + i / 40);
      if (i >= 26) faceMove(self, ease(start, peak, (i - 25) / 22), angle);
      yield;
    }
    const land = clearEnd(peak, landing), struck = new Set<string>();
    mark(self, above(land), 1.7);
    let last = peak;
    for (let i = 1; i <= 13; i++) {
      const next = ease(peak, land, i / 13);
      faceMove(self, next, angle);
      chargeHit(self, last, next, struck);
      last = next;
      yield;
    }
    arc(self, angle, stage === 2 ? 6 : 8, stage === 2 ? 90 : 80);
    const r = stage === 2 ? 8 : 10, width = stage === 2 ? 120 : 90;
    telegraph(self, angle, r, width);
    for (let i = 0; i < 3; i++) { faceMove(self, land, angle); chargeHit(self, land, land, struck); yield; }
    yield* wait(19);
    arc(self, angle, r, width, stage === 3 ? target.player.id : undefined);
    yield* wait(5);
    const at = self.position;
    move(self, clearEnd(at, vec.add(at, vec.scale(forward, 1.3))));
    yield* wait(6);
  }

  function primarySword(origin: Vector3, step: Vector3) {
    shots.sword(self, "p", origin, step, () => 20 + counter(), consume);
  }
  function fan(origin: Vector3, aim: Vector3, spread: number, speed: number) {
    const straight = vec.scale(vec.normalize(aim), speed);
    for (const offset of [-spread, 0, spread]) {
      const c = Math.cos(offset * rad), s = Math.sin(offset * rad);
      primarySword(origin, vec.of(straight.x * c + straight.z * s, straight.y, straight.z * c - straight.x * s));
    }
  }
  function secondarySword(actor: Entity, origin: Vector3, step: Vector3) {
    shots.sword(actor, "s", origin, step, () => actor === self ? power() : power() - 30);
  }
  function* slash(actor: Entity) {
    const target = focus(actor), start = actor.position, angle = horizontal(start, target.pos);
    const radius = actor !== self ? 3 : stage === 2 ? 5 : 15, width = actor !== self ? 135 : 90;
    actor.lookAt(above(target.pos));
    actor.setState("slash");
    telegraph(actor, angle, radius, width);
    yield* wait(18);
    arc(actor, angle, radius, width, actor === self ? target.player.id : undefined);
    const view = actor.viewDirection;
    if (actor === self && stage === 2) fan(vec.add(actor.eyePosition, vec.scale(view, 1.5)), view, 30, 0.6);
    else secondarySword(actor, above(actor.eyePosition, -1), view);
    yield* wait(5);
    const at = actor.position;
    move(actor, clearEnd(at, vec.add(at, vec.scale(direction(angle), 1.3))));
    yield* wait(6);
  }

  // The opening volley and the two-tick range poll start together on a swap.
  function* opening(actor: Entity): Cast {
    actor.setState("cast");
    if (actor === self) {
      const angle = horizontal(actor.position, pick(targets).pos);
      for (let i = -4; i <= 4; i++) {
        if (i > 0) yield* wait(5);
        const origin = vec.add(actor.eyePosition, vec.scale(actor.viewDirection, 1.5));
        primarySword(origin, vec.scale(direction(angle - 15 * i * rad), 0.9));
      }
    } else {
      yield* wait(4);
      if (!actor.isAlive || !targets.length) return;
      const target = focus(actor), velocity = target.player.velocity;
      const origin = above(actor.eyePosition, -1);
      for (const time of [20, 40, 60]) {
        const aim = vec.subtract(vec.add(target.pos, vec.scale(velocity, time)), origin);
        secondarySword(actor, origin, vec.of(aim.x / time, 0, aim.z / time));
      }
    }
  }
  function* role(actor: Entity, melee: boolean): Cast {
    actor.velocity = vec.of(0, 0, 0);
    actor.lookAt(above(focus(actor).pos));
    if (!melee) parallel.push(opening(actor));
    else if (actor === self) yield* heavy();
    else for (let i = 0; i < 4; i++) {
      if (i) yield* wait(15);
      yield* sprint(actor, focus(actor).pos);
    }
    while (true) {
      yield* wait(2);
      const target = focus(actor), start = actor.position;
      if (actor.state === "idle") actor.setState(melee ? "melee_ready" : "range_ready");
      actor.lookAt(above(target.pos));
      if (vec.distance(target.pos, start) >= (melee ? 3 : 32)) {
        const step = vec.scale(direction(horizontal(start, target.pos)), 0.41);
        actor.velocity = { ...step, y: actor.velocity.y };
        continue;
      }
      actor.velocity = vec.of(0, actor.velocity.y, 0);
      if (melee) yield* slash(actor);
      else {
        actor.setState("cast");
        mark(actor, above(actor.position, 2));
        yield* wait(20);
        const point = focus(actor).pos;
        actor.lookAt(above(point));
        const start = vec.add(actor.eyePosition, actor.viewDirection);
        if (actor === self) {
          const origin = vec.add(start, vec.of(0, 0, -1));
          fan(origin, vec.subtract(above(point), origin), 40, 0.9);
        } else {
          const origin = above(start, -1);
          secondarySword(actor, origin, vec.scale(direction(horizontal(origin, point)), 0.9));
        }
        actor.setState("range_ready");
        yield* wait(20);
      }
    }
  }

  function* rotatingLaser() {
    move(self, center);
    self.velocity = vec.of(0, 0, 0);
    self.setState("range_ready");
    if (shadow) {
      shadow.velocity = vec.of(0, 0, 0);
      shadow.setState("melee_ready");
    }
    const angle = Math.floor(Math.random() * 120) * 3;
    const rays = (count: number, offset: number) => Array.from({ length: count }, (_, i) => (90 - angle - offset - i * 360 / count) * rad);
    yield* wait(40);
    self.setState("cast");
    for (let i = 0; i < 40; i += 4) { yield* wait(4); laser(self, targets, rays(5, 0), false); }
    layers = 20;
    self.setState("cast");
    yield;
    let dash: Cast | undefined;
    for (let i = 0; i < 360; i++) {
      const part = i * 16 / 360;
      const count = part < 4 ? 5 : part < 8 ? 6 : part < 11 ? 4 : part < 14 ? 2 : 3;
      const warning = (part >= 4 && part < 5) || (part >= 8 && part < 9) || (part >= 11 && part < 12) || (part >= 14 && part < 15);
      laser(self, targets, rays(count, i + (count === 4 || count === 3 ? 45 : 0)), !warning);
      if (shadow) {
        if (i % 50 === 9 && i + windupTicks + dashTicks <= 360) dash = sprint(shadow, focus(shadow).pos);
        dash?.next();
      }
      yield;
    }
  }

  function* second(): Cast {
    let melee = false, swap = 60;
    let main: Cast | undefined, copy: Cast | undefined, rotation: Cast | undefined;
    while (true) {
      if (tick % 5 === 0 && lost > 300) {
        lost = 0;
        main = copy = undefined;
        rotation = rotatingLaser();
      }
      if (rotation) {
        if (!rotation.next().done) { yield; continue; }
        rotation = undefined;
        swap = 60;
      }
      swap--;
      if (swap > 0 && swap <= 40 && swap % 5 === 0) {
        mark(self, above(self.position), 1.4);
        if (shadow) mark(shadow, above(shadow.position), 1.4);
      }
      if (swap === 0) {
        melee = !melee;
        if (shadow) {
          const here = self.position;
          move(self, shadow.position);
          move(shadow, here);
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
      if (vec.distance(point, pos) > 3 || !player.isAlive) continue;
      player.damage(final ? 200 : power() + 50, { source: self, cause: final ? "magic" : "melee" });
      if (player.isAlive) player.addEffect("minecraft:slowness", { duration: 60, amplifier: 5 });
    }
  }
  function* swordRow(start = self.position, target = focus(self).pos): Cast {
    const end = vec.of(target.x, start.y, target.z);
    const step = vec.normalize(vec.subtract(end, start));
    const count = Math.max(36, Math.floor(vec.distance(start, end))) + 1;
    const point = (index: number) => vec.add(start, vec.scale(step, index + 1));
    for (let i = 0; i < count + 40; i++) {
      if (i < count) swordMark(self, above(point(i), 1.5), 1.5, 60);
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
      yield* wait(20 - tick % 20);
      if (!world.getEntity(sword.id)?.isAlive) break;
      charge(20);
      mark(self, above(end), 0.85);
    }
    // The entity's own ten-second fuse handles expiry after its last pulse.
    summons.delete(sword.id);
  }
  const randomPoint = () => vec.add(center, vec.of(Math.random() * 8 - 4, 0, Math.random() * 8 - 4));
  function* fixedLaser(width: 3 | 5) {
    const pos = randomPoint(), target = focus(self).pos;
    move(self, pos);
    self.lookAt(above(target));
    const angle = horizontal(pos, target), rays: number[] = [];
    for (let i = -(width - 1) / 2; i <= (width - 1) / 2; i++) rays.push(angle + 30 * i * rad, angle + Math.PI + 30 * i * rad);
    yield* wait(40);
    self.setState("cast");
    for (let t = 0; t < 40; t += 4) { yield* wait(4); laser(self, targets, rays, false); }
    self.setState("cast");
    yield;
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
          yield* sprint(self, vec.add(focus(self).pos, vec.of(Math.random() * 8 - 4, 0, Math.random() * 8 - 4)));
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
          if (vec.distance(self.position, focus(self).pos) < 6) {
            yield* wait(2);
            if (vec.distance(self.position, focus(self).pos) < 6) yield* slash(self);
          } else yield* heavy();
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
    while (breaks.length && breaks[0].end < tick) breaks.shift();
    while (redirects.length && redirects[0].tick + 1 < tick) redirects.shift();
    if (shadow) {
      if (!world.getEntity(shadow.id)?.isAlive) {
        summons.delete(shadow.id);
        shadow = undefined;
        self.data.set("guard_shadow_dead", true);
      } else if (tick % 5 === 0 && !inside(shadow.position)) move(shadow, center);
    }
    targets = [];
    for (const playerId of party) {
      const player = world.getPlayer(playerId);
      if (!player?.isAlive || player.dimension.id !== dimension.id || player.gameMode === "creative" || player.gameMode === "spectator") continue;
      const pos = player.position;
      if (inside(pos)) targets.push({ player, pos });
    }
    if (firstLoad && ((stage === 1 && tick === 160) || (stage === 3 && tick === 1))) blast(self);
    if (tick % 5 === 0) passive();
    if (intro && tick <= 160) return;
    shots.tick(targets);
    if (targets.length) {
      // First and third also have a stationary 50-damage melee goal in the entity files.
      if (stage !== 2 && tick % 20 === 0 && self.state !== "windup" && self.state !== "dash" && self.state !== "heavy") {
        const target = focus(self);
        if (vec.distance(target.pos, self.position) < 2 && target.player.isAlive)
          target.player.damage(50, { source: self, cause: "melee" });
      }
      if (sequence) sequence.next();
      else first();
    }
    if (volley?.(targets, tick)) {
      volley = undefined;
      if (stage === 1) self.setState("cast");
    }
    if (warning?.(targets, tick)) warning = undefined;
    for (let i = parallel.length - 1; i >= 0; i--) if (parallel[i].next().done) parallel.splice(i, 1);
  }, 1);
}
