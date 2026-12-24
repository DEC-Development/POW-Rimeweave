// 将基岩掉落扩展编译为 Java 1.21.1 原生数据。索引和共享导入器一样，跳过零权重项和空池。
// 物品、子表、基础数量、玩家击杀条件仍由 Rimeweave 维护。
const number = (v) =>
  typeof v === "number" ? v : { type: "minecraft:uniform", min: v.min, max: v.max };
const potions = (
  "water mundane mundane thick awkward night_vision long_night_vision invisibility long_invisibility " +
  "leaping long_leaping strong_leaping fire_resistance long_fire_resistance swiftness long_swiftness strong_swiftness " +
  "slowness long_slowness water_breathing long_water_breathing healing strong_healing harming strong_harming " +
  "poison long_poison strong_poison regeneration long_regeneration strong_regeneration strength long_strength strong_strength " +
  "weakness long_weakness - turtle_master long_turtle_master strong_turtle_master slow_falling long_slow_falling strong_slowness"
).split(" ");

// 基岩 tiers 先均匀选择起始序号，再进行独立的加级抽签，越界时为空。
// 用整数权重表达精确概率，避免浮点四舍五入改变稀有装备概率。
export function tierWeights(tiers, count) {
  const initial = tiers.initial_range ?? 1;
  const rolls = tiers.bonus_rolls ?? 0;
  const raw = String(tiers.bonus_chance ?? 0);
  if (
    !Number.isInteger(initial) ||
    initial < 1 ||
    !Number.isInteger(rolls) ||
    rolls < 0 ||
    !/^\d+(?:\.\d+)?$/.test(raw) ||
    !Number.isInteger(count) ||
    count < 1
  )
    throw Error("未知装备等级分布");
  const parts = raw.split(".");
  let den = 10n ** BigInt(parts[1]?.length ?? 0);
  let num = BigInt(parts.join(""));
  if (num > den) throw Error("装备等级概率超出范围");
  const gcd = (a, b) => (b === 0n ? a : gcd(b, a % b));
  const divisor = gcd(num, den);
  num /= divisor;
  den /= divisor;
  const weights = Array(count + 1).fill(0n);
  for (let first = 0; first < initial; first++) {
    let choose = 1n;
    for (let bonus = 0; bonus <= rolls; bonus++) {
      const weight = choose * num ** BigInt(bonus) * (den - num) ** BigInt(rolls - bonus);
      weights[Math.min(count, first + bonus)] += weight;
      if (bonus < rolls) choose = (choose * BigInt(rolls - bonus)) / BigInt(bonus + 1);
    }
  }
  const common = weights.reduce(gcd);
  const result = weights.map((n) => Number(n / common));
  if (
    result.some((n) => !Number.isSafeInteger(n) || n < 0) ||
    result.reduce((a, b) => a + b, 0) > 2147483647
  )
    throw Error("装备等级权重超出 Java 范围");
  return result;
}

function extraFunctions(entry, unsupported) {
  const functions = [];
  let name;
  const add = (key, data) => functions.push({ function: "minecraft:" + key, ...data });
  for (const f of entry.functions ?? []) {
    const key = f.function.split(":").at(-1);
    const options = f.treasure ? "#minecraft:on_random_loot" : "#minecraft:in_enchanting_table";
    switch (key) {
      case "set_count":
        break;
      case "set_data": {
        const arrow = entry.name === "minecraft:arrow";
        if (!arrow && !entry.name.endsWith("potion")) break;
        // 基岩药箭的辅助值比对应药水多一。衰变药水在 Java 没有原版药水 ID，
        // 直接写入凋零 II，喷溅距离与滞留云的时长折算交给原版实现。
        const index = f.data - Number(arrow);
        if (index === 36 && !arrow) {
          add("set_components", {
            components: {
              "minecraft:potion_contents": {
                custom_effects: [{ id: "minecraft:wither", amplifier: 1, duration: 800 }],
              },
            },
          });
          add("set_name", {
            name: { translate: "item.dec.decay_" + entry.name.slice(10) },
            target: "item_name",
          });
          break;
        }
        const effect = potions[index];
        if (!effect || effect === "-") {
          unsupported.add("药水数据值 " + f.data);
          break;
        }
        if (arrow) name = "minecraft:tipped_arrow";
        add("set_potion", { id: "minecraft:" + effect });
        break;
      }
      case "set_damage":
        add(key, { damage: number(f.damage) });
        break;
      case "enchant_with_levels":
        add(key, { levels: number(f.levels), options });
        break;
      case "enchant_randomly":
        add(key, { options });
        break;
      case "enchant_random_gear":
        // Java 缺少基岩按地区难度选择装备附魔等级的函数。
        // 保留原触发概率，再由原版选择适合该物品的附魔。
        add("enchant_randomly", {
          options,
          conditions: [{ condition: "minecraft:random_chance", chance: f.chance }],
        });
        unsupported.add("装备随机附魔等级按 Java 近似");
        break;
      case "specific_enchants":
        add("set_enchantments", {
          enchantments: Object.fromEntries(
            f.enchants.map(({ id, level }) => [
              "minecraft:" + id,
              Array.isArray(level) ? number({ min: level[0], max: level[1] }) : level,
            ]),
          ),
        });
        break;
      case "looting_enchant":
        add("enchanted_count_increase", {
          enchantment: "minecraft:looting",
          count: number(f.count),
          limit: f.limit,
        });
        break;
      case "set_lore":
        add(key, { mode: "replace_all", lore: f.lore.map((text) => ({ text })) });
        break;
      case "furnace_smelt":
        if (f.conditions?.length !== 1 || !f.conditions[0].properties?.on_fire)
          throw Error("未知熔炼条件");
        add(key, {
          conditions: [
            {
              condition: "minecraft:entity_properties",
              entity: "this",
              predicate: { flags: { is_on_fire: true } },
            },
          ],
        });
        break;
      case "exploration_map":
        if (f.destination !== "buriedtreasure") throw Error("未知地图 " + f.destination);
        name = "minecraft:map";
        add(key, {
          destination: "minecraft:on_treasure_maps",
          decoration: "minecraft:red_x",
          skip_existing_chunks: false,
          zoom: 1,
        });
        add("set_name", { name: { translate: "filled_map.buried_treasure" }, target: "item_name" });
        break;
      default:
        unsupported.add(key);
    }
  }
  return functions.length ? { functions, name } : {};
}

function extraConditions(source, unsupported) {
  const conditions = [];
  for (const c of source.conditions ?? []) {
    if (c.condition === "random_chance_with_looting") {
      const increment = c.looting_multiplier;
      conditions.push({
        condition: "minecraft:random_chance_with_enchanted_bonus",
        enchantment: "minecraft:looting",
        unenchanted_chance: c.chance,
        enchanted_chance: {
          type: "minecraft:linear",
          base: c.chance + increment,
          per_level_above_first: increment,
        },
      });
    } else if (c.condition === "killed_by_entity") {
      conditions.push({
        condition: "minecraft:entity_properties",
        entity: "attacker",
        predicate: { type: c.entity_type },
      });
    } else if (c.condition === "killed_by_player_or_pets") {
      // Java 的击杀归属会将驯服狼的击杀计入主人。
      conditions.push({ condition: "minecraft:killed_by_player" });
    } else if (c.condition !== "killed_by_player") unsupported.add(c.condition);
  }
  return conditions.length ? { conditions } : {};
}

export function javaLootExtras(doc, unsupported, tableId, itemID) {
  const changes = [];
  let nestedIndex = 0;
  const nestedTables = [];
  function nested(pool) {
    const name = "dec:nested/" + tableId + "_" + nestedIndex++;
    const conditions = [];
    for (const c of pool.conditions ?? []) {
      if (c.condition !== "random_difficulty_chance")
        throw Error("未知嵌套掉落条件 " + c.condition);
      // Java 没有按游戏难度分支的原生掉落条件。默认概率大于 1 时按必定执行处理。
      conditions.push({
        condition: "minecraft:random_chance",
        chance: Math.min(1, Math.max(0, c.default_chance)),
      });
      unsupported.add("嵌套掉落难度条件使用默认概率");
    }
    const entries = pool.entries
      .filter((e) => e.weight !== 0)
      .map((e) => {
        if (e.type !== "item") throw Error("未知嵌套掉落类型 " + e.type);
        const data = e.functions?.find((f) => f.function === "set_data")?.data;
        const value = { type: "minecraft:item", name: itemID(e.name, data), weight: e.weight ?? 1 };
        const count = e.functions?.find((f) => f.function === "set_count");
        const extra = extraFunctions(e, unsupported);
        if (extra.name) value.name = extra.name;
        const functions = [
          ...(count ? [{ function: "minecraft:set_count", count: number(count.count) }] : []),
          ...(extra.functions ?? []),
        ];
        if (functions.length) value.functions = functions;
        return group(value, e.pools ?? []);
      });
    nestedTables.push({
      name,
      data: {
        type: "minecraft:generic",
        pools: [{ rolls: number(pool.rolls ?? 1), conditions, entries }],
      },
    });
    return name;
  }
  function group(value, pools) {
    if (!pools.length) return value;
    const { weight, conditions, ...item } = value;
    return {
      type: "minecraft:group",
      weight: weight ?? 1,
      ...(conditions ? { conditions } : {}),
      children: [item, ...pools.map((p) => ({ type: "minecraft:loot_table", value: nested(p) }))],
    };
  }
  let index = 0;
  for (const pool of doc.pools ?? []) {
    const entries = pool.entries.filter((e) => e.weight !== 0);
    if (!entries.length) continue;
    const conditions = extraConditions(pool, unsupported);
    if (conditions.conditions) changes.push({ pool: index, ...conditions });
    entries.forEach((e, entry) => {
      const extra = { ...extraConditions(e, unsupported), ...extraFunctions(e, unsupported) };
      const pools = (e.pools ?? []).map(nested);
      if (extra.functions || extra.conditions || pools.length)
        changes.push({ pool: index, entry, ...extra, ...(pools.length ? { nested: pools } : {}) });
    });
    if (pool.tiers) {
      if (entries.some((e) => e.conditions?.length || e.functions?.length || e.pools?.length))
        throw Error("需处理等级池内的特殊条目");
      changes.push({ pool: index, tierWeights: tierWeights(pool.tiers, entries.length) });
    }
    index++;
  }
  return { changes, nestedTables };
}

export function writeJavaLoot(files, extras, declarations, vanillaDrops, nestedTables) {
  const prefix = "data/dec/loot_table/";
  for (const { name, data } of nestedTables)
    files[prefix + name.slice("dec:".length) + ".json"] = JSON.stringify(data);
  // 基岩包直接引用原版实体表时，Java 同样交给已注册的原版掉落表处理。
  for (const [id, value] of Object.entries(vanillaDrops)) {
    files[prefix + "entities/" + id + ".json"] = JSON.stringify({
      type: "minecraft:entity",
      pools: [{ rolls: 1, entries: [{ type: "minecraft:loot_table", value }] }],
    });
  }
  function apply(path, id) {
    if (!extras[id]) return;
    const data = JSON.parse(files[path]);
    for (const op of extras[id]) {
      const pool = data.pools[op.pool];
      if (op.tierWeights) {
        if (op.tierWeights.length !== pool.entries.length + 1) throw Error("装备等级池长度不符");
        pool.entries = pool.entries.flatMap((entry, index) =>
          op.tierWeights[index] ? [{ ...entry, weight: op.tierWeights[index] }] : [],
        );
        const empty = op.tierWeights.at(-1);
        if (empty) pool.entries.push({ type: "minecraft:empty", weight: empty });
        continue;
      }
      const target = op.entry === undefined ? pool : pool.entries[op.entry];
      if (op.name) target.name = op.name;
      if (op.functions) target.functions = [...(target.functions ?? []), ...op.functions];
      if (op.conditions) {
        // 抢夺概率替换基础概率，避免一次掉落做两次独立随机判定。
        const bonus = op.conditions.some(
          (c) => c.condition === "minecraft:random_chance_with_enchanted_bonus",
        );
        target.conditions = [
          ...(target.conditions ?? []).filter(
            (c) => !bonus || c.condition !== "minecraft:random_chance",
          ),
          ...op.conditions,
        ];
      }
      if (op.nested) {
        const { weight, conditions, ...item } = target;
        pool.entries[op.entry] = {
          type: "minecraft:group",
          weight: weight ?? 1,
          conditions,
          children: [item, ...op.nested.map((value) => ({ type: "minecraft:loot_table", value }))],
        };
      }
    }
    files[path] = JSON.stringify(data);
  }
  for (const id of Object.keys(extras)) apply(prefix + "rimeweave/" + id + ".json", id);
  // 框架把实体和方块的表内联到另一份文件，两份都要修改。
  for (const kind of ["entities", "blocks"])
    for (const entry of declarations[kind])
      if (entry.loot) apply(prefix + kind + "/" + entry.id + ".json", entry.loot.id);
}
