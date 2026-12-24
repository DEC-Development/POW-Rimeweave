// 比较框架直接输出与当前适配包的物品组件，供迁移时发现遗漏；不修改发行包。
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { strFromU8, unzipSync } from "fflate";
import { builtinBackends } from "../../framework/lib/build/backends.mts";
import { discoverDeclarations } from "../../framework/lib/compiler/declarations.mts";
import { config } from "../../framework/lib/project/config.mts";
import { root } from "./source.mjs";
import { frameworkItems, frameworkFoods, frameworkMagic, frameworkWearables } from "./bedrock-audit.mjs";
import { frameworkTaggedItems } from "./framework-tagged-items.mjs";
import { frameworkPlacementItems } from "./framework-placements.mjs";
import { frameworkToolItems } from "./framework-tools.mjs";

const project = config(root, "bedrock");
const declarations = await discoverDeclarations(project);
// 与当前适配后端采用相同的临时实体设置，比较范围只涉及物品。
declarations.items = declarations.items.map((item) => item.equipment
  ? { ...item, equipment: { ...item.equipment, knockbackResistance: undefined } } : item);
declarations.entities = declarations.entities.map(({ stateMachine, events, triggers, controller, parallelActions, ...entity }) =>
  entity.id === "nuke" ? { ...entity, controller } : entity);
const backend = builtinBackends.find((entry) => entry.target === "bedrock");
const artifact = await backend.compile({ config: project, target: "bedrock", minecraft: "1.26.70",
  declarations, cacheDirectory: join(root, ".rimeweave", "compare") });
const archive = unzipSync(readFileSync(join(root, "dist", `dec-${project.version}-mc1.26.70-bedrock.mcaddon`)));
const groups = new Map();
const wearables = new Set(frameworkWearables(declarations));
for (const item of declarations.items) {
  if (frameworkItems.has(item.id) || frameworkFoods.has(item.id) || frameworkMagic.has(item.id) || frameworkTaggedItems.has(item.id) || frameworkPlacementItems.has(item.id) || frameworkToolItems.has(item.id) || wearables.has(item.id)) continue;
  const path = `dec_BP/items/${item.id}.json`;
  const generated = JSON.parse(String(artifact.files[path]))["minecraft:item"].components;
  const current = JSON.parse(strFromU8(archive[path]))["minecraft:item"].components;
  for (const components of [generated, current]) {
    delete components["minecraft:display_name"];
    delete components["minecraft:icon"];
    components["minecraft:max_stack_size"] ??= 64;
    components["minecraft:hand_equipped"] ??= false;
    if (components["minecraft:food"]) components["minecraft:food"].can_always_eat ??= false;
    for (const rule of components["minecraft:repairable"]?.repair_items ?? []) {
      if (typeof rule.repair_amount === "string") rule.repair_amount = rule.repair_amount.replace(/\s+/g, " ");
      rule.items = rule.items.map((id) => id.includes(":") ? id : "minecraft:" + id);
    }
  }
  const keys = new Set([...Object.keys(generated), ...Object.keys(current)]);
  const diff = [...keys].filter((key) => !isDeepStrictEqual(generated[key], current[key])).sort();
  const key = diff.join(",") || "一致";
  const list = groups.get(key) ?? [];
  list.push(item.id);
  groups.set(key, list);
}
for (const [difference, ids] of [...groups].sort((a, b) => b[1].length - a[1].length))
  console.log(`${ids.length}\t${difference}\t${ids.join(",")}`);
