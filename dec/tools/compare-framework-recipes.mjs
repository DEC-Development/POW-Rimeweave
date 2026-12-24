// 只读原包，比较框架配方生成结果；此脚本不参与正常构建。
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { builtinBackends } from "../../framework/lib/build/backends.mts";
import { discoverDeclarations } from "../../framework/lib/compiler/declarations.mts";
import { config } from "../../framework/lib/project/config.mts";
import { bp, definitions, root } from "./source.mjs";

const project = config(root, "bedrock");
const declarations = await discoverDeclarations(project);
declarations.items = declarations.items.map(item => item.equipment
  ? { ...item, equipment: { ...item.equipment, knockbackResistance: undefined } } : item);
declarations.entities = declarations.entities.map(({ stateMachine, events, triggers, controller, parallelActions, ...entity }) =>
  entity.id === "nuke" ? { ...entity, controller } : entity);
const backend = builtinBackends.find(entry => entry.target === "bedrock");
const artifact = await backend.compile({ config: project, target: "bedrock", minecraft: "1.26.70",
  declarations, cacheDirectory: join(root, ".rimeweave", "compare") });
const groups = new Map();
for (const source of definitions(bp, "recipes")) {
  const pair = Object.entries(source.doc).find(([key]) => key.startsWith("minecraft:recipe_"));
  if (!pair) continue;
  const [type, recipe] = pair;
  const base = "r_" + source.path.slice(8, -5).toLowerCase().replace(/[^a-z0-9_]/g, "_").slice(0, 46);
  for (const tag of recipe.tags ?? []) {
    const id = recipe.tags.length === 1 ? base : base + "_" + tag;
    const generated = artifact.files[`dec_BP/recipes/${id}.json`];
    if (!generated) {
      const key = "无框架配方";
      groups.set(key, [...(groups.get(key) ?? []), id]);
      continue;
    }
    const doc = JSON.parse(String(generated));
    const outputType = Object.keys(doc).find(key => key.startsWith("minecraft:recipe_"));
    const a = structuredClone(doc[outputType]);
    const b = structuredClone(recipe);
    if (process.argv.includes("--zero-data")) {
      // 只省略显式默认数据值，旧方块变体和非零数据仍须单独处理。
      const strip = value => {
        if (Array.isArray(value)) return value.forEach(strip);
        if (!value || typeof value !== "object") return;
        if (typeof value.item === "string" && value.data === 0) delete value.data;
        Object.values(value).forEach(strip);
      };
      strip(b.key); strip(b.result);
    }
    if (process.argv.includes("--default-count") && b.result && !Array.isArray(b.result) &&
        typeof b.result === "object" && b.result.count === undefined) b.result.count = 1;
    if (process.argv.includes("--pad-pattern") && Array.isArray(b.pattern)) {
      const width = Math.max(...b.pattern.map(row => row.trimEnd().length));
      b.pattern = b.pattern.map(row => row.padEnd(width).slice(0, width));
    }
    delete a.description; delete b.description;
    const fields = new Set([...Object.keys(a), ...Object.keys(b)]);
    const difference = [...fields].filter(key => !isDeepStrictEqual(a[key], b[key])).sort();
    if (type !== outputType) difference.unshift("类型");
    const key = difference.join(",") || "完全一致";
    if (process.argv.includes("--candidates") && key === "assume_symmetry,unlock" &&
        recipe.description.identifier === "dec:" + source.path.slice(8, -5) &&
        recipe.tags.length === 1) console.log(source.path.slice(8, -5));
    groups.set(key, [...(groups.get(key) ?? []), id]);
  }
}
if (!process.argv.includes("--candidates"))
  for (const [difference, ids] of [...groups].sort((a, b) => b[1].length - a[1].length))
    console.log(`${ids.length}\t${difference}\t${ids.slice(0, 12).join(",")}`);
