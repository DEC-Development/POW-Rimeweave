import { writeIndex } from "./index.mjs";
import { quests } from "./quests.mjs";
import { itemRules } from "./item-rules.mjs";
import { bp, read, write } from "./source.mjs";
import { join } from "node:path";
import {
  initializeAssets,
  items,
  blocks,
  custom,
  entities as all,
  missiles,
  problems,
  variants,
  emit,
  zh,
} from "./catalog.mjs";
import { prepareModels, plants } from "./content.mjs";
import { entities } from "./entities.mjs";
import { tags } from "./biomes.mjs";
import { worldgen } from "./worldgen.mjs";
import { en } from "./catalog.mjs";
import { loot, recipes, itemID } from "./tables.mjs";

initializeAssets();
function names(lang) {
  const entries = {
    "item.dec.decay_potion": lang === zh ? "衰变药水" : "Potion of Decay",
    "item.dec.decay_splash_potion": lang === zh ? "喷溅型衰变药水" : "Splash Potion of Decay",
    "item.dec.decay_lingering_potion": lang === zh ? "滞留型衰变药水" : "Lingering Potion of Decay",
  };
  for (const [rows, src, target] of [
    [items, "item", "item"],
    [blocks, "tile", "block"],
    [custom, "entity", "entity"],
  ]) {
    for (const x of rows) {
      const key = src + "." + x.id + ".name";
      entries[target + ".dec." + x.local] =
        lang[key] || zh[key] || en[key] || x.local.replaceAll("_", " ");
    }
  }
  return entries;
}

const tables = loot();
quests(tables);
// 原核弹脚本的坐标表只包含整数偏移，运行时不加载或执行旧脚本。
const nuclearSource = read(
  join(bp, "scripts/ExcellentMInecraftscripts/src/dec/server/entities/DecNukeController.ts"),
);
const nuclearMatch = nuclearSource.match(/const ballCache = (.*);/);
if (!nuclearMatch) throw Error("原核弹坐标缺失");
const nuclearOffsets = JSON.parse(nuclearMatch[1]);
if (nuclearOffsets.length !== 50 || nuclearOffsets.flat().length !== 34812)
  throw Error("原核弹坐标数量异常");
write("src/generated/nuke.json", JSON.stringify(nuclearOffsets) + "\n");
const generation = worldgen(tables);
const recipeCount = recipes();
const { models, aiCount } = entities(tables);
prepareModels();
// Java 的斧、镐读取原版可采掘标签，补入原包显式指定的模组方块和材质组。
const mineable = {};
for (const [kind, material] of [
  ["axe", ["wood", "planks", "axe_diggable"]],
  ["pickaxe", ["stone", "metal"]],
]) {
  const tool = items.find((v) => v.local === "amethyst_" + kind);
  const explicit = tool.c["minecraft:digger"].destroy_speeds
    .map((v) => v.block)
    .filter((v) => typeof v === "string" && v.startsWith("dec:"));
  const byTag = blocks
    .filter((x) => x.c["minecraft:tags"]?.tags.some((tag) => material.includes(tag)))
    .map((x) => x.id);
  mineable[kind] = [...new Set([...explicit, ...byTag])];
}
write(
  "java.json",
  emit({
    tags,
    plants,
    mineable,
    lootExtras: tables.extras,
    nestedLoot: tables.nestedTables,
    itemRules: itemRules(),
    vanillaDrops: tables.vanillaDrops,
    languages: { zh_cn: names(zh), en_us: names(en) },
  }),
);
// 漂流瓶和未知之书按页发放奖励。预建页码索引，阅读时只读取当页，不扫描整本。
const story = {};
for (const line of read(join(bp, "functions/story.mcfunction")).split(/\r?\n/)) {
  if (!/^(tellraw|give) /.test(line)) continue;
  const match = line.match(/^(tellraw|give) @s\[scores=\{unknow_book=(\d+)\}\] (.*)$/);
  if (!match) throw Error("无法识别的故事行 " + line);
  const page = (story[match[2]] ??= { lines: [], rewards: [] });
  if (match[1] === "tellraw") {
    for (const part of JSON.parse(match[3]).rawtext) page.lines.push(part.translate ?? part.text);
  } else {
    const [id, n, data] = match[3].split(/\s+/);
    page.rewards.push({ item: itemID(id, Number(data ?? 0)), count: Number(n ?? 1) });
  }
}
write("src/generated/story.json", emit(story) + "\n");
const summary = {
  items: items.length,
  blocks: blocks.length,
  entities: custom.length + variants.length - missiles.size,
  projectiles: missiles.size - variants.length,
  projectileVariants: variants.length,
  vanillaOverrides: all.length - custom.length,
  aiCount,
  ...generation,
  models,
  recipes: recipeCount,
  loot: tables.ids.size,
};
write("migration.json", emit({ summary, review: problems }));
writeIndex(problems);
console.log(summary);
