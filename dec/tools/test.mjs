import assert from "node:assert/strict";
import test from "node:test";
import { join } from "node:path";
import { build } from "esbuild";
import { config } from "../../framework/lib/project/config.mts";
import { discoverDeclarations } from "../../framework/lib/compiler/declarations.mts";
import { validateContent } from "../../framework/lib/compiler/content.mts";
import { maxDurability } from "../../framework/lib/compiler/tools/tool-profile.mts";
import { loadEntities } from "../../framework/lib/compiler/entities/registry.mts";
import { validateLootTables } from "../../framework/lib/compiler/loot/validate.mts";
import { bp, root, write, read, json } from "./source.mjs";
import { items, blocks, custom, missiles, ticks, variants, label } from "./catalog.mjs";
import { choose, recoveryDelay } from "../src/logic.mts";

const project = config(root, "fabric");
const d = await discoverDeclarations(project);
const indexed = (rows) => new Map(rows.map((row) => [row.id, row]));

test("完整注册与跨表引用", async () => {
  const content = validateContent(project, d);
  await loadEntities(project, d.entities);
  validateLootTables(project, d.lootTables, content, d.entities);
  assert.deepEqual(d.items.map((x) => x.id).sort(), items.map((x) => x.local).sort());
  assert.deepEqual(d.blocks.map((x) => x.id).sort(), blocks.map((x) => x.local).sort());
  assert.deepEqual(
    [...d.entities, ...d.projectiles].map((x) => x.id).sort(),
    [...custom, ...variants].map((x) => x.local).sort(),
  );
});
test("逐物品核对堆叠、伤害、耐久、冷却、食物和护甲", () => {
  const index = indexed(d.items);
  for (const { local, c } of items) {
    const item = index.get(local),
      food = c["minecraft:food"];
    assert.equal(item.maxStackSize, c["minecraft:max_stack_size"] ?? 64, local);
    assert.equal(item.hoverTextColor, c["minecraft:hover_text_color"], local + " 物品名颜色");
    assert.equal(item.stackedByData, c["minecraft:stacked_by_data"], local + " 按数据堆叠");
    assert.equal(item.blockPlacer, c["minecraft:block_placer"]?.block, local + " 放置方块");
    const placer = c["minecraft:entity_placer"];
    assert.deepEqual(item.entityPlacer, placer && {
      entity: placer.entity,
      ...(placer.use_on ? { useOn: placer.use_on } : {}),
      ...(placer.dispense_on ? { dispenseOn: placer.dispense_on } : {}),
    }, local + " 放置实体");
    assert.equal(item.durability, c["minecraft:durability"]?.max_durability, local);
    assert.deepEqual(item.tags?.length ? item.tags : undefined, c["minecraft:tags"]?.tags, local + " 原生标签");
    assert.deepEqual(item.enchantable, c["minecraft:enchantable"] && {
      slot: c["minecraft:enchantable"].slot,
      value: c["minecraft:enchantable"].value,
    }, local + " 附魔分类");
    assert.deepEqual(item.durabilityDamageChance,
      c["minecraft:durability"] ? c["minecraft:durability"].damage_chance ?? "default" : undefined, local);
    assert.equal(item.bedrockDamage, c["minecraft:damage"], local + " 基岩伤害");
    assert.equal(item.bedrockMiningSpeed, c["minecraft:mining_speed"], local + " 基岩挖掘速度");
    assert.equal(item.legacyBedrockKnockbackResistance, c["minecraft:knockback_resistance"]?.protection, local + " 旧版击退字段");
    assert.equal(item.canDestroyInCreative, c["minecraft:can_destroy_in_creative"], local + " 创造模式挖掘");
    if (c["minecraft:digger"]) assert.deepEqual(item.bedrockDigging, {
      useEfficiency: c["minecraft:digger"].use_efficiency,
      speeds: c["minecraft:digger"].destroy_speeds,
    }, local + " 基岩挖掘规则");
    if (c["minecraft:repairable"]) {
      const rates = c["minecraft:repairable"].repair_items.map((entry) => ({
        items: entry.items.map((id) => id.includes(":") ? id : "minecraft:" + id),
        fraction: Number(entry.repair_amount.match(/query\.max_durability \*\s*([\d.]+)$/)?.[1]),
      }));
      assert.deepEqual(item.repair.rates, rates, local + " 修理材料和比例");
    }
    // 同时检查框架补入材料默认值后的结果，防止无耐久的剑继承铁剑的 250 点。
    assert.equal(maxDurability(item), c["minecraft:durability"]?.max_durability, local);
    if (c["minecraft:damage"])
      assert.equal(item.weapon.attackDamage, 1 + c["minecraft:damage"], local);
    if (c["minecraft:cooldown"])
      assert.equal(item.use.cooldownTicks, ticks(c["minecraft:cooldown"].duration), local);
    if (food) {
      assert.equal(item.food.nutrition, food.nutrition, local);
      assert.equal(item.food.saturationModifier, food.saturation_modifier, local);
      assert.equal(item.use.durationTicks, ticks(c["minecraft:use_modifiers"].use_duration), local);
      assert.equal(item.use.movementModifier, c["minecraft:use_modifiers"].movement_modifier, local);
    }
    if (c["minecraft:wearable"])
      assert.equal(item.equipment.protection, c["minecraft:wearable"].protection ?? 0, local);
  }
});
test("逐方块核对挖掘时间、爆炸抗性、亮度和状态", () => {
  const index = indexed(d.blocks);
  for (const { local, c, data } of blocks) {
    const block = index.get(local);
    assert.equal(block.mapColor, c["minecraft:map_color"], local + " 地图颜色");
    assert.equal(block.lightDampening, c["minecraft:light_dampening"], local + " 遮光");
    assert.deepEqual(block.tags, c["minecraft:tags"]?.tags, local + " 方块标签");
    const material = c["minecraft:material_instances"];
    if (material && Object.keys(material).length === 1 && typeof material["*"] === "object")
      assert.equal(block.renderMethod, material["*"].render_method, local + " 材质渲染");
    assert.equal(
      block.destroyTime,
      c["minecraft:destructible_by_mining"]?.seconds_to_destroy,
      local,
    );
    assert.equal(
      block.explosionResistance,
      c["minecraft:destructible_by_explosion"]?.explosion_resistance,
      local,
    );
    const light = c["minecraft:light_emission"];
    assert.equal(block.light, light === 0.3 ? 5 : light, local);
    for (const [key, values] of Object.entries(data.description.states ?? {}))
      assert.deepEqual(block.states[key.slice(4)], values, local);
  }
});
test("逐实体核对生命值、移速、攻击区间和射弹动力参数", () => {
  const actors = indexed(d.entities),
    shots = indexed(d.projectiles);
  for (const { id, local, c } of custom) {
    const p = missiles.get(id);
    if (p) {
      const shot = shots.get(local);
      const damage = (p.onHit ?? p.on_hit)?.impact_damage?.damage ?? 0;
      if (Array.isArray(damage))
        assert.deepEqual([shot.damage, shot.java.damageMax], damage, local);
      else assert.equal(shot.damage, damage, local);
      assert.equal(shot.gravity, p.gravity ?? 0.05, local);
      assert.equal(shot.speed, p.power ?? 1, local);
    } else {
      const mob = actors.get(local);
      for (const [key, v] of Object.entries({
        health: c["minecraft:health"]?.max ?? c["minecraft:health"]?.value,
        movement: c["minecraft:movement"]?.value,
        attackDamage: c["minecraft:attack"]?.damage,
      })) {
        if (v?.range_min !== undefined)
          assert.deepEqual(mob.java.spawnRanges[key], [v.range_min, v.range_max], local);
        else if (v !== undefined) assert.equal(mob[key] ?? 0, v, local);
      }
    }
  }
});
test("加权边界和魔力恢复", () => {
  assert.equal(choose([{ weight: 1 }, { weight: 5 }], () => 1 / 6).weight, 5);
  assert.equal(recoveryDelay(0, 0), 60);
  assert.ok(recoveryDelay(10, 60) < recoveryDelay(0, 60));
});

// 用最小宿主执行真正的 SDK 回调，避免测试中再写一份技能实现。
const bundle = await build({
  stdin: {
    contents:
      'import "./src/items/index.mts";import "./src/blocks/index.mts";import "./src/generated/entities/projectiles.mts";export * from "./src/blocks/contact.mts";export * from "./src/items/magic/rings.mts";export {tickPlayer,forgetPlayer} from "./src/player.mts";export * from "./src/items/magic/totems.mts";export {tickNight} from "./src/items/supplies/night_event_items.mts";export {blast,offsets,schedule} from "./src/nuke.mts";export {registry} from "@dec-development/rimeweave/runtime";export {world,system} from "@dec-development/rimeweave/runtime";',
    resolveDir: root,
  },
  bundle: true,
  format: "esm",
  platform: "node",
  write: false,
  plugins: [
    {
      name: "test-runtime",
      setup(b) {
        b.onResolve({ filter: /rimeweave\/(runtime|item|block)$/ }, () => ({
          namespace: "test",
          path: "runtime",
        }));
        b.onLoad({ filter: /.*/, namespace: "test" }, () => ({
          resolveDir: root,
          contents:
            'export {vec} from "../framework/sdk/game.mts"; export const world={data:new Map(),sendMessage(){},getDimension(){return this.dimension},getPlayers:()=>[],spawnParticle(){},getPlayer(){},getEntity(){}},items={damageHeld(p,n){p.wear+=n}},registry={items:new Map(),blocks:new Map(),shots:new Map()},defineProjectile=x=>registry.shots.set(x.id,x),defineItem=x=>registry.items.set(x.id,x),defineBlock=x=>registry.blocks.set("dec:"+x.id,x),system={};',
        }));
      },
    },
  ],
});
const game = await import(
  "data:text/javascript;base64," + Buffer.from(bundle.outputFiles[0].contents).toString("base64")
);
const { items: itemDefs, blocks: blockDefs } = game.registry;
function held(p, name) {
  return {
    data: { page: 0, orders: "" },
    typeId: "dec:" + name,
    durability: { remaining: 30 },
    damage(n) {
      p.wear += n;
    },
  };
}
function scene() {
  const projectiles = [],
    drops = [],
    effects = [],
    hits = [],
    tags = [];
  const target = {
    id: "enemy",
    typeId: "dec:goblin",
    tags: [],
    position: { x: 1, y: 0, z: 0 },
    health: 20,
    addEffect: (id, options) => effects.push([id, options]),
    damage: (n) => hits.push(n),
  };
  const dimension = {
    destroyBlock() {
      this.block = { typeId: "minecraft:air" };
    },
    getEntities: () => [p, target],
    playSound() {},
    spawnEntity(id) {
      projectiles.push(id);
      return {};
    },
    getBlock() {
      return this.block;
    },
    setBlock(position, typeId, states) {
      this.block = { position, typeId, states };
    },
  };
  const p = {
    id: "p",
    typeId: "minecraft:player",
    position: { x: 0, y: 0, z: 0 },
    eyePosition: { x: 0, y: 1.6, z: 0 },
    viewDirection: { x: 1, y: 0, z: 0 },
    isAlive: true,
    health: 20,
    dimension,
    wear: 0,
    rotation: { pitch: 0, yaw: 0 },
    playAnimation() {},
    data: new Map(),
    tags,
    addTag: (s) => tags.push(s),
    removeTag: (s) => tags.splice(tags.indexOf(s), 1),
    inventory: { add: (id, n) => drops.push([id, n]), take: (id, n) => drops.push([id, -n]) },
    equipment: { get: () => ({ typeId: p.held ?? "minecraft:air" }) },
    addEffect: (id, options) => effects.push([id, options]),
  };
  game.world.dimension = dimension;
  return { p, dimension, projectiles, drops, effects, hits, target };
}
test("绝对零度严格大于 19 点魔力，消耗 19 点，发射五枚，近身伤害 12", () => {
  for (const mana of [19, 20]) {
    const { p, projectiles, hits, effects } = scene();
    p.data.set("dec.magicpoint", mana);
    itemDefs.get("absolute_zero").onUse(held(p, "absolute_zero"), p);
    assert.equal(p.data.get("dec.magicpoint"), mana === 19 ? 19 : 1);
    assert.deepEqual(projectiles, Array(mana === 19 ? 0 : 5).fill("dec:blizzard_energy"));
    assert.deepEqual(hits, mana === 19 ? [] : [12]);
    assert.equal(p.wear, mana === 19 ? 0 : 1);
    assert.equal(effects[0]?.[1].duration, mana === 19 ? undefined : 200);
  }
});
test("苹果汁恢复 20 秒、玉米返还玉米棒", () => {
  const { p, effects, drops } = scene();
  itemDefs.get("apple_juice").onConsume(held(p, "apple_juice"), p);
  assert.deepEqual(effects, [["minecraft:regeneration", { duration: 400, amplifier: 1 }]]);
  itemDefs.get("corn").onConsume(held(p, "corn"), p);
  assert.deepEqual(drops, [["dec:cob", 1]]);
});
test("森林召唤台按阶段校验材料，召唤后重置", () => {
  const { p, dimension, drops, projectiles } = scene();
  const block = { position: p.position, dimension, typeId: "dec:forest_summoner" };
  dimension.block = { ...block, states: { state: "empty" } };
  for (const held of ["dec:iron_key", "dec:nature_essence", "dec:iron_key"]) {
    p.held = held;
    blockDefs.get(block.typeId).onInteract(block, p);
  }
  assert.deepEqual(projectiles, ["dec:leaves_golem"]);
  assert.equal(dimension.block.states.state, "empty");
  assert.deepEqual(drops, [
    ["dec:nature_essence", -1],
    ["dec:iron_key", -1],
  ]);
});
test("奇异辣椒成熟采收后回退到第五阶段", () => {
  const { p, dimension, drops } = scene();
  const block = { position: p.position, dimension, typeId: "dec:bizarre_chilli_crop" };
  dimension.block = { ...block, states: { growth_stage: 6 } };
  blockDefs.get(block.typeId).onInteract(block, p);
  assert.equal(dimension.block.states.growth_stage, 5);
  assert.ok(drops.length);
});

test("夜之剑在 6000、18000 刻使用低消耗分支，边界内消耗 25", () => {
  for (const time of [6000, 6001, 17999, 18000]) {
    const { p, dimension, projectiles, effects } = scene();
    dimension.getTimeOfDay = () => time;
    p.data.set("dec.magicpoint", 26);
    itemDefs.get("night_sword").onUse(held(p, "night_sword"), p);
    const strong = time > 6000 && time < 18000;
    assert.equal(p.data.get("dec.magicpoint"), strong ? 1 : 12);
    assert.equal(p.wear, strong ? 2 : 1);
    assert.equal(projectiles.length, 15);
    if (!strong) assert.equal(effects[0][1].duration, 60);
  }
});

test("破坏法杖跨负坐标、去重并保护白名单外方块", () => {
  const { p, dimension } = scene(),
    destroyed = [];
  p.position = { x: -0.5, y: 65, z: 0.5 };
  dimension.getBlock = (at) => ({ typeId: at.y === 65 ? "minecraft:stone" : "minecraft:chest" });
  dimension.destroyBlock = (at) => destroyed.push(at);
  itemDefs.get("destroy_staff").onUse(held(p, "destroy_staff"), p);
  assert.deepEqual(destroyed, [{ x: -1, y: 65, z: 0 }]);
  assert.equal(p.wear, 1);
});
test("踩中地雷生成实体并移除原方块", () => {
  const { p, dimension, projectiles } = scene();
  const block = { position: p.position, dimension, typeId: "dec:mine" };
  dimension.block = block;
  game.stepOn(p, block);
  assert.deepEqual(projectiles, ["dec:mine"]);
  assert.equal(dimension.block.typeId, "minecraft:air");
});
test("枯木刺剑水平冲刺，五次伤害间隔 4 刻，结束后清理标签", () => {
  const { p, hits } = scene();
  let callback,
    cleared = false;
  game.world.getPlayer = () => p;
  game.system.runInterval = (fn, t) => {
    assert.equal(t, 4);
    callback = fn;
    return 1;
  };
  game.system.clearRun = () => {
    cleared = true;
  };
  p.applyImpulse = (v) => {
    assert.ok(Math.abs(v.x - 3.2) < 0.001);
    assert.equal(v.y, 0);
  };
  itemDefs.get("dead_wood_rapier").onUse(held(p, "dead_wood_rapier"), p);
  assert.deepEqual(hits, [4]);
  for (let n = 0; n < 5; n++) callback();
  assert.deepEqual(hits, [4, 4, 4, 4, 4]);
  assert.ok(cleared);
  assert.deepEqual(p.tags, []);
});
test("十种远程武器无弹不耗耐久，单次齐射只消耗一发弹药", () => {
  const counts = {
    flintlock: 3,
    bomber: 3,
    catapult: 1,
    everlasting_winter_flintlock: 3,
    flintlock_pro: 3,
    short_flintlock: 2,
    lava_flintlock: 4,
    star_flintlock: 5,
    ghost_flintlock: 1,
    storm_flintlock: 3,
  };
  for (const [name, n] of Object.entries(counts)) {
    const { p, projectiles, dimension } = scene();
    p.inventory = { size: 0, take: () => false };
    itemDefs.get(name).onUse(held(p, name), p);
    assert.equal(p.wear, 0);
    assert.equal(projectiles.length, 0);
    const ammo =
      name === "catapult"
        ? "dec:exploding_pellets"
        : name === "bomber"
          ? "dec:bomber_bullet"
          : "dec:flintlock_bullet";
    let takes = 0;
    p.inventory = {
      size: 1,
      get: () => ({ typeId: ammo }),
      take: (id, count) => {
        assert.equal(id, ammo);
        assert.equal(count, 1);
        takes++;
        return true;
      },
    };
    dimension.spawnEntity = (id, pos, owner) => {
      assert.equal(owner, p);
      assert.equal(pos.x, 1.5);
      projectiles.push(id);
      return {};
    };
    itemDefs.get(name).onUse(held(p, name), p);
    assert.equal(projectiles.length, n, name);
    assert.equal(takes, 1);
    assert.equal(p.wear, 1);
    if (name === "catapult") assert.equal(projectiles[0], "dec:bullet_by_catapult_explode");
  }
});

test("书架按放置者方位旋转，天气召唤台校验脉冲石", () => {
  const { p, dimension, drops } = scene();
  const block = { x: -1, y: 0, z: 0, typeId: "dec:golden_bookshelf" };
  dimension.block = { ...block, states: { facing: "north" } };
  game.orientBlock(block, p);
  assert.equal(dimension.block.states.facing, "east");
  const weather = [];
  dimension.setWeather = (type) => weather.push(type);
  for (const [id, expected] of [
    ["lightning", "thunder"],
    ["raining", "rain"],
    ["sunny", "clear"],
  ]) {
    const device = { typeId: "dec:" + id + "_summoner", position: p.position, dimension };
    dimension.block = device;
    p.held = "minecraft:dirt";
    blockDefs.get(device.typeId).onInteract(device, p);
    p.held = "dec:pulse_stone";
    blockDefs.get(device.typeId).onInteract(device, p);
    assert.equal(weather.at(-1), expected);
  }
  assert.equal(weather.length, 3);
  assert.equal(drops.length, 3);
});

test("原生爆炸触发、定时消失与射弹区间伤害", () => {
  const actors = indexed(d.entities),
    shots = indexed(d.projectiles);
  assert.equal(actors.get("mine").java.fuse.explosion.power, 3);
  assert.equal(actors.get("pumpkin_bomb").java.fuse.ticks, 60);
  assert.equal(actors.get("blackstone_thorn").java.fuse.ticks, 100);
  assert.equal(shots.get("fake_fireball").java.onImpact.fire, true);
  assert.equal(shots.get("thrown_bomb").java.onImpact.power, 2);
  assert.equal(shots.get("ash_energy").java.damageMax, 8);
});

test("六个铜制品只在 Java 补齐，带数据值的桶配方保留原料", async () => {
  const { javaDeclarations } = await import("./copper.mjs");
  const plan = javaDeclarations(d);
  const content = validateContent(project, plan);
  validateLootTables(project, plan.lootTables, content, plan.entities);
  assert.equal(plan.items.length, items.length + 6);
  assert.equal(
    plan.recipes.find((r) => r.id === "r_furnace_bucket_furnace").ingredient,
    "minecraft:bucket",
  );
  assert.equal(
    plan.recipes.find((r) => r.id === "r_copper_dart").key.X,
    "dec:compat_copper_nugget",
  );
  assert.equal(d.recipes.find((r) => r.id === "r_copper_dart").key.X, "minecraft:copper_nugget");
});

test("遍历全部技能入口，检查魔力和连击边界附近的宿主调用、伤害和生成 ID", async () => {
  const ids = new Set([...custom, ...variants].map((x) => x.id));
  const noop = () => {};
  const errors = [];
  for (const [name, item] of itemDefs)
    for (const hook of [
      "onUse",
      "onHitEntity",
      "onMineBlock",
      "onUseComplete",
      "onConsume",
      "onUseOnBlock",
    ]) {
      if (!item[hook]) continue;
      const key = name + "." + hook;
      const source = items.find((x) => x.local === name);
      mark(source, hook);
      const limits = [
        ...JSON.stringify(source.data.events ?? {}).matchAll(
          /scoreboard\('(?:magicpoint|skill_count)'\)\s*[><=]+\s*(\d+)/g,
        ),
      ];
      const inputs = new Set([
        0,
        60,
        ...limits.flatMap((m) => [Math.max(0, +m[1] - 1), +m[1], +m[1] + 1]),
      ]);
      for (const mana of inputs) {
        const { p, target, dimension, hits, effects, projectiles } = scene();
        p.data.set("dec.magicpoint", mana);
        p.data.set("dec.skill_count", mana);
        p.held = "dec:" + key.split(".")[0];
        Object.assign(p, {
          applyImpulse: noop,
          addExperience: noop,
          addLevels: noop,
          sendMessage: noop,
          removeEffect: noop,
          damage: (n) => hits.push(n),
          rotation: { pitch: -85, yaw: 0 },
          experience: { level: 15 },
          movement: { swimming: false },
        });
        p.equipment.set = noop;
        p.inventory.has = () => false;
        Object.assign(target, { removeEffect: noop, addTag: noop, removeTag: noop });
        dimension.getTimeOfDay = () => 12000;
        dimension.block = { typeId: "minecraft:air" };
        game.world.getPlayer = (id) => (id === p.id ? p : undefined);
        game.world.getEntity = (id) => (id === target.id ? target : p);
        const jobs = new Map();
        let handle = 0;
        game.system.runInterval = (fn) => {
          jobs.set(++handle, fn);
          return handle;
        };
        game.system.clearRun = (id) => jobs.delete(id);
        try {
          item[hook](held(p, name), p, {
            target,
            block: { x: 0, y: 0, z: 0, typeId: "minecraft:farmland" },
          });
          for (let n = 0; n < 20 && jobs.size; n++) for (const job of [...jobs.values()]) job();
          for (const id of projectiles) assert.ok(!id.startsWith("dec:") || ids.has(id), id);
          for (const n of hits) assert.ok(Number.isFinite(n) && n > 0, "伤害 " + n);
          for (const [id, opt] of effects)
            assert.ok(Number.isInteger(opt.duration) && opt.duration > 0, id + " " + opt.duration);
          assert.ok(Number.isFinite(p.wear));
        } catch (error) {
          errors.push([key, mana, error.message]);
        }
      }
    }
  assert.deepEqual(errors, []);
});

test("漂流瓶阅读进度持久化，第二页奖励两块原木", () => {
  const { p, drops } = scene();
  const pages = [];
  p.sendMessage = (text) => pages.push(text);
  p.equipment.set = () => {};
  p.data.set("dec.unknow_book", 1);
  itemDefs.get("drift_bottle").onUse(held(p, "drift_bottle"), p);
  assert.match(pages[0], /砍伐/);
  assert.deepEqual(drops[0], ["minecraft:oak_log", 2]);
  assert.equal(p.data.get("dec.unknow_book"), 1 + pages.length);
});

test("蓝魔法卷轴按任务条件核对并一次性消耗正确槽位", () => {
  const { p, drops } = scene();
  const slots = [
    { typeId: "dec:magic_scroll_blue", count: 1 },
    { typeId: "minecraft:paper", count: 1 },
    { typeId: "minecraft:paper", count: 1 },
  ];
  const results = [];
  p.selectedSlot = 0;
  p.experience = { level: 0 };
  p.movement = { sneaking: false };
  p.sendMessage = (message) => results.push(message);
  p.addExperience = (amount) => results.push(amount);
  p.giveLoot = (loot) => drops.push(loot);
  p.inventory = {
    size: 36,
    get: (slot) => slots[slot],
    exchange(edits) {
      if (edits.some((e) => slots[e.slot]?.typeId !== e.consume || slots[e.slot].count < e.count))
        return false;
      for (const e of edits) {
        slots[e.slot].count -= e.count;
        if (!slots[e.slot].count) slots[e.slot] = undefined;
      }
      return true;
    },
  };
  const scroll = { ...held(p, "magic_scroll_blue"), data: { orders: "010", page: 0 } };
  p.movement.sneaking = true;
  itemDefs.get("magic_scroll_blue").onUse(scroll, p);
  assert.equal(slots[0], undefined);
  assert.equal(slots[1], undefined);
  assert.equal(slots[2].count, 1);
  assert.equal(drops[0].bedrock, "tasks/010");
  assert.equal(results.filter((value) => typeof value === "number").length, 1);
  itemDefs.get("magic_scroll_blue").onUse(scroll, p);
  assert.equal(drops.length, 1);
});

test("猎人之书共享目标，距离边界内完成后重新发布并发放奖励", () => {
  const { p, drops } = scene();
  const messages = [];
  p.name = "test";
  p.sendMessage = (message) => messages.push(message);
  p.addExperience = (amount) => drops.push(amount);
  p.giveLoot = (loot) => drops.push(loot);
  game.world.data.clear();
  const random = Math.random;
  try {
    Math.random = () => 0.5;
    itemDefs.get("hunter_book").onUse(held(p, "hunter_book"), p);
    assert.deepEqual(game.world.data.get("dec.hunter"), { x: 5000, z: 5000 });
    p.position = { x: 4996, y: 1, z: 5000 };
    itemDefs.get("hunter_book").onUse(held(p, "hunter_book"), p);
    assert.equal(drops.length, 0);
    p.position = { x: 4997, y: 1, z: 5003 };
    itemDefs.get("hunter_book").onUse(held(p, "hunter_book"), p);
    assert.equal(drops[0].bedrock, "items/hunter_book");
    assert.equal(drops[1], 7000);
    assert.deepEqual(game.world.data.get("dec.hunter"), { x: 9997, z: 10003 });
    assert.ok(messages.some((message) => message.includes("没有到达")));
  } finally {
    Math.random = random;
    game.world.data.clear();
  }
});

test("Boss 结界约束参战者并恢复旁观者原游戏模式", async () => {
  const { bossBarriers } = await import("../src/boss-barrier.mts");
  const dimension = { id: "overworld" };
  const effects = [];
  const player = (id, x) => ({
    id,
    position: { x, y: 64, z: 0 },
    dimension,
    data: new Map(),
    gameMode: "survival",
    addEffect: (name) => effects.push(name),
    teleport(pos) {
      this.position = { x: pos.x, y: pos.y, z: pos.z };
      this.dimension = { id: pos.dimension };
    },
  });
  const fighter = player("fighter", 0),
    outsider = player("outsider", 50);
  let removed = 0;
  const boss = {
    id: "boss",
    typeId: "dec:host_of_deep",
    position: { x: 0, y: 64, z: 0 },
    dimension,
    isAlive: true,
    remove() {
      removed++;
    },
    teleport(pos) {
      this.position = { x: pos.x, y: pos.y, z: pos.z };
    },
  };
  const next = { ...boss, id: "next", typeId: "dec:host_of_deep_1" };
  const entities = new Map([
    [boss.id, boss],
    [next.id, next],
  ]);
  const messages = [];
  const controller = bossBarriers({
    getPlayers: () => [fighter, outsider],
    getEntity: (id) => entities.get(id),
    sendMessage: (s) => messages.push(s),
  });
  controller.load(boss);
  outsider.position.x = 1;
  controller.tick(5);
  assert.equal(outsider.gameMode, "spectator");
  assert.equal(outsider.data.get("dec.barrier.previousMode"), "survival");
  fighter.position.x = 40;
  controller.tick(10);
  controller.tick(45);
  assert.equal(fighter.position.x, 40);
  controller.tick(50);
  assert.equal(fighter.position.x, 0);
  controller.load(next);
  controller.death("next", "dec:host_of_deep_1");
  assert.equal(outsider.gameMode, "spectator");
  entities.delete("boss");
  controller.tick(55);
  assert.equal(outsider.gameMode, "spectator");
  controller.death("fighter");
  assert.equal(removed, 1);
  assert.equal(outsider.gameMode, "survival");
  assert.equal(outsider.data.has("dec.barrier.id"), false);
  assert.equal(messages.length, 1);
  assert.deepEqual(effects, []);
});

test("Boss 消失超过两秒后释放玩家，重连时恢复残留的旁观状态", async () => {
  const { bossBarriers } = await import("../src/boss-barrier.mts");
  const dimension = { id: "overworld" };
  const participant = {
    id: "p",
    dimension,
    position: { x: 0, y: 0, z: 0 },
    data: new Map(),
    gameMode: "survival",
  };
  const spectator = {
    id: "s",
    dimension,
    position: { x: 60, y: 0, z: 0 },
    data: new Map(),
    gameMode: "creative",
  };
  const boss = {
    id: "b",
    typeId: "dec:leaves_golem",
    position: { x: 0, y: 0, z: 0 },
    dimension,
    isAlive: true,
    remove() {},
  };
  const entities = new Map([["b", boss]]);
  const controller = bossBarriers({
    getPlayers: () => [participant, spectator],
    getEntity: (id) => entities.get(id),
    sendMessage() {},
  });
  controller.load(boss);
  spectator.position.x = 1;
  controller.tick(5);
  assert.equal(spectator.gameMode, "spectator");
  entities.clear();
  controller.tick(10);
  controller.tick(50);
  assert.equal(spectator.gameMode, "creative");
  spectator.data.set("dec.barrier.id", "orphan");
  spectator.data.set("dec.barrier.previousMode", "adventure");
  spectator.gameMode = "spectator";
  controller.join(spectator);
  assert.equal(spectator.gameMode, "adventure");
});

test("卷轴的大宗任务跨槽扣除，材料不足时保持所有物品", () => {
  const { p, drops } = scene();
  const slots = Array(36);
  slots[0] = { typeId: "dec:magic_scroll_blue", count: 1 };
  for (let i = 1; i <= 6; i++) slots[i] = { typeId: "minecraft:sweet_berries", count: 64 };
  slots[7] = { typeId: "minecraft:sweet_berries", count: 32 };
  p.selectedSlot = 0;
  p.experience = { level: 100 };
  p.movement = { sneaking: true };
  p.sendMessage = () => {};
  p.addExperience = (amount) => drops.push(amount);
  p.giveLoot = (table) => drops.push(table);
  p.inventory = {
    size: 36,
    get: (slot) => slots[slot],
    exchange(edits) {
      for (const e of edits) {
        assert.equal(slots[e.slot]?.typeId, e.consume);
        assert.ok(slots[e.slot].count >= e.count);
      }
      for (const e of edits) {
        slots[e.slot].count -= e.count;
        if (!slots[e.slot].count) slots[e.slot] = undefined;
      }
      return true;
    },
  };
  const scroll = { ...held(p, "magic_scroll_blue"), data: { orders: "111", page: 0 } };
  itemDefs.get("magic_scroll_blue").onUse(scroll, p);
  assert.equal(slots[0].count, 1);
  assert.equal(drops.length, 0);
  slots[7].count = 33;
  itemDefs.get("magic_scroll_blue").onUse(scroll, p);
  assert.ok(slots.every((slot) => !slot));
  assert.equal(drops[0].bedrock, "tasks/111");
  assert.equal(drops[1], 711);
});

test("创造栏覆盖所有物品，所有原包技能均有对应的定义回调", () => {
  assert.equal(itemDefs.size, 651);
  assert.equal(blockDefs.size, 164);
  const tabs = new Set();
  for (const x of items) {
    const def = itemDefs.get(x.local);
    assert.equal(def.creative.kind, "group", x.local);
    tabs.add(def.creative.in.id);
    const c = x.c;
    if (c["minecraft:chargeable"]) {
      assert.ok(def.onUseComplete, x.id);
      assert.equal(def.use.durationTicks, 20 * c["minecraft:use_modifiers"].use_duration, x.id);
    }
    if (c["minecraft:on_use"]) assert.ok(def.onUse, x.id);
    if (c["minecraft:food"]?.on_consume) assert.ok(def.onConsume, x.id);
    if (c["minecraft:weapon"]?.on_hurt_entity) assert.ok(def.onHitEntity || def.wear?.onHit, x.id);
    if (c["minecraft:block_placer"] || c["minecraft:entity_placer"])
      assert.ok(def.onUseOnBlock, x.id);
  }
  assert.equal(tabs.size, 7);
  assert.equal(blockDefs.get("dec:forest_summoner").creative.in.id, "dec_building");
});
test("副手图腾与同种双持，按原长刻周期只结算一次", () => {
  const { p, effects, projectiles } = scene();
  p.data.set("dec.magicpoint", 16);
  p.held = "dec:energy_totem";
  game.heldTotems(p, 20);
  assert.equal(p.data.get("dec.magicpoint"), 17);
  p.held = "dec:gingerbread_totem";
  game.heldTotems(p, 180);
  game.heldTotems(p, 200);
  assert.deepEqual(projectiles, ["dec:gingerbread_man_by_totem"]);
  assert.equal(p.data.get("dec.magicpoint"), 12);
  p.data.set("dec.magicpoint", 20);
  p.equipment.get = (slot) => (slot === "offhand" ? { typeId: "dec:fire_totem" } : undefined);
  game.heldTotems(p, 600);
  assert.equal(p.data.get("dec.magicpoint"), 5);
  assert.equal(effects[0][1].duration, 580);
});
test("玉米在顶部被占用时停止生长，清空后形成第二层", () => {
  const { p, dimension } = scene();
  const base = {
    position: p.position,
    dimension,
    typeId: "dec:corn_crop",
    states: { crop_location: 0, growth_stage: 3, harvestable: false },
  };
  let top = { typeId: "minecraft:stone" };
  dimension.getBlock = (at) => (at.y === 0 ? base : top);
  dimension.setBlock = (pos, typeId, states) => {
    if (pos.y === 1) top = { typeId, states };
    else base.states = states;
  };
  const random = Math.random;
  try {
    Math.random = () => 0.9;
    blockDefs.get(base.typeId).onRandomTick(base);
    assert.equal(base.states.harvestable, false);
    top = { typeId: "minecraft:air" };
    blockDefs.get(base.typeId).onRandomTick(base);
    assert.equal(base.states.harvestable, true);
    assert.deepEqual(top.states, { crop_location: 1, growth_stage: 0, harvestable: true });
  } finally {
    Math.random = random;
  }
});

test("匿潜刃只在蓄力结束且魔力足够时施加五种效果，暗影之风爆发不伤施法者", () => {
  for (const mana of [19, 20]) {
    const { p, effects } = scene();
    p.held = "dec:warden_sword";
    p.data.set("dec.magicpoint", mana);
    itemDefs.get("warden_sword").onUseComplete(held(p, "warden_sword"), p);
    assert.equal(p.wear, mana === 20 ? 1 : 0);
    assert.equal(p.data.get("dec.magicpoint"), mana === 20 ? 0 : 19);
    assert.deepEqual(
      effects.map((e) => e[1].duration),
      mana === 20 ? [200, 600, 160, 160, 160] : [],
    );
  }
  const { p, hits } = scene();
  p.held = "dec:wind_of_shadow";
  const wind = itemDefs.get("wind_of_shadow");
  wind.onUse(held(p, "wind_of_shadow"), p);
  assert.equal(p.wear, 1);
  assert.deepEqual(hits, []);
  wind.onUseComplete(held(p, "wind_of_shadow"), p);
  assert.equal(p.wear, 2);
  assert.deepEqual(hits, [11]);
});
test("经验花只在成熟且破坏成功后结算一次经验", () => {
  const { p, dimension } = scene(),
    crop = blockDefs.get("dec:experience_flower_crop");
  const block = {
    typeId: "dec:experience_flower_crop",
    dimensionId: "overworld",
    x: 0,
    y: 0,
    z: 0,
  };
  let job,
    xp = 0;
  game.world.getPlayer = () => p;
  game.system.runInterval = (fn) => {
    job = fn;
    return 1;
  };
  game.system.clearRun = () => {};
  p.addExperience = (n) => (xp += n);
  dimension.block = { ...block, states: { growth_stage: 1 } };
  crop.beforeBreak({ player: p, block });
  assert.equal(job, undefined);
  dimension.block.states.growth_stage = 2;
  crop.beforeBreak({ player: p, block });
  job();
  assert.equal(xp, 0);
  crop.beforeBreak({ player: p, block });
  dimension.block = { typeId: "minecraft:air" };
  job();
  assert.ok([12, 15].includes(xp));
});

test("三种生命蛋按原顺序逐级增长，满级后不再消耗", () => {
  const { p, drops } = scene();
  const health = [];
  p.tags.push("hpl1");
  p.setBaseMaxHealth = (n) => health.push(n);
  p.sendMessage = () => {};
  for (const name of [
    "ender_egg",
    "heart_egg",
    "heart_egg",
    "heart_egg",
    "heart_egg",
    "spurt_egg",
    "spurt_egg",
    "ender_egg",
    "ender_egg",
    "ender_egg",
  ]) {
    itemDefs.get(name).onUse(held(p, name), p);
  }
  assert.deepEqual(health, [12, 14, 16, 18, 20, 22, 24]);
  assert.deepEqual(p.tags, ["hpl8"]);
  assert.equal(drops.length, 7);
});
test("灰烬骑士骑乘本次召唤的战马", () => {
  const { p, dimension } = scene();
  const block = {
    dimension,
    typeId: "dec:ash_summoner",
    position: p.position,
    states: { state: "activated" },
  };
  dimension.block = block;
  p.held = "dec:iron_key";
  let horse;
  dimension.spawnEntity = (typeId) => ({
    typeId,
    ride(vehicle) {
      horse = vehicle.typeId;
    },
  });
  blockDefs.get(block.typeId).onInteract(block, p);
  assert.equal(horse, "dec:ash_horse");
});

test("水鳞剑在雨中与露天干燥环境使用不同消耗、伤害和耐久", () => {
  for (const wet of [true, false]) {
    const { p, dimension, hits } = scene();
    p.movement = { swimming: false };
    dimension.isRainingAt = () => wet;
    itemDefs.get("scale_sword").onUse(held(p, "scale_sword"), p);
    assert.deepEqual(hits, [wet ? 12 : 8]);
    assert.equal(p.data.get("dec.magicpoint"), wet ? 14 : 10);
    assert.equal(p.wear, wet ? 1 : 2);
  }
});
test("血腥肉块不在白天消耗，夜间生成尸潮，天亮后重置", () => {
  const { p, dimension, projectiles, drops } = scene();
  p.sendMessage = () => {};
  dimension.id = "overworld";
  const previous = game.world.getPlayers;
  game.world.getPlayers = () => [p];
  game.world.data.clear();
  let time = 12000;
  dimension.getTimeOfDay = () => time;
  const use = () => itemDefs.get("blood_meat").onUse(held(p, "blood_meat"), p);
  try {
    use();
    assert.deepEqual(drops, []);
    time = 13000;
    use();
    use();
    game.tickNight(400);
    assert.deepEqual(projectiles, ["dec:event_zombie_wave"]);
    assert.equal(drops.length, 1);
    time = 0;
    game.tickNight(500);
    assert.equal(game.world.data.has("dec.night"), false);
  } finally {
    game.world.getPlayers = previous;
  }
});

test("天亮只清理夜间波次标记的原版凋灵骷髅", () => {
  const { dimension } = scene();
  const removed = [];
  dimension.getTimeOfDay = () => 6000;
  dimension.getEntities = (query) => {
    assert.equal(query.typeId, "minecraft:wither_skeleton");
    return [
      { tags: ["rw_night_wave"], remove: () => removed.push("night") },
      { tags: [], remove: () => removed.push("ordinary") },
    ];
  };
  game.tickNight(100);
  assert.deepEqual(removed, ["night"]);
});

// 测试只从原包提取断言，游戏中没有通用事件解析器。
const audit = new Map([...items, ...blocks].map((x) => [x.path, new Set()]));
const mark = (x, n) => audit.get(x.path).add(n);
test("逐件核对燃料、堆肥、闪光、投掷物和类别冷却", () => {
  for (const x of items) {
    const i = itemDefs.get(x.local),
      c = x.c;
    assert.equal(i.cooldownCategory, c["minecraft:cooldown"]?.category, x.id);
    assert.equal(i.glint, c["minecraft:glint"], x.id);
    assert.equal(
      i.fuelTicks,
      c["minecraft:fuel"] ? ticks(c["minecraft:fuel"].duration) : undefined,
      x.id,
    );
    assert.equal(
      i.compostChance,
      c["minecraft:compostable"] ? c["minecraft:compostable"].composting_chance / 100 : undefined,
      x.id,
    );
    if (c["minecraft:throwable"] && c["minecraft:projectile"])
      assert.equal("dec:" + i.projectile, c["minecraft:projectile"].projectile_entity, x.id);
    if (c["minecraft:knockback_resistance"])
      assert.equal(
        i.equipment.knockbackResistance,
        c["minecraft:knockback_resistance"].protection,
        x.id,
      );
    const speeds = c["minecraft:digger"]?.destroy_speeds;
    if (speeds?.length <= 3)
      for (const { block, speed } of speeds)
        assert.equal(
          i.destroySpeeds[block === "minecraft:web" ? "minecraft:cobweb" : block],
          speed,
          x.id,
        );
    mark(x, "基础数值与附加属性");
  }
});
test("逐件验证全部放置物在允许、禁止和上方被占用的条件下的结果", () => {
  const errors = [];
  for (const x of items) {
    const entity = x.c["minecraft:entity_placer"],
      block = x.c["minecraft:block_placer"];
    if (!entity && !block) continue;
    const id = entity?.entity ?? block.block;
    const plant = blocks.find((v) => v.id === id);
    const filter =
      plant?.c["minecraft:placement_filter"] ??
      plant?.data.permutations?.find(
        (p) => p.condition === "query.block_state('dec:crop_location') == 0",
      )?.components["minecraft:placement_filter"];
    const rules = filter?.conditions[0]?.block_filter ?? entity?.use_on;
    const bases = rules?.map((v) => (v.includes(":") ? v : "minecraft:" + v)) ?? [
      "minecraft:stone",
    ];
    for (const base of [...bases, "minecraft:bedrock"])
      for (const full of [true, false]) {
        const { p, dimension, drops, projectiles } = scene();
        dimension.block = { typeId: full ? "minecraft:glass" : "minecraft:air" };
        itemDefs
          .get(x.local)
          .onUseOnBlock(held(p, x.local), p, { block: { typeId: base, x: 2, y: 3, z: 4 } });
        const allowed = !full && (!rules || bases.includes(base));
        if (
          (entity ? projectiles.includes(id) : dimension.block.typeId === id) !== allowed ||
          drops.length !== Number(allowed)
        )
          errors.push([x.local, base, full]);
      }
    mark(x, "放置基底和占位");
  }
  assert.deepEqual(errors, []);
});
test("从原包提取单一魔力门槛，在门槛两侧核对消耗、耐久和射弹", () => {
  const errors = [];
  let count = 0;
  for (const x of items) {
    const event = x.data.events?.[x.c["minecraft:on_use"]?.on_use?.event];
    const part = event?.sequence?.[0];
    const threshold = part?.condition?.match(/^query\.scoreboard\('magicpoint'\) > (\d+)$/);
    if (!threshold || event.sequence.length !== 1) continue;
    const actions = part.sequence ?? [];
    const cost = JSON.stringify(part).match(/scoreboard players remove @s magicpoint (\d+)/);
    const shots = actions
      .filter((a) => a.shoot)
      .map((a) =>
        a.shoot.projectile.replace(/<minecraft:([a-e])>/, (_, v) => (v === "c" ? "" : "_" + v)),
      );
    const wear = actions.find((a) => a.damage)?.damage?.amount;
    for (const above of [0, 1]) {
      const { p, dimension, projectiles } = scene();
      const start = Number(threshold[1]) + above;
      p.data.set("dec.magicpoint", start);
      p.held = x.id;
      p.applyImpulse = p.removeEffect = p.addExperience = p.sendMessage = () => {};
      p.movement = { swimming: false };
      p.inventory.has = () => false;
      dimension.getTimeOfDay = () => 12000;
      dimension.block = { typeId: "minecraft:air" };
      game.system.runInterval = () => 0;
      try {
        itemDefs.get(x.local).onUse(held(p, x.local), p);
        if (!above || cost)
          assert.equal(p.data.get("dec.magicpoint"), start - (above ? Number(cost[1]) : 0), "魔力");
        if (!above || wear) assert.equal(p.wear, above ? wear : 0, "耐久");
        if (!above) assert.equal(projectiles.length, 0, "门槛");
        else if (shots.length)
          assert.deepEqual(
            projectiles.filter((id) => shots.includes(id)),
            shots,
            "发射",
          );
      } catch (e) {
        errors.push([x.local, start, e.message.slice(0, 120)]);
      }
    }
    count++;
    mark(x, "魔力边界");
  }
  assert.ok(count >= 45);
  assert.deepEqual(errors, []);
});
test("遍历方块全部状态和材料，核对放置、物理参数，执行交互及两种刻回调", () => {
  const errors = new Set();
  const original = Math.random;
  const actors = new Set(custom.map((x) => x.id));
  let n = 0;
  try {
    for (const x of blocks) {
      const b = blockDefs.get(x.id);
      const c = x.c;
      assert.equal(
        b.redstoneConductor,
        c["minecraft:redstone_conductivity"].redstone_conductor,
        x.id,
      );
      assert.equal(
        b.pistonReaction,
        { immovable: "block", popped: "destroy" }[c["minecraft:movable"]?.movement_type],
        x.id,
      );
      if (c["minecraft:friction"])
        assert.ok(Math.abs(b.friction + c["minecraft:friction"] - 1) < 1e-8, x.id);
      const fire = c["minecraft:flammable"];
      if (fire)
        assert.deepEqual(b.flammability, {
          spread: fire.flame_odds ?? fire.catch_chance_modifier,
          burn: fire.burn_odds ?? fire.destroy_chance_modifier,
        });
      const support = c["minecraft:placement_filter"]?.conditions[0];
      if (support) {
        assert.equal(b.support.face, support.allowed_faces[0], x.id);
        assert.deepEqual(
          b.support.blocks,
          support.block_filter
            ?.map((v) => (v.includes(":") ? v : "minecraft:" + v))
            .map(
              (v) =>
                ({
                  "minecraft:grass": "minecraft:grass_block",
                  "minecraft:snow": "minecraft:snow_block",
                })[v] ?? v,
            ),
          x.id,
        );
      }
      for (const entry of [x.data, ...(x.data.permutations ?? [])]) {
        const range = entry.components?.["minecraft:ticking"]?.range?.map(ticks);
        if (!range) continue;
        if (range[0] === range[1]) assert.equal(b.tickInterval, range[0], x.id);
        else
          assert.ok(
            b.tickRanges?.some((v) => v.range[0] === range[0] && v.range[1] === range[1]),
            x.id + " " + range,
          );
      }
      const materials = [
        ...new Set([
          "air",
          ...Array.from(
            JSON.stringify(x.data).matchAll(/get_equipped_item_name\('main_hand'\) == '([^']+)'/g),
            (m) => m[1],
          ),
        ]),
      ];
      const states = Object.entries(b.states ?? {}).reduce(
        (rows, [key, values]) => rows.flatMap((v) => values.map((s) => ({ ...v, [key]: s }))),
        [{}],
      );
      n += states.length;
      mark(x, "物理属性与 " + states.length + " 组状态");
      for (const state of states)
        for (const hook of ["onInteract", "onRandomTick", "onTick", "beforeBreak"])
          if (b[hook]) {
            for (const name of hook === "onInteract" ? materials : ["air"])
              for (const random of [0, 0.999999]) {
                Math.random = () => random;
                const { p, dimension, target, projectiles } = scene();
                p.held = (items.some((i) => i.local === name) ? "dec:" : "minecraft:") + name;
                p.inventory.has = () => false;
                p.addExperience =
                  p.sendMessage =
                  p.removeEffect =
                  target.removeEffect =
                  dimension.setWeather =
                    () => {};
                p.gameMode = "survival";
                dimension.spawnEntity = (id) => {
                  projectiles.push(id);
                  return { ride: () => true };
                };
                const block = {
                  typeId: x.id,
                  dimension,
                  position: p.position,
                  ...p.position,
                  states: { ...state },
                };
                dimension.getBlock = (pos) =>
                  pos.x || pos.y || pos.z ? { typeId: "minecraft:air", position: pos } : block;
                dimension.setBlock = (pos, id, next) => {
                  if (id.startsWith("dec:")) assert.ok(blockDefs.has(id), id);
                  for (const [k, v] of Object.entries(next ?? {}))
                    assert.ok(blockDefs.get(id)?.states?.[k]?.includes(v), id + " " + k + "=" + v);
                };
                game.system.runInterval = () => 0;
                game.world.getPlayer = () => p;
                try {
                  if (hook === "beforeBreak") b[hook]({ player: p, block, canceled: false });
                  else b[hook](block, p);
                  for (const id of projectiles)
                    assert.ok(!id.startsWith("dec:") || actors.has(id), id);
                } catch (e) {
                  errors.add(x.local + " " + hook + " " + e.message.slice(0, 120));
                }
              }
            mark(x, hook);
          }
    }
  } finally {
    Math.random = original;
  }
  assert.ok(n >= 310);
  assert.deepEqual([...errors], []);
});
test("四种戒指独立概率、共享冷却、延迟投射和破损，以及普通飞镖只触发一次被动", () => {
  const original = Math.random;
  try {
    for (const [id, chance, ticks, shot] of [
      ["gold", 0.4, 20, "golden_energy_ball"],
      ["diamond", 0.3, 24, "stream_energy_ball"],
      ["emerald", 0.2, 10, "pure_energy_ball"],
      ["heart", 0.2, 100, null],
    ]) {
      const { p, projectiles, effects } = scene();
      game.forgetRing(p.id);
      p.health = 10;
      p.equipment.get = () => ({ typeId: "dec:" + id + "_ring" });
      p.equipment.damage = (slot, n) => {
        assert.equal(slot, "offhand");
        p.wear += n;
      };
      game.world.getPlayer = () => p;
      let delayed;
      game.system.runInterval = (job, delay) => {
        assert.equal(delay, 4);
        delayed = job;
        return 1;
      };
      game.system.clearRun = () => {};
      const use = () => itemDefs.get("amethyst_dart").onUse(held(p, "amethyst_dart"), p);
      Math.random = () => chance;
      use();
      assert.equal(p.wear, 0);
      Math.random = () => 0;
      use();
      if (delayed) delayed();
      if (shot) assert.deepEqual(projectiles, Array(id === "diamond" ? 2 : 1).fill("dec:" + shot));
      else {
        assert.equal(p.health, 14);
        assert.equal(effects[0][1].duration, 100);
      }
      for (let i = 1; i < ticks; i++) game.tickRing(p.id);
      use();
      assert.equal(p.wear, 1);
      game.tickRing(p.id);
      use();
      assert.equal(p.wear, 2);
    }
  } finally {
    Math.random = original;
    game.forgetRing("p");
  }
});
test("按实体逐个验证出生分支和自然生成规则的有效引用", () => {
  const ids = new Set(["minecraft:evoker_fangs", ...d.entities.map((v) => "dec:" + v.id)]);
  const index = indexed(d.entities);
  for (const e of d.entities) {
    for (const s of e.java.summons ?? []) assert.ok(ids.has(s.entity), e.id + " " + s.entity);
    for (const group of e.java.spawn?.groups ?? []) {
      assert.ok(group.weight >= 1 && group.min >= 1 && group.max >= group.min, e.id);
      if (group.chance) assert.ok(group.chance <= 1 && group.chance > 0, e.id);
    }
  }
  assert.deepEqual(
    index.get("murloc").java.variants[0].map((v) => [v.movement, v.weight]),
    [
      [0.12, 70],
      [0.18, 25],
    ],
  );
  assert.equal(index.get("nether_creeper").java.proximityFuse.ticks, 60);
  assert.equal(index.get("ice_creeper").java.proximityFuse.area.damage, 14);
  assert.equal(index.get("ash_bomb").java.summons[0].count, 10);
  assert.equal(index.get("ice_bat").java.meleeEffect.ticks, 240);
  assert.ok(index.get("ash_horse").rideable.passengers.includes("dec:ash_knight"));
  assert.ok(index.get("skeleton_knight").java.spawn.groups.length);
});

test("核对 53 份原始生成规则的条件、变种、概率质量和群系", async () => {
  const { definitions, bp } = await import("./source.mjs");
  const rules = definitions(bp, "spawn_rules", "spawn_rules");
  const actors = indexed(d.entities),
    { tags } = json(join(root, "java.json"));
  let expected = 0;
  for (const x of rules)
    for (const [i, c] of x.data.conditions.entries()) {
      const choices = c["minecraft:permute_type"] ?? [{ weight: 1 }];
      for (const entry of choices) {
        const type = entry.entity_type ?? x.id;
        if (!type.startsWith("dec:") || type === "dec:empty") continue;
        const name = type.slice(4);
        const tag = "spawn_" + x.local + "_" + i + "_" + name;
        const g = actors.get(name).java.spawn.groups.find((v) => v.tag === "dec:" + tag);
        assert.ok(g && tags[tag].length, tag);
        assert.ok(
          Math.abs(
            g.weight * (g.chance ?? 1) -
              (c["minecraft:weight"].default * entry.weight) /
                choices.reduce((s, v) => s + v.weight, 0),
          ) < 1e-8,
          tag,
        );
        assert.deepEqual(g.density, c["minecraft:density_limit"], tag);
        assert.deepEqual(g.excludedFloor, c["minecraft:spawns_on_block_prevented_filter"], tag);
        const light = c["minecraft:brightness_filter"];
        if (light) assert.deepEqual(g.light, [light.min, light.max], tag);
        expected++;
      }
    }
  assert.equal(expected, d.entities.flatMap((v) => v.java.spawn?.groups ?? []).length);
  assert.equal(rules.length, 53);
  assert.ok(!tags.structure_abyssal_tower.some((v) => v.includes("frozen")));
  assert.ok(tags.structure_abyssal_tower.every((v) => v.includes("ocean")));
});
test("核对原包提供的召唤材料、召唤对象和复位状态", () => {
  for (const x of blocks) {
    const summon = x.data.events?.summon;
    const target = summon?.run_command?.command
      ?.find((cmd) => cmd.startsWith("summon "))
      ?.split(" ")[1];
    if (!target) continue;
    const { p, dimension, drops, projectiles } = scene();
    dimension.spawnEntity = (id) => {
      projectiles.push(id);
      return { ride: () => true };
    };
    const block = { typeId: x.id, position: p.position, dimension };
    dimension.block = { ...block, states: { state: "activated" } };
    const match = x.data.permutations
      .map((v) => v.components["minecraft:on_interact"])
      .find((v) => v?.event === "summon");
    const key = "dec:" + match.condition.match(/== '([^']+)'/)[1];
    p.held = "minecraft:stick";
    blockDefs.get(x.id).onInteract(block, p);
    assert.deepEqual(projectiles, [], x.id);
    p.held = key;
    blockDefs.get(x.id).onInteract(block, p);
    assert.ok(projectiles.includes(target), x.id + " " + target);
    assert.equal(
      dimension.block.states?.state,
      summon.set_block_state["dec:state"].replaceAll("'", ""),
      x.id,
    );
    if (summon.decrement_stack) assert.deepEqual(drops, [[key, -1]], x.id);
    mark(x, "召唤与复位");
  }
});
test("逐个核对食用后的效果、概率区间、返还容器和解毒", () => {
  const original = Math.random;
  const failures = [];
  try {
    for (const x of items) {
      const food = x.c["minecraft:food"];
      if (!food) continue;
      const def = itemDefs.get(x.local);
      const event = x.data.events?.[food.on_consume?.event];
      const results = event?.sequence ?? (event ? [event] : []);
      const samples = new Set([0, 0.9999999]);
      // 取每个加权分支的内部采样点，避免浮点边界使小概率效果漏测。
      for (const { randomize } of results)
        if (randomize) {
          let lower = 0;
          const total = randomize.reduce((n, r) => n + r.weight, 0);
          for (const row of randomize) {
            samples.add((lower + row.weight / 2) / total);
            lower += row.weight;
          }
        }
      for (const roll of samples) {
        Math.random = () => roll;
        const { p, effects, drops, hits } = scene(),
          removed = [];
        p.damage = (n) => hits.push(n);
        p.removeEffect = (id) => removed.push(id);
        def.onConsume?.(held(p, x.local), p);
        const expected = [];
        for (const row of results) {
          const randomize = row.randomize;
          let selected = row;
          if (randomize) {
            let offset = roll * randomize.reduce((n, r) => n + r.weight, 0);
            selected = randomize.find((r) => (offset -= r.weight) < 0);
          }
          const effect = selected.add_mob_effect;
          if (effect)
            expected.push([
              "minecraft:" +
                (effect.effect === "village_hero" ? "hero_of_the_village" : effect.effect),
              { duration: ticks(effect.duration), amplifier: effect.amplifier ?? 0 },
            ]);
          if (selected.run_command?.command?.includes("damage @s 3 magic"))
            assert.deepEqual(hits, [3], x.id);
        }
        try {
          assert.deepEqual(effects, expected);
          if (x.local === "fritillary") assert.deepEqual(removed, ["minecraft:poison"]);
          if (x.local === "houttuynia") assert.deepEqual(removed, ["minecraft:nausea"]);
          const returned = [...drops, ...(def.food.convertsTo ? [[def.food.convertsTo, 1]] : [])];
          assert.deepEqual(
            returned,
            food.using_converts_to
              ? [
                  [
                    food.using_converts_to.includes(":")
                      ? food.using_converts_to
                      : "minecraft:" + food.using_converts_to,
                    1,
                  ],
                ]
              : [],
          );
        } catch (e) {
          failures.push([x.local, roll, e.message.slice(0, 150)]);
          break;
        }
      }
      mark(x, "食用效果与容器");
    }
  } finally {
    Math.random = original;
  }
  assert.deepEqual(failures, []);
});
test("换槽清除连击，保持同一主手保留连击，副手和头饰每秒分别缩短类别冷却", () => {
  const { p } = scene();
  const changes = [];
  game.forgetPlayer(p.id);
  p.selectedSlot = 0;
  p.equipment.get = (slot) => ({
    typeId:
      { offhand: "dec:archer_bullet_bag", head: "dec:archer_hat" }[slot] ?? "dec:storm_flintlock",
  });
  p.reduceCooldown = (kind, n) => changes.push([kind, n]);
  game.tickPlayer(p, 18);
  p.data.set("dec.skill_count", 6);
  game.tickPlayer(p, 19);
  assert.equal(p.data.get("dec.skill_count"), 6);
  assert.deepEqual(changes, []);
  p.selectedSlot = 1;
  game.tickPlayer(p, 20);
  assert.equal(p.data.get("dec.skill_count"), 0);
  assert.deepEqual(changes, [
    ["gun", 9],
    ["gun", 2],
  ]);
  game.forgetPlayer(p.id);
});
test("逐个核对武器、工具的基础磨损与九把镰刀的两次独立判定", () => {
  const original = Math.random;
  const errors = [];
  try {
    for (const x of items) {
      const weapon = x.c["minecraft:weapon"];
      const mine = x.c["minecraft:digger"]?.on_dig ?? weapon?.on_hit_block;
      const hurt = x.data.events?.[weapon?.on_hurt_entity?.event];
      const dig = x.data.events?.[mine?.event];
      const def = itemDefs.get(x.local);
      if (dig?.damage && def.wear?.onMine !== dig.damage.amount)
        errors.push([x.id, "挖掘", dig.damage.amount, def.wear?.onMine]);
      if (hurt?.damage) {
        const { p, target, effects } = scene();
        game.world.getEntity = () => target;
        def.onHitEntity?.(held(p, x.local), p, { target });
        const total = (def.wear?.onHit ?? 0) + p.wear;
        if (total !== hurt.damage.amount) errors.push([x.id, "攻击", hurt.damage.amount, total]);
        const effect = hurt.add_mob_effect;
        if (effect)
          assert.deepEqual(
            effects,
            [
              [
                "minecraft:" + effect.effect,
                { duration: ticks(effect.duration), amplifier: effect.amplifier },
              ],
            ],
            x.id,
          );
      }
      if (dig?.damage || hurt?.damage) mark(x, "基础磨损");
      if (!x.local.endsWith("_sickle")) continue;
      for (const first of [true, false])
        for (const second of [true, false]) {
          const { p, target, effects } = scene();
          game.world.getEntity = () => target;
          let wear = 0;
          const expected = [],
            rolls = [];
          for (const [i, { randomize }] of hurt.sequence.entries()) {
            const threshold = randomize[0].weight / (randomize[0].weight + randomize[1].weight);
            const win = [first, second][i];
            rolls.push(threshold + (win ? -1 : 1) * 0.000001);
            const choice = randomize[win ? 0 : 1];
            for (const entry of choice.sequence ?? [choice]) {
              const effect = entry.add_mob_effect;
              if (effect)
                expected.push([
                  "minecraft:" + effect.effect,
                  { duration: ticks(effect.duration), amplifier: effect.amplifier ?? 0 },
                ]);
              wear += entry.damage?.amount ?? 0;
            }
          }
          Math.random = () => rolls.shift() ?? 0;
          def.onHitEntity(held(p, x.local), p, { target });
          assert.deepEqual(effects, expected, x.id);
          assert.equal(p.wear, wear, x.id);
        }
      mark(x, "双重概率和命中消耗");
    }
  } finally {
    Math.random = original;
  }
  assert.deepEqual(errors, []);
});
test("三种板条箱只在首次使用铁钥匙时解锁并消耗一把", () => {
  for (const x of blocks.filter((b) => b.local.endsWith("crate"))) {
    const { p, dimension, drops } = scene();
    const block = { typeId: x.id, dimension, position: p.position };
    const def = blockDefs.get(x.id);
    assert.equal(def.dropsSelf, false, x.id);
    assert.equal(def.loot.id, "l_blocks_" + x.local, x.id);
    dimension.block = { ...block, states: { is_unlocked: 0 } };
    for (const key of ["minecraft:air", "dec:nature_essence", "dec:iron_key", "dec:iron_key"]) {
      p.held = key;
      def.onInteract(block, p);
      assert.equal(dimension.block.states.is_unlocked, Number(key === "dec:iron_key"), x.id);
    }
    assert.deepEqual(drops, [["dec:iron_key", -1]]);
    mark(x, "钥匙消耗与重复解锁");
  }
});

test("按原包权重边界逐阶段核对九种单层作物的骨粉、随机刻和采收回退", () => {
  const original = Math.random;
  const crops = blocks.filter(
    (x) => x.local !== "corn_crop" && x.data.events?.grow_stage?.randomize,
  );
  assert.equal(crops.length, 9);
  try {
    for (const x of crops) {
      const def = blockDefs.get(x.id);
      const stages = x.data.description.states["dec:growth_stage"];
      const [fail, grow] = x.data.events.grow_stage.randomize;
      const boundary = fail.weight / (fail.weight + grow.weight);
      for (const stage of stages) {
        const rule = x.data.permutations.find((v) => v.condition.endsWith("== " + stage));
        const interaction =
          rule.components["minecraft:on_interact"] ?? x.c["minecraft:on_interact"];
        for (const use of ["tick", "minecraft:bone_meal", "minecraft:air"]) {
          for (const roll of [boundary - 1e-8, boundary]) {
            Math.random = () => roll;
            const { p, dimension, drops } = scene();
            const block = { typeId: x.id, dimension, position: p.position };
            dimension.block = { ...block, states: { growth_stage: stage } };
            p.held = use;
            if (use === "tick") def.onRandomTick(block);
            else def.onInteract(block, p);
            const meal = use === "minecraft:bone_meal" && interaction?.event === "meal";
            const harvest = use !== "tick" && interaction?.event === "final_drop";
            const growNow = (meal || use === "tick") && roll >= boundary;
            const expected = harvest
              ? (x.data.events.final_drop.set_block_state?.["dec:growth_stage"] ?? 0)
              : Math.min(stage + Number(growNow), stages.at(-1));
            const label = x.id + " stage=" + stage + " " + use + " " + roll;
            assert.equal(dimension.block.typeId, x.id, label);
            assert.equal(dimension.block.states?.growth_stage ?? 0, expected, label);
            assert.deepEqual(
              drops.filter(([, n]) => n < 0),
              meal ? [["minecraft:bone_meal", -1]] : [],
              label,
            );
            if (!harvest) assert.ok(!drops.some(([, n]) => n > 0), label);
          }
        }
      }
      mark(x, "生长概率边界和逐阶段交互");
    }
  } finally {
    Math.random = original;
  }
});

test("命中效果按难度取值，原生着火、经验与回调注册对照原包", () => {
  const shots = indexed(d.projectiles);
  let n = 0;
  for (const [id, p] of missiles) {
    const s = shots.get(id.slice(4)),
      hit = p.onHit ?? p.on_hit ?? {};
    const effect = hit.mob_effect;
    if (effect) {
      assert.deepEqual(
        s.java.hitEffect.duration,
        [effect.durationeasy, effect.durationnormal, effect.durationhard],
        id,
      );
      assert.equal(s.java.hitEffect.amplifier, effect.amplifier ?? 0, id);
    }
    assert.equal(!!s.java.igniteBlocks, !!hit.catch_fire, id);
    if (hit.grant_xp) assert.deepEqual(s.java.impactExperience, [6, 18]);
    if (s.events?.onHitEntity) {
      assert.ok(s.bedrock.nativeImpact && s.events.onHitBlock, id);
      n++;
    }
  }
  assert.equal(n, 21);
});

test("火枪、熔岩飞镖、雷球的两种碰撞入口和概率边界", () => {
  const original = Math.random;
  try {
    for (const [name, boundary, result] of [
      ["bullet_by_ghost_flintlock", 0.7, "dec:friendly_little_soul"],
      ["bullet_by_lava_flintlock", 0.7, 14],
      ["bullet_by_star_flintlock", 0.6, 16],
      ["lava_dart", 0.5, 12],
      ["thunder_ball", 0.25, "minecraft:lightning_bolt"],
    ])
      for (const hook of ["onHitBlock", "onHitEntity"])
        for (const roll of [boundary - 1e-8, boundary]) {
          Math.random = () => roll;
          const { p, hits, dimension, projectiles, target } = scene();
          dimension.getEntities = () => [target];
          game.registry.shots.get(name)[hook]({ location: p.position, target });
          const success = name === "thunder_ball" ? roll < boundary : roll >= boundary;
          assert.deepEqual(
            [...hits, ...projectiles],
            success ? [result] : [],
            name + " " + hook + " " + roll,
          );
        }
  } finally {
    Math.random = original;
  }
});

test("雪阵延迟一刻且每种阵型的生成数与高度权重一致", () => {
  const original = Math.random;
  try {
    const sizes = [25, 24, 33, 13, 28, 45];
    for (const [name, distribution] of [
      ["everlasting_winter_dart", [0, 0, 0, 1, 2, 4]],
      ["winter_energy", [1, 1, 2, 2, 3, 4, 4, 5, 6]],
    ])
      for (const [i, pattern] of distribution.entries()) {
        const { p, dimension } = scene();
        const calls = [],
          scheduled = new Map();
        dimension.spawnEntity = (type, pos) => calls.push([type, pos]);
        game.system.runInterval = (f, n) => {
          assert.equal(n, 1);
          scheduled.set(1, f);
          return 1;
        };
        game.system.clearRun = (id) => scheduled.delete(id);
        Math.random = () => (i + 0.5) / distribution.length;
        game.registry.shots.get(name).onHitBlock({ location: p.position });
        assert.equal(scheduled.size, Number(pattern > 0));
        assert.equal(calls.length, 0);
        Math.random = () => (i % 2 ? 0 : 0.999999);
        scheduled.get(1)?.();
        assert.equal(scheduled.size, 0);
        assert.equal(calls.length, sizes[pattern - 1] ?? 0);
        for (const [type, pos] of calls) {
          assert.equal(type, "dec:snow_energy");
          assert.equal(pos.y, i % 2 ? 3 : 7);
        }
      }
  } finally {
    Math.random = original;
  }
});

test("毒气与龙息的范围、施法者豁免和重复生效间隔", () => {
  const { p, dimension, target, effects } = scene();
  let task;
  game.system.runInterval = (f) => {
    task = f;
    return 1;
  };
  game.system.clearRun = () => {
    task = undefined;
  };
  dimension.getEntities = ({ radius }) => {
    assert.equal(radius, 4);
    return [p, target];
  };
  const event = { location: p.position, source: p };
  game.registry.shots.get("gas_bomb").onHitBlock(event);
  assert.equal(effects.length, 4);
  assert.ok(effects.every(([, opts]) => opts.duration === 200));
  effects.length = 0;
  game.registry.shots.get("dragon_fireball_by_player").onHitEntity(event);
  for (let tick = 1; tick <= 200; tick++) {
    task();
    assert.equal(effects.length, Math.ceil(tick / 20));
  }
  assert.equal(task, undefined);
});

test("对照原生射手的弹种、射程、连射数和攻击间隔，静止实体也能攻击", () => {
  const actors = indexed(d.entities);
  for (const x of custom) {
    const spawn = x.data.events?.["minecraft:entity_spawned"];
    const active = Object.assign(
      {},
      x.c,
      ...(spawn?.add?.component_groups ?? []).map((name) => x.data.component_groups[name]),
    );
    const b = active["minecraft:behavior.ranged_attack"];
    if (!b) continue;
    const goal = actors.get(x.local).behaviors.find((g) => g.kind === "rangedAttack");
    assert.ok(goal, x.id);
    if (active["minecraft:shooter"])
      assert.equal(goal.projectile, active["minecraft:shooter"].def, x.id);
    else {
      const allowed = spawn.randomize.flatMap((option) =>
        option.add.component_groups.map(
          (name) => x.data.component_groups[name]["minecraft:shooter"]?.def,
        ),
      );
      assert.ok(allowed.includes(goal.projectile), x.id);
    }
    assert.equal(goal.distance, b.attack_radius ?? 10, x.id);
    assert.equal(
      goal.maxInterval,
      b.attack_interval_max === undefined ? undefined : ticks(b.attack_interval_max),
      x.id,
    );
    assert.equal(goal.interval, ticks(b.attack_interval ?? b.attack_interval_min ?? 1), x.id);
    if (b.burst_shots) {
      assert.equal(goal.burstShots, b.burst_shots, x.id);
      assert.equal(goal.burstInterval, Math.max(1, ticks(b.burst_interval ?? 0.05)), x.id);
    }
  }
});

test("计时切换的射击阶段与多段召唤按原包保留顺序、数量和间隔", () => {
  const actors = indexed(d.entities);
  for (const x of custom) {
    const actor = actors.get(x.local);
    if (!actor?.stateMachine || actor.java.randomPhases || actor.java.phaseRoar) continue;
    const deep = x.local.startsWith("host_of_deep");
    const initial = deep
      ? "summon_mode"
      : x.local === "frozen_ghast"
        ? "repeat"
        : "scattering_shoot";
    const states = actor.stateMachine.states;
    assert.equal(Object.keys(states).length, 2);
    for (const [key, state] of Object.entries(states)) {
      const group = x.data.component_groups["minecraft:" + (key === "idle" ? initial : key)];
      assert.equal(state.after.ticks, ticks(group["minecraft:timer"].time), x.id);
      assert.equal(
        actor.events[state.after.event].to,
        Object.keys(states).find((k) => k !== key),
      );
      const ranged = state.behaviors.find((g) => g.kind === "rangedAttack");
      assert.equal(ranged?.projectile, group["minecraft:shooter"]?.def);
      if (ranged)
        assert.equal(ranged.burstShots, group["minecraft:behavior.ranged_attack"].burst_shots);
      const summons = group["minecraft:behavior.summon_entity"];
      if (summons) {
        assert.equal(actor.java.summonState, key);
        for (const [i, option] of summons.summon_choices.entries()) {
          const spell = actor.java.summons[i];
          assert.deepEqual(
            [spell, ...(spell.followUp ?? [])].map((w) => [
              w.shape,
              w.count,
              w.size,
              w.delay,
              w.interval,
            ]),
            option.sequence.map((w) => [
              w.shape,
              w.num_entities_spawned,
              w.size,
              ticks(w.base_delay ?? 0),
              ticks(w.delay_per_summon ?? 0),
            ]),
            x.id,
          );
        }
      }
    }
  }
  assert.equal(
    d.entities.filter((e) => e.stateMachine && !e.java.randomPhases && !e.java.phaseRoar).length,
    5,
  );
});

test("树叶傀儡出生保护、近战和咆哮参数按原包组件组提取", () => {
  const actor = d.entities.find((e) => e.id === "leaves_golem");
  const source = custom.find((x) => x.local === "leaves_golem");
  const groups = source.data.component_groups;
  const roar = groups["minecraft:roaring"]["minecraft:behavior.knockback_roar"];
  assert.equal(
    actor.java.spawnProtection,
    ticks(groups["minecraft:spawn"]["minecraft:timer"].time),
  );
  assert.equal(
    actor.stateMachine.states.normal.after.ticks,
    ticks(groups["minecraft:normal_attack"]["minecraft:timer"].time),
  );
  assert.deepEqual(
    [
      actor.java.phaseRoar.duration,
      actor.java.phaseRoar.attackAt,
      actor.java.phaseRoar.radius,
      actor.java.phaseRoar.damage,
      actor.java.phaseRoar.knockback,
    ],
    [
      ticks(roar.duration),
      ticks(roar.attack_time),
      roar.knockback_range,
      roar.knockback_damage,
      roar.knockback_strength,
    ],
  );
  assert.ok(actor.java.phaseRoar.excluded.includes("dec:blood_zombie"));
  assert.ok(!actor.java.phaseRoar.excluded.includes("minecraft:player"));
});

test("掠夺者之王与掠食者按原权重、阶段时间和动画节点切换攻击", () => {
  const actors = indexed(d.entities);
  for (const id of ["king_of_pillager", "predators"]) {
    const source = custom.find((x) => x.local === id);
    const actor = actors.get(id);
    const choices = source.data.events["minecraft:change_attack"];
    const branches = choices.randomize ?? choices.sequence[0].randomize;
    assert.deepEqual(
      actor.java.randomPhases.map((p) => p.weight),
      branches.map((b) => b.weight),
    );
    for (const [state, group] of [
      ["idle", "spawn"],
      ["summon", "summon_mode"],
      ["attack", "attack_mode"],
    ])
      assert.equal(
        actor.stateMachine.states[state].after.ticks,
        ticks(source.data.component_groups["minecraft:" + group]["minecraft:timer"].time),
        id,
      );
  }
  const king = actors.get("king_of_pillager");
  const source = custom.find((x) => x.local === "king_of_pillager");
  const spells =
    source.data.component_groups["minecraft:summon_mode"]["minecraft:behavior.summon_entity"]
      .summon_choices;
  assert.equal(king.java.summonState, "summon");
  assert.equal(king.java.spawnProtection, 100);
  assert.equal(king.java.summons.length, spells.length);
  for (const [index, spell] of spells.entries())
    assert.deepEqual(
      [king.java.summons[index], ...(king.java.summons[index].followUp ?? [])].map((w) => w.count),
      spell.sequence.map((w) => w.num_entities_spawned),
    );
  const predator = actors.get("predators");
  assert.equal(predator.navigation, "fly");
  assert.deepEqual(predator.java.swoop, [100, 100]);
  assert.equal(predator.java.swoopState, "attack");
  assert.deepEqual(
    predator.java.phaseSummons.map((p) => [p.state, p.period, p.cues.map((c) => c.tick)]),
    [
      ["summon", 100, [40, 70, 86, 98]],
      ["attack", 100, [20]],
    ],
  );
});

test("致命伤转换与死亡召唤的下一阶段必须已经注册", () => {
  const actors = indexed(d.entities);
  for (const [base, count] of [
    ["enchant_illager", 2],
    ["host_of_deep", 2],
    ["escaped_soul", 3],
  ])
    for (let i = 0; i < count; i++) {
      const e = actors.get(i ? base + "_" + i : base);
      assert.equal(e.java.fatalReplacement, "dec:" + base + "_" + (i + 1));
      assert.ok(!e.java.deathSpawns);
    }
  for (const actor of d.entities)
    for (const id of [
      actor.java.fatalReplacement,
      ...(actor.java.arrivalSpawns ?? []),
      ...(actor.java.deathSpawns ?? []),
    ].filter(Boolean))
      assert.ok(actors.has(id.slice(4)), actor.id + " -> " + id);
  assert.equal(actors.get("escaped_soul_2").java.transitionDelay, 60);
  assert.deepEqual(actors.get("ash_knight").java.deathSpawns, [
    "dec:ash_knight_head",
    "dec:ash_sword",
  ]);
  assert.deepEqual(
    actors.get("mushroom_zombie").java.deathSpawns,
    Array(4).fill("dec:mushroom_monster"),
  );
});

test("原包每条实体转换都能到达目标，灵魂的限时、经验和掉落按来源隔离", () => {
  const actors = indexed(d.entities);
  let total = 0;
  for (const source of custom) {
    for (const group of Object.values(source.data.component_groups ?? {})) {
      const into = group["minecraft:transformation"]?.into;
      if (!into?.startsWith("dec:")) continue;
      const target = into.split("<")[0];
      assert.ok(actors.has(target.slice(4)), into);
      const java = actors.get(source.local).java;
      assert.ok(
        [java.hurtReplacement, java.fatalReplacement, ...(java.deathSpawns ?? [])].includes(target),
        source.id,
      );
      total++;
    }
  }
  assert.equal(total, 14);
  const soul = actors.get("soul");
  assert.equal(soul.loot, undefined);
  assert.equal(soul.java.experience, undefined);
  assert.equal(soul.java.fuse, undefined);
  assert.deepEqual(soul.java.successorProfiles, [
    {
      from: "dec:soul_blaze",
      lifetime: 400,
      experience: 12,
      lootTable: "dec:rimeweave/l_entities_soul_blaze",
    },
    { from: "dec:soul_skeleton", lifetime: 400 },
    { from: "dec:soul_zombie", lifetime: 400 },
  ]);
  assert.equal(actors.get("frozen_heart_sleeping").java.hurtReplacement, "dec:frozen_heart");
  assert.deepEqual(actors.get("frozen_heart").java.successorProfiles, [
    { from: "dec:frozen_heart_sleeping", despawnAtDay: true },
  ]);
});

test("夜间波次逐分支保留原始权重和实际召唤目标", () => {
  const actors = indexed(d.entities);
  const waves = custom.filter((source) => source.local.startsWith("event_"));
  assert.equal(waves.length, 6);
  for (const source of waves) {
    const original = source.data.events["minecraft:summon"].sequence[1].randomize;
    const converted = actors.get(source.local).java.wave;
    assert.equal(converted.delay, 40, source.id);
    assert.deepEqual(
      converted.choices.map((entry) => entry.weight),
      original.map((entry) => entry.weight),
      source.id,
    );
    original.forEach((branch, index) => {
      const commands = (branch.queue_command ?? branch.sequence[0].queue_command).command;
      const expected = commands.flatMap((command) => {
        const found = command.match(/\bsummon ([\w:]+)/)?.[1];
        return found ? [found.includes(":") ? found : "minecraft:" + found] : [];
      });
      const choice = converted.choices[index];
      const actual = [...choice.ids];
      if (choice.fallback) actual.splice(1, 0, choice.fallback);
      assert.deepEqual(actual, expected, source.id + " " + index);
    });
  }
});

test("核弹坐标来自原包，延迟 260 刻后分批清除并容忍未加载区块", () => {
  assert.equal(typeof d.entities.find((entity) => entity.id === "nuke").controller, "function");
  const file = read(
    join(bp, "scripts/ExcellentMInecraftscripts/src/dec/server/entities/DecNukeController.ts"),
  );
  const original = JSON.parse(file.match(/const ballCache = (.*);/)[1]);
  const imported = json(join(root, "src/generated/nuke.json"));
  assert.deepEqual(imported, original);
  assert.equal([...game.offsets()].length, 34812 * 16);
  let callback,
    stopped = 0,
    job,
    cleared = 0;
  const changed = [];
  const dimension = {
    id: "overworld",
    setBlock(pos, block) {
      assert.equal(block, "minecraft:air");
      changed.push(pos);
      if (changed.length === 2) throw Error("unloaded");
    },
  };
  const oldRun = game.system.runInterval,
    oldClear = game.system.clearRun;
  game.system.runInterval = (fn, ticks) => {
    assert.equal(ticks, 1);
    job = fn;
    return 7;
  };
  game.system.clearRun = (id) => {
    assert.equal(id, 7);
    cleared++;
  };
  try {
    game.schedule(
      { position: { x: 1.8, y: 64, z: -1.2 }, dimension },
      {
        interval(fn, ticks) {
          assert.equal(ticks, 1);
          callback = fn;
          return () => stopped++;
        },
      },
    );
    for (let i = 0; i < 259; i++) callback();
    assert.equal(job, undefined);
    callback();
    assert.equal(stopped, 1);
    job();
    assert.equal(changed.length, 128);
    const first = game.offsets().next().value;
    assert.deepEqual(changed[0], { x: 1 + first.x, y: 64 + first.y, z: -2 + first.z });
    assert.equal(cleared, 0);
  } finally {
    game.system.runInterval = oldRun;
    game.system.clearRun = oldClear;
  }
});

test("三种衰变药水保留原始槽位、凋零 II 和本地化名称", () => {
  const { lootExtras, languages } = json(join(root, "java.json"));
  for (const kind of ["potion", "splash_potion", "lingering_potion"]) {
    const source = json(join(bp, "loot_tables/template/potion/harmful", kind + ".json"));
    const slot = source.pools[0].entries.findIndex((e) =>
      e.functions.some((f) => f.function === "set_data" && f.data === 36),
    );
    const op = lootExtras["l_template_potion_harmful_" + kind].find(
      (v) => v.pool === 0 && v.entry === slot,
    );
    assert.equal(op.functions[0].function, "minecraft:set_components");
    assert.deepEqual(op.functions[0].components["minecraft:potion_contents"].custom_effects, [
      { id: "minecraft:wither", amplifier: 1, duration: 800 },
    ]);
    const name = op.functions[1].name.translate;
    assert.equal(name, "item.dec.decay_" + kind);
    for (const lang of Object.values(languages)) assert.ok(lang[name]);
  }
});

test("铁套装嵌套掉落逐层保留胸甲、护腿、靴子及独立附魔概率", () => {
  const { lootExtras, nestedLoot } = json(join(root, "java.json"));
  assert.equal(nestedLoot.length, 53);
  const tables = new Map(nestedLoot.map((v) => [v.name, v.data]));
  const helmet = lootExtras.l_entities_armor_set_iron.find((v) => v.entry === 0);
  assert.equal(helmet.functions[0].function, "minecraft:enchant_randomly");
  assert.equal(helmet.functions[0].conditions[0].chance, 0.5);
  let ref = helmet.nested[0];
  for (const name of ["iron_chestplate", "iron_leggings", "iron_boots"]) {
    const pool = tables.get(ref).pools[0];
    assert.deepEqual(pool.conditions, [{ condition: "minecraft:random_chance", chance: 0.5 }]);
    const outer = pool.entries[0];
    const item = outer.type === "minecraft:group" ? outer.children[0] : outer;
    assert.equal(item.name, "minecraft:" + name);
    assert.equal(item.functions[0].conditions[0].chance, 0.5);
    ref = outer.type === "minecraft:group" ? outer.children[1].value : undefined;
  }
  assert.equal(ref, undefined);
});

test("装备等级池保留加级概率和超出条目范围的空结果", async () => {
  const { tierWeights } = await import("./java-loot.mjs");
  assert.deepEqual(
    tierWeights({ initial_range: 1, bonus_rolls: 3, bonus_chance: 0.8 }, 3),
    [1, 12, 48, 64],
  );
  assert.deepEqual(
    tierWeights({ initial_range: 2, bonus_rolls: 3, bonus_chance: 0.7 }, 5),
    [27, 216, 630, 784, 343, 0],
  );
  assert.deepEqual(tierWeights({ initial_range: 2, bonus_rolls: 3, bonus_chance: 1 }, 1), [0, 1]);
  const { lootExtras } = json(join(root, "java.json"));
  const actual = Object.values(lootExtras)
    .flat()
    .filter((op) => op.tierWeights);
  assert.equal(actual.length, 14);
});

test("导出逐物品、方块的离线测试范围及平台复核项目", () => {
  const rows = [
    [
      "类型",
      "标识符",
      "名称",
      "原始文件",
      "数值核对及模拟入口",
      "需实机或另行复核",
      "网易独立实现",
    ],
  ];
  const py = read(join(root, "src/netease/skills.py"));
  const summary = {};
  for (const [list, kind] of [
    [items, "item"],
    [blocks, "tile"],
  ])
    for (const x of list) {
      const checks = [...audit.get(x.path)];
      assert.ok(checks.length, x.id);
      for (const key of checks) summary[key] = (summary[key] ?? 0) + 1;
      const notes = [],
        c = x.c;
      if (x.data.events?.consumed && !c["minecraft:food"]?.on_consume)
        notes.push("原包未绑定 consumed，保留原状");
      if (c["minecraft:repairable"]) notes.push("铁砧修复比例");
      if (c["minecraft:durability"]?.damage_chance) notes.push("磨损概率");
      if (c["minecraft:cooldown"]) notes.push("切换物品后的原生类别冷却");
      if (c["minecraft:food"]) notes.push("食用时序与饱和度");
      if (c["minecraft:digger"]) notes.push("原版材质标签和掉落等级");
      if (c["minecraft:wearable"] || c["minecraft:allow_off_hand"]) notes.push("穿戴效果");
      if (c["minecraft:projectile"]) notes.push("射弹碰撞和归属");
      if (c["minecraft:loot"]) notes.push("掉落概率");
      if (x.data.permutations) notes.push("状态联动和存档重载");
      if (x.data.events) notes.push("事件分支及多人效果");
      const independent = ["use", "attack", "eat", "release"].filter((v) =>
        py.includes("def " + v + "_" + x.local + "("),
      );
      rows.push([
        kind === "item" ? "物品" : "方块",
        x.id,
        label(x.id, kind),
        x.path,
        checks.join("、"),
        notes.join("、") || "资源加载与实机表现",
        kind === "tile"
          ? x.data.permutations || x.data.events
            ? "旧版原生状态与交互待实测"
            : "基础定义待实测"
          : independent.length
            ? "Python 入口 " + independent.join("、") + "，待实测"
            : "原生组件及其他逻辑待核对",
      ]);
    }
  assert.equal(rows.length, 816);
  const quote = (s) => '"' + String(s).replaceAll('"', '""') + '"';
  write(
    "verification.csv",
    "\uFEFF" + rows.map((row) => row.map(quote).join(",")).join("\r\n") + "\r\n",
  );
  console.log("逐项核查范围", summary);
});
