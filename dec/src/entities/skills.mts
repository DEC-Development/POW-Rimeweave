import { entity_bat_charger, entity_vampire_bat_by_boss } from "./creatures/summons.mts";
import { system, vec, world, type Entity, type EntityType, type EntityResources } from "@dec-development/rimeweave/runtime";
import * as winter from "./creatures/winter.mts";
import { entity_dragon_head } from "./creatures/devices.mts";
import { item_everlasting_winter_sword } from "../items/melee/sword.mts";
import { entity_abyssal_shadow, entity_elf_of_ash, entity_elf_of_chaos, entity_elf_of_leaves } from "./creatures/spirits.mts";
import { entity_ash_bomb, entity_ash_knight } from "./references.mts";
import { entity_everlasting_winter_crystal } from "./devices.mts";
import { projectile_blizzard_energy, projectile_poison_powder, projectile_wave_energy_inaccurated } from "./projectiles.mts";
import { distance, markerCleanup, moveTo, ownedSpawn, protectOnSpawn } from "./lifecycle.mts";
import { ashAlly, chase, combatPlayers, expireSummon, spawnThorns, swordPhantom, winterAlly } from "./summon-skills.mts";
import { abyssalControllerSpawnParticle, abyssalShadowDisappearParticle, ashHorseHeadTeleportParticle, ashHorseHeadTpSuccessParticle, ashKnightHeadTeleportParticle, ashSwordPhantomParticle, frozenShieldParticle } from "../particles/bursts.mts";
import { winterAxes, winterBlizzardRings, winterCrystal, winterFormation, winterSpreadFormation } from "./winter-ghast-formations.mts";
import { blizzardBigWakeParticle, everlastingWinterBigWakeParticle } from "../particles/trails.mts";
import { winterDespawn } from "./lifecycle.mts";
import { events } from "@dec-development/rimeweave/runtime";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import type { ActionActor } from "@dec-development/rimeweave/entity";
import { enchantSummons } from "./phase-skills.mts";
export { entitySoul, hostOfDeep } from "./phase-skills.mts";

type Actor = ActionActor & { waitTicks(ticks: number): Promise<void> };

export function enchantIllager(self: Entity, scope: EntityResources, stage: 1 | 2 | 3, immunity: () => ReadonlySet<string>) {
  if (stage === 1) {
    protectOnSpawn(self, 100, 100);
    enchantSummons(self, scope, false, () => self.state === "summon");
    return;
  }
  const roar = (radius: number, damage: number, force: number) => {
    const immune = immunity();
    knockbackRoar(self, radius, damage, force, 0.4, target => target.isHostile || immune.has(target.typeId));
  };
  if (stage === 3) {
    if (self.data.get("dec_enchant_roared")) {
      self.actions?.start("attack");
      return;
    }
    const opening = scope.interval(() => {
      opening();
      self.data.set("dec_enchant_roared", true);
      roar(8, 5, 3);
      self.actions?.start("attack");
    }, 40);
    return;
  }
  let summon = Math.random() < 1 / 3;
  let remaining = summon ? 200 : 40;
  const resetCast = enchantSummons(self, scope, true, () => summon);
  scope.interval(() => {
    if (--remaining > 0) return;
    if (summon) resetCast();
    else roar(6, 4, 6);
    summon = Math.random() < 1 / 3;
    remaining = summon ? 200 : 40;
  }, 1);
}

export async function roar(self: Actor, immune: ReadonlySet<string>) {
  await self.waitTicks(10);
  // DEC 的 monster 族按原包名单判定，原版生物才使用宿主的敌对标记。
  knockbackRoar(self, 4, 6, 3, 0.4, target => world.isLocalType(target.typeId) ? immune.has(target.typeId) : target.isHostile);
  await self.waitTicks(8);
  expireSummon(ownedSpawn(self, entity_elf_of_leaves), 400);
  await self.waitTicks(6);
  self.actions.start("normal", { interrupt: true });
}

export function abyssalController(self: Entity, scope: EntityResources) {
  const flash = () => world.spawnParticle(abyssalControllerSpawnParticle.id, { ...self.position, dimension: self.dimension.id });
  if (protectOnSpawn(self, 120)) for (let i = 0; i < 3; i++) flash();
  // 两个控制器状态每刻交替，均在绝对高度 60 生成同一圈气泡。
  const bubbles = [[29, 0], [-29, 0], [0, 29], [0, -29], [-21, -21], [21, -21], [-21, 21], [21, 21]];
  scope.interval(() => {
    const { x, z } = self.position;
    for (const [dx, dz] of bubbles) world.spawnParticle("dec:bubble_line_particle", {
      x: x + dx, y: 60, z: z + dz, dimension: self.dimension.id,
    });
  }, 1);
  let cue = 0;
  scope.interval(() => {
    // Both timelines first fire at 5 s. Summon at the old position before teleporting.
    if (cue % 2 === 0) {
      const angle = Math.random() * 2 * Math.PI;
      for (let i = 0; i < 3; i++) {
        const a = angle + i * 2 * Math.PI / 3;
        const r = 8 + Math.random() * 8;
        const position = vec.add(self.position, vec.of(Math.cos(a) * r, 0, Math.sin(a) * r));
        expireSummon(ownedSpawn(self, entity_abyssal_shadow, position), 200, abyssalShadowDisappearParticle.id);
      }
    }
    if (cue % 6 === 0) {
      flash();
      const target = combatPlayers(self, Infinity)[0];
      if (target) {
        const a = Math.random() * 2 * Math.PI, r = 8 + Math.random() * 8;
        moveTo(self, vec.add(target.position, vec.of(Math.cos(a) * r, 0, Math.sin(a) * r)));
      }
    }
    cue++;
  }, 100);
}

export async function abyssalScatter(self: Actor) {
  // The projectile declarations differ in speed but do not carry Bedrock's uncertainty.
  for (let burst = 0; burst < 7; burst++) {
    await self.waitTicks(10);
    for (let shot = 0; shot < 10; shot++) {
      const target = self.attackTarget;
      if (target?.isAlive && distance(self.position, target.position) <= 64)
        scatterProjectiles(self, projectile_wave_energy_inaccurated, 1, 0.2, 2);
      await self.waitTicks(1);
    }
  }
  self.actions.start("accurate_shoot", { interrupt: true });
}

type Phase = "idle" | "summon" | "attack";

// Selecting the current action again starts a new cycle without interrupting it.
export async function pillager(self: Actor, phase: Phase, duration: number) {
  let next: Phase;
  do {
    await self.waitTicks(duration);
    next = Math.random() < 5 / 8 ? "summon" : "attack";
  } while (next === phase);
  self.actions.start(next, { interrupt: true });
}

export function predatorFlightCue(self: Entity, cue: "climb" | "lock" | "dive" | "pullout", aim: Entity["position"]) {
  if (cue === "lock") {
    world.spawnParticle("dec:bat_dust_spurt_particle", { ...aim, dimension: self.dimension.id });
    return;
  }
  const sound = cue === "dive" ? "entity.phantom.swoop" : cue === "climb" ? "entity.phantom.flap" : "entity.bat.takeoff";
  self.dimension.playSound(vanillaSounds[sound], self.position);
}

export async function predator(self: Actor, phase: Phase, duration: number) {
  // 出生组没有覆盖 variant，默认值 0 同样播放 attack 时间轴，但此时还没有俯冲 AI。
  const cues = phase === "summon" ? [40, 70, 86, 98] : [20];
  const type = phase === "summon" ? entity_vampire_bat_by_boss : entity_bat_charger;
  let next: Phase;
  do {
    for (let elapsed = 0; elapsed < duration; elapsed += 100) {
      let last = 0;
      for (const tick of cues) {
        await self.waitTicks(tick - last);
        const child = ownedSpawn(self, type);
        if (phase !== "summon") chase(child, "bat");
        last = tick;
      }
      await self.waitTicks(100 - last);
    }
    next = Math.random() < 0.5 ? "summon" : "attack";
  } while (next === phase);
  self.actions.start(next, { interrupt: true });
}


export async function choose<Name extends string>(self: ActionActor<Name> & Actor, current: Name, ticks: number, pick: () => Name) {
  let next: Name;
  do {
    await self.waitTicks(ticks);
    next = pick();
  } while (next === current);
  self.actions.start(next, { interrupt: true });
}

export function ashSwordVolley(self: Entity) {
  const { x, y, z } = self.position;
  const side = vec.normalize({ x: self.viewDirection.z, y: 0, z: -self.viewDirection.x });
  for (const [offset, height] of [[3, 1], [-3, 1], [1.7, 2.2], [-1.7, 2.2]]) {
    swordPhantom(self, { x: x + side.x * offset, y: y + height, z: z + side.z * offset });
  }
}

export function ashThorn(self: Entity) {
  const target = combatPlayers(self, 64)[0];
  if (target) winterSpreadFormation(self, target.position, "blackstone");
}

export function ashHitGround(self: Entity) {
  self.dimension.playSound(vanillaSounds["entity.generic.explode"], self.position);
}

export function ashGroundStrike(self: Entity) {
  winterSpreadFormation(self, self.position, "blackstone");
}

export function ashHorse(self: Entity, scope: EntityResources) {
  protectOnSpawn(self, 100, 100);
  const protectKnight = () => {
    // protect_knight 的 @e 仅按类型筛选，和附近 5 格的下马技能判定无关。
    for (const knight of self.dimension.getEntities({ typeId: entity_ash_knight })) {
      if (knight.isAlive) knight.addEffect("minecraft:resistance", { duration: 40, amplifier: 7 });
    }
  };
  protectKnight();
  scope.interval(protectKnight, 100);
  // Sprint is driven by has_target, independently of the 12 s melee and 2 s summon timers.
  let sprint = 0;
  scope.interval(() => {
    const target = self.attackTarget;
    if (!target?.isAlive || ashAlly(target)) { sprint = 0; return; }
    sprint = (sprint + 1) % 200;
    if (sprint === 10) self.addEffect("minecraft:speed", { duration: 40, amplifier: 3, showParticles: false });
    if (sprint >= 10 && sprint <= 50 && sprint % 5 === 0) spawnThorns(self, [self.position], "blackstone");
  }, 1);
}

function ashCast(self: Entity, knight: boolean) {
  const target = self.attackTarget;
  if (!target?.isAlive || distance(self.position, target.position) > 64 || ashAlly(target)) return;
  const room = (type: EntityType) => 8 - self.dimension.getEntities({ typeId: type, location: self.position, radius: 16,
    predicate: child => child.isAlive }).length;
  const chaos = knight && room(entity_elf_of_chaos) > 0 && (room(entity_elf_of_ash) <= 0 || Math.random() < 1 / 3);
  const type = chaos ? entity_elf_of_chaos : knight ? entity_elf_of_ash : entity_ash_bomb;
  const count = Math.min(chaos ? 1 : 2, room(type));
  if (count > 0) self.dimension.playSound(vanillaSounds["entity.evoker.prepare_summon"], self.position);
  for (let i = 0; i < count; i++) {
    const position = vec.add(self.position, vec.of(chaos ? 2 : i ? -10 : 10, 0, 0));
    expireSummon(ownedSpawn(self, type, position), 1200);
  }
}

export async function ashSummon(self: Actor, knight: boolean, pick: () => string) {
  let next: string;
  do {
    await self.waitTicks(knight ? 40 : 36);
    ashCast(self, knight);
    await self.waitTicks(knight ? 40 : 4);
    if (knight) ashCast(self, true);
    next = pick();
  } while (next === "summon");
  self.actions.start(next, { interrupt: true });
}

export function dragonHeads(self: Entity) {
  const { x, y, z } = self.position;
  const side = vec.normalize({ x: self.viewDirection.z, y: 0, z: -self.viewDirection.x });
  for (const [offset, height] of [[0, 2], [0, -2], [2, 0], [-2, 0]]) {
    self.dimension.spawnEntity(entity_dragon_head, { x: x + side.x * offset, y: y + height, z: z + side.z * offset }, self);
  }
}

export function scatterProjectiles(self: Entity, type: EntityType, count: number, speed: number, spread: number) {
  const aim = self.attackTarget ? vec.normalize(vec.subtract(self.attackTarget.eyePosition, self.eyePosition)) : self.viewDirection;
  const jitter = () => (Math.random() - 0.5) * spread;
  for (let i = 0; i < count; i++) {
    const direction = vec.normalize(vec.add(aim, { x: jitter(), y: jitter(), z: jitter() }));
    const projectile = self.dimension.spawnEntity(type, vec.add(self.eyePosition, direction), self);
    projectile.velocity = vec.scale(direction, speed);
  }
}

export function poisonBurst(self: Entity) {
  scatterProjectiles(self, projectile_poison_powder, 20, 0.9, 0.7);
}

export function knockbackRoar(self: Entity, radius: number, damage: number, horizontal: number, vertical: number, immune: (target: Entity) => boolean) {
  for (const target of self.dimension.getEntities({ location: self.position, radius, exclude: [self] })) {
    if (!target.isAlive || target.health === undefined || immune(target)) continue;
    const dx = target.position.x - self.position.x, dz = target.position.z - self.position.z;
    const length = Math.hypot(dx, dz) || 1;
    target.damage(damage, { cause: "melee", source: self });
    if (target.isAlive) target.applyImpulse({ x: dx * horizontal / length, y: vertical, z: dz * horizontal / length });
  }
}

export function winterProtection(self: Entity, scope: EntityResources) {
  const before = events.entity.hurt.before;
  if (!before.supported) return;
  scope.own(before.subscribe(event => {
    if (event.entity.id !== self.id || !event.source) return;
    const source = world.getEntity(event.source.id);
    if (source && winterAlly(source)) event.cancel();
  }));
}

export function winterRoar(self: Entity) {
  knockbackRoar(self, 5, 8, 4, 3, winterAlly);
}

export function winterShadow(self: Entity) {
  winterDespawn(ownedSpawn(self, winter.entity_everlasting_winter_shadow), 2400);
}

// The two wake trails overlap. dec:sustain_damage queries the current position
// ten times at two-tick intervals for each impulse, without a per-target hit list.
async function winterDash(self: Actor) {
  for (let tick = 1; tick <= 60; tick++) {
    await self.waitTicks(1);
    if (!self.attackTarget?.isAlive) return;
    if (tick === 15 || tick === 35) self.actions.start("sprint_pose", { interrupt: true });
    if (tick >= 15 && tick < 55 && tick % 2 === 1) {
      self.emit(everlastingWinterBigWakeParticle.id);
      self.emit(blizzardBigWakeParticle.id);
    }
    if (tick >= 35 && tick < 55) self.emit(blizzardBigWakeParticle.id);
    if (tick === 18 || tick === 38) {
      const nearest = winterPlayers(self).sort((a, b) => distance(a.position, self.position) - distance(b.position, self.position))[0];
      if (nearest) self.lookAt(nearest.eyePosition);
      winterShadow(self);
    }
    if (tick === 20 || tick === 40) {
      self.playSound(vanillaSounds["entity.player.attack.strong"], { volume: 10 });
      const { x, z } = self.viewDirection;
      const scale = 5 / (Math.hypot(x, z) + 0.000001);
      self.applyImpulse(vec.of(x * scale, 0, z * scale));
    }
    if (tick < 20 || tick >= 60 || tick % 2) continue;
    for (const victim of self.dimension.getEntities({ location: self.position, radius: 2, exclude: [self] })) {
      if (!victim.isAlive || victim.health === undefined || winterAlly(victim) ||
        ["minecraft:item", "minecraft:painting", "minecraft:armor_stand"].includes(victim.typeId)) continue;
      victim.damage(12, { damageType: "minecraft:freeze", source: self });
    }
  }
}

const winterGhastSummonOffsets = [[20, 0], [-20, 0], [0, 20], [0, -20], [13, 13], [-13, 13], [-13, -13], [13, -13]] as const;

function winterPlayers(self: Entity) {
  return world.getPlayers().filter(player => player.isAlive && player.dimension.id === self.dimension.id &&
    player.gameMode !== "creative" && player.gameMode !== "spectator" && distance(player.position, self.position) <= 64);
}

function winterShadows(self: Entity) {
  return self.dimension.getEntities({ typeId: winter.entity_everlasting_winter_shadow, location: self.position, radius: 64,
    predicate: shadow => shadow.isAlive });
}

export function winterBlizzardCamera() {
  const players = world.getPlayers().filter(player => player.isAlive && player.gameMode !== "creative" && player.gameMode !== "spectator");
  const player = players[Math.floor(Math.random() * players.length)];
  try {
    player?.runCommand("camera @s fade time 10 0 10 color 180 180 200");
  } catch {
    // Camera fade is a Bedrock command.
  }
}

// DecServer.everlastingWinterGhastBlizzard checks for shadows before every round,
// but only teleports to one starting with the second round.
export async function winterBlizzard(self: Actor) {
  for (let round = 0; self.isAlive && self.attackTarget?.isAlive; round++) {
    const shadows = winterShadows(self);
    if (!shadows.length) return;
    if (round > 0) winterShadowStep(self, shadows);
    const first = winterPlayers(self)[0];
    if (!first) return;
    const facing = vec.normalize(vec.subtract(first.position, self.position));
    self.lookAt(vec.add(self.eyePosition, facing));
    self.actions.start("float_pose", { interrupt: true });
    self.addEffect("minecraft:levitation", { duration: 130, showParticles: false });
    const fire = winterBlizzardRings(self, projectile_blizzard_energy, facing, round);
    const interval = Math.max(5 - round, 1);
    for (let tick = 0; tick < 110; tick += interval) {
      const players = winterPlayers(self);
      if (!players.length || !self.attackTarget?.isAlive) return;
      fire(tick, players[Math.floor(Math.random() * players.length)].position);
      await self.waitTicks(interval);
    }
  }
}

// minecraft:from_boss applies follow_mob to either phase. Only phase one is
// also targeted by animation.frozen_ghast.from_boss's 0.1-block teleport.
function winterFrozenGhast(self: Entity, ghast: Entity, firstPhase: boolean) {
  world.spawnParticle(frozenShieldParticle.id, { ...ghast.position, dimension: ghast.dimension.id });
  expireSummon(ghast, 600);
  const ownerId = self.id, id = ghast.id;
  // The 80 ms loop fires at 20 and 60 ms. Both cues can fall in one game tick.
  let nextMoveMs = 20;
  const follow = system.runInterval(() => {
    const child = world.getEntity(id), owner = world.getEntity(ownerId);
    if (!child?.isAlive || !owner?.isAlive || owner.dimension.id !== child.dimension.id) { system.clearRun(follow); return; }
    if (!firstPhase) {
      const delta = vec.subtract(owner.position, child.position);
      const range = vec.length(delta);
      if (range > 1 && range <= 64 && !child.attackTarget?.isAlive) child.velocity = vec.scale(vec.normalize(delta), 0.02);
      return;
    }
    nextMoveMs -= 50;
    while (nextMoveMs <= 0) {
      nextMoveMs += 40;
      const delta = vec.subtract(owner.position, child.position);
      if (vec.length(delta) > 64) continue;
      child.lookAt(owner.position);
      const next = vec.add(child.position, vec.scale(vec.normalize(delta), 0.1));
      if (child.dimension.getBlock(next)?.typeId === "minecraft:air") moveTo(child, next);
    }
  }, 1);
}

export function winterAvoidSkill(self: Entity) {
  self.dimension.playSound(vanillaSounds["block.conduit.activate"], self.position);
  const choice = Math.floor(Math.random() * 3);
  if (choice === 0) {
    const laser = Math.random() >= 4 / 5;
    winterFormation(self, self.position, laser ? "laser" : "ice", 1 + Math.floor(Math.random() * 8));
  } else if (choice === 1) {
    const [x, z] = winterGhastSummonOffsets[Math.floor(Math.random() * winterGhastSummonOffsets.length)];
    const ghast = ownedSpawn(self, winter.entity_frozen_ghast, vec.add(self.position, vec.of(x, 6, z)));
    winterFrozenGhast(self, ghast, true);
  } else winterCrystal(ownedSpawn(self, entity_everlasting_winter_crystal));
}

export function winterShadowStep(self: Entity, shadows = winterShadows(self)) {
  if (!shadows.length) return;
  const shadow = shadows[Math.floor(Math.random() * shadows.length)];
  moveTo(self, shadow.position);
  winterDespawn(shadow, 4);
}

type WinterApproach = "melee" | "roar" | "sprint";
type WinterAction = WinterApproach | "idle" | "avoid" | "blizzard";
type WinterPose = "laser_pose" | "sprint_pose" | "float_pose";

export async function winterApproach(
  self: ActionActor<WinterAction | WinterPose> & Pick<Actor, "waitTicks">,
  approach: WinterApproach,
  pick: () => WinterAction,
) {
  self.equip("mainhand", { item: item_everlasting_winter_sword, count: 1 });
  let next: WinterAction;
  do {
    winterShadowStep(self);
    if (approach === "roar") {
      self.dimension.playSound(vanillaSounds["entity.warden.roar"], self.position);
      await self.waitTicks(10);
      if (self.attackTarget?.isAlive) winterRoar(self);
      await self.waitTicks(10);
    } else if (approach === "sprint") await winterDash(self);
    else await self.waitTicks(100);
    if (!self.attackTarget?.isAlive) return;
    next = pick();
  } while (next === approach);
  self.actions.start(next, { interrupt: true });
}


export function winterSecondSummons(self: Entity) {
  const { left, up } = winterAxes(self.viewDirection);
  const offsets = [vec.scale(left, 6), vec.scale(left, -6), vec.scale(up, 6), vec.scale(up, -6)];
  for (let i = 0; i < 3; i++) {
    const roll = Math.floor(Math.random() * 8);
    const type = roll < 4 ? winter.entity_frozen_shadow : winter.entity_frozen_ghast;
    const child = ownedSpawn(self, type, vec.add(self.position, offsets[roll % 4]));
    if (roll < 4) chase(child, "shadow");
    else {
      child.rotation = self.rotation;
      winterFrozenGhast(self, child, false);
    }
  }
}

export function winterSecondFormation(self: Entity, marker: Entity, laser: boolean) {
  const player = combatPlayers(marker, 64)[0];
  if (player) winterSpreadFormation(self, player.position, laser ? "laser" : "ice");
}

export function ashHeadSkills(self: Entity, scope: EntityResources, anchor: EntityType, firstTeleport: number, period: number, knight: boolean) {
  scope.interval(() => {
    if (!knight) {
      spawnThorns(self, [vec.add(self.position, vec.of(0, -1, 0))], "blackstone");
      return;
    }
    if (!combatPlayers(self, 64).length) return;
    const position = vec.add(self.position, vec.of(0, 2, 0));
    swordPhantom(self, position);
    world.spawnParticle(ashSwordPhantomParticle.id, { ...position, dimension: self.dimension.id });
    ashGroundStrike(self);
  }, knight ? 140 : 40);

  function teleport() {
    const players = combatPlayers(self, 70);
    const target = players[Math.floor(Math.random() * players.length)];
    const warning = knight ? ashKnightHeadTeleportParticle : ashHorseHeadTeleportParticle;
    world.spawnParticle(warning.id, { ...self.position, dimension: self.dimension.id });
    if (!target) return;
    const marker = ownedSpawn(self, anchor, vec.add(target.position, vec.of(0, 1, 0)));
    const release = markerCleanup(scope, marker);
    let age = 0;
    const warn = scope.interval(() => {
      // 骑士锚点在每个 0.2 秒周期的 0.1 秒处提示，马头锚点每刻提示。
      if (knight && ++age % 4 !== 2) return;
      if (marker.isAlive) world.spawnParticle(warning.id, { ...marker.position, y: marker.position.y + (knight ? 0 : 3), dimension: marker.dimension.id });
    }, 1);
    const stop = scope.interval(() => {
      stop();
      warn();
      if (!marker.isAlive || distance(marker.position, self.position) > 64) { release(); return; }
      moveTo(self, marker.position);
      release();
      if (knight) {
        const roar = scope.interval(() => {
          roar();
          knockbackRoar(self, 7, 13, 2, 0.4, ashAlly);
        }, 10);
      } else {
        world.spawnParticle(ashHorseHeadTpSuccessParticle.id, { ...self.position, dimension: self.dimension.id });
        for (const victim of self.dimension.getEntities({ location: self.position, radius: 7, exclude: [self] })) {
          if (!victim.isAlive || victim.health === undefined || victim.typeId === "minecraft:item" || ashAlly(victim)) continue;
          victim.damage(7, { cause: "magic", source: self });
          if (victim.isAlive) victim.addEffect("minecraft:wither", { duration: 120, amplifier: 0 });
        }
      }
    }, knight ? 40 : 60);
  }
  const stop = scope.interval(() => { stop(); teleport(); scope.interval(teleport, period); }, firstTeleport);
}
