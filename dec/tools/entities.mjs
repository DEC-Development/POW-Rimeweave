import {
  custom,
  variants,
  missiles,
  clients,
  geometry,
  texture,
  label,
  zh,
  short,
  declare,
  header,
  note,
  items,
  icon,
  ticks,
} from "./catalog.mjs";
import { bp, json, read, write } from "./source.mjs";
import { join } from "node:path";
import { wave, nativeEquipment } from "./waves.mjs";

// 每种射弹直接绑定自己的命中方法。原生基岩实体保留原有命中行为。
const impacts = {
  bullet_by_ghost_flintlock: "ghostBullet",
  bullet_by_lava_flintlock: "lavaBullet",
  bullet_by_star_flintlock: "starBullet",
  bullet_by_storm_flintlock: "stormBullet",
  bullet_by_everlasting_winter_flintlock: "snowBullet",
  lava_dart: "lavaDart",
  lapis_bullet: "lapisBullet",
  storm_fuse: "stormFuse",
  thunder_ball: "thunderBall",
  gas_bomb: "gas",
  smoke_bomb: "smoke",
  concentrated_ice: "ice",
  concentrated_ice_big: "largeIce",
  growing_energy_ray: "blossom",
  nightmare_ray: "nightmareRay",
  nightmare_spore: "nightmareSpore",
  sticky_ash: "stickyAsh",
  winter_energy: "winterEnergy",
  everlasting_winter_dart: "winterDart",
  dragon_fireball_by_player: "dragonBreath",
  deep_energy: "deepCloud",
};

function snowPatterns() {
  const patterns = Array.from({ length: 6 }, (_, i) => {
    const path = join(bp, "functions/entity/snow_energy_spawn", String(i + 1) + ".mcfunction");
    return read(path)
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter((s) => s && !s.startsWith("#"))
      .map((line) => {
        const parts = line.match(/^summon dec:snow_energy_fuse ~(-?\d+)?~~(-?\d+)?$/);
        if (!parts) throw Error("未知雪阵偏移 " + line);
        return [Number(parts[1] ?? 0), Number(parts[2] ?? 0)];
      });
  });
  write("src/generated/snow.json", JSON.stringify(patterns) + "\n");
}
import { spawns } from "./spawns.mjs";
import { nativeRangedProjectiles, targetFamilies } from "../../framework/lib/compiler/entities/ai.mts";

// 各版本行为包同时存在 camelCase 和 snake_case。这里统一到 SDK 的单位和字段名。
function explosion(value) {
  if (!value) return;
  return {
    power: value.power ?? 3,
    fire: value.causesFire ?? value.causes_fire ?? false,
    breaksBlocks: value.breaks_blocks ?? value.breaksBlocks ?? true,
    mobGriefing: value.destroy_affected_by_griefing ?? value.destroyAffectedByGriefing ?? false,
  };
}
function fuse(c) {
  const v = c["minecraft:explode"],
    seconds = v?.fuseLength ?? v?.fuse_length;
  if (!(v?.fuseLit ?? v?.fuse_lit) || typeof seconds !== "number") return;
  return { ticks: Math.max(1, ticks(seconds)), explosion: explosion(v) };
}
function experience(x) {
  const reward = x.c["minecraft:experience_reward"]?.on_death;
  if (reward == null) return;
  const value = String(reward)
    .replace(/^query\.last_hit_by_player\s*\?\s*/, "")
    .replace(/\s*:\s*0$/, "");
  const range = value.match(/^Math\.Random\((\d+),(\d+)\)$/i);
  if (range) return [+range[1], +range[2]];
  if (/^\d+$/.test(value)) return [+value, +value];
  const perItem = value.match(
    /^(\d+) \+ \(query\.equipment_count \* Math\.Random\((\d+),(\d+)\)\)$/,
  );
  if (perItem) return [+perItem[1], +perItem[1]];
  note(x.path, "经验受装备、年龄或变种影响，Java 仅还原基础值");
  const base = value.match(/^(\d+)\s*\+/)?.[1] ?? value.match(/is_baby \? \d+ : (\d+)/)?.[1];
  if (base) return [+base, +base];
}
function targets(value) {
  const families = new Set();
  function visit(node) {
    if (!node || typeof node !== "object") return;
    if (
      node.test === "is_family" &&
      !["!=", "not"].includes(node.operator) &&
      targetFamilies.includes(node.value)
    )
      families.add(node.value);
    for (const child of Object.values(node)) visit(child);
  }
  visit(value);
  return [...families];
}
function goals(x, entity) {
  const result = [];
  const types = {
    float: "float",
    random_stroll: "wander",
    random_look_around: "randomLook",
    look_at_player: "lookAtPlayer",
    hurt_by_target: "retaliate",
    melee_attack: "meleeAttack",
    ranged_attack: "rangedAttack",
    flee_sun: "fleeSun",
    panic: "panic",
    nearest_attackable_target: "nearestTarget",
    avoid_mob_type: "avoid",
    leap_at_target: "leapAtTarget",
    move_towards_target: "moveTowardsTarget",
    look_at_target: "lookAtTarget",
    follow_parent: "followParent",
    float_wander: "wander",
    random_swim: "wander",
    swim_wander: "wander",
    tempt: "tempt",
    slime_attack: "meleeAttack",
    slime_float: "float",
    charge_attack: "meleeAttack",
  };
  for (const [name, kind] of Object.entries(types)) {
    const b = x.c["minecraft:behavior." + name];
    if (!b) continue;
    if (["wander", "float", "meleeAttack"].includes(kind) && result.some((v) => v.kind === kind))
      continue;
    const goal = { kind, priority: Math.max(0, b.priority ?? 0) };
    if (
      [
        "wander",
        "panic",
        "fleeSun",
        "meleeAttack",
        "rangedAttack",
        "followParent",
        "moveTowardsTarget",
      ].includes(kind) &&
      b.speed_multiplier > 0
    )
      goal.speedMultiplier = b.speed_multiplier;
    if (kind === "wander" && b.interval > 0) goal.interval = b.interval;
    if (kind === "tempt") {
      goal.items = b.items.map((v) =>
        v.includes(":") ? v : (items.some((x) => x.local === v) ? "dec:" : "minecraft:") + v,
      );
      goal.speedMultiplier = b.speed_multiplier ?? 1;
    }
    if (kind === "meleeAttack") {
      if (!entity.attackDamage) continue;
      goal.trackTarget = b.track_target;
    }
    if (kind === "rangedAttack") {
      const id = x.c["minecraft:shooter"]?.def;
      if (!missiles.has(id) && !nativeRangedProjectiles.has(id)) {
        note(x.path, "远程攻击缺少射弹 " + id);
        continue;
      }
      goal.projectile = id;
      if (b.burst_shots > 1) {
        goal.burstShots = b.burst_shots;
        // 小于一刻的指令间隔在 Java 按一刻处理。
        goal.burstInterval = Math.max(1, ticks(b.burst_interval ?? 0.05));
      }
      if (b.attack_interval_max !== undefined) goal.maxInterval = ticks(b.attack_interval_max);
      goal.interval = ticks(b.attack_interval ?? b.attack_interval_min ?? 1);
      goal.distance = b.attack_radius ?? 10;
    }
    if (kind === "lookAtPlayer") {
      goal.distance = b.look_distance || undefined;
      goal.probability = b.probability === undefined ? undefined : Math.min(1, b.probability);
    }
    if (["avoid", "nearestTarget"].includes(kind)) {
      goal.targets = targets(b.entity_types);
      if (!goal.targets.length) continue;
      if (kind === "avoid") {
        goal.distance = b.max_dist ?? b.entity_types?.[0]?.max_dist ?? 6;
        goal.walkSpeed = b.walk_speed_multiplier || undefined;
        goal.sprintSpeed = b.sprint_speed_multiplier || undefined;
      } else goal.mustSee = b.must_see;
    }
    if (
      !entity.movement &&
      ![
        "float",
        "lookAtPlayer",
        "rangedAttack",
        "nearestTarget",
        "retaliate",
        "lookAtTarget",
      ].includes(kind)
    )
      continue;
    result.push(goal);
  }
  // 同优先级的互斥目标在各平台排序不同，保留相对顺序并稳定消解冲突。
  result.sort((a, b) => a.priority - b.priority);
  let last = -1;
  for (const goal of result) last = goal.priority = Math.max(goal.priority, last + 1);
  return result;
}
// 按确定的双向计时器使用框架自带的状态机，每次切换重新选取本阶段的 AI。
function attackPhases(x, entity) {
  if (x.local === "leaves_golem") {
    const groups = x.data.component_groups;
    const spawn = groups["minecraft:spawn"],
      normal = groups["minecraft:normal_attack"],
      roaring = groups["minecraft:roaring"];
    const roar = roaring["minecraft:behavior.knockback_roar"];
    if (
      roar.damage_filters?.test !== "is_family" ||
      roar.damage_filters.value !== "monster" ||
      roar.damage_filters.operator !== "!="
    )
      throw Error("树叶傀儡咆哮筛选已改变");
    const base = { ...x.c };
    delete base["minecraft:behavior.melee_attack"];
    entity.actions = {
      idle: {
        behaviors: goals({ ...x, c: { ...base, ...spawn } }, entity),
        duration: ticks(spawn["minecraft:timer"].time),
        next: "normal",
      },
      normal: {
        behaviors: goals({ ...x, c: { ...base, ...normal } }, entity),
        duration: ticks(normal["minecraft:timer"].time),
        next: "roar",
      },
      roar: { behaviors: goals({ ...x, c: { ...base, ...roaring } }, entity) },
    };
    entity.java.spawnProtection = ticks(spawn["minecraft:timer"].time);
    entity.java.spawnSlowness = ticks(spawn["minecraft:timer"].time);
    entity.java.phaseRoar = {
      state: "roar",
      next: "normal",
      duration: ticks(roar.duration),
      attackAt: ticks(roar.attack_time),
      radius: roar.knockback_range,
      damage: roar.knockback_damage,
      knockback: roar.knockback_strength,
      excluded: custom
        .filter((v) => v.c["minecraft:type_family"]?.family?.includes("monster"))
        .map((v) => v.id),
    };
    return;
  }
  if (["king_of_pillager", "predators"].includes(x.local)) {
    const groups = x.data.component_groups;
    const choice = x.data.events["minecraft:change_attack"];
    const random = choice.randomize ?? choice.sequence?.[0]?.randomize;
    if (!random || random.length !== 2) throw Error(x.id + " 随机阶段异常");
    const mapped = { "minecraft:summon_mode": "summon", "minecraft:attack_mode": "attack" };
    entity.java.randomPhases = random.map((branch) => ({
      state: mapped[branch.add.component_groups[0]],
      weight: branch.weight ?? 1,
    }));
    if (entity.java.randomPhases.some((branch) => !branch.state)) throw Error(x.id + " 阶段缺失");
    const base = { ...x.c };
    delete base["minecraft:behavior.melee_attack"];
    const states = {};
    for (const [name, group] of [
      ["idle", groups["minecraft:spawn"]],
      ["summon", groups["minecraft:summon_mode"]],
      ["attack", groups["minecraft:attack_mode"]],
    ]) {
      states[name] = {
        behaviors: goals({ ...x, c: { ...base, ...group } }, entity),
        duration: ticks(group["minecraft:timer"].time),
        next: name === "summon" ? "attack" : "summon",
      };
    }
    entity.actions = states;
    if (x.local === "king_of_pillager") {
      entity.java.summonState = "summon";
      entity.java.spawnProtection = ticks(groups["minecraft:spawn"]["minecraft:timer"].time);
      entity.java.spawnSlowness = ticks(groups["minecraft:spawn"]["minecraft:timer"].time);
    } else {
      // 掠食者的飞行控制只出现在攻击组件组，基础组件本身没有导航声明。
      entity.navigation = "fly";
      entity.java.swoop =
        groups["minecraft:attack_mode"]["minecraft:behavior.swoop_attack"].delay_range.map(ticks);
      entity.java.swoopState = "attack";
      const animations = json(join(bp, "animations/predators.json")).animations;
      entity.java.phaseSummons = ["summon", "attack"].map((state) => {
        const animation = animations["animation.predators." + state];
        return {
          state,
          period: ticks(animation.animation_length),
          cues: Object.entries(animation.timeline).flatMap(([time, commands]) =>
            commands.map((command) => {
              const match = command.match(/^\/summon (dec:[a-z0-9_]+) ~~~$/);
              if (!match || !custom.some((value) => value.id === match[1]))
                throw Error("未知掠食者召唤 " + command);
              return { tick: ticks(+time), entity: match[1] };
            }),
          ),
        };
      });
    }
    return;
  }
  const deep = /^host_of_deep(?:_[12])?$/.test(x.local);
  const abyss = x.local === "abyssal_controller";
  const frozen = x.local === "frozen_ghast";
  if (!deep && !abyss && !frozen) return;
  const [first, second] = deep
    ? ["summon_mode", "ranged_mode"]
    : abyss
      ? ["scattering_shoot", "accurate_shoot"]
      : ["repeat", "single"];
  const states = {};
  for (const [current, next] of [
    [first, second],
    [second, first],
  ]) {
    const group = x.data.component_groups["minecraft:" + current];
    const components = { ...x.c };
    delete components["minecraft:behavior.ranged_attack"];
    delete components["minecraft:shooter"];
    const timer = group["minecraft:timer"];
    const event = x.data.events[timer.time_down_event.event];
    if (!event.add.component_groups.includes("minecraft:" + next))
      throw Error(x.id + " 阶段目标已改变");
    states[current === first ? "idle" : current] = {
      behaviors: goals({ ...x, c: { ...components, ...group } }, entity),
      duration: ticks(timer.time),
      next: next === first ? "idle" : next,
    };
  }
  entity.actions = states;
  if (deep) entity.java.summonState = "idle";
  if (frozen) entity.java.randomInitialStates = ["idle", second];
}

// 这三种致命伤触发器没有取消原伤害。保留原实体死亡结算，再生成带来源的灵魂。
function soulTransition(x) {
  const trigger = x.c["minecraft:damage_sensor"]?.triggers;
  if (
    ![trigger]
      .flat()
      .some(
        (v) =>
          v?.on_damage?.event === "become_soul" &&
          v.on_damage.filters?.test === "has_damage" &&
          v.on_damage.filters.value === "fatal",
      )
  )
    return;
  const into = x.data.component_groups.become_soul["minecraft:transformation"].into;
  const [id, event] = into.slice(0, -1).split("<");
  return { id, event };
}

function deathEffects(x, entity, loot) {
  const next =
    x.data.component_groups?.["minecraft:next"]?.["minecraft:transformation"]?.into?.split("<")[0];
  // 出生保护会临时覆盖基础伤害传感器。还要检查基础组与各阶段本身的致命伤条件。
  const groups = x.data.component_groups ?? {};
  const fatal = [x.data.components, ...Object.values(groups)]
    .flatMap((c) => c["minecraft:damage_sensor"]?.triggers ?? [])
    .find(
      (trigger) =>
        trigger?.on_damage?.event === "minecraft:next" &&
        trigger?.on_damage?.filters?.all_of?.some(
          (rule) => rule.test === "has_damage" && rule.value === "fatal",
        ),
    );
  if (next && fatal?.on_damage?.event === "minecraft:next" && fatal.deals_damage === false)
    entity.java.fatalReplacement = next;
  if (
    x.local === "escaped_soul_2" &&
    groups["minecraft:wait_next"]?.["minecraft:timer"]?.time_down_event.event === "minecraft:next"
  ) {
    entity.java.fatalReplacement = next;
    entity.java.transitionDelay = ticks(groups["minecraft:wait_next"]["minecraft:timer"].time);
  }
  if (x.local === "enchant_illager")
    entity.java.spawnProtection = ticks(groups["minecraft:spawn"]["minecraft:timer"].time);
  if (x.local === "escaped_soul_1") entity.java.arrivalSpawns = ["dec:entity_soul"];
  if (x.local === "escaped_soul_2")
    entity.java.arrivalSpawns = ["dec:entity_soul_1", "dec:shadow_soul_1", "dec:shadow_soul_2"];
  if (x.local === "escaped_soul_3") entity.java.arrivalSpawns = ["dec:escaped_soul_entity"];
  if (x.local === "escaped_soul_entity")
    entity.java.removeOnDeath = { id: "dec:escaped_soul_3", range: 64 };
  const spawns = [];
  const soul = soulTransition(x);
  if (soul) spawns.push(soul.id);
  if (x.local === "soul") {
    entity.java.successorProfiles = custom.flatMap((source) => {
      const transition = soulTransition(source);
      if (transition?.id !== x.id) return [];
      const [group] = x.data.events[transition.event].add.component_groups;
      const c = groups[group];
      const table = c["minecraft:loot"]?.table;
      const profile = { from: source.id, lifetime: fuse(c).ticks };
      if (table) {
        const id = loot.ids.get(table.replace(/^loot_tables\//, "").replace(/\.json$/, ""));
        if (!id) throw Error("找不到灵魂掉落表 " + table);
        profile.lootTable = "dec:rimeweave/" + id;
        profile.experience = experience({ ...x, c })[0];
      }
      return [profile];
    });
  }
  if (x.local === "frozen_heart_sleeping")
    entity.java.hurtReplacement =
      groups["minecraft:awake"]["minecraft:transformation"].into.split("<")[0];
  if (x.local === "frozen_heart")
    entity.java.successorProfiles = [{ from: "dec:frozen_heart_sleeping", despawnAtDay: true }];
  if (next && x.c["minecraft:on_death"]?.event === "minecraft:next") spawns.push(next);
  if (x.local === "ash_knight") spawns.push("dec:ash_sword");
  if (x.local === "everlasting_winter_ghast") spawns.push(...Array(3).fill("dec:ice_spirit"));
  if (["ash_knight_head", "ash_horse_head"].includes(x.local)) {
    if (custom.some((v) => v.id === "dec:ash_monster"))
      spawns.push(...Array(2).fill("dec:ash_monster"));
    else note(x.path, "原包死亡召唤指向未提供的 dec:ash_monster，Java 未生成该召唤");
  }
  if (x.local === "mushroom_zombie") spawns.push(...Array(4).fill("dec:mushroom_monster"));
  if (spawns.length) entity.java.deathSpawns = spawns;
}
function model(x) {
  const client = clients.get(x.id);
  const path = texture(client?.textures?.default, ...Object.values(client?.textures ?? {}));
  const mesh = Object.values(client?.geometry ?? {}).find((id) => geometry(id));
  if (mesh && !path && client?.textures?.default?.startsWith("textures/blocks/")) {
    return {
      java: {
        model: "geometry",
        texture: "minecraft:" + client.textures.default.replace("blocks/", "block/") + ".png",
      },
      client: { geometry: mesh, texture: client.textures.default },
    };
  }
  if (path && mesh)
    return { java: { model: "geometry" }, client: { geometry: mesh, texture: path } };
  // 凡依赖原版几何体的实体，在 Java 客户端使用对应的烘焙模型层。
  const source = Object.values(client?.geometry ?? {})[0]
    ?.split(".")
    .slice(1)
    .join(".");
  const aliases = {
    "pufferfish.small": "PUFFERFISH_SMALL",
    "zombie.husk": "HUSK",
    "zombie.drowned": "DROWNED",
    "villager.witch": "WITCH",
    "skeleton.stray": "STRAY",
    "skeleton.wither": "WITHER_SKELETON",
    polarbear: "POLAR_BEAR",
    snowgolem: "SNOW_GOLEM",
    irongolem: "IRON_GOLEM",
  };
  const layer = source ? (aliases[source] ?? source.split(".")[0].toUpperCase()) : "invisible";
  if (!path && client) note(x.path, "原版模型贴图需验证 " + source);
  const vanilla = { ice_thorn: "block/ice", blackstone_thorn: "block/blackstone" };
  return {
    java: {
      model: "layer",
      layer,
      texture: path
        ? "dec:" + path + ".png"
        : vanilla[x.local]
          ? "minecraft:textures/" + vanilla[x.local] + ".png"
          : undefined,
    },
  };
}
export function entities(loot) {
  snowPatterns();
  // 保留源标识符，让 Boss 的辅助实体、波次和射弹可以单独查阅。
  const files = { bosses: "", waves: "", creatures: "", devices: "", projectiles: "" };
  let aiCount = 0,
    models = 0;

  for (const raw of [...custom, ...variants]) {
    // 仅合并出生时无条件启用的组件，不能把后续阶段的攻击和计时器提前激活。
    const x = { ...raw, c: { ...raw.c } };
    const rolls = [];
    function initial(event) {
      if (!event || event.filters) return;
      for (const key of event.add?.component_groups ?? [])
        Object.assign(x.c, x.data.component_groups?.[key]);
      for (const step of event.sequence ?? []) initial(step);
      // 一次抽样同时确定移速、缩放、生命和攻击，避免幼体具有成年属性。
      if (event.randomize?.length && !event.randomize.some((v) => v.filters)) {
        const groups = event.randomize.map((v) =>
          Object.assign(
            {},
            ...(v.add?.component_groups ?? []).map((k) => x.data.component_groups?.[k]),
          ),
        );
        const choices = groups.map((g, i) => {
          const hp = g["minecraft:health"]?.max ?? g["minecraft:health"]?.value;
          const damage = g["minecraft:attack"]?.damage;
          return {
            weight: event.randomize[i].weight ?? 1,
            movement: g["minecraft:movement"]?.value,
            scale: g["minecraft:scale"]?.value ?? g["minecraft:scale_by_age"]?.start_scale,
            health:
              typeof hp === "number"
                ? [hp, hp]
                : hp?.range_min !== undefined
                  ? [hp.range_min, hp.range_max]
                  : undefined,
            damage: typeof damage === "number" ? damage : undefined,
          };
        });
        if (choices.some((v) => v.movement || v.scale || v.health || v.damage)) {
          rolls.push(choices);
          const typical =
            groups[choices.indexOf(choices.reduce((a, b) => (a.weight >= b.weight ? a : b)))];
          for (const [k, v] of Object.entries(typical))
            if (!x.c[k] && k !== "minecraft:scale") x.c[k] = v;
        }
      }
    }
    initial(x.data.events?.["minecraft:entity_spawned"]);
    if (x.local === "crimson_slime")
      Object.assign(x.c, x.data.component_groups["minecraft:slime_medium"]);
    const c = x.c,
      id = x.local;
    const p = missiles.get(x.id);
    if (p) {
      const item = items.find((i) => i.c["minecraft:projectile"]?.projectile_entity === x.id);
      const client = clients.get(x.id);
      const sprite =
        (x.id.startsWith("dec:storm_energy") &&
          texture("textures/entity/bullet_by_storm_flintlock")) ||
        (item && icon(item)) ||
        texture(client?.textures?.default, ...Object.values(client?.textures ?? {}));
      if (!sprite) note(x.path, "射弹贴图需核对");
      const hit = p.onHit ?? p.on_hit ?? {},
        effect = hit.mob_effect;
      const event = (hit.definition_event?.eventTrigger ?? hit.definition_event?.event_trigger)
        ?.event;
      const added = x.data.events?.[event]?.add?.component_groups ?? [];
      const burst = added
        .map((g) => x.data.component_groups?.[g]?.["minecraft:explode"])
        .find(Boolean);
      const timer = fuse(c);
      const damage = hit.impact_damage?.damage ?? 0;
      const props = {
        id,
        texture: sprite ?? "textures/items/ice_ingot",
        damage: Array.isArray(damage) ? damage[0] : damage,
        speed: p.power ?? 1,
        gravity: p.gravity ?? 0.05,
        inertia: p.inertia,
        liquidInertia: p.liquid_inertia,
        lifetimeTicks: timer?.ticks,
        igniteTicks:
          (hit.impact_damage?.catchFire ?? hit.impact_damage?.catch_fire) ? 100 : undefined,
        java: {
          hitEffect: effect?.effect
            ? {
                id: "minecraft:" + short(effect.effect),
                duration: ["easy", "normal", "hard"].map(
                  (d) => effect["duration" + d] ?? effect.duration ?? 20,
                ),
                amplifier: effect.amplifier ?? 0,
              }
            : undefined,
          impactExperience: hit.grant_xp ? [hit.grant_xp.minXP, hit.grant_xp.maxXP] : undefined,
          igniteBlocks: hit.catch_fire ? true : undefined,
          respectMobGriefing:
            hit.catch_fire?.fire_affected_by_griefing ?? hit.catch_fire?.fireAffectedByGriefing,
          damageMax: Array.isArray(damage) ? damage[1] : undefined,
          onImpact: explosion(burst),
          onExpiry: timer?.explosion.power ? timer.explosion : undefined,
        },
      };
      const hooks = [];
      const method = impacts[id];
      if (method) {
        props.bedrock = { nativeImpact: true };
        for (const hook of ["onHitEntity", "onHitBlock"])
          hooks.push(hook + "(event) { impacts." + method + "(event); }");
      }
      files.projectiles += declare("defineProjectile", x, props, hooks);
      continue;
    }
    const box = c["minecraft:collision_box"],
      health = c["minecraft:health"],
      attack = c["minecraft:attack"]?.damage;
    const boss = c["minecraft:boss"],
      ride = c["minecraft:rideable"];
    const movement = c["minecraft:movement"]?.value || undefined;
    const entity = {
      id,
      health: health?.max ?? health?.value ?? 20,
      size: { width: box?.width || 0.01, height: box?.height || 0.01 },
      movement,
      attackDamage: Array.isArray(attack) ? attack[0] : attack,
      followRange:
        c["minecraft:follow_range"]?.value ||
        c["minecraft:behavior.nearest_attackable_target"]?.within_radius ||
        Math.max(
          0,
          ...[c["minecraft:behavior.nearest_attackable_target"]?.entity_types]
            .flat()
            .map((v) => v?.max_dist ?? 0),
        ) ||
        undefined,
      gravity: c["minecraft:physics"]?.has_gravity,
      canClimb: !!(c["minecraft:can_climb"] || c["minecraft:navigation.climb"]),
      knockbackResistance: c["minecraft:knockback_resistance"]?.value,
      spawnable: x.data.description.is_spawnable ?? false,
      navigation:
        c["minecraft:can_fly"] ||
        c["minecraft:navigation.fly"] ||
        c["minecraft:movement.glide"] ||
        c["minecraft:behavior.float_wander"]
          ? "fly"
          : c["minecraft:navigation.generic"]?.is_amphibious
            ? "amphibious"
            : c["minecraft:navigation.swim"] || c["minecraft:navigation.generic"]?.can_swim
              ? "swim"
              : "walk",
      ...model(x),
    };
    if (rolls.length) entity.java.variants = rolls;
    const melee = c["minecraft:attack"];
    if (melee?.effect_name)
      entity.java.meleeEffect = {
        id: "minecraft:" + short(melee.effect_name),
        ticks: ticks(melee.effect_duration),
        amplifier: melee.effect_amplifier ?? 0,
      };
    const swoop = c["minecraft:behavior.swoop_attack"];
    if (swoop) entity.java.swoop = swoop.delay_range.map(ticks);
    const swell = c["minecraft:behavior.swell"];
    const blast = fuse(x.data.component_groups?.["minecraft:exploding"] ?? {});
    if (swell && blast)
      entity.java.proximityFuse = {
        start: swell.start_distance,
        stop: swell.stop_distance ?? 6,
        ...blast,
        // 冰霜爬行者爆炸威力为零，实际效果来自原事件中的范围伤害和空气替换。
        area:
          id === "ice_creeper" ? { radius: 2.5, damage: 14, block: "dec:ghost_ice" } : undefined,
      };
    // 召唤选项按权重抽取，保留直线间隔、施法延时和同类实体上限。
    const summon =
      c["minecraft:behavior.summon_entity"] ??
      x.data.component_groups?.["minecraft:summon"]?.["minecraft:behavior.summon_entity"] ??
      (id === "king_of_pillager"
        ? x.data.component_groups?.["minecraft:summon_mode"]?.["minecraft:behavior.summon_entity"]
        : undefined) ??
      (id === "zombie_summoner"
        ? x.data.component_groups["minecraft:summon_attack"]["minecraft:behavior.summon_entity"]
        : undefined);
    if (summon)
      entity.java.summons = summon.summon_choices.map((s) => {
        const part = s.sequence[0];
        const followUp = s.sequence.slice(1).map((v) => {
          if (v.entity_type !== part.entity_type) throw Error(x.id + " 多段召唤类型不一致");
          return {
            count: v.num_entities_spawned,
            size: v.size,
            lifetime: ticks(v.entity_lifespan ?? 0),
            delay: ticks(v.base_delay ?? 0),
            interval: ticks(v.delay_per_summon ?? 0),
            shape: v.shape,
            target: v.target === "target",
          };
        });
        return {
          entity:
            part.entity_type === "minecraft:evocation_fang"
              ? "minecraft:evoker_fangs"
              : part.entity_type,
          followUp: followUp.length ? followUp : undefined,
          weight: s.weight ?? 1,
          count: part.num_entities_spawned,
          cooldown: ticks(s.cooldown_time),
          cast: ticks(s.cast_duration),
          delay: ticks(part.base_delay ?? 0),
          interval: ticks(part.delay_per_summon ?? 0),
          min: s.min_activation_range ?? 0,
          max: s.max_activation_range ?? entity.followRange ?? 16,
          cap: part.summon_cap ?? 2147483647,
          capRadius: part.summon_cap_radius ?? 16,
          size: part.size,
          lifetime: part.entity_lifespan ? ticks(part.entity_lifespan) : undefined,
          shape: part.shape,
          target: part.target === "target",
        };
      });
    entity.java.experience = experience(x);
    const scale = String(c["minecraft:experience_reward"]?.on_death).match(
      /query\.equipment_count \* Math\.Random\((\d+),(\d+)\)/,
    );
    if (scale) entity.java.equipmentExperience = [+scale[1], +scale[2]];
    entity.java.wave = wave(x);
    entity.java.equipment = nativeEquipment(c, loot);
    if (x.data.component_groups?.["minecraft:from_night_event"]) entity.java.nightDespawn = true;
    entity.java.fuse = fuse(c);
    entity.java.spawn = spawns.get(x.id);
    const ranges = {};
    for (const key of ["health", "movement", "attackDamage"]) {
      const value = entity[key];
      if (value?.range_min !== undefined) {
        ranges[key] = [value.range_min, value.range_max];
        entity[key] = value.range_min;
      }
    }
    if (Object.keys(ranges).length) entity.java.spawnRanges = ranges;
    if (entity.knockbackResistance > 1) entity.knockbackResistance = 1;
    if (entity.client || entity.java.layer !== "invisible") models++;
    if (c["minecraft:fire_immune"]) entity.damageResistance = { fire: 1 };
    if (ride)
      entity.rideable = {
        passengers: ride.family_types
          ?.flatMap((f) => [
            "minecraft:" + f,
            ...custom
              .filter((v) => v.c["minecraft:type_family"]?.family?.includes(f))
              .map((v) => v.id),
          ])
          .filter((id) => id !== "minecraft:ash_knight"),
        seat: [ride.seats].flat()[0]?.position,
        control:
          !!movement && entity.navigation === "walk" && !!c["minecraft:input_ground_controlled"],
      };
    if (boss)
      entity.bossBar = {
        name: zh[boss.name] || label(x.id, "entity"),
        range: boss.hud_range || undefined,
        darkenSky: boss.should_darken_sky,
      };
    entity.behaviors = goals(x, entity);
    attackPhases(x, entity);
    deathEffects(x, entity, loot);
    aiCount += entity.behaviors.length;
    if (x.data.component_groups || x.data.events)
      note(x.path, "实体事件与组件组需要在 Java 实机核对");
    const families = c["minecraft:type_family"]?.family ?? [];
    const group = id.startsWith("event_")
      ? "waves"
      : boss || families.includes("boss")
        ? "bosses"
        : movement || attack || families.includes("mob")
          ? "creatures"
          : "devices";
    files[group] += declare(
      "defineEntity",
      x,
      entity,
      x.local === "nuke"
        ? ["on: { load(self, resources) { nuke.schedule(self, resources); } }"]
        : [],
      loot.ref(c["minecraft:loot"]?.table, id),
    );
  }
  for (const [group, body] of Object.entries(files)) {
    const imports =
      group === "projectiles"
        ? 'import { defineProjectile } from "@dec-development/rimeweave/item";\nimport * as impacts from "../../impacts.mts";\n'
        : 'import { defineEntity } from "@dec-development/rimeweave/entity";\nimport * as loot from "../loot.mts";\n' +
          (group === "devices" ? 'import * as nuke from "../../nuke.mts";\n' : "");
    write("src/generated/entities/" + group + ".mts", header + imports + body);
  }
  write(
    "src/generated/entities.mts",
    header +
      Object.keys(files)
        .map((group) => 'import "./entities/' + group + '.mts";')
        .join("\n") +
      "\n",
  );
  return { aiCount, models };
}
