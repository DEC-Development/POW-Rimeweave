import { accessoryCooldowns } from "../src/accessories.mts";
import { nativeBlocks } from "./netease-blocks.mjs";
import { root, json } from "./project.mjs";
import { join } from "node:path";
import { readFileSync } from "node:fs";
import items from "../src/bedrock/netease/items.mjs";
import { addNativeContent } from "./native-content.mjs";
const emit = value => JSON.stringify(value, null, 2);
import { addBedrockStructures } from "./structures.mjs";
import { addBrewingRecipes } from "./brewing.mjs";
import { mergeBedrockLocales } from "./localization.mjs";
import { writeStormVariants } from "./storm-variants.mjs";
import { addBedrockSurfaceFeatures, addBedrockOres, addBedrockStructureFeatures, addBedrockCavePlants } from "./worldgen-bedrock.mjs";

// 网易 1.19.50 使用独立的物品、方块注册目录和 Python 宿主。先交由框架生成
// rules 目标，再补充项目中的实体、函数和客户端资源。此端不能加载 TS 回调。
const saturation = [0.1, 0.3, 0.6, 0.8, 1, 1.2];
function legacyItem({ events, repair, wear, food, ...item }) {
  if (item.tool?.tier === "gold" && item.tool.miningSpeed === 2)
    item.tool = { ...item.tool, tier: "wood" };
  if (food) {
    const value = food.saturationModifier;
    const nearest = saturation.reduce((a, b) =>
      Math.abs(a - value) <= Math.abs(b - value) ? a : b,
    );
    item.food = { ...food, saturationModifier: nearest };
  }
  return item;
}

export async function compileRules(base, context) {
  const d = context.declarations;
  const declarations = {
    ...d,
    items: d.items.map(legacyItem),
    // 实体由项目的基岩组件声明生成，网易构建阶段无需编译 Java 的阶段切换。
    entities: d.entities.map(
      ({ stateMachine, events, triggers, controller, parallelActions, ...entity }) => entity,
    ),
    blocks: d.blocks.map(({ events, states, variants, bedrockVariantMaterialsOnly, bedrockVariantGeometryOnly, tickInterval, tickRanges, ...b }) => b),
    projectiles: d.projectiles.map(({ events, ...p }) => p),
  };
  const artifact = await base.compile({
    ...context,
    config: { ...context.config, mode: "rules" },
    declarations,
    rules: { schema: 1, rules: [] },
  });
  const out = { ...artifact.files };
  const B = "behavior_pack/",
    R = "resource_pack/";
  out[R + "textures/entity/WhatIsThis.png"] = out[R + "textures/entity/whatisthis.png"];
  delete out[R + "textures/entity/whatisthis.png"];
  // 替换整套原生实体，避免平铺文件和源包子目录重复注册同一 ID。
  for (const path of Object.keys(out)) {
    if (
      /^behavior_pack\/(entities|recipes|loot_tables)\//.test(path) ||
      /^resource_pack\/(entity|attachables|models\/entity)\//.test(path)
    )
      delete out[path];
  }
  await addNativeContent(out, B, R, { legacy: true });
  addBedrockStructures(out, B);
  addBedrockSurfaceFeatures(out, B);
  addBedrockOres(out, B);
  addBedrockStructureFeatures(out, B);
  addBedrockCavePlants(out, B);
  addBrewingRecipes(out, B);
  for (const [path, doc] of Object.entries(json(join(root, "worldgen/netease.json"))))
    out[B + path] = JSON.stringify(doc);
  mergeBedrockLocales(out, R);
  nativeBlocks(out);
  const reduced = new Set(Object.values(accessoryCooldowns)
    .flatMap(slot => Object.values(slot).flatMap(changes => Object.keys(changes))));
  const cooldowns = {};
  for (const [id, x] of Object.entries(items)) {
    const path = B + "netease_items_beh/dec_" + id + ".json";
    const doc = JSON.parse(out[path]);
    const c = doc["minecraft:item"].components;
    if (x.block) c["minecraft:block_placer"] = x.block;
    if (x.entity) c["minecraft:entity_placer"] = x.entity;
    if (x.fuel) c["minecraft:fuel"] = x.fuel;
    if (x.foil !== undefined) c["minecraft:foil"] = x.foil;
    if (x.container) c["minecraft:food"].using_converts_to = x.container;
    if (x.cooldown && c["netease:cooldown"]) c["netease:cooldown"].category = x.cooldown;
    // 旧版固定冷却无法中途缩短。仅可被装备缩短的组由服务器记录截止刻。
    const timer = c["netease:cooldown"];
    if (timer && reduced.has(timer.category)) {
      cooldowns["dec:" + id] = [timer.category, timer.duration];
      delete c["netease:cooldown"];
    }
    out[path] = emit(doc);
  }
  // 故事仅包含按页排列的文本与奖励，和共享端使用同一份数据。
  const timers = JSON.stringify([accessoryCooldowns, cooldowns]);
  out[B + "rimeweave_dec/cooldowns.py"] =
    "import json\nEQUIPMENT, COOLDOWNS = json.loads(" + JSON.stringify(timers) + ")\n";
  const quests = readFileSync(join(root, "src/generated/quests.json"), "utf8");
  out[B + "rimeweave_dec/quests.py"] =
    "# -*- coding: utf-8 -*-\nimport json\nQUESTS = json.loads(" + JSON.stringify(quests) + ")\n";
  const story = readFileSync(join(root, "src/generated/story.json"), "utf8");
  out[B + "rimeweave_dec/story.py"] =
    "# -*- coding: utf-8 -*-\nimport json\nPAGES = json.loads(" + JSON.stringify(story) + ")\n";
  const nuke = readFileSync(join(root, "src/generated/nuke.json"), "utf8");
  out[B + "rimeweave_dec/nuke.py"] =
    "# -*- coding: utf-8 -*-\nimport json\nRINGS = json.loads(" + JSON.stringify(nuke) + ")\n";
  const server = B + "rimeweave_dec/server.py";
  const missiles = d.items
    .filter((i) => i.cooldownCategory === "missile")
    .map((i) => "dec:" + i.id);
  out[B + "rimeweave_dec/skills.py"] = readFileSync(
    join(root, "src/netease/skills.py"),
    "utf8",
  ).replace("frozenset()  # missile_items", "frozenset(" + JSON.stringify(missiles) + ")");
  out[server] = out[server]
    .replace(
      "        self.ticks = 0",
      "        self.ticks = 0\n        from .skills import Skills\n        self.skills = Skills(self)",
    )
    .replace("        self.ticks += 1", "        self.ticks += 1\n        self.skills.update()");
  writeStormVariants(out, B, R, d.projectiles);
  return { ...artifact, files: out, classifier: "rules" };
}

