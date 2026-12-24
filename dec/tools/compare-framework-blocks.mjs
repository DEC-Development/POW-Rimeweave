// 比较框架方块输出与当前适配包，列出仍需迁移的组件；不写入发行包。
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { strFromU8, unzipSync } from "fflate";
import { builtinBackends } from "../../framework/lib/build/backends.mts";
import { discoverDeclarations } from "../../framework/lib/compiler/declarations.mts";
import { config } from "../../framework/lib/project/config.mts";
import { root } from "./source.mjs";
import { frameworkBlocks } from "./framework-blocks.mjs";

const project = config(root, "bedrock");
const declarations = await discoverDeclarations(project);
declarations.items = declarations.items.map((item) => item.equipment
  ? { ...item, equipment: { ...item.equipment, knockbackResistance: undefined } } : item);
declarations.entities = declarations.entities.map(({ stateMachine, events, triggers, controller, parallelActions, ...entity }) =>
  entity.id === "nuke" ? { ...entity, controller } : entity);
const backend = builtinBackends.find((entry) => entry.target === "bedrock");
const artifact = await backend.compile({ config: project, target: "bedrock", minecraft: "1.26.70",
  declarations, cacheDirectory: join(root, ".rimeweave", "compare") });
const archive = unzipSync(readFileSync(join(root, "dist", `dec-${project.version}-mc1.26.70-bedrock.mcaddon`)));
const generatedAtlas = JSON.parse(String(artifact.files["dec_RP/textures/terrain_texture.json"])).texture_data;
const currentAtlas = JSON.parse(strFromU8(archive["dec_RP/textures/terrain_texture.json"])).texture_data;
function normalize(block, atlas) {
  const components = (value) => {
    delete value["minecraft:display_name"];
    const mining = value["minecraft:destructible_by_mining"];
    if (mining?.base_time_to_destroy !== undefined) {
      mining.seconds_to_destroy = mining.base_time_to_destroy;
      delete mining.base_time_to_destroy;
    }
    for (const material of Object.values(value["minecraft:material_instances"] ?? {})) {
      if (!material || typeof material !== "object" || !atlas[material.texture]) continue;
      const texture = atlas[material.texture].textures;
      material.texture = Array.isArray(texture) && texture.length === 1 ? texture[0] : texture;
    }
  };
  components(block.components);
  for (const variant of block.permutations ?? []) {
    variant.condition = variant.condition.replaceAll("q.block_state(", "query.block_state(");
    components(variant.components);
  }
  return block;
}
const groups = new Map();
for (const block of declarations.blocks) {
  if (frameworkBlocks.has(block.id)) continue;
  const path = `dec_BP/blocks/${block.id}.json`;
  const generated = normalize(JSON.parse(String(artifact.files[path]))["minecraft:block"], generatedAtlas);
  const current = normalize(JSON.parse(strFromU8(archive[path]))["minecraft:block"], currentAtlas);
  const keys = new Set([...Object.keys(generated.components), ...Object.keys(current.components)]);
  const diff = [...keys].filter((key) => !isDeepStrictEqual(generated.components[key], current.components[key])).sort();
  if (!isDeepStrictEqual(generated.description.states, current.description.states)) diff.push("states");
  if (!isDeepStrictEqual(generated.permutations, current.permutations)) diff.push("permutations");
  const key = diff.join(",") || "一致";
  const list = groups.get(key) ?? [];
  list.push(block.id);
  groups.set(key, list);
}
for (const [difference, ids] of [...groups].sort((a, b) => b[1].length - a[1].length))
  console.log(`${ids.length}\t${difference}\t${ids.join(",")}`);
