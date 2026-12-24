// 只读原包并比较框架输出，用于识别可逐个切换的实体；正常构建不得依赖此脚本。
import { isDeepStrictEqual } from "node:util";
import { join } from "node:path";
import { builtinBackends } from "../../framework/lib/build/backends.mts";
import { discoverDeclarations } from "../../framework/lib/compiler/declarations.mts";
import { config } from "../../framework/lib/project/config.mts";
import { custom } from "./catalog.mjs";
import { root } from "./source.mjs";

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
for (const source of custom) {
  const path = `dec_BP/entities/${source.local}.json`;
  if (!artifact.files[path]) continue;
  const actual = JSON.parse(String(artifact.files[path]))["minecraft:entity"];
  const expected = source.data;
  const keys = new Set([...Object.keys(actual.components ?? {}), ...Object.keys(expected.components ?? {})]);
  const different = [...keys].filter(key => !isDeepStrictEqual(actual.components?.[key], expected.components?.[key])).sort();
  if (Object.keys(expected.component_groups ?? {}).length) different.push("component_groups");
  if (Object.keys(expected.events ?? {}).length) different.push("events");
  const key = different.join(",") || "组件一致";
  const ids = groups.get(key) ?? [];
  ids.push(source.local);
  groups.set(key, ids);
}
for (const [difference, ids] of [...groups].sort((a, b) => b[1].length - a[1].length))
  console.log(`${ids.length}\t${difference}\t${ids.join(",")}`);
