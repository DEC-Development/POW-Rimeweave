import { entity, motion } from "@dec-development/rimeweave/entity";
import { itemRef } from "@dec-development/rimeweave/resource";
import {
  events,
  system,
  vec,
  world,
  type Dimension,
  type Entity,
  type EntityResources,
  type Vector3,
} from "@dec-development/rimeweave/runtime";
import {
  vanillaDamageTypes,
  vanillaEffects,
  vanillaEntities,
} from "@dec-development/rimeweave/vanilla";

const blade = itemRef("sun_worshipping_sword");
const landing = 2.7 * 20;
const fading = landing + 60 * 20;
const fadeTime = 3 * 20;

function wieldsBlade(entity: Entity) {
  return (
    entity.typeId === vanillaEntities.player &&
    world.matchesType(world.getPlayer(entity.id)?.equipment.get("mainhand"), blade)
  );
}

// 伤害可能同步触发另一名玩家的套装反击。只在原事件作用期间排除施术者。
export function withSkillUser(player: Entity, attack: () => void) {
  const added = player.addTag("skill_user");
  try {
    attack();
  } finally {
    if (added) player.removeTag("skill_user");
  }
}

export function canHit(entity: Entity): boolean {
  if (
    entity.typeId === vanillaEntities.item ||
    world.matchesType(entity, blazingSun) ||
    !entity.health
  )
    return false;
  const tags = entity.tags;
  return !tags.includes("wbmsyh") && !tags.includes("skill_user");
}

// WPB/animations/EPIC/blazing_sun.animation.json，标记可被 attack1/2 消耗，下一次脉冲才补上。
function refreshMarks(sun: Entity, marked: Set<string>) {
  const origin = sun.position;
  for (const target of sun.nearbyEntities(16)) {
    if (!target.health || world.matchesType(target, blazingSun)) continue;
    const distance = vec.distance(origin, target.position);
    const tags = target.tags;
    const protectedTeam = tags.includes("wbmsyh");
    const empowered = wieldsBlade(target) && (distance <= 6 || tags.includes("blazing_sun"));
    if (empowered && !tags.includes("blazing_sun")) {
      target.addTag("blazing_sun");
      marked.add(target.id);
    } else if (!empowered && tags.includes("blazing_sun")) {
      target.removeTag("blazing_sun");
    }
    if (!protectedTeam) {
      const inRange = !empowered && distance < 5;
      if (inRange && !tags.includes("blazing_sun_target")) {
        target.addTag("blazing_sun_target");
        marked.add(target.id);
      } else if (!inRange && tags.includes("blazing_sun_target")) {
        target.removeTag("blazing_sun_target");
      }
    } else if (distance <= 3 && empowered) {
      target.addEffect(vanillaEffects.invisibility, {
        duration: 60,
        amplifier: 255,
        showParticles: false,
      });
    }
  }
}

export function sunDamage(target: Entity, amount: number, source?: Entity) {
  target.damage(amount, { source, damageType: vanillaDamageTypes.out_of_world });
}

export function hinder(target: Entity, duration: number) {
  const effect = { duration, amplifier: 255, showParticles: false };
  target.addEffect(vanillaEffects.slowness, effect);
  target.addEffect(vanillaEffects.weakness, effect);
}

function targets(dimension: Dimension, location: Vector3) {
  return dimension.getEntities({
    location,
    radius: 5,
    predicate: (target) => {
      const tags = target.tags;
      return !!target.health && !tags.includes("wbmsyh") && !tags.includes("blazing_sun");
    },
  });
}

function burst(dimension: Dimension, location: Vector3, source?: Entity) {
  for (const target of targets(dimension, location)) sunDamage(target, 50, source);
}

function defend(sun: Entity) {
  const origin = sun.position;
  const nearby = targets(sun.dimension, origin);
  nearby.sort((a, b) => vec.distance(a.position, origin) - vec.distance(b.position, origin));
  if (nearby[0]) hinder(nearby[0], 20);
  for (const target of nearby.slice(0, 3)) sunDamage(target, 10, sun);
}

function trackSun(sun: Entity, resources: EntityResources) {
  let age = sun.data.get<number>("sunlight_age") ?? 0;
  sun.addTag("wbmsyh");
  const marked = new Set<string>();
  resources.own(() => {
    for (const id of marked) {
      const target = world.getEntity(id);
      if (!target || target.nearbyEntities(6, { typeId: blazingSun, exclude: [sun] }).length) continue;
      target.removeTag("blazing_sun_target");
      target.removeTag("blazing_sun");
    }
  });
  if (age === 0) {
    for (const target of targets(sun.dimension, sun.position)) {
      target.addEffect(vanillaEffects.slowness, {
        duration: 120,
        amplifier: 3,
        showParticles: false,
      });
    }
  }
  // 时间轴从 0.05 秒起，每 0.1 秒标记一次。落地伤害在第 54 刻。
  resources.interval(() => {
    age++;
    if (age % 2 === 1) {
      refreshMarks(sun, marked);
      return;
    }
    if (age >= fading + fadeTime) {
      burst(sun.dimension, sun.position, sun);
      sun.remove();
      return;
    }
    sun.data.set("sunlight_age", age);
    if (age === landing) {
      for (const target of targets(sun.dimension, sun.position)) {
        hinder(target, 80);
        sunDamage(target, 30, sun);
      }
    }
  }, 1);

  function protectedFrom(sourceId?: string) {
    if (age < landing || age >= fading) return true;
    const attacker = sourceId && world.getEntity(sourceId);
    return attacker && (attacker.tags.includes("wbmsyh") || attacker.tags.includes("blazing_sun"));
  }
  const hurt = events.entity.hurt;
  if (hurt.before.supported)
    resources.own(
      hurt.before.subscribe((event) => {
        if (event.entity.id === sun.id && protectedFrom(event.source?.id)) event.cancel();
      }),
    );
  if (hurt.after.supported)
    resources.own(
      hurt.after.subscribe((event) => {
        if (event.entity.id !== sun.id || !sun.isAlive) return;
        if (protectedFrom(event.source?.id)) {
          sun.health = sun.health! + event.amount;
          return;
        }
        const magic = event.cause === "magic" || event.cause === "indirectMagic";
        const melee = ["melee", "entityAttack", "player", "mob"].includes(event.cause);
        if (!melee && !magic) return;
        // 倍率已由 damageResistance 处理，补回原固定减伤乘以相应倍率的部分。
        sun.health = sun.health! + Math.min(event.amount, magic ? 2 * 0.6 : 5 * 0.5);
        defend(sun);
      }),
    );
}

// 按 WPR 的出场关键帧换算为游戏刻，末帧保持到耀阳消散。
const descend = motion.hold(
  motion.clip(
    70,
    motion.rotate("all", 3.13388, 17.22575, 12.0252),
    motion.move(
      "all",
      motion.at(0, 193, 1112, 0),
      motion.at(2.3333 * 20, 193, 1112, 0),
      motion.at(2.7083 * 20, 24, -14, -6),
      motion.at(60, 23, -18, -6),
    ),
    motion.rotate("c1", motion.at(0, 0, 0, 0), motion.at(60, 0, 360, 0)),
    motion.scale("c1", motion.at(0, 0, 0, 0), motion.at(10, 1, 1, 1)),
    motion.rotate("c1p1", motion.at(0, 0, 0, 0), motion.at(60, 0, 90, 0)),
    motion.scale(
      "c1p1",
      motion.at(0, 0, 0, 0),
      motion.at(0.2917 * 20, 1, 1, 1),
      motion.at(0.4167 * 20, 1.2, 1, 1.2),
      motion.at(0.6667 * 20, 1, 1, 1),
    ),
    motion.rotate("c1p2", motion.at(0, 0, 0, 0), motion.at(60, 0, 90, 0)),
    motion.scale(
      "c1p2",
      motion.at(0, 0, 0, 0),
      motion.at(10, 1, 1, 1),
      motion.at(12.5, 1.2, 1, 1.2),
      motion.at(17.5, 1, 1, 1),
    ),
    motion.rotate("c1p3", motion.at(0, 0, 0, 0), motion.at(70, 0, 720, 0)),
    motion.scale("c1p3", motion.at(0, 0, 0, 0), motion.at(12.5, 1, 1, 1)),
  ),
);

export const blazingSun = entity("blazing_sun", {
  spawnable: false,
  health: 200,
  bossBar: { name: "§e>耀阳<", range: 6, darkenSky: false },
  size: { width: 2.25, height: 6 },
  // 原值超过 RW 上限，取满击退抗性。
  knockbackResistance: 1,
  damageResistance: { melee: 0.5, magic: 0.4 },
  client: {
    geometry: "geometry.blazing_sun",
    texture: "textures/entity/blazing_sun_2",
    render: { material: { blend: "translucent" } },
    clips: { descend },
  },
  actions: { idle: { play: "descend", movement: 0 } },
  on: { load: trackSun },
});

// 提前击破时原实体已经离场，保留最后的位置执行三秒后的终结伤害。
if (events.entity.death.supported)
  events.entity.death.subscribe(({ entity, position, dimensionId }) => {
    if (!world.matchesType(entity, blazingSun) || !position || !dimensionId) return;
    const handle = system.runInterval(() => {
      system.clearRun(handle);
      burst(world.getDimension(dimensionId), position);
    }, fadeTime);
  });
