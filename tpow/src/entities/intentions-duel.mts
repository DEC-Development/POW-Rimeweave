import { ai, entity, type AnimationCueContext } from "@dec-development/rimeweave/entity";
import { defineParticle } from "@dec-development/rimeweave/particles";
import { events, vec, world, type Entity, type EntityResources, type EntityType, type Player, type Vector3 } from "@dec-development/rimeweave/runtime";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { knockbackRoar, moveTo, otherMobFamilies } from "./combat.mts";
import { deflectShots } from "./intentions-projectiles.mts";
import { contactFrame, roarFrame, crossGuard, riposte } from "./intentions-motion.mts";

export const mindSize = { width: 0.9, height: 1.8 };
export const invulnerable = { generic: 1, melee: 1, projectile: 1, magic: 1, fall: 1, fire: 1, explosion: 1 };
const marker = {
  health: 1100,
  size: { width: 0.1, height: 0.1 },
  knockbackResistance: 1,
  damageResistance: invulnerable,
  spawnable: false,
  canClimb: true,
  followRange: 64,
  appearance: { model: "layer", layer: "invisible" },
  fuse: { ticks: 400, explosion: { power: 0, breaksBlocks: false } },
} as const;

// WPB array_intentions_third follows its target with a zero-damage attack.
// The SDK requires positive damage on meleeAttack, so use its movement goal alone.
export const pursuitArray = entity("intentions_array_third", {
  ...marker,
  movement: 0.28,
  attackDamage: 0,
  behaviors: [ai.nearestTarget(3, { targets: otherMobFamilies, mustSee: false }),
    ai.moveTowardsTarget(3, { distance: 128 }), ai.wander(6)],
});
export const returnArray = entity("intentions_array_thirda", {
  ...marker,
  behaviors: [],
});

function selectByDistance(origin: Vector3, entities: Entity[], farthest = false) {
  let selected: Entity | undefined, distance = farthest ? -1 : Infinity;
  for (const entity of entities) {
    if (!entity.isAlive) continue;
    const d = vec.distance(origin, entity.position);
    if (farthest ? d > distance : d < distance) {
      selected = entity;
      distance = d;
    }
  }
  return selected;
}

// Both the second form's doubles and the third form's arrays use r=64,c=±1.
export function selectSummon(self: Entity, typeId: EntityType, farthest: boolean) {
  const location = self.position;
  return selectByDistance(location, self.dimension.getEntities({ typeId, location, radius: 64 }), farthest);
}

const sparks = defineParticle("intentions:contact", {}, {
  texture: "textures/particle/white_star", material: "additive",
  emitter: { rate: { kind: "instant", count: 26 }, shape: { kind: "sphere", radius: 0.07, direction: "outwards" } },
  particle: {
    lifetime: ({ particle }) => 0.16 + particle.random[0] * 0.24,
    speed: ({ particle }) => 3 + particle.random[1] * 8,
    motion: { acceleration: [0, -13, 0], drag: 4 },
    appearance: { size: [0.06, 0.15], color: [1, 0.85, 0.46, ({ particle }) => 1 - particle.age / particle.lifetime] },
  },
});
const trace = defineParticle("intentions:trace", { red: 0.63, green: 0.34, blue: 1, size: 0.14 }, {
  texture: "textures/particle/white_star", material: "additive",
  emitter: { rate: { kind: "instant", count: 1 } },
  particle: { lifetime: 0.32, speed: 0, appearance: {
    size: [({ vars }) => vars.size, ({ vars }) => vars.size],
    color: [({ vars }) => vars.red, ({ vars }) => vars.green, ({ vars }) => vars.blue, ({ particle }) => 1 - particle.age / particle.lifetime],
  } },
});

export const sweepWarning = 6, cleaveWarning = 10;
const warningFrames = [sweepWarning, sweepWarning, cleaveWarning] as const;
const cuts = [
  { pre: "pre_a", name: "attack_a", offset: -2, hit: 100, wave: 120, radius: 8, force: 1 },
  { pre: "pre_b", name: "attack_b", offset: 2, hit: 180, wave: 200, radius: 8, force: -1 },
  { pre: "pre_c", name: "attack_c", offset: -2, hit: 2000, wave: 2000, radius: 6, force: 1 },
];

// controller.animation.intentions_third.wb selects the nearest non-boss entity,
// independently of the combat target, and uses that entity's local ^ ^1.8 ^±2.
function reposition(self: Entity, offset: number) {
  const location = self.position;
  const anchor = selectByDistance(location, self.dimension.getEntities({
    location, radius: 6, predicate: other => other.typeId !== self.typeId,
  }));
  if (!anchor) return;
  const origin = anchor.position, forward = anchor.viewDirection;
  const yaw = anchor.rotation.yaw * Math.PI / 180;
  const left = vec.of(Math.cos(yaw), 0, Math.sin(yaw));
  const up = vec.of(forward.y * left.z, forward.z * left.x - forward.x * left.z, -forward.y * left.x);
  moveTo(self, vec.add(origin, vec.add(vec.scale(up, 1.8), vec.scale(forward, offset))));
  self.lookAt(origin);
}

const cues = new Map<string, (cue: AnimationCueContext) => void>();
export function swordCue(self: Entity, cue: AnimationCueContext) { cues.get(self.id)?.(cue); }

// Equipment snapshots expose an ID, including swords from the base pack and vanilla.
function weapon(player: Player) {
  const held = player.equipment.get("mainhand")?.typeId;
  if (!held) return;
  const name = held.slice(held.indexOf(":") + 1);
  if (/(^|_)(sword|katana|blade|rapier|yataghan|scimitar)(_|$)/.test(name) ||
    ["absolute_zero", "blood_mare", "blue_of_the_sea", "dust_destroyer", "wind_of_shadow", "vortex", "village_guardian"].includes(name)) return held;
}

const swordReach = 3.85;
export function deflect(player: Player) {
  if (!weapon(player) || !deflectShots(player, swordReach)) return;
  player.playAnimation(riposte);
  player.actionBar("§b弹返成功");
  const at = vec.add(player.eyePosition, player.viewDirection);
  world.spawnParticle(sparks, { ...at, dimension: player.dimension.id });
  player.dimension.playSound(vanillaSounds["block.anvil.land"], at, { pitch: 1.55, volume: 0.72 });
}

function flat(delta: Vector3) { return vec.normalize(vec.of(delta.x, 0, delta.z)); }
function visible(self: Entity, other: Entity) {
  const from = self.eyePosition, ray = vec.subtract(other.eyePosition, from);
  const length = vec.length(ray);
  return length < 0.001 || !self.dimension.raycastBlock(from, vec.normalize(ray), length);
}

// Keep native collision during the dash. The attack stops tracking when the warning appears.
function step(self: Entity, direction: Vector3, speed: number) {
  if (speed < 0.001) {
    self.velocity = vec.of(0, self.velocity.y, 0);
    return;
  }
  const p = self.position, front = vec.add(p, vec.scale(direction, speed + 0.44));
  const floor = self.dimension.raycastBlock(vec.add(front, vec.of(0, 0.6, 0)), vec.of(0, -1, 0), 1.65);
  if (!floor || self.dimension.raycastBlock(vec.add(p, vec.of(0, 0.6, 0)), direction, speed + 0.44) ||
    self.dimension.raycastBlock(self.eyePosition, direction, speed + 0.44)) speed = 0;
  self.velocity = { ...vec.scale(direction, speed), y: self.velocity.y };
}

export function createDuel(self: Entity, scope: EntityResources,
  summon: (type: EntityType, position: Vector3, ticks: number) => Entity) {
  let victim: string | undefined, phase = "", index = 0, age = 0;
  let aim = vec.of(0, 0, 1), locked = false, resolved = false, waved = false;
  let sneaking = false, guardedWith: string | undefined;
  const position = (at: Vector3) => ({ ...at, dimension: self.dimension.id });
  function start(name: string) {
    phase = name;
    age = 0;
    locked = resolved = waved = false;
    guardedWith = undefined;
    self.actions?.start(name, { interrupt: true });
  }
  function finish() {
    victim = undefined;
    start("idle");
    return false;
  }
  function inPath(target: Entity, radius: number) {
    const d = vec.subtract(target.position, self.position);
    const forward = vec.dot(aim, d);
    return forward >= 0 && Math.abs(d.y) <= 2 && Math.hypot(d.x, d.z) <= radius &&
      (index !== 2 || Math.abs(d.x * aim.z - d.z * aim.x) <= 1.15) && visible(self, target);
  }
  function guard(player: Player) {
    if (!locked || resolved || index === 2 || guardedWith || player.id !== victim || !player.isAlive ||
      player.dimension.id !== self.dimension.id || !inPath(player, swordReach)) return;
    guardedWith = weapon(player);
    if (guardedWith) player.playAnimation(crossGuard);
  }
  if (events.entity.hurt.after.supported) scope.own(events.entity.hurt.after.subscribe(({ entity, source, cause, amount }) => {
    if (entity.id !== self.id || !source || source.id !== victim || amount <= 0 ||
      !["melee", "mob", "mobAttack", "mob_attack", "entityAttack", "entity_attack", "player", "player_attack"].includes(cause)) return;
    const player = world.getPlayer(source.id);
    if (player) guard(player);
  }));

  function markers(wave: boolean) {
    const center = self.position;
    const radius = wave ? cuts[index].radius : swordReach;
    const color = wave ? { size: 0.31 } : index === 2
      ? { red: 1, green: 0.16, blue: 0.32, size: 0.22 } : { red: 0.25, green: 1, size: 0.18 };
    for (let i = 0; i < 18; i++) {
      const angle = (i / 17 - 0.5) * Math.PI;
      const along = index === 2 ? 0.5 + Math.floor(i / 2) * (6 - 0.5) / 8 : Math.cos(angle) * radius;
      const across = index === 2 ? (i % 2 ? 1.15 : -1.15) : Math.sin(angle) * radius;
      const point = vec.add(center, vec.of(aim.x * along - aim.z * across, 0.14, aim.z * along + aim.x * across));
      world.spawnParticle(trace, position(point), color);
    }
  }

  function contact(target: Entity) {
    const player = world.getPlayer(target.id);
    const reach = inPath(target, swordReach);
    if (reach && player && guardedWith && weapon(player) === guardedWith &&
      vec.dot(player.viewDirection, flat(vec.subtract(self.position, player.position))) >= 0.5) {
      const at = vec.add(player.eyePosition, { ...vec.scale(aim, -0.8), y: -0.22 });
      start("recoil");
      player.playAnimation(riposte);
      player.actionBar("§b拼刀成功  §f趁势反击");
      world.spawnParticle(sparks, position(at));
      self.dimension.playSound(vanillaSounds["block.anvil.land"], at, { pitch: 1.55, volume: 0.72 });
      return;
    }
    self.dimension.playSound(vanillaSounds["entity.player.attack.sweep"], self.position, { pitch: index === 2 ? 0.62 : 1.17 });
    if (reach) {
      world.spawnParticle(sparks, position(vec.add(target.position, vec.of(0, 1, 0))));
      target.damage(cuts[index].hit, { source: self, cause: "melee" });
    }
  }

  // Native cues and the interval share one resolution per phase. An interrupted cut cannot emit its wave.
  function cue({ state, tick }: AnimationCueContext) {
    if (!self.isAlive || state !== phase || state !== cuts[index]?.name || !victim) return;
    const cut = cuts[index];
    if (tick < contactFrame && !locked) {
      locked = true;
      self.velocity = vec.of(0, self.velocity.y, 0);
      markers(false);
      const player = world.getPlayer(victim);
      player?.actionBar(index === 2 ? "§c纵劈  §f向侧面闪避" : "§b拼刀  §f出刀或点按潜行");
      self.dimension.playSound(vanillaSounds["block.amethyst_block.chime"], self.position, { pitch: index === 2 ? 0.6 : 1.65 });
    } else if (tick === contactFrame && !resolved) {
      resolved = true;
      const target = world.getEntity(victim);
      if (target?.isAlive && target.dimension.id === self.dimension.id) contact(target);
    } else if (tick === roarFrame && resolved && !waved) {
      waved = true;
      markers(true);
      self.dimension.playSound(vanillaSounds["item.trident.return"], self.position, { pitch: 0.72 });
      knockbackRoar(self, cut.radius, cut.wave, cut.force, 0.32,
        other => world.matchesTypePrefix(other, "intentions_") || !inPath(other, cut.radius));
    }
  }
  cues.set(self.id, cue);
  scope.own(() => cues.delete(self.id));

  function prepare() {
    start(cuts[index].pre);
    world.spawnParticle(sparks, position(self.eyePosition));
    if (victim) world.getPlayer(victim)?.actionBar(["§b横斩蓄力", "§b回斩蓄力", "§c纵劈蓄力"][index]);
  }
  function blinkTo(type: EntityType, farthest: boolean) {
    const anchor = selectSummon(self, type, farthest);
    if (!anchor) return;
    world.spawnParticle(sparks, position(self.eyePosition));
    moveTo(self, anchor.position);
  }
  return {
    begin(target: Entity) {
      victim = target.id;
      index = 0;
      sneaking = world.getPlayer(victim)?.movement.sneaking ?? false;
      const player = selectByDistance(self.position, world.getPlayers().filter(p => p.dimension.id === self.dimension.id));
      summon(returnArray, self.position, marker.fuse.ticks);
      if (player) summon(pursuitArray, player.position, marker.fuse.ticks);
      prepare();
    },
    tick() {
      if (!victim) return false;
      age++;
      if (phase === "recoil") {
        if (age === 4) step(self, vec.scale(aim, -1), 0.42);
        return age < 28 || finish();
      }
      const cut = cuts[index];
      // A queued native event can arrive after the script's last tick in a state.
      if (phase === cut.name && age >= roarFrame) {
        cue({ state: phase, tick: roarFrame });
        if (++index === cuts.length) return finish();
        blinkTo(returnArray, true);
        prepare();
        return true;
      }
      if (resolved) return true;
      const target = world.getEntity(victim);
      if (!target?.isAlive || target.dimension.id !== self.dimension.id || vec.distance(self.position, target.position) > 64) return finish();
      if (phase === cut.pre) {
        if (age < 40) return true;
        blinkTo(pursuitArray, false);
        reposition(self, cut.offset);
        world.spawnParticle(sparks, position(self.eyePosition));
        start("advance");
        return true;
      }
      const delta = vec.subtract(target.position, self.position);
      const range = Math.hypot(delta.x, delta.z);
      const player = world.getPlayer(victim);
      if (player) {
        const down = player.movement.sneaking;
        if (down && !sneaking) guard(player);
        sneaking = down;
      }
      if (!locked && range > 0.01) {
        aim = flat(delta);
        self.lookAt(target.eyePosition);
      }
      if (phase === "advance") {
        if (age + contactFrame >= 120) return finish();
        if (age >= 6 && range <= 3.35 && Math.abs(delta.y) <= 2 && visible(self, target)) {
          self.velocity = vec.of(0, self.velocity.y, 0);
          start(cuts[index].name);
        } else if (range <= 14 && visible(self, target)) {
          const side = age <= 5 ? index === 0 ? 0.24 : index === 1 ? -0.32 : 0 : 0;
          const forward = Math.max(-0.32, Math.min(0.82, (range - 2.35) * 0.4));
          const v = vec.of(aim.x * forward - aim.z * side, 0, aim.z * forward + aim.x * side);
          step(self, vec.normalize(v), vec.length(v));
          if (age % 2 === 0) world.spawnParticle(trace, position(vec.add(self.position, vec.of(0, 0.3, 0))), { size: 0.36 });
        }
      } else if (!locked && range > 2.65) {
        step(self, aim, Math.min(0.39, range - 2.65));
      } else if (locked && !resolved) {
        self.velocity = vec.of(0, self.velocity.y, 0);
        if (age % 5 === 0) markers(false);
      }
      if (phase === cut.name && (age === contactFrame - warningFrames[index] || age === contactFrame)) {
        cue({ state: phase, tick: age });
      }
      return true;
    },
  };
}
