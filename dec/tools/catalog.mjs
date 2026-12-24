import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { readFileSync, existsSync } from "node:fs";
import { definitions, root, bp, rp, read, json, files, write } from "./source.mjs";
import { modelGeometries } from "../../framework/lib/compiler/models/geometry-format.mts";

export const items = definitions(bp, "ex_items", "item");
export const blocks = definitions(bp, "ex_blocks", "block");
export const entities = definitions(bp, "entities", "entity");
export const custom = entities.filter((e) => e.id.startsWith("dec:"));
export const missiles = new Map(
  custom.filter((e) => e.c["minecraft:projectile"]).map((e) => [e.id, e.c["minecraft:projectile"]]),
);
// 风暴巨剑用 <事件名> 选择射弹参数。把四个非默认分支各自注册成内部射弹，
// 避免把带尖括号的字符串传给只接受资源 ID 的引擎。c 是原版出生时的默认组。
const storm = custom.find((x) => x.id === "dec:storm_energy");

export const variants = [];
for (const [group, components] of Object.entries(storm.data.component_groups)) {
  const projectile = components["minecraft:projectile"];
  if (!projectile) continue;
  const local = group === "minecraft:c" ? storm.local : storm.local + "_" + group.split(":")[1];
  const id = "dec:" + local;
  missiles.set(id, projectile);
  if (id === storm.id) continue;
  const data = {
    description: { ...storm.data.description, identifier: id },
    components: { ...storm.c, ...components },
  };
  const doc = { format_version: storm.doc.format_version, "minecraft:entity": data };
  variants.push({ id, local, data, c: data.components, doc, path: "entities/" + local + ".json" });
}
export function writeVariants(output, b, r) {
  const source = json(join(rp, "entity/storm_energy.entity.json"));
  for (const x of variants) {
    const client = structuredClone(source);
    client["minecraft:client_entity"].description.identifier = x.id;
    output[b + x.path] = emit(x.doc);
    output[r + "entity/" + x.local + ".entity.json"] = emit(client);
  }
}
export const registered = new Set([...items, ...blocks].map((x) => x.id));
export const problems = [];
export function note(path, reason) {
  problems.push({ path, reason });
}
export const ticks = (seconds) => Math.round(20 * seconds);
export const short = (id) => id.split(":").at(-1);
export const emit = (value) => JSON.stringify(value, null, 2);
export const header = "// 此文件由 tools/import.mjs 从 Dec 生成。修改转换规则后重新生成。\n";
export function language(code) {
  return Object.fromEntries(
    read(join(rp, "texts", code + ".lang"))
      .split(/\r?\n/)
      .filter((s) => s.includes("="))
      .map((s) => {
        const at = s.indexOf("=");
        return [
          s.slice(0, at).trim(),
          s
            .slice(at + 1)
            .split("##")[0]
            .trim(),
        ];
      }),
  );
}
export const zh = language("zh_CN"),
  en = language("en_US");
export function label(id, kind) {
  const key = kind + "." + id + ".name";
  return (zh[key] || en[key] || short(id)).split(/\\n|§r§/)[0].trim() || short(id);
}
function index(dir, key) {
  return new Map(definitions(rp, dir, key).map((x) => [x.id, x.data.description]));
}
export const clients = index("entity", "client_entity");
export const armor = index("attachables", "attachable");
const atlas = (name) => json(join(rp, "textures", name + "_texture.json")).texture_data;
const icons = atlas("item"),
  terrain = atlas("terrain");
const models = new Map();
const textures = new Set();
export function initializeAssets() {
  execFileSync("python", [
    join(root, "tools/textures.py"),
    join(rp, "textures"),
    join(root, "assets/textures"),
  ]);
  for (const path of files(rp)) {
    if (path.endsWith(".tga")) textures.add(path.toLowerCase().replaceAll(" ", "_").slice(0, -4));
    if (path.startsWith("textures/") && path.endsWith(".png")) {
      const dest = path.toLowerCase().replaceAll(" ", "_");
      textures.add(dest.slice(0, -4));
      if (
        !existsSync(join(root, "assets", dest)) ||
        !readFileSync(join(root, "assets", dest)).equals(readFileSync(join(rp, path)))
      )
        write("assets/" + dest, readFileSync(join(rp, path)));
    }
    if (path.startsWith("models/") && path.endsWith(".json")) {
      for (const model of modelGeometries(json(join(rp, path)))) {
        const id = model.description.identifier;
        if (!model.bones?.length || models.has(id)) continue;
        const geometry =
          "models/dec/" + id.toLowerCase().replace(/[^a-z0-9_.-]/g, "_") + ".geo.json";
        models.set(id, geometry);
        write(
          "assets/" + geometry,
          emit({ format_version: "1.12.0", "minecraft:geometry": [model] }),
        );
      }
    }
  }
}
export function geometry(id) {
  return models.get(id);
}
export function texture(...candidates) {
  for (let key of candidates.flat()) {
    if (typeof key !== "string") continue;
    key = key
      .replace(/\.png$/, "")
      .toLowerCase()
      .replaceAll(" ", "_");
    if (textures.has(key)) return key;
  }
}
export function icon(x) {
  const key = x.c["minecraft:icon"]?.textures?.default;
  const result = texture(
    icons[key]?.textures,
    "textures/items/" + key,
    "textures/items/" + x.local,
  );
  if (!result) note(x.path, "缺少物品贴图 " + key);
  return result ?? "textures/items/rice";
}
export function surface(c) {
  const materials = c["minecraft:material_instances"];
  const key = (materials?.["*"] ?? Object.values(materials ?? {}).find((m) => m.texture))?.texture;
  return texture(terrain[key]?.textures, "textures/blocks/" + key);
}
// 静态声明让框架能在构建前检查全部引用，同时便于逐条定位原文件。
export function declare(factory, x, properties, methods = [], refs = {}) {
  let body = emit(properties);
  const extra = [...Object.entries(refs).map(([k, v]) => k + ": " + v), ...methods];
  if (extra.length) body = body.slice(0, -2) + ",\n  " + extra.join(",\n  ") + "\n}";
  return "\n// " + x.path + "\n" + factory + "(" + body + ");\n";
}
