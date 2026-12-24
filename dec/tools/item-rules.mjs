import { items } from "./catalog.mjs";
import { bp, definitions } from "./source.mjs";
import { itemID } from "./tables.mjs";
import { copperId } from "./copper.mjs";

// Java 材料有独立 ID，基岩旧版的通配材质要展开后再计算每种材料的修理比例。
export function itemRules() {
  const rules = {};
  for (const { local, c } of items) {
    const chance = c["minecraft:durability"]?.damage_chance;
    const repair = c["minecraft:repairable"]?.repair_items;
    if (!repair && !chance) continue;
    const rule = (rules[local] = { chance, repair: {} });
    for (const r of repair ?? []) {
      const match = r.repair_amount.match(
        /^context.other->query.remaining_durability \+ query.max_durability \*\s+([\d.]+)$/,
      );
      if (!match) throw Error("未知修理公式 " + local);
      for (const material of [r.items].flat()) {
        for (let i = 0; i < 16; i++) {
          const id = copperId(itemID(material, i));
          rule.repair[id] = Number(match[1]);
        }
      }
    }
  }
  for (const x of definitions(bp, "recipes")) {
    const r = x.doc["minecraft:recipe_brewing_container"];
    if (!r) continue;
    if (r.input !== "minecraft:potion:4") throw Error("非粗制药水 " + r.input);
    (rules[r.reagent.slice(4)] ??= {}).brew = r.output;
  }
  return rules;
}
