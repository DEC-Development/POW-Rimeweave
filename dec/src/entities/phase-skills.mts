import { entityRef } from "@dec-development/rimeweave/resource";
import { vec, world, type Entity, type EntityResources, type EntityType, type Vector3 } from "@dec-development/rimeweave/runtime";
import { vanillaEntities, vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { hostOfDeepSpawnParticle, hostOfDeepTipParticle } from "../particles/bursts.mts";
import { witherWakeBallParticle } from "../particles/trails.mts";
import * as equipment from "./creatures/summons.mts";
import { entity_elf_of_deep, entity_real_soul, entity_shadow_of_deep, entity_soul, entity_soul_soldier } from "./creatures/spirits.mts";
import { distance, moveTo, ownedSpawn } from "./lifecycle.mts";
import { combatPlayers } from "./summon-skills.mts";
import { projectile_deep_cloud, projectile_mind_controller } from "./projectiles.mts";

// Each batch expires independently of the current attack and also leaves with its caster.
function stageSummons(self: Entity, scope: EntityResources) {
  const batches = new Map<number, string[]>();
  let tick = 0;
  function clear(ids: string[]) {
    for (const id of ids) {
      const child = world.getEntity(id);
      if (child?.isAlive) child.remove();
    }
  }
  scope.own(() => { for (const ids of batches.values()) clear(ids); });
  scope.interval(() => {
    const ids = batches.get(++tick);
    if (!ids) return;
    batches.delete(tick);
    clear(ids);
  }, 1);
  return (type: EntityType, position: Vector3, lifetime: number, caster = self) => {
    const child = type === vanillaEntities.evoker_fangs || type === projectile_deep_cloud
      ? caster.dimension.spawnEntity(type, position, caster) : ownedSpawn(caster, type, position);
    const due = tick + lifetime;
    const batch = batches.get(due);
    if (batch) batch.push(child.id);
    else batches.set(due, [child.id]);
    return child;
  };
}

type Spawn = ReturnType<typeof stageSummons>;

function circle(spawn: Spawn, type: EntityType, center: Vector3, count: number, radius: number, lifetime: number) {
  for (let i = 0; i < count; i++) {
    const angle = i * Math.PI * 2 / count;
    spawn(type, vec.add(center, vec.of(Math.cos(angle) * radius, 0, Math.sin(angle) * radius)), lifetime);
  }
}

function ahead(self: Entity, target: Entity, range: number) {
  const delta = vec.subtract(target.position, self.position);
  return vec.add(self.position, vec.scale(vec.normalize(vec.of(delta.x, 0, delta.z)), range));
}

function room(self: Entity, type: EntityType, cap = 8, radius = 16) {
  return cap - self.dimension.getEntities({ typeId: type, location: self.position, radius, predicate: child => child.isAlive }).length;
}

type Spell = {
  type: EntityType; weight: number; delay: number; cooldown: number; count: number; radius: number; life: number;
  weapon?: "sword" | "axe";
};

const soulSpells: Spell[] = [
  { type: entity_real_soul, weight: 5, delay: 60, cooldown: 40, count: 2, radius: 8, life: 800 },
  { type: entity_soul_soldier, weight: 3, delay: 40, cooldown: 20, count: 4, radius: 3, life: 400 },
  { type: entity_soul, weight: 3, delay: 50, cooldown: 0, count: 3, radius: 2, life: 400 },
];

function equipmentSpells(diamond: boolean): Spell[] {
  const delay = diamond ? 40 : 100, cooldown = diamond ? 60 : 100;
  return [
    { type: diamond ? equipment.entity_ghost_diamond_sword : equipment.entity_ghost_iron_sword,
      weight: 1, delay: 60, cooldown, count: 2, radius: 2, life: 400, weapon: "sword" },
    { type: diamond ? equipment.entity_ghost_diamond_staff : equipment.entity_ghost_wooden_staff,
      weight: 2, delay, cooldown, count: diamond ? 3 : 4, radius: 2, life: 400 },
    { type: diamond ? equipment.entity_enchant_diamond_armor : equipment.entity_enchant_armor_by_boss,
      weight: 1, delay, cooldown, count: 3, radius: 2, life: 800 },
    { type: diamond ? equipment.entity_ghost_diamond_axe : equipment.entity_ghost_iron_axe,
      weight: 1, delay: diamond ? 106 : 100, cooldown: 100, count: 20, radius: 6, life: 400, weapon: "axe" },
  ];
}

function castSummons(self: Entity, scope: EntityResources, spells: Spell[], enabled: () => boolean, range: number) {
  const spawn = stageSummons(self, scope);
  const available = (spell: Spell) => spell.weapon === "axe" ? room(self, spell.type, 30, 6) : room(self, spell.type);
  let spell: Spell | undefined, wait = 0, secondSword = false;
  const reset = () => {
    spell = undefined;
    wait = 0;
    secondSword = false;
  };
  scope.interval(() => {
    if (!enabled()) return reset();
    if (!spell && wait > 0) { wait--; return; }
    const target = self.attackTarget;
    if (!target?.isAlive || distance(self.position, target.position) > range) return reset();
    if (!spell) {
      let total = 0;
      for (const option of spells) {
        if (option.weapon === "sword" ? distance(self.position, target.position) < 3 : available(option) <= 0) continue;
        total += option.weight;
        if (Math.random() * total < option.weight) spell = option;
      }
      if (!spell) { wait = 9; return; }
      wait = spell.delay;
      if (spell.weapon === "sword") self.dimension.playSound(vanillaSounds["entity.evoker.cast_spell"], self.position);
    }
    if (--wait > 0) return;
    if (spell.weapon === "sword") {
      spawn(spell.type, ahead(self, target, secondSword ? 2 : 1), spell.life);
      secondSword = !secondSword;
      if (secondSword) { wait = 20; return; }
    } else {
      self.dimension.playSound(vanillaSounds["entity.evoker.prepare_summon"], self.position);
      circle(spawn, spell.type, self.position, Math.min(spell.count, available(spell)), spell.radius, spell.life);
      if (spell.type === equipment.entity_ghost_diamond_axe)
        circle(spawn, spell.type, self.position, Math.min(3, available(spell)), 2, 600);
    }
    wait = spell.cooldown;
    spell = undefined;
  }, 1);
  return reset;
}

export function entitySoul(self: Entity, scope: EntityResources) {
  castSummons(self, scope, soulSpells, () => true, 256);
}

export function enchantSummons(self: Entity, scope: EntityResources, diamond: boolean, enabled: () => boolean) {
  return castSummons(self, scope, equipmentSpells(diamond), enabled, 64);
}

const deepFamily = [entityRef("host_of_deep"), entityRef("host_of_deep_1"), entityRef("host_of_deep_2"),
  entity_shadow_of_deep, entity_elf_of_deep];

// The last shrinking rings extend past the six-second summon mode. Finish an ongoing cast once.
function fangWave(self: Entity, target: Entity | undefined, spawn: Spawn, tick: number) {
  if (tick === 1) self.dimension.playSound(vanillaSounds["entity.evoker.cast_spell"], self.position);
  if (tick === 50 || tick === 78 || tick === 142) self.dimension.playSound(vanillaSounds["entity.evoker.prepare_attack"], self.position);
  if (target?.isAlive && tick >= 50 && tick <= 78 && tick % 2 === 0)
    spawn(vanillaEntities.evoker_fangs, ahead(self, target, (tick - 48) / 2), 22);
  if (tick < 78 || tick > 142 || (tick - 78) % 4) return;
  const radius = 10 - Math.abs(tick - 110) / 4;
  circle(spawn, vanillaEntities.evoker_fangs, self.position, Math.min(23, 4 * radius - 1), radius, 22);
}

// The elf rolls its attack once, unlike the shadow which changes modes on a timer.
function deepElf(elf: Entity, scope: EntityResources) {
  const ranged = Math.random() < 0.5;
  let cooldown: number | undefined;
  const stop = scope.interval(() => {
    if (!elf.isAlive) { stop(); return; }
    if (cooldown) cooldown--;
    const target = elf.attackTarget;
    if (!target?.isAlive || distance(elf.position, target.position) > 70) return;
    const delta = vec.subtract(target.eyePosition, elf.eyePosition);
    const range = vec.length(delta);
    const aim = vec.normalize(delta);
    elf.lookAt(target.eyePosition);
    if (range > (ranged ? 15 : 1.5)) {
      elf.velocity = vec.scale(aim, ranged ? 1 : 2);
      return;
    }
    elf.velocity = vec.of(0, 0, 0);
    // Use the ranged goal's 1–3 s interval between the near and far ends of its 15-block reach.
    const interval = 20 + Math.floor(40 * range / 15);
    if (cooldown === undefined) cooldown = ranged ? interval - 1 : 0;
    if (cooldown || (range && elf.dimension.raycastBlock(elf.eyePosition, aim, range))) return;
    if (ranged) {
      const shot = elf.dimension.spawnEntity(projectile_mind_controller, vec.add(elf.eyePosition, aim), elf);
      shot.velocity = vec.scale(aim, projectile_mind_controller.speed ?? 2);
      cooldown = interval;
    } else {
      target.damage(1, { source: elf, cause: "melee" });
      cooldown = 20;
    }
  }, 1);
}

function deepShadow(shadow: Entity, scope: EntityResources, spawn: Spawn) {
  const id = shadow.id;
  let ranged = Math.random() < 0.5, age = 0, wave = 0;
  const cast: Spawn = (type, position, lifetime) => spawn(type, position, lifetime, shadow);
  const stop = scope.interval(() => {
    if (!world.getEntity(id)?.isAlive) { stop(); return; }
    // Ranged lasts 6 s. Melee lasts 5 s and then enables summons for 6 s.
    if (++age > (ranged ? 120 : 220)) {
      age = 1;
      ranged = Math.random() < 0.5;
      if (wave < 50) wave = 0;
    }
    const target = shadow.attackTarget;
    if (wave >= 50) {
      fangWave(shadow, target, cast, ++wave);
      if (wave === 142) wave = 0;
    }
    if (!target?.isAlive || distance(shadow.position, target.position) > 64) {
      if (wave < 50) wave = 0;
      return;
    }
    const sight = vec.subtract(target.eyePosition, shadow.eyePosition);
    const visible = () => !vec.length(sight) || !shadow.dimension.raycastBlock(shadow.eyePosition, sight, vec.length(sight));
    if (ranged) {
      if (age > 100 || age % 20 || !visible()) return;
      const aim = vec.normalize(sight);
      const shot = cast(projectile_deep_cloud, vec.add(shadow.eyePosition, aim), 100);
      shot.velocity = vec.scale(aim, 0.22);
    } else if (age <= 100) {
      const delta = vec.subtract(target.position, shadow.position);
      shadow.lookAt(target.eyePosition);
      if (vec.length(delta) > 2) {
        const step = vec.scale(vec.normalize(vec.of(delta.x, 0, delta.z)), 0.3);
        shadow.velocity = { ...step, y: shadow.velocity.y };
      } else if (age % 20 === 0 && visible()) {
        target.damage(7, { source: shadow, cause: "melee" });
      }
    } else if (wave < 50 && (wave || distance(shadow.position, target.position) <= 10)) {
      fangWave(shadow, target, cast, ++wave);
    }
  }, 1);
}

function deepTeleport(self: Entity, scope: EntityResources, third: boolean, spawn: Spawn) {
  const seconds = third ? 15 : 20;
  let time = 0, marked: string | undefined;
  scope.interval(() => {
    time = (time + 1) % seconds;
    if (third && time % 5 === 0) {
      for (const player of combatPlayers(self, 128).slice(0, 3)) spawn(vanillaEntities.evoker_fangs, player.position, 22);
    }
    if (time === seconds - 5) {
      const shadows = self.dimension.getEntities({ typeId: entity_shadow_of_deep, location: self.position, radius: 32,
        predicate: shadow => shadow.isAlive && shadow.data.get("dec_boss_owner") === self.id });
      marked = shadows[Math.floor(Math.random() * shadows.length)]?.id;
    }
    if (!marked) return;
    const shadow = world.getEntity(marked);
    if (!shadow?.isAlive || shadow.dimension.id !== self.dimension.id || shadow.data.get("dec_boss_owner") !== self.id) {
      marked = undefined;
      return;
    }
    const particle = time === 0 ? hostOfDeepSpawnParticle : hostOfDeepTipParticle;
    world.spawnParticle(particle.id, { ...shadow.position, dimension: self.dimension.id });
    if (time !== 0) return;
    marked = undefined;
    moveTo(self, shadow.position);
    shadow.remove();
  }, 20);
  scope.interval(() => {
    world.spawnParticle(witherWakeBallParticle.id, { ...self.position, dimension: self.dimension.id });
    for (const target of self.dimension.getEntities({ location: self.position, radius: 4, exclude: [self] })) {
      if (!target.isAlive || target.health === undefined || distance(target.position, self.position) < 1.5) continue;
      if (!deepFamily.some(type => world.matchesType(target, type))) target.addEffect("minecraft:wither", { duration: 120 });
    }
  }, 1);
}

export function hostOfDeep(self: Entity, scope: EntityResources, stage: 1 | 2 | 3) {
  const spawn = stageSummons(self, scope);
  const type = stage === 1 ? entity_elf_of_deep : entity_shadow_of_deep;
  const radius = stage === 1 ? 4 : stage === 2 ? 1 : 5;
  const space = () => room(self, type, stage === 1 ? 6 : 8);
  if (stage !== 1) deepTeleport(self, scope, stage === 3, spawn);
  let elapsed = 0, cooldown = 0, fangs = false;
  scope.interval(() => {
    // Removing summon_mode cancels a pending cast. Only a launched fang wave can outlast it.
    if (self.state !== "idle" && !(fangs && elapsed >= 50)) {
      elapsed = cooldown = 0;
      return;
    }
    if (cooldown > 0) { cooldown--; return; }
    const target = self.attackTarget;
    if (fangs && elapsed >= 50) {
      fangWave(self, target, spawn, ++elapsed);
      if (elapsed < 142) return;
    } else {
      if (!target?.isAlive || distance(self.position, target.position) > 64) { elapsed = 0; return; }
      if (!elapsed) {
        const ready = space() > 0;
        fangs = distance(self.position, target.position) <= 10 && (!ready || Math.random() < 2 / 3);
        if (!fangs && !ready) { cooldown = 9; return; }
      }
      if (fangs) return fangWave(self, target, spawn, ++elapsed);
      if (++elapsed < 80) return;
      if (space() > 0) {
        self.dimension.playSound(vanillaSounds["entity.evoker.prepare_summon"], self.position);
        const child = spawn(type, vec.add(target.position, vec.of(radius, 0, 0)), stage === 1 ? 600 : 1200);
        if (stage === 1) deepElf(child, scope);
        else deepShadow(child, scope, spawn);
      }
    }
    elapsed = 0;
    cooldown = 20;
  }, 1);
}
