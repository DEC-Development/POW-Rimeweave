import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import entities from "../../archive/dec-migration/legacy/bedrock/entities/index.mjs";
import spawns from "../../archive/dec-migration/legacy/bedrock/spawns.mjs";
import commands from "../../archive/dec-migration/legacy/bedrock/commands.mjs";
import { frameworkRecipes } from "./framework-recipes.mjs";
import { frameworkBlockLoot } from "./framework-blocks.mjs";

const art = fileURLToPath(new URL("../../archive/dec-migration/art/", import.meta.url));
const load = async path => (await import("../../archive/dec-migration/legacy/bedrock/" + path + ".mjs")).default;
const encode = value => JSON.stringify(value, null, 2);

// 未标记的组件使用游戏命名空间。带 @ 的键保留扩展命名空间。
export function components(values) {
  return values && Object.fromEntries(Object.entries(values).map(([key, value]) =>
    [key.startsWith("@") ? key.slice(1) : "minecraft:" + key, value]));
}

function entity({ id, version, egg, summon, experimental, settings, base, groups, events }) {
  return {
    format_version: version,
    "minecraft:entity": {
      description: { identifier: id, is_spawnable: egg, is_summonable: summon,
        is_experimental: experimental, ...settings },
      components: components(base),
      component_groups: groups && Object.fromEntries(Object.entries(groups).map(
        ([name, group]) => [name, components(group)])),
      events,
    },
  };
}

// 先选条目再执行函数，保留附魔、数量及耐久函数的先后顺序。
function choice({ item, loot_table, empty, when, apply, ...options }) {
  const type = item !== undefined ? "item" : loot_table !== undefined ? "loot_table" : empty ? "empty" : null;
  if (!type) throw Error("掉落条目缺少类型 " + encode(options));
  const name = item ?? loot_table ?? empty;
  return { type, name: name === true ? undefined : name, ...options, conditions: when,
    functions: apply?.map(([fn, args]) => ({ function: fn, ...args })) };
}

async function tables(out, prefix, legacy) {
  for (const category of ["blocks", "chests", "entities", "gameplay", "items", "misc", "tasks", "template"]) {
    const tables = await load("loot/" + category);
    for (const [key, table] of Object.entries(tables)) {
      if (!legacy && key.startsWith("blocks/") && frameworkBlockLoot.has(key.slice(7))) continue;
      const pools = table.pools?.map(({ choices, when, ...pool }) =>
        ({ ...pool, conditions: when, entries: choices?.map(choice) }));
      out[prefix + "loot_tables/" + key + ".json"] = encode({ type: table.type, pools });
    }
  }
  for (const kind of ["shaped", "shapeless", "furnace"]) {
    const recipes = await load("recipes/" + kind);
    for (const [key, recipe] of Object.entries(recipes)) {
      if (!legacy && frameworkRecipes.has(key)) continue;
      out[prefix + "recipes/" + key + ".json"] = encode({
        format_version: recipe.version,
        ["minecraft:recipe_" + kind]: {
          description: { identifier: recipe.id, ...recipe.settings },
          tags: recipe.stations, pattern: recipe.shape, key: recipe.slots,
          ingredients: recipe.inputs, result: recipe.product, ...recipe.options,
        },
      });
    }
  }
}

// 动画控制器与服务端事件由基岩引擎执行。这里仅生成资源，不注册额外的事件分发器。
async function resources(out, prefix, side, categories) {
  for (const category of categories) {
    const definitions = await load(side + "/" + category);
    for (const [path, {version, kind, id, settings, body, data}] of Object.entries(definitions)) {
      const value = id ? { description: { identifier: id, ...settings }, ...body } : data;
      out[prefix + path] = encode({ format_version: version, ...(kind ? { [kind]: value } : value) });
    }
  }
}

export async function addNativeContent(out, B, R, {legacy = false, geometry = []} = {}) {
  const ids = new Set();
  for (const [file, path] of Object.entries(entities)) {
    if (!legacy && file === "mine") continue;
    const spec = await load(path);
    if (!spec.id || ids.has(spec.id)) throw Error("无效或重复的实体 " + path);
    ids.add(spec.id);
    out[B + "entities/" + file + ".json"] = encode(entity(spec));
  }
  for (const [file, {id, population, version, settings, rules}] of Object.entries(spawns)) {
    out[B + "spawn_rules/" + file + ".json"] = encode({
      format_version: version, "minecraft:spawn_rules": {
        description: { identifier: id, population_control: population, ...settings },
        conditions: rules.map(components),
      },
    });
  }
  await tables(out, B, legacy);
  for (const [name, lines] of Object.entries(commands))
    out[B + "functions/" + name + ".mcfunction"] = lines.join("\n") + "\n";
  out[B + "functions/tick.json"] = encode({ values: ["global"] });
  const animations = ["animations", "animation_controllers"];
  await resources(out, B, "server", animations);
  await resources(out, R, "client", [...animations, "attachables", "entity", "particles",
    "render_controllers", ...legacy ? [] : ["environment", "fogs", "textures"]]);
  const models = join(art, "geometry");
  for (const file of readdirSync(models, { recursive: true })) {
    const path = "models/" + file.replaceAll("\\", "/");
    if (file.endsWith(".json") && !geometry.some(([name]) => path === name))
      out[R + path] = readFileSync(join(models, file));
  }
  out[B + "pack_icon.png"] = readFileSync(join(art, "server.png"));
  out[R + "pack_icon.png"] = readFileSync(join(art, "client.png"));
}
