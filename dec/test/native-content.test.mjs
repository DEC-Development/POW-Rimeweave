import assert from "node:assert/strict";
import test from "node:test";
import { addNativeContent } from "./native-content.mjs";
import { addBrewingRecipes } from "./brewing.mjs";
import { structureSets } from "../src/worldgen/structure-sets.mts";
import { structureStarts } from "../src/worldgen/structure-starts.mts";
import { templatePools } from "../src/worldgen/template-pools.mts";
import { structureProcessors } from "../src/worldgen/processors.mts";
import { readFileSync } from "node:fs";

test("结构集、入口、模板池、后备池、处理器和模板必须能逐层解析", () => {
  const manifest = JSON.parse(readFileSync(new URL("../worldgen/bedrock/structures.sha256.json", import.meta.url)));
  const ids = list => new Set(list.map(x => "dec:" + x.id));
  const pools = new Set(templatePools);
  const processors = new Set(structureProcessors);
  assert.deepEqual(ids(structureSets), ids(structureStarts));
  for (const start of structureStarts) assert.ok(pools.has(start.pool), start.id);
  for (const pool of templatePools) {
    if (pool.fallback) assert.ok(pools.has(pool.fallback), pool.id);
    for (const part of pool.elements) {
      assert.ok(manifest[part.template + ".mcstructure"], part.template);
      if (part.processor) assert.ok(processors.has(part.processor), part.processor.id);
      assert.ok((part.weight ?? 1) > 0);
    }
  }
});

test("旧版原生输出覆盖整套配方和掉落，组件、权重及命令顺序保持正确", async () => {
  const out = {};
  await addNativeContent(out, "B/", "R/", { legacy: true });
  addBrewingRecipes(out, "B/");
  for (const [dir, expected] of Object.entries({
    "B/entities": 312, "B/spawn_rules": 53, "B/recipes": 454, "B/loot_tables": 1463,
    "B/animations": 26, "B/animation_controllers": 16, "R/entity": 274,
    "R/attachables": 212, "R/particles": 134, "R/models": 98,
  })) assert.equal(Object.keys(out).filter(p => p.startsWith(dir + "/")).length, expected, dir);
  for (const [path, data] of Object.entries(out)) {
    if (path.endsWith(".json")) assert.doesNotThrow(() => JSON.parse(data), path);
    assert.ok(!path.startsWith("B/functions/item/"));
  }
  const doc = name => JSON.parse(out["B/" + name + ".json"]);
  const boss = doc("entities/abyssal_controller")["minecraft:entity"];
  assert.deepEqual(boss.components["minecraft:health"], {value: 150, max: 150});
  const ash = doc("spawn_rules/ash_blaze")["minecraft:spawn_rules"].conditions[0];
  assert.equal(ash["minecraft:weight"].default, 10);
  assert.equal(ash["minecraft:biome_filter"].value, "basalt_deltas");
  assert.deepEqual(doc("loot_tables/blocks/lurk_block").pools[0].entries,
    [{type: "empty", weight: 9}, {type: "item", name: "dec:lurk_spring", weight: 1}]);
  assert.equal(doc("loot_tables/tasks/007").pools[3].entries[0].name, "dec:the_imperial_sword");
  assert.match(out["B/functions/global.mcfunction"], /^function boss\nfunction block\n/);
});