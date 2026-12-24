import { accessoryCooldowns } from "../src/accessories.mts";
import { gunzipSync } from "node:zlib";
import { homedir } from "node:os";
import { existsSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { unzipSync, strFromU8 } from "fflate";
import JSON5 from "json5";
import { items, blocks, entities, variants } from "./catalog.mjs";
import { bp, rp, files, json, root } from "./source.mjs";
import { config } from "../../framework/lib/project/config.mts";
import { discoverDeclarations } from "../../framework/lib/compiler/declarations.mts";
import { frameworkItems, frameworkFoods, frameworkMagic, frameworkWearables, nativeItem, nativeBlock } from "./bedrock-audit.mjs";
import { frameworkBlocks, frameworkBlockLoot } from "./framework-blocks.mjs";
import { frameworkTaggedItems } from "./framework-tagged-items.mjs";
import { frameworkPlacementItems } from "./framework-placements.mjs";
import { frameworkToolItems } from "./framework-tools.mjs";
import { frameworkRecipes } from "./framework-recipes.mjs";
import { brewingRecipeIds } from "./brewing.mjs";
import { surfaceFeatureIds, oreFeatureIds, structureFeaturePaths, cavePlantIds, processorPaths, structureSetPaths, templatePoolPaths, structureStartPaths } from "./worldgen-bedrock.mjs";

const declarations = await discoverDeclarations(config(root, "bedrock"));
const plans = new Map([...declarations.items, ...declarations.blocks].map((v) => [v.id, v]));

// 逐条核对最终组件，防止替换基岩原始定义时遗漏注册，或由脚本和原生组件各放置一次。
function checkHooks(x, kind, c) {
  const plan = plans.get(x.local);
  const events = plan.events ?? {};
  const hooks =
    c["minecraft:custom_components"] ?? Object.keys(c).filter((k) => k.startsWith("dec:rw_"));
  const expected = [];
  if (kind === "item") {
    if (
      !c["minecraft:block_placer"] &&
      !c["minecraft:entity_placer"] &&
      (Object.keys(events).length || plan.food?.effects?.length)
    )
      expected.push("dec:rw_item_" + x.local);
    if (plan.tool || plan.weapon) expected.push("dec:rw_wear_" + x.local);
    if (events.onUseComplete)
      assert.equal(c["minecraft:use_modifiers"].use_duration * 20, plan.use.durationTicks, x.id);
  } else {
    if (events.onInteract || events.onPlace || events.onTick || events.onRandomTick)
      expected.push("dec:rw_block_" + x.local);
    if (events.onRandomTick) assert.ok(c["minecraft:random_ticking"], x.id);
  }
  assert.deepEqual([...hooks].sort(), expected.sort(), x.id);
}

const { version } = json(join(root, "rimeweave.json"));
const { summary } = json(join(root, "migration.json"));
const { tags, plants, lootExtras, vanillaDrops, nestedLoot } = json(join(root, "java.json"));
const read = (z, path) => {
  assert.ok(z[path]?.length, "文件缺失或为空 " + path);
  return strFromU8(z[path]);
};
const doc = (z, path) => JSON.parse(read(z, path));
const keys = (z, prefix) => Object.keys(z).filter((name) => name.startsWith(prefix));
function normalizeBlockLoot(value, id) {
  if (Array.isArray(value)) return value.map((child) => normalizeBlockLoot(child, id));
  if (!value || typeof value !== "object") return value;
  const result = Object.fromEntries(Object.entries(value)
    .filter(([key, v]) => !(["conditions", "functions"].includes(key) && Array.isArray(v) && !v.length))
    .map(([key, v]) => [key, normalizeBlockLoot(v, id)]));
  if (id === "lurk_block" && result.weight === 9 && !result.type && !result.name) result.type = "empty";
  if (id === "scale_block" && result.name === "dec:scale_block.json") result.name = "dec:scale_block";
  if (["trellis", "trellis_cover"].includes(id) && result.type && result.weight === undefined) result.weight = 1;
  if (["eye_of_nature_log", "crate"].includes(id) && result.name === "minecraft:log") result.name = "minecraft:oak_log";
  return result;
}
function artifact(name) {
  const path = join(root, "dist", "dec-" + version + "-" + name);
  return unzipSync(readFileSync(path));
}

// 若有 Loom 的 1.21.1 客户端缓存，额外核对 Dec 配方、掉落表中的原版物品名。
const client =
  process.env.DEC_CLIENT_JAR ??
  join(homedir(), ".gradle/caches/fabric-loom/1.21.1/minecraft-client.jar");
const nativeItems = existsSync(client)
  ? new Set(
      Object.keys(
        unzipSync(readFileSync(client), {
          filter: ({ name }) =>
            name.startsWith("assets/minecraft/models/item/") && name.endsWith(".json"),
        }),
      ).map((path) => "minecraft:" + path.split("/").at(-1).slice(0, -5)),
    )
  : null;
function verifyItemIds(value, z, path) {
  if (!value || typeof value !== "object") return;
  const id =
    value.function === "minecraft:set_potion"
      ? undefined
      : value.type === "minecraft:item"
        ? value.name
        : (value.item ?? value.id);
  if (typeof id === "string") {
    if (id.startsWith("minecraft:") && nativeItems) assert.ok(nativeItems.has(id), path + " " + id);
    if (id.startsWith("dec:"))
      assert.ok(z["assets/dec/models/item/" + id.slice(4) + ".json"], path + " " + id);
  }
  for (const [key, child] of Object.entries(value)) {
    // 药水效果的 id 属于状态效果注册表。
    if (key !== "custom_effects") verifyItemIds(child, z, path);
  }
}
// 从产物回读，检查结构 → 池 → 模板 / 处理器和生成规则 → 群系的完整引用链。
function checkGeneration(z, loader) {
  const report = json(join(root, "worldgen-report.json"));
  const nativeBlocks = existsSync(client)
    ? unzipSync(readFileSync(client), {
        filter: ({ name }) =>
          name.startsWith("assets/minecraft/blockstates/") ||
          name.startsWith("data/minecraft/worldgen/biome/"),
      })
    : null;
  function block(id) {
    const [ns, key] = id.split(":");
    if (ns === "minecraft" && !nativeBlocks) return;
    assert.ok(
      (ns === "minecraft" ? nativeBlocks : z)["assets/" + ns + "/blockstates/" + key + ".json"],
      id,
    );
  }
  for (const id of Object.keys(report.blocks)) block(id);
  const ref = (dir, id) => {
    if (id === "minecraft:empty") return;
    assert.match(id, /^dec:[a-z0-9_./-]+$/);
    return doc(z, "data/dec/" + dir + "/" + id.slice(4) + ".json");
  };
  for (const [name, t] of Object.entries(report.templates)) {
    const path = "structure/" + name + ".nbt";
    const bytes = Buffer.from(z["data/dec/" + path]);
    assert.ok(bytes.equals(readFileSync(join(root, "worldgen", path))), path);
    const nbt = gunzipSync(bytes);
    assert.equal(nbt.readUInt8(), 10);
    assert.equal(nbt.readInt32BE(nbt.indexOf("DataVersion") + 11), 3955);
    assert.equal(
      nbt.readInt32BE(nbt.indexOf(Buffer.from([9, 0, 6, ...Buffer.from("blocks"), 10])) + 10),
      t.blocks,
      name,
    );
    for (const [, id] of nbt.toString("latin1").matchAll(/dec:rimeweave\/(l_[a-z0-9_]+)/g))
      ref("loot_table", "dec:rimeweave/" + id);
  }
  for (const [piece, pool, target, , finalState] of report.jigsaws) {
    block(finalState.split("[")[0]);
    if (pool === "minecraft:empty") continue;
    const parts = ref("worldgen/template_pool", pool).elements;
    if (target !== "minecraft:empty")
      assert.ok(
        parts.some(({ element }) =>
          report.jigsaws.some(
            ([name, , , port]) => "dec:" + name === element.location && port === target,
          ),
        ),
        piece + " " + target,
      );
  }
  for (const id of Object.keys(report.spawners))
    assert.ok(id.startsWith("minecraft:") || entities.some((v) => v.id === id), id);
  for (const id of doc(z, "data/minecraft/tags/entity_type/can_breathe_under_water.json").values)
    assert.ok(
      entities.some((v) => v.id === id),
      id,
    );
  for (const kind of ["axe", "pickaxe"])
    for (const id of doc(z, "data/minecraft/tags/block/mineable/" + kind + ".json").values)
      block(id);
  for (const path of report.resources) {
    const value = doc(z, "data/dec/" + path);
    assert.deepEqual(value, json(join(root, path)), path);
    if (path.startsWith("worldgen/structure/")) {
      ref("worldgen/template_pool", value.start_pool);
      ref("tags/worldgen/biome", value.biomes.slice(1));
      assert.ok(value.size >= 0 && value.size <= 20);
      assert.ok(value.max_distance_from_center <= 128);
    }
    if (value.structures) {
      assert.ok(value.placement.spacing > value.placement.separation);
      for (const s of value.structures) ref("worldgen/structure", s.structure);
    }
    if (value.elements) {
      ref("worldgen/template_pool", value.fallback);
      for (const { element } of value.elements) {
        assert.ok(report.templates[element.location.slice(4)], element.location);
        ref("worldgen/processor_list", element.processors);
      }
    }
    for (const processor of value.processors ?? [])
      for (const rule of processor.rules) {
        block(rule.input_predicate.block);
        block(rule.output_state.Name);
      }
    if (value.feature) ref("worldgen/configured_feature", value.feature);
    if (value.config?.to_place) block(value.config.to_place.state.Name);
    for (const target of value.config?.targets ?? []) {
      block(target.target.block);
      block(target.state.Name);
    }
  }
  for (const [name, values] of Object.entries(tags)) {
    assert.ok(values.length, name);
    if (nativeBlocks)
      for (const id of values)
        assert.ok(nativeBlocks["data/minecraft/worldgen/biome/" + id.slice(10) + ".json"], id);
    if (name.startsWith("structure_")) continue;
    if (loader === "fabric")
      assert.ok(
        Buffer.from(z["rimeweave/generated_dec/EntityInit.class"]).includes("dec:" + name),
        name,
      );
    else {
      const modifier = doc(z, "data/dec/" + loader + "/biome_modifier/" + name + ".json");
      assert.equal(modifier.biomes, "#dec:" + name);
      for (const id of modifier.features ?? []) ref("worldgen/placed_feature", id);
    }
  }
}
// 以源文件的默认表和覆盖顺序为准，独立枚举每种破坏状态，包括玉米上下株。
function checkBlockLoot(z, x, variants) {
  const rules = (x.data.permutations ?? []).filter((p) => p.components["minecraft:loot"]);
  if (!rules.length || x.local === "flesh_block") return;
  const table = doc(z, "data/dec/loot_table/blocks/" + x.local + ".json");
  const states = Object.entries(x.data.description.states);
  const combinations = states.reduce(
    (rows, [key, values]) =>
      rows.flatMap((row) => values.map((v) => ({ ...row, [key.slice(4)]: String(v) }))),
    [{}],
  );
  assert.equal(Object.keys(variants).length, combinations.length, x.id);
  for (const state of combinations) {
    let path = x.c["minecraft:loot"];
    for (const rule of rules) {
      const matches = rule.condition.split("&&").every((term) => {
        const parts = term.trim().match(/^query\.block_state\('dec:(\w+)'\) == (\d+)$/);
        assert.ok(parts, term);
        return state[parts[1]] === parts[2];
      });
      if (matches) path = rule.components["minecraft:loot"];
    }
    assert.ok(path, x.id);
    const expected =
      path === "loot_tables/empty.json"
        ? []
        : ["dec:rimeweave/l_" + path.slice(12, -5).replaceAll("/", "_")];
    const actual = table.pools
      .filter((pool) =>
        pool.conditions.every((test) => {
          assert.equal(test.condition, "minecraft:block_state_property");
          assert.equal(test.block, x.id);
          return Object.entries(test.properties).every(([key, value]) => state[key] === value);
        }),
      )
      .flatMap((pool) => {
        assert.equal(pool.rolls, 1);
        return pool.entries.map((entry) => entry.value);
      });
    assert.deepEqual(actual, expected, x.id + " " + JSON.stringify(state));
  }
}

function java(loader) {
  const z = artifact(loader + "-v8-win32-x64.jar");
  const metadata = {
    fabric: "fabric.mod.json",
    neoforge: "META-INF/neoforge.mods.toml",
    forge: "META-INF/mods.toml",
  };
  read(z, metadata[loader]);
  checkGeneration(z, loader);
  for (const name of ["Entry", "ContentInit", "ContentArmorClient"]) {
    assert.equal(Buffer.from(z["rimeweave/mod_dec/" + name + ".class"]).readUInt32BE(), 0xcafebabe);
  }
  assert.ok(keys(z, "rimeweave-v8/dec/libjavet").some((path) => path.endsWith(".dll")));
  assert.ok(read(z, "data/dec/rimeweave/main.js").includes("dec:blizzard_energy"));
  assert.ok(read(z, "data/dec/rimeweave/main.js").includes("dec:nuke_blast"), "核弹回调缺失");
  assert.equal(keys(z, "data/dec/recipe/").length, summary.recipes + 2);
  assert.ok(keys(z, "data/dec/loot_table/").length >= summary.loot);
  const soul = doc(z, "data/dec/loot_table/rimeweave/l_entities_soul_blaze.json");
  assert.deepEqual(soul.pools[0].conditions, [{ condition: "minecraft:killed_by_player" }]);
  assert.ok(!z["data/dec/loot_table/entities/soul.json"], "普通灵魂不应继承灵魂烈焰人的掉落");
  for (const [id, changes] of Object.entries(lootExtras)) {
    const path = "data/dec/loot_table/rimeweave/" + id + ".json";
    const table = doc(z, path);
    for (const change of changes) {
      const pool = table.pools[change.pool];
      if (change.tierWeights) {
        assert.deepEqual(
          pool.entries.map((entry) => entry.weight),
          change.tierWeights.filter(Boolean),
          path,
        );
        if (change.tierWeights.at(-1))
          assert.equal(pool.entries.at(-1).type, "minecraft:empty", path);
        continue;
      }
      const outer = change.entry === undefined ? pool : pool.entries[change.entry];
      const entry = change.nested ? outer.children[0] : outer;
      if (change.functions)
        assert.deepEqual(entry.functions.slice(-change.functions.length), change.functions, path);
      if (change.name) assert.equal(entry.name, change.name, path);
      for (const condition of change.conditions ?? []) {
        assert.deepEqual(
          (change.nested ? outer : entry).conditions.find(
            (v) => v.condition === condition.condition,
          ),
          condition,
          path,
        );
        if (condition.condition === "minecraft:random_chance_with_enchanted_bonus")
          assert.ok(
            !(change.nested ? outer : entry).conditions.some(
              (v) => v.condition === "minecraft:random_chance",
            ),
            path,
          );
      }
    }
  }
  for (const { name, data } of nestedLoot)
    assert.deepEqual(doc(z, "data/dec/loot_table/" + name.slice(4) + ".json"), data, name);
  for (const [id, ref] of Object.entries(vanillaDrops)) {
    const t = doc(z, "data/dec/loot_table/entities/" + id + ".json");
    assert.equal(t.pools[0].entries[0].value, ref, id);
  }
  for (const path of [...keys(z, "data/dec/recipe/"), ...keys(z, "data/dec/loot_table/")])
    verifyItemIds(doc(z, path), z, path);
  for (const language of ["zh_cn", "en_us"]) {
    const lang = doc(z, "assets/dec/lang/" + language + ".json");
    const titles = Object.keys(lang).filter((k) => k.startsWith("itemGroup.dec.dec_"));
    assert.equal(titles.length, 8);
    const init = Buffer.from(z["rimeweave/mod_dec/ContentInit.class"]);
    for (const key of titles) assert.ok(init.includes(key), key);
    for (const x of items) assert.ok(lang["item.dec." + x.local], x.id);
    for (const x of blocks) assert.ok(lang["block.dec." + x.local], x.id);
    for (const x of entities.filter((e) => e.id.startsWith("dec:")))
      assert.ok(lang["entity.dec." + x.local], x.id);
  }
  for (const name of Object.keys(tags)) {
    const path = "data/dec/tags/worldgen/biome/" + name + ".json";
    assert.deepEqual(doc(z, path).values, tags[name]);
  }
  for (const x of [...items, ...blocks]) doc(z, "assets/dec/models/item/" + x.local + ".json");
  for (const x of blocks) {
    const state = doc(z, "assets/dec/blockstates/" + x.local + ".json");
    checkBlockLoot(z, x, state.variants);
    for (const v of Object.values(state.variants)) {
      const model = doc(z, "assets/dec/models/" + v.model.slice(4) + ".json");
      if (plants[x.local])
        assert.equal(model.parent, "minecraft:block/" + plants[x.local], v.model);
    }
  }
  for (const name of keys(z, "assets/dec/models/").filter((name) => name.endsWith(".json"))) {
    const model = doc(z, name);
    for (const texture of Object.values(model.textures ?? {})) {
      if (texture.startsWith("dec:"))
        assert.ok(
          z["assets/dec/textures/" + texture.slice(4) + ".png"],
          name + " 引用了缺失贴图 " + texture,
        );
    }
  }
  console.log(loader, "通过", Object.keys(z).length, "个文件");
}

function native(target, archiveName) {
  let z = artifact(archiveName);
  const cn = target === "netease";
  if (target === "levilamina") {
    assert.equal(doc(z, "plugins/dec/rimeweave-runtime.json").engine, "script-api");
    read(z, "plugins/dec/main.js");
    z = unzipSync(z["dec.mcaddon"]);
  }
  const b = cn ? "behavior_pack/" : "dec_BP/",
    r = cn ? "resource_pack/" : "dec_RP/";
  for (const name of Object.keys(z).filter(p => p.endsWith(".json"))) {
    assert.doesNotThrow(() => JSON.parse(read(z, name)), name);
  }
  const manifest = doc(z, b + "manifest.json");
  doc(z, r + "manifest.json");
  if (archiveName === "mc1.26.70-bedrock.mcaddon") {
    assert.deepEqual(manifest.header.min_engine_version, [1, 26, 70]);
    assert.ok(manifest.dependencies.some((d) => d.module_name === "@minecraft/server" && d.version === "2.12.0"));
    for (const path of files(join(rp, "textures"))) {
      if (path.endsWith("_texture.json")) continue;
      assert.ok(Buffer.from(z[r + "textures/" + path] ?? []).equals(readFileSync(join(rp, "textures", path))),
        "贴图与原始资产不同: " + path);
    }
    for (const locale of ["zh_CN", "en_US"]) {
      const entries = content => Object.fromEntries(content.split(/\r?\n/)
        .filter(line => line.includes("=") && !line.trimStart().startsWith("#"))
        .map(line => { const i = line.indexOf("="); return [line.slice(0, i).trim(), line.slice(i + 1)]; }));
      const actual = entries(read(z, r + "texts/" + locale + ".lang"));
      const original = entries(readFileSync(join(rp, "texts", locale + ".lang"), "utf8"));
      for (const [key, value] of Object.entries(original))
        assert.equal(actual[key], value, locale + " 本地化不同: " + key);
    }
    const atlas = doc(z, r + "textures/item_texture.json").texture_data;
    assert.equal(frameworkItems.size, 153);
    assert.equal(frameworkFoods.size, 63);
    assert.equal(frameworkMagic.size, 42);
    const wearables = frameworkWearables(declarations);
    assert.equal(wearables.length, 116);
    assert.equal(frameworkTaggedItems.size, 116);
    assert.equal(frameworkPlacementItems.size, 68);
    assert.equal(frameworkToolItems.size, 93);
    const frameworkIds = [...frameworkItems, ...frameworkFoods, ...frameworkMagic, ...wearables, ...frameworkTaggedItems, ...frameworkPlacementItems, ...frameworkToolItems];
    assert.equal(new Set(frameworkIds).size, frameworkIds.length);
    assert.equal(frameworkIds.length, declarations.items.length, "尚有物品未切换到框架输出");
    for (const id of frameworkIds) {
      const item = doc(z, b + "items/" + id + ".json")["minecraft:item"];
      const icon = item.components["minecraft:icon"].textures.default;
      const source = items.find((entry) => entry.local === id);
      assert.ok(source, id + " 缺少对照物品");
      // 保留默认值等价关系，其余组件必须与旧版适配结果一致。
      const expected = nativeItem(source, item.components)["minecraft:item"].components;
      const actual = structuredClone(item.components);
      for (const key of ["minecraft:icon", "minecraft:display_name"]) { delete expected[key]; delete actual[key]; }
      for (const components of [actual, expected]) {
        components["minecraft:max_stack_size"] ??= 64;
        components["minecraft:hand_equipped"] ??= false;
        if (components["minecraft:food"]) components["minecraft:food"].can_always_eat ??= false;
        for (const rule of components["minecraft:repairable"]?.repair_items ?? []) {
          if (typeof rule.repair_amount === "string") rule.repair_amount = rule.repair_amount.replace(/\s+/g, " ");
          rule.items = rule.items.map((id) => id.includes(":") ? id : "minecraft:" + id);
        }
      }
      assert.deepEqual(actual, expected, id + " 组件与原行为不一致");
      const sourceIcon = source.c["minecraft:icon"];
      const sourceKey = typeof sourceIcon === "string" ? sourceIcon : sourceIcon.texture ?? sourceIcon.textures?.default;
      assert.equal(icon, "dec_" + id);
      assert.equal(item.components["minecraft:max_stack_size"], source.c["minecraft:max_stack_size"] ?? 64, id + " 堆叠上限不同");
      assert.equal(item.components["minecraft:allow_off_hand"] ?? false, source.c["minecraft:allow_off_hand"] ?? false, id + " 副手设置不同");
      assert.equal(item.components["minecraft:glint"], source.c["minecraft:glint"], id + " 附魔光效不同");
      assert.equal(item.components["minecraft:display_name"].value, "item.dec:" + id + ".name");
      assert.deepEqual(atlas[icon], atlas[sourceKey], id + " 图标路径与原包不同");
      assert.ok(z[r + atlas[icon].textures + ".png"], id + " 图标贴图缺失");
    }
    assert.equal(frameworkBlocks.size, 164);
    const terrain = doc(z, r + "textures/terrain_texture.json").texture_data;
    for (const id of frameworkBlocks) {
      const source = blocks.find((entry) => entry.local === id);
      assert.ok(source, id + " 缺少方块对照");
      const actual = doc(z, b + "blocks/" + id + ".json")["minecraft:block"];
      const expected = nativeBlock(source, actual.components)["minecraft:block"];
      const normalize = (components, variant = false, original = false) => {
        const value = structuredClone(components);
        delete value["minecraft:display_name"];
        if (!variant) delete value["minecraft:loot"]; // 在下面按实际掉落表核对。
        else if (value["minecraft:loot"]) {
          const table = original ? json(join(bp, value["minecraft:loot"])) : doc(z, b + value["minecraft:loot"]);
          value["minecraft:loot"] = normalizeBlockLoot({ pools: table.pools ?? [] }, id);
        }
        const mining = value["minecraft:destructible_by_mining"];
        if (mining?.base_time_to_destroy !== undefined) {
          mining.seconds_to_destroy = mining.base_time_to_destroy;
          delete mining.base_time_to_destroy;
        }
        for (const material of Object.values(value["minecraft:material_instances"] ?? {})) {
          if (typeof material !== "object" || !material.texture || !terrain[material.texture]) continue;
          const texture = terrain[material.texture].textures;
          material.texture = Array.isArray(texture) && texture.length === 1 ? texture[0] : texture;
        }
        return value;
      };
      assert.deepEqual(normalize(actual.components), normalize(expected.components), id + " 方块组件不同");
      assert.deepEqual(actual.description.states, expected.description.states, id + " 方块状态不同");
      const normalizedPermutations = (entries, original = false) => entries?.map((entry) => ({
        condition: entry.condition.replaceAll("q.block_state(", "query.block_state("),
        components: normalize(entry.components, true, original),
      }));
      const actualPermutations = normalizedPermutations(actual.permutations);
      let expectedPermutations = normalizedPermutations(expected.permutations, true);
      if (id === "flesh_block") {
        // age 的全部合法值均不大于 15；原排列只重复基础的空掉落。
        assert.deepEqual(expectedPermutations, [{
          condition: "query.block_state('dec:age') <= 15",
          components: { "minecraft:loot": { pools: [] } },
        }]);
        expectedPermutations = undefined;
      }
      if (["trellis", "trellis_cover"].includes(id)) {
        // 原排列有取反和不等式；逐个合法状态求值，比较按顺序覆盖后的最终组件。
        const matches = (condition, states) => condition.split(/\s*&&\s*/).every(term => {
          const match = /^(!)?query\.block_state\('dec:([a-z_]+)'\)(?:\s*(==|!=)\s*('(?:[^']*)'|-?\d+))?$/.exec(term.trim());
          assert.ok(match, "无法解析的方块状态条件: " + term);
          const value = states["dec:" + match[2]];
          if (!match[3]) return match[1] ? !value : !!value;
          const expected = match[4].startsWith("'") ? match[4].slice(1, -1) : Number(match[4]);
          const equal = typeof value === "boolean" && typeof expected === "number" ? Number(value) === expected : value === expected;
          return match[3] === "==" ? equal : !equal;
        });
        const resolve = (components, permutations, states) => {
          const result = { ...components };
          for (const entry of permutations ?? []) if (matches(entry.condition, states)) Object.assign(result, entry.components);
          return result;
        };
        const dimensions = Object.entries(actual.description.states);
        const visit = (index, states) => {
          if (index === dimensions.length) {
            assert.deepEqual(resolve(normalize(actual.components), actualPermutations, states),
              resolve(normalize(expected.components), expectedPermutations, states), id + " 状态不同: " + JSON.stringify(states));
            return;
          }
          const [key, values] = dimensions[index];
          for (const value of values) visit(index + 1, { ...states, [key]: value });
        };
        visit(0, {});
      } else assert.deepEqual(actualPermutations, expectedPermutations, id + " 方块状态组件不同");
      assert.equal(actual.components["minecraft:loot"], "loot_tables/blocks/" + id + ".json");
      const loot = doc(z, b + "loot_tables/blocks/" + id + ".json");
      // 板条箱的两个状态均覆盖基础掉落，内容表仅由解锁状态引用。
      const sourceLoot = source.c["minecraft:loot"] ??
        (["crate", "cave_crate", "frozen_crate"].includes(id) ? `loot_tables/blocks/${id}.json` : undefined);
      const original = sourceLoot ? json(join(bp, sourceLoot)) : {
        pools: [{ rolls: 1, entries: [{ type: "item", name: "dec:" + id, weight: 1 }] }],
      };
      assert.deepEqual(normalizeBlockLoot(loot, id), normalizeBlockLoot({ pools: original.pools ?? [] }, id), id + " 方块掉落不同");
      if (actual.permutations?.some((p) => p.components["minecraft:loot"] === "loot_tables/rimeweave/empty_block.json"))
        assert.deepEqual(doc(z, b + "loot_tables/rimeweave/empty_block.json"), { pools: [] });
      const texture = terrain["dec_" + id]?.textures;
      assert.ok(typeof texture === "string" && z[r + texture + ".png"], id + " 方块贴图缺失");
    }
  }
  if (cn) {
    const tabs = doc(z, b + "netease_tab/dec.json").category;
    assert.equal(tabs.length, 8);
    const groups = doc(z, b + "netease_group/dec.json").groups.flatMap((g) => g.list);
    // 网易不接受单件分组，单件物品直接列在所属标签页。
    const count = new Map();
    for (const x of items) {
      const group = x.data.description.menu_category.group;
      count.set(group, (count.get(group) ?? 0) + 1);
    }
    for (const x of items) {
      const description = doc(z, b + "netease_items_beh/dec_" + x.local + ".json")["minecraft:item"]
        .description;
      assert.ok(
        tabs.some((t) => t.name === description.category),
        x.id,
      );
      if (count.get(x.data.description.menu_category.group) > 1)
        assert.ok(groups.includes(x.id), x.id);
    }
    assert.ok(!read(z, b + "rimeweave_dec/skills.py").includes("/function "));
    const timers = read(z, b + "rimeweave_dec/cooldowns.py").split("json.loads(")[1].trim().slice(0, -1);
    const [equipment, cooldowns] = JSON.parse(JSON.parse(timers));
    assert.deepEqual(equipment, accessoryCooldowns);
    const reduced = new Set(Object.values(equipment).flatMap(slot => Object.values(slot).flatMap(Object.keys)));
    const expectedCooldowns = {};
    for (const item of items) {
      const timer = item.c["minecraft:cooldown"];
      if (!timer || !reduced.has(timer.category)) continue;
      expectedCooldowns[item.id] = [timer.category, Math.round(timer.duration * 20)];
      const native = doc(z, b + "netease_items_beh/dec_" + item.local + ".json")["minecraft:item"];
      assert.equal(native.components["netease:cooldown"], undefined, item.id);
    }
    assert.deepEqual(cooldowns, expectedCooldowns);
    const orders = read(z, b + "rimeweave_dec/quests.py").split("QUESTS = json.loads(")[1].trim().slice(0, -1);
    const tasks = JSON.parse(JSON.parse(orders));
    assert.deepEqual(tasks, json(join(root, "src/generated/quests.json")));
    for (const task of tasks) assert.ok(z[b + "loot_tables/tasks/" + task.id + ".json"], task.id);
    const python = read(z, b + "rimeweave_dec/skills.py");
    const source = readFileSync(join(root, "src/netease/skills.py"), "utf8");
    const missiles = items
      .filter((x) => x.c["minecraft:cooldown"]?.category === "missile")
      .map((x) => x.id);
    assert.deepEqual(
      new Set(JSON.parse(python.match(/missiles = frozenset\((\[.*?\])\)/)[1])),
      new Set(missiles),
    );
    assert.equal(
      python.replace(/missiles = frozenset\(\[.*?\]\)/, "missiles = frozenset()  # missile_items"),
      source,
    );
    execFileSync("python", [join(root, "tools/check-netease.py")], { input: python });
    const nuke = readFileSync(join(root, "src/generated/nuke.json"), "utf8");
    assert.equal(
      read(z, b + "rimeweave_dec/nuke.py"),
      "# -*- coding: utf-8 -*-\nimport json\nRINGS = json.loads(" + JSON.stringify(nuke) + ")\n",
      "网易核弹坐标与原包不一致",
    );
    const server = b + "rimeweave_dec/server.py";
    assert.match(read(z, server), /self\.skills\.update\(\)/);
    for (const path of keys(z, b + "rimeweave_dec/").filter((name) => name.endsWith(".py"))) {
      execFileSync(
        "python",
        ["-c", "import sys;compile(sys.stdin.buffer.read(),sys.argv[1],'exec')", path],
        { input: z[path] },
      );
    }
  } else {
    const main = manifest.modules.find((x) => x.type === "script");
    read(z, b + main.entry);
    read(z, r + "animations/rw_player_motions.json");
    const script = read(z, b + main.entry);
    const impacts = script.match(/"nativeImpacts":\s*(\[[^\]]*\])/);
    assert.ok(impacts, "未找到原生射弹列表");
    assert.deepEqual(
      new Set(JSON.parse(impacts[1])),
      new Set(
        declarations.projectiles
          .filter((p) => p.events?.onHitBlock || p.events?.onHitEntity)
          .map((p) => "dec:" + p.id),
      ),
    );
    assert.ok(script.includes("dec:blizzard_energy"));
    assert.ok(script.includes("dec:nuke_blast"), "核弹回调缺失");
    assert.ok(!script.includes("ex_items/absolute_zero.json"));
    const catalog = doc(z, b + "item_catalog/crafting_item_catalog.json");
    const members = catalog["minecraft:crafting_items_catalog"].categories.flatMap((c) =>
      c.groups.flatMap((g) => g.items),
    );
    for (const x of items) assert.ok(members.includes(x.id), x.id);
    assert.equal(new Set(members).size, members.length);
    assert.ok(read(z, r + "ui/inventory_screen.json").includes("dec_melee"));
    for (const [kind, id] of [
      ["item", "absolute_zero"],
      ["block", "forest_summoner"],
    ]) {
      const components = doc(z, b + kind + "s/" + id + ".json")["minecraft:" + kind].components;
      const hook = "dec:rw_" + kind + "_" + id;
      assert.ok(
        components[hook] || components["minecraft:custom_components"]?.includes(hook),
        hook,
      );
    }
  }
  assert.equal(keys(z, b + "functions/item/").length, 0);
  for (const path of keys(z, b).filter((name) => /\.(mcfunction|json)$/.test(name))) {
    assert.doesNotMatch(read(z, path), /\bfunction\s+(?:item\/|story\b)/, path);
  }
  for (const [kind, list] of [
    ["item", items],
    ["block", blocks],
  ]) {
    const dir = cn ? (kind === "item" ? "netease_items_beh/" : "netease_blocks/") : kind + "s/";
    const paths = keys(z, b + dir).filter((name) => name.endsWith(".json"));
    assert.equal(paths.length, list.length);
    for (const x of list) {
      const def = doc(z, b + dir + (cn ? "dec_" : "") + x.local + ".json")["minecraft:" + kind];
      assert.equal(def.description.identifier, x.id);
      const c = def.components;
      if (!cn) checkHooks(x, kind, c);
      if (kind === "block") {
        const overrides = (data) =>
          (data.permutations ?? [])
            .filter((p) => p.components["minecraft:loot"])
            .map((p) => [
              p.condition.replaceAll("query.block_property(", "query.block_state("),
              p.components["minecraft:loot"] === "loot_tables/rimeweave/empty_block.json"
                ? "loot_tables/empty.json" : p.components["minecraft:loot"],
            ]);
        if (!frameworkBlocks.has(x.local)) assert.deepEqual(overrides(def), overrides(x.data), x.id);
      }
      if (cn) {
        if (kind === "item") {
          doc(z, r + "netease_items_res/dec_" + x.local + ".json");
          assert.equal(c["minecraft:max_stack_size"], x.c["minecraft:max_stack_size"] ?? 64, x.id);
          assert.equal(
            c["minecraft:max_damage"],
            x.c["minecraft:durability"]?.max_durability,
            x.id,
          );
          for (const key of ["minecraft:block_placer", "minecraft:entity_placer", "minecraft:fuel"])
            assert.deepEqual(c[key], x.c[key], x.id);
          if (x.c["minecraft:cooldown"]?.category === "missile")
            assert.ok(read(z, b + "rimeweave_dec/skills.py").includes('"' + x.id + '"'), x.id);
        } else {
          assert.deepEqual(def.description.properties, x.data.description.states, x.id);
          assert.deepEqual(Object.keys(def.events ?? {}), Object.keys(x.data.events ?? {}), x.id);
          assert.ok(!JSON.stringify(def).includes("query.block_state("), x.id);
          assert.ok(!JSON.stringify(def).includes("scriptevent "), x.id);
          doc(z, b + c["minecraft:loot"]);
        }
      } else
        for (const key of [
          "glint",
          "fuel",
          "compostable",
          "friction",
          "movable",
          "placement_filter",
          "redstone_conductivity",
          "flammable",
          "block_placer",
          "entity_placer",
          "damage",
          "durability",
          "cooldown",
          "wearable",
          "max_stack_size",
          "destructible_by_mining",
          "destructible_by_explosion",
        ]) {
          let actual = c["minecraft:" + key];
          const expected = x.c["minecraft:" + key];
          if (kind === "block" && key === "destructible_by_mining" && actual?.base_time_to_destroy !== undefined)
            actual = { seconds_to_destroy: actual.base_time_to_destroy };
          // 未声明堆叠上限与显式写 64 都采用基岩版默认值。
          assert.deepEqual(key === "max_stack_size" ? actual ?? 64 : actual,
            key === "max_stack_size" ? expected ?? 64 : expected, x.id + " " + key);
        }
    }
  }
  const ids = new Set();
  for (const path of keys(z, b + "entities/").filter((path) => path.endsWith(".json"))) {
    const id = JSON5.parse(read(z, path))["minecraft:entity"].description.identifier;
    assert.ok(!ids.has(id), "重复实体 " + id);
    ids.add(id);
  }
  assert.deepEqual(ids, new Set([...entities, ...variants].map((x) => x.id)));
  if (archiveName.includes("mc1.26.70")) {
    const client = json(join(rp, "entity/storm_energy.entity.json"));
    for (const variant of variants) {
      assert.deepEqual(doc(z, b + variant.path), variant.doc, variant.id + " 射弹变体不同");
      const expected = structuredClone(client);
      expected["minecraft:client_entity"].description.identifier = variant.id;
      assert.deepEqual(doc(z, r + "entity/" + variant.local + ".entity.json"), expected, variant.id + " 客户端不同");
    }
  }
  for (const dir of [
    "entities",
    "recipes",
    "loot_tables",
    "spawn_rules",
    "animations",
    "animation_controllers",
    "structures",
    "features",
    "feature_rules",
    ...(cn ? [] : ["worldgen"]),
  ]) {
    for (const path of files(join(bp, dir)).filter((p) => !p.endsWith(".py"))) {
      const name = dir + "/" + path;
      if ((processorPaths.has(name) || structureSetPaths.has(name) || templatePoolPaths.has(name) || structureStartPaths.has(name)) && archiveName.includes("mc1.26.70")) {
        assert.deepEqual(doc(z, b + name), json(join(bp, name)), name + " 结构规则不同");
        continue;
      }
      if (structureFeaturePaths.has(name) &&
          (archiveName.includes("mc1.26.70") || !Buffer.from(z[b + name]).equals(readFileSync(join(bp, name))))) {
        assert.deepEqual(doc(z, b + name), json(join(bp, name)), name + " 结构地物不同");
        continue;
      }
      if (name === "features/scatter_houttuynia_crop_feature.json" &&
          (archiveName.includes("mc1.26.70") || !Buffer.from(z[b + name]).equals(readFileSync(join(bp, name))))) {
        assert.deepEqual(doc(z, b + name), json(join(bp, name)), "鱼腥草散布规则不同");
        continue;
      }
      const featureMatch = /^(?:features|feature_rules)\/([^/]+)_feature(?:_rules?)?\.json$/.exec(name);
      if (featureMatch && (surfaceFeatureIds.has(featureMatch[1]) || oreFeatureIds.has(featureMatch[1]) || cavePlantIds.has(featureMatch[1])) &&
          (archiveName.includes("mc1.26.70") || !Buffer.from(z[b + name]).equals(readFileSync(join(bp, name))))) {
        // JSON 数值 -0 和 0 在坐标含义上相同。
        const original = JSON.parse(JSON.stringify(json(join(bp, name))));
        assert.deepEqual(doc(z, b + name), original, name + " 地物或生成规则不同");
        continue;
      }
      if (!cn && name === "entities/mine.json" && archiveName.includes("mc1.26.70")) {
        assert.deepEqual(doc(z, b + name), json(join(bp, name)), "地雷实体不同");
        continue;
      }
      if (name.startsWith("recipes/") && name.endsWith(".json") &&
          brewingRecipeIds.has(name.slice("recipes/".length, -5)) &&
          (archiveName.includes("mc1.26.70") || !Buffer.from(z[b + name]).equals(readFileSync(join(bp, name))))) {
        assert.deepEqual(doc(z, b + name), json(join(bp, name)), name + " 酿造配方不同");
        continue;
      }
      if (!cn && name.startsWith("loot_tables/blocks/") && name.endsWith(".json") &&
          frameworkBlockLoot.has(name.slice("loot_tables/blocks/".length, -5))) {
        // 新表已按方块引用的实际旧表或默认自身掉落逐项验证。
        continue;
      }
      if (!cn && name.startsWith("recipes/") && name.endsWith(".json") &&
          frameworkRecipes.has(name.slice("recipes/".length, -5)) &&
          (target === "bedrock" && b === "dec_BP/" &&
            // 1.26.70 必须使用新声明；较旧产物仍允许审计其原始内容。
            archiveName.includes("mc1.26.70") ||
            !Buffer.from(z[b + name]).equals(readFileSync(join(bp, name))))) {
        const actual = doc(z, b + name)["minecraft:recipe_shaped"];
        const original = json(join(bp, name))["minecraft:recipe_shaped"];
        assert.equal(actual.assume_symmetry, original.assume_symmetry, name + " 对称设置不同");
        assert.deepEqual(actual.unlock, { context: "AlwaysUnlocked" }, name + " 解锁设置不同");
        delete actual.assume_symmetry;
        delete actual.unlock;
        const stripZeroData = value => {
          if (Array.isArray(value)) return value.forEach(stripZeroData);
          if (!value || typeof value !== "object") return;
          if (typeof value.item === "string" && value.data === 0) delete value.data;
          Object.values(value).forEach(stripZeroData);
        };
        stripZeroData(original.key);
        stripZeroData(original.result);
        // 空格仅是配方格，补齐行宽不改变有材料的格子位置。
        const width = Math.max(...original.pattern.map(row => row.trimEnd().length));
        original.pattern = original.pattern.map(row => row.padEnd(width).slice(0, width));
        // 旧版未声明产物数量时默认为一个。
        if (original.result && typeof original.result === "object" && original.result.count === undefined)
          original.result.count = 1;
        assert.deepEqual(actual, original, name + " 配方内容不同");
        continue;
      }
      if (name.endsWith(".json")) {
        // 对照实际数据，忽略文件缩进、属性顺序和坐标的负零。
        const expected = JSON.parse(JSON.stringify(json(join(bp, name))));
        if (name === "loot_tables/tasks/007.json") {
          const nested = expected.pools[3].entries[0];
          assert.deepEqual(nested, {rolls: 1, entries: [{type: "item", name: "dec:the_imperial_sword", weight: 1}]});
          expected.pools[3] = nested;
        }
        if (name === "loot_tables/blocks/lurk_block.json") {
          assert.deepEqual(expected.pools[0].entries[0], {weight: 9});
          expected.pools[0].entries[0].type = "empty";
        }
        // 只替换已确认的错误引用，先断言旧路径出现一次，其他属性仍完整比较。
        const fix = {
          "entities/rumorer.json": ["loot_tables/rumorer.json", "loot_tables/entities/rumorer.json"],
          "entities/skeleton_assassin.json": ["loot_tables/entities/skeleton_assassin_iron_dart.json", "loot_tables/entities/skeleton_assassin_iron_dart_.json"],
          "entities/crimson_slime.json": ["loot_tables/entities/magama_cube.json", "loot_tables/entities/magma_cube.json"],
          "entities/crab.json": ["loot_tables/entities/empty.json", "loot_tables/empty.json"],
          "entities/enchant_armor.json": ["loot_tables/entities/empty.json", "loot_tables/empty.json"],
          "loot_tables/chests/tower_of_watcher.json": ["loot_tables/chests/tower_of_watcher/plants.json", "loot_tables/chests/tower_of_watcher/plant.json"],
        }[name];
        if (fix) {
          const before = JSON.stringify(expected);
          assert.equal(before.split(fix[0]).length, 2, name);
          if (fix[1] !== "loot_tables/entities/magma_cube.json") assert.ok(z[b + fix[1]], fix[1]);
          assert.deepEqual(doc(z, b + name), JSON.parse(before.replace(fix[0], fix[1])), name);
        } else assert.deepEqual(doc(z, b + name), expected, name);
      } else assert.ok(Buffer.from(z[b + name]).equals(readFileSync(join(bp, name))), name);
    }
  }
  if (cn)
    for (const [name, value] of Object.entries(json(join(root, "worldgen/netease.json"))))
      assert.deepEqual(doc(z, b + name), value);
  for (const name of files(join(bp, "functions"))) {
    if (name.startsWith("item/") || name === "story.mcfunction") continue;
    const path = "functions/" + name;
    if (name.endsWith(".json")) assert.deepEqual(doc(z, b + path), json(join(bp, path)));
    else {
      const commands = s => s.replace(/^\uFEFF/, "").split(/\r?\n/).map(line => line.trim()).filter(line => line && !line.startsWith("#"));
      assert.deepEqual(commands(read(z, b + path)), commands(readFileSync(join(bp, path), "utf8")), path);
    }
  }
  for (const dir of ["entity", "animations", "animation_controllers", "render_controllers", "attachables", "particles", ...(cn ? [] : ["fogs"])]) {
    for (const file of files(join(rp, dir))) {
      const path = dir + "/" + file;
      assert.deepEqual(doc(z, r + path), JSON.parse(JSON.stringify(json(join(rp, path)))), path);
    }
  }
  console.log(target, "通过", ids.size, "个实体定义（含风暴变体）");
}
for (const name of ["fabric", "neoforge", "forge"]) java(name);
native("bedrock", "mc1.26.32-bedrock.mcaddon");
if (existsSync(join(root, "dist/dec-1.10.1-mc1.26.70-bedrock.mcaddon")))
  native("bedrock", "mc1.26.70-bedrock.mcaddon");
native("levilamina", "levilamina.zip");
native("netease", "netease-rules.zip");
