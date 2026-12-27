import { ai, defineEntity } from "@dec-development/rimeweave/entity";
import { events, vec, world, type Entity, type EntityResources, type EntityType, type Vector3 } from "@dec-development/rimeweave/runtime";
import { item_sword_intentions } from "../items/supplies/ruin-drops.mts";
import { ashSwordPhantomParticle } from "../particles/bursts.mts";
import { createDuel } from "./intentions-duel.mts";
import { otherMobFamilies, moveTo, scatterProjectiles } from "./combat.mts";
import { mindShadowVisual } from "./ruin-visuals.mts";
import { mindBlade, mindGas, mindOrb, rainSwords } from "./intentions-projectiles.mts";

const invulnerable = { generic: 1, melee: 1, projectile: 1, magic: 1, fall: 1, fire: 1, explosion: 1 };
const protectedIds = new Set<string>();
const ally = (entity: Entity) => world.matchesTypePrefix(entity, "intentions_");
if (events.entity.hurt.before.supported) events.entity.hurt.before.subscribe(event => {
  if (protectedIds.has(event.entity.id) || (world.matchesTypePrefix(event.entity, "intentions_") &&
    world.matchesTypePrefix(event.source, "intentions_"))) event.cancel();
});

// A defeated first-phase shadow leaves the same four-second mine as the array spell.
export const mindArray = defineEntity({
  id: "intentions_array",
  health: 1100,
  size: { width: 0.1, height: 0.1 },
  knockbackResistance: 1,
  damageResistance: invulnerable,
  spawnable: false,
  appearance: { model: "layer", layer: "invisible" },
  fuse: { ticks: 80, explosion: { power: 3, breaksBlocks: false } },
  behaviors: [],
  on: { load(self, scope) {
    const blink = self.data.get<boolean>("mind_blink") ? 1 + Math.floor(Math.random() * 10) : 0;
    let pulse = 0;
    scope.interval(() => {
      if (++pulse === blink) {
        const offset = () => Math.random() * 16 - 8;
        const above = vec.add(self.position, vec.of(offset(), 4, offset()));
        const ground = self.dimension.raycastBlock(above, vec.of(0, -1, 0), 12);
        if (ground) moveTo(self, vec.of(above.x, ground.block.position.y + 1, above.z));
      }
      world.spawnParticle(ashSwordPhantomParticle.id, { ...self.position, dimension: self.dimension.id });
    }, 10);
  } },
});

const shadow = {
  health: 50,
  attackDamage: 25,
  size: { width: 0.9, height: 1.8 },
  followRange: 64,
  movement: 0.23,
  spawnable: false,
  canClimb: true,
  knockbackResistance: 1,
  damageResistance: { fire: 1, fall: 1, explosion: 1 },
};
const shadowAI = [
  ai.nearestTarget(3, { targets: otherMobFamilies, mustSee: true }),
  ai.wander(6), ai.lookAtPlayer(7, { distance: 6, probability: 0.02 }), ai.randomLook(8),
];
export const mindShadow = defineEntity({
  ...shadow,
  ...mindShadowVisual,
  id: "intentions_shadow",
  transform: { on: "fatalDamage", into: mindArray },
  behaviors: [...shadowAI, ai.meleeAttack(3, { trackTarget: false })],
  actions: {
    idle: {},
    archer: { behaviors: [...shadowAI, ai.rangedAttack(4, {
      projectile: mindOrb, interval: 20, maxInterval: 30, distance: 64, burstShots: 5, burstInterval: 1,
    })] },
  },
});

export const mindGuard = defineEntity({
  ...shadow,
  ...mindShadowVisual,
  id: "intentions_guard",
  damageResistance: invulnerable,
  behaviors: [...shadowAI, ai.rangedAttack(4, { projectile: mindGas, interval: 40, maxInterval: 50, distance: 64 })],
});

export const mindDouble = defineEntity({
  ...shadow,
  ...mindShadowVisual,
  id: "intentions_double",
  damageResistance: invulnerable,
  navigation: "fly",
  movement: 0.007,
  gravity: false,
  canClimb: false,
  behaviors: [ai.float(0), ...shadowAI],
});

function ring(center: Vector3, count: number, radius: number, spawn: (position: Vector3) => void) {
  const start = Math.random() * Math.PI * 2;
  for (let i = 0; i < count; i++) {
    const angle = start + i * Math.PI * 2 / count;
    spawn(vec.add(center, vec.of(Math.cos(angle) * radius, 0, Math.sin(angle) * radius)));
  }
}

function blink(self: Entity, position: Vector3) {
  const offset = vec.of(1, 1, 1);
  const destination = self.findFreePosition
    ? self.findFreePosition(position, vec.subtract(position, offset), vec.add(position, offset)) : position;
  if (destination) moveTo(self, destination);
}

export function mindCombat(self: Entity, scope: EntityResources, stage: 1 | 2 | 3) {
  const summons = new Map<string, { type: EntityType; expires: number; power: number }>();
  let tick = 0, elapsed = 0, duration = 0, action = "idle";
  const duel = stage === 3 ? createDuel(self, scope) : undefined;
  let closeIn = true;
  const opening = stage === 1 ? 240 : 10;
  const fresh = !self.data.get<boolean>("mind_awake");
  const ready = fresh ? opening + 40 : 0;
  let shieldUntil = 0;
  function shield(ticks: number) {
    shieldUntil = tick + ticks;
    protectedIds.add(self.id);
    self.addEffect("minecraft:resistance", { duration: ticks, amplifier: 4, showParticles: false });
  }
  const burst = () => self.explode({ power: 12, fire: true, breaksBlocks: false });
  if (fresh) {
    shield(opening);
    if (stage === 3) {
      self.actions?.start("awaken", { interrupt: true });
      burst();
    }
  } else if (duel) self.actions?.start("idle", { interrupt: true });
  let band = 10;
  scope.own(() => {
    protectedIds.delete(self.id);
    for (const id of summons.keys()) {
      const child = world.getEntity(id);
      if (child?.isAlive) child.remove();
    }
  });

  function summon(type: EntityType, position: Vector3, lifetime: number, power = 0) {
    const child = self.dimension.spawnEntity(type, position, self);
    summons.set(child.id, { type, expires: tick + lifetime, power });
    return child;
  }
  function castArray(target: Entity) {
    const mine = (point: Vector3) => {
      const child = summon(mindArray, point, 81);
      if (stage !== 1) child.data.set("mind_blink", true);
    };
    ring(self.position, stage === 1 ? 1 : 3, 7, mine);
    ring(self.position, stage === 1 ? 1 : 2, 5, mine);
    ring(target.position, stage === 3 ? 3 : 5, 10, mine);
    ring(target.position, 2, 5, mine);
  }
  function swapDouble() {
    ring(self.position, 4, 2 + Math.random() * 6, point => {
      summon(mindDouble, vec.add(point, vec.of(0, Math.random() * 4 - 1.5, 0)), 160);
    });
    let farthest: Entity | undefined, distance = -1;
    for (const [id, entry] of summons) {
      if (entry.type !== mindDouble) continue;
      const double = world.getEntity(id);
      if (!double?.isAlive) continue;
      const d = vec.distance(self.position, double.position);
      if (d <= 64 && d > distance) { farthest = double; distance = d; }
    }
    if (!farthest) return;
    blink(self, farthest.position);
    summons.delete(farthest.id);
    farthest.remove();
  }
  function start(name: string, ticks: number) {
    action = name;
    elapsed = 0;
    duration = ticks;
    self.actions?.start(name, { interrupt: true });
  }
  function choose(target: Entity) {
    const roll = Math.random();
    if (stage === 1) {
      if (roll < 0.25) start("z_k", 160);
      else if (roll < 0.5) start("a_s", 100);
      else if (roll < 0.75) start("a_w", 80);
      else {
        start("f_f", 140);
        self.addEffect("minecraft:resistance", { duration: 100, amplifier: 2, showParticles: false });
      }
      return;
    }
    if (stage === 2) {
      swapDouble();
      if (roll < 0.2) return start("attack_a", 80);
      if (roll < 0.4) return start("attack_b", 80);
      if (roll < 0.6) return start("attack_c", 140);
      if (roll >= 0.8) return start("attack_d", 70);
    } else {
      // Open with a duel and never chain two spells while the player is in reach.
      if (duel && (closeIn || roll >= 0.5)) {
        closeIn = false;
        action = "idle";
        duration = 0;
        return duel.begin(target);
      }
      closeIn = true;
      if (roll < 0.25) return start("attack_d", 60);
    }
    const ticks = stage === 2 ? 160 : 80;
    start("big", ticks);
    shield(ticks);
    self.addEffect("minecraft:invisibility", { duration: ticks, amplifier: 1, showParticles: false });
  }

  function finish(target: Entity | undefined) {
    if (action === "a_s") {
      start("a_t", 100);
      for (let i = 0; i < 3; i++) summon(mindShadow, self.position, 100, 4);
      return;
    }
    if (action === "f_f") {
      start("f_g", 160);
      self.addEffect("minecraft:resistance", { duration: 160, amplifier: 3, showParticles: false });
      return;
    }
    if (target?.isAlive) choose(target);
    else if (action !== "idle") start("idle", 0);
  }

  function cast(target: Entity) {
    if (action === "z_k" || action === "attack_d") {
      const period = stage === 1 ? 70 : stage === 2 ? 50 : 40;
      if (elapsed % period === 0) castArray(target);
    } else if (action === "big" && elapsed % 60 === 0) {
      ring(target.position, 4, 10, point => summon(mindGuard, point, stage === 2 ? 160 : 100));
    } else if (action === "a_w" && elapsed % 60 === 0) {
      ring(target.position, 12, 10, point => {
        const wall = summon(mindShadow, point, 120);
        wall.addEffect("minecraft:slowness", { duration: 120, amplifier: 50, showParticles: false });
      });
      ring(target.position, 2, 5, point => summon(mindShadow, point, 100, 4));
    } else if (action === "f_g" && elapsed % 60 === 0) {
      ring(self.position, 4, 10, point => summon(mindShadow, point, 70, 2).setState("archer"));
      ring(target.position, 3, 5, point => summon(mindShadow, point, 100, 4));
    } else if (action === "f_f" && elapsed >= 20 && (elapsed - 20) % 30 < 6) {
      // The source fires every 0.01 seconds. Group five shots per server tick.
      scatterProjectiles(self, mindOrb, 5, 0.5, 0.28);
    } else if (stage === 2 && action === "attack_a" && elapsed >= 20 && elapsed < 60) {
      scatterProjectiles(self, mindBlade, 5, 1, 0.42);
    }
  }

  scope.interval(() => {
    if (!self.isAlive) return;
    tick++;
    for (const [id, entry] of summons) {
      if (tick < entry.expires) continue;
      summons.delete(id);
      const child = world.getEntity(id);
      if (!child?.isAlive || !world.matchesType(child, entry.type)) continue;
      if (entry.power) child.explode({ power: entry.power, fire: true, breaksBlocks: false });
      if (child.isAlive) child.remove();
    }
    if (tick === shieldUntil) protectedIds.delete(self.id);
    if (fresh && tick === opening) {
      self.data.set("mind_awake", true);
      if (stage !== 3) self.equip("mainhand", { item: item_sword_intentions, count: 1 });
      burst();
    }
    if (stage === 3) {
      const max = self.maxHealth ?? 1700;
      const current = Math.min(10, 1 + Math.floor((self.health ?? max) * 10 / max));
      if (current !== band && (fresh || tick > 1)) burst();
      band = current;
    }
    if (tick < ready) return;
    if (fresh && tick === ready && stage === 3) self.actions?.start("idle", { interrupt: true });
    if (duel?.tick()) return;
    const focus = self.attackTarget;
    const target = focus?.isAlive && focus.dimension.id === self.dimension.id && !ally(focus) &&
      vec.distance(self.position, focus.position) <= 64 ? focus : undefined;
    if (elapsed >= duration) finish(target);
    if (action === "big" && tick % 2 === 0) rainSwords(self, tick, stage === 3);
    if (target?.isAlive) cast(target);
    elapsed++;
  }, 1);
}
