import { items, blocks, custom, missiles, variants } from "./catalog.mjs";
import { writeFileSync } from "node:fs";
import { itemRules } from "./item-rules.mjs";

// 独立读取基岩源数据，避免用待测 JAR 自身的清单作为预期值。
const rows = [];
for (const { id, c } of items) {
  const food = c["minecraft:food"];
  rows.push([
    "item",
    id,
    c["minecraft:max_stack_size"] ?? 64,
    c["minecraft:durability"]?.max_durability ?? 0,
    food?.nutrition ?? -1,
    food ? food.nutrition * food.saturation_modifier * 2 : -1,
    food ? c["minecraft:use_modifiers"].use_duration : -1,
    c["minecraft:damage"] ?? -1,
    c["minecraft:wearable"]?.slot.split(".").at(-1) ?? "-",
    c["minecraft:wearable"]?.protection ?? 0,
  ]);
}
for (const { id, c, data } of blocks) {
  const states = Object.values(data.description.states ?? {});
  const strength = c["minecraft:destructible_by_mining"].seconds_to_destroy;
  rows.push([
    "block",
    id,
    states.reduce((n, values) => n * values.length, 1),
    strength,
    c["minecraft:destructible_by_explosion"]?.explosion_resistance ?? strength,
  ]);
}
for (const { id } of [...custom, ...variants])
  rows.push([missiles.has(id) ? "projectile" : "actor", id]);
writeFileSync("expected.tsv", rows.map((row) => row.join("\t")).join("\n"));
const repairs = [];
for (const [id, rule] of Object.entries(itemRules()))
  for (const [ingredient, fraction] of Object.entries(rule.repair ?? {}))
    repairs.push(["dec:" + id, ingredient, fraction]);
writeFileSync("repairs.tsv", repairs.map((row) => row.join("\t")).join("\n"));
