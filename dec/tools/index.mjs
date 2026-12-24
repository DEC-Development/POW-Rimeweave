import { join } from "node:path";
import { read, write, files } from "./source.mjs";
import { root } from "./source.mjs";
import { items, blocks, entities, missiles, label } from "./catalog.mjs";

// 逐行关联原始文件与生成位置，便于从表格直接定位某个技能或组件组。
// 只列出定义中的数值，最终数值还会受到难度、附魔和事件的影响。
export function writeIndex(review) {
  const locations = new Map();
  const sources = [
    ...["items", "blocks", "generated/entities"].flatMap((dir) =>
      files(join(root, "src", dir))
        .filter((f) => f.endsWith(".mts"))
        .map((f) => "src/" + dir + "/" + f),
    ),
  ];
  for (const path of sources) {
    read(join(root, path))
      .split(/\r?\n/)
      .forEach((line, i) => {
        if (line.startsWith("// ")) locations.set(line.slice(3), path + ":" + (i + 2));
      });
  }
  const rows = [
    [
      "类型",
      "标识符",
      "名称",
      "原始路径",
      "共享声明位置",
      "原始基础值",
      "源事件或动作",
      "待复核说明",
    ],
  ];
  const format = (v) =>
    v?.range_min !== undefined ? v.range_min + "~" + v.range_max : JSON.stringify(v);
  for (const [list, kind] of [
    [items, "item"],
    [blocks, "tile"],
    [entities, "entity"],
  ]) {
    for (const x of list) {
      const c = x.c,
        p = missiles.get(x.id);
      const type =
        kind === "item"
          ? "物品"
          : kind === "tile"
            ? "方块"
            : p
              ? "射弹"
              : x.id.startsWith("minecraft:")
                ? "原版实体改写"
                : "实体";
      const stats =
        kind === "item"
          ? {
              堆叠: c["minecraft:max_stack_size"] ?? 64,
              耐久: c["minecraft:durability"]?.max_durability,
              附加伤害: c["minecraft:damage"],
              冷却秒: c["minecraft:cooldown"]?.duration,
              防御: c["minecraft:wearable"]?.protection,
              营养: c["minecraft:food"]?.nutrition,
              饱和度系数: c["minecraft:food"]?.saturation_modifier,
            }
          : kind === "tile"
            ? {
                挖掘秒: c["minecraft:destructible_by_mining"]?.seconds_to_destroy,
                爆炸抗性: c["minecraft:destructible_by_explosion"]?.explosion_resistance,
                亮度: c["minecraft:light_emission"],
                状态: x.data.description.states,
              }
            : p
              ? {
                  伤害: (p.on_hit ?? p.onHit)?.impact_damage?.damage,
                  动力: p.power,
                  重力: p.gravity,
                  惯性: p.inertia,
                  水中惯性: p.liquid_inertia,
                }
              : {
                  生命: c["minecraft:health"]?.max ?? c["minecraft:health"]?.value,
                  移速: c["minecraft:movement"]?.value,
                  攻击: c["minecraft:attack"]?.damage,
                  跟随距离: c["minecraft:follow_range"]?.value,
                };
      const values = Object.entries(stats)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => k + "=" + format(v))
        .join("，");
      const notes = review.filter((note) => note.path === x.path).map((note) => note.reason);
      if (type === "原版实体改写") notes.push("仅保留在原生包");
      if (c["minecraft:health"]?.max > 1024) notes.push("超过 Java 原版生命属性上限");
      if (c["minecraft:repairable"]) notes.push("按材料映射，修理比例需复核");
      const events = Object.keys(x.data.events ?? {});
      if (c["minecraft:cooldown"]?.category === "gun" || x.local === "catapult")
        events.push("onUse");
      rows.push([
        type,
        x.id,
        label(x.id, kind),
        x.path,
        locations.get(x.path) ?? "",
        values,
        events.join("，"),
        [...new Set(notes)].join("，"),
      ]);
    }
  }
  const quote = (value) => '"' + String(value).replaceAll('"', '""') + '"';
  write(
    "catalog.csv",
    "\uFEFF" + rows.map((row) => row.map(quote).join(",")).join("\r\n") + "\r\n",
  );
}
