// Java 1.21.1 缺少新版基岩的铜系列。仅在 Java 后端补齐引用，保留原生基岩 ID。
// 装备耐久、防御和附魔能力取铜材质的兼容值，穿戴贴图来自 Dec 自带 copper_1/2。
const repair = { items: ["minecraft:copper_ingot"] };
const definitions = [
  ["nugget", "铜粒", "Copper Nugget", { maxStackSize: 64 }],
  [
    "sword",
    "铜剑",
    "Copper Sword",
    {
      durability: 190,
      tool: { kind: "sword", tier: "stone", enchantability: 13 },
      weapon: { attackDamage: 5 },
      repair,
    },
  ],
  ...[
    ["helmet", "铜头盔", "Copper Helmet", "head", 2, 121],
    ["chestplate", "铜胸甲", "Copper Chestplate", "chest", 4, 176],
    ["leggings", "铜护腿", "Copper Leggings", "legs", 3, 165],
    ["boots", "铜靴子", "Copper Boots", "feet", 1, 143],
  ].map(([part, zh, en, slot, protection, durability]) => [
    part,
    zh,
    en,
    {
      durability,
      repair,
      equipment: {
        slot,
        protection,
        enchantability: 9,
        texture: "textures/models/armor/copper_" + (slot === "legs" ? 2 : 1),
      },
    },
  ]),
];
const items = definitions.map(([part, displayName, , properties]) => ({
  id: "compat_copper_" + part,
  displayName,
  texture: "textures/items/compat_copper_" + part,
  maxStackSize: 1,
  ...properties,
}));
export const copperId = (id) =>
  id.replace(
    /^minecraft:copper_(nugget|sword|helmet|chestplate|leggings|boots)$/,
    "dec:compat_copper_$1",
  );
const remap = (value) =>
  JSON.parse(JSON.stringify(value, (_, v) => (typeof v === "string" ? copperId(v) : v)));
export function javaDeclarations(d) {
  // 保留原声明上的脚本回调和掉落表引用。仅对纯数据字段进行 ID 转换。
  const originals = d.items.map((item) =>
    item.repair ? { ...item, repair: remap(item.repair) } : item,
  );
  const recipes = remap(d.recipes);
  recipes.push(
    {
      id: "compat_copper_nuggets",
      kind: "shapeless",
      ingredients: ["minecraft:copper_ingot"],
      result: { item: "dec:compat_copper_nugget", count: 9 },
    },
    {
      id: "compat_copper_ingot",
      kind: "shaped",
      pattern: ["###", "###", "###"],
      key: { "#": "dec:compat_copper_nugget" },
      result: { item: "minecraft:copper_ingot", count: 1 },
    },
  );
  const lootTables = d.lootTables.map((table) => ({ ...table, pools: remap(table.pools) }));
  const index = new Map(lootTables.map((table) => [table.id, table]));
  const bind = (entry) => (entry.loot ? { ...entry, loot: index.get(entry.loot.id) } : entry);
  return {
    ...d,
    items: [...originals, ...items],
    blocks: d.blocks.map(bind),
    entities: d.entities.map(bind),
    recipes,
    lootTables,
  };
}
export function copperResources(files, languages) {
  const key = "data/dec/rimeweave/main.js";
  let script = String(files[key]);
  for (const [part, zh, en] of definitions) {
    const id = "minecraft:copper_" + part;
    script = script.replaceAll('"' + id + '"', '"' + copperId(id) + '"');
    languages.zh_cn["item.dec.compat_copper_" + part] = zh;
    languages.en_us["item.dec.compat_copper_" + part] = en;
  }
  files[key] = script;
}
