import { javaLootExtras } from "./java-loot.mjs";
import { bp, definitions, write } from "./source.mjs";
import { header, declare, registered, note, short, emit } from "./catalog.mjs";

// 旧基岩版用 data 区分同种方块的不同变体。Java 1.21.1 使用独立 ID。
const colors =
  "white orange magenta light_blue yellow lime pink gray light_gray cyan purple blue brown green red black".split(
    " ",
  );
const variants = {
  stained_glass: colors.map((color) => color + "_stained_glass").join(" "),
  stained_glass_pane: colors.map((color) => color + "_stained_glass_pane").join(" "),
  sapling:
    "oak_sapling spruce_sapling birch_sapling jungle_sapling acacia_sapling dark_oak_sapling",
  log2: "acacia_log dark_oak_log",
  leaves2: "acacia_leaves dark_oak_leaves",
  dye: "ink_sac red_dye green_dye cocoa_beans lapis_lazuli purple_dye cyan_dye light_gray_dye gray_dye pink_dye lime_dye yellow_dye light_blue_dye magenta_dye orange_dye bone_meal black_dye brown_dye blue_dye white_dye",
  red_flower:
    "poppy blue_orchid allium azure_bluet red_tulip orange_tulip white_tulip pink_tulip oxeye_daisy cornflower lily_of_the_valley",
  double_plant: "sunflower lilac tall_grass large_fern rose_bush peony",
  bucket:
    "bucket milk_bucket water_bucket cod_bucket salmon_bucket tropical_fish_bucket pufferfish_bucket - - - lava_bucket",
  skull:
    "skeleton_skull wither_skeleton_skull zombie_head player_head creeper_head dragon_head piglin_head",
  wool: "white_wool orange_wool magenta_wool light_blue_wool yellow_wool lime_wool pink_wool gray_wool light_gray_wool cyan_wool purple_wool blue_wool brown_wool green_wool red_wool black_wool",
  log: "oak_log spruce_log birch_log jungle_log",
  leaves: "oak_leaves spruce_leaves birch_leaves jungle_leaves",
  planks: "oak_planks spruce_planks birch_planks jungle_planks acacia_planks dark_oak_planks",
  stone: "stone granite polished_granite diorite polished_diorite andesite polished_andesite",
  coal: "coal charcoal",
  dirt: "dirt coarse_dirt",
  sand: "sand red_sand",
};
const aliases = {
  azalea_leaves_flowered: "flowering_azalea_leaves",
  banner_pattern: "piglin_banner_pattern",
  chorus_fruit_popped: "popped_chorus_fruit",
  clownfish: "tropical_fish",
  deadbush: "dead_bush",
  dirt_with_roots: "rooted_dirt",
  fireball: "fire_charge",
  gold_sword: "golden_sword",
  golden_rail: "powered_rail",
  quartz_ore: "nether_quartz_ore",
  slime: "slime_block",
  waterlily: "lily_pad",
  web: "cobweb",
  slime_ball: "slime_ball",
  magma: "magma_block",
  netherstar: "nether_star",
  turtle_shell_piece: "turtle_scute",
  appleEnchanted: "enchanted_golden_apple",
  horsearmordiamond: "diamond_horse_armor",
  horsearmorgold: "golden_horse_armor",
  horsearmoriron: "iron_horse_armor",
  totem: "totem_of_undying",
  end_bricks: "end_stone_bricks",
  stonebrick: "stone_bricks",
  brick_block: "bricks",
  tallgrass: "short_grass",
  yellow_flower: "dandelion",
  melon: "melon_slice",
  fish: "cod",
  reeds: "sugar_cane",
  boat: "oak_boat",
  speckled_melon: "glistering_melon_slice",
  beef: "beef",
  carrotonastick: "carrot_on_a_stick",
  wooden_door: "oak_door",
  fireworks: "firework_rocket",
  record_13: "music_disc_13",
  record_cat: "music_disc_cat",
  cooked_fish: "cooked_cod",
  sign: "oak_sign",
  map: "filled_map",
  empty_map: "map",
  leather_helmet: "leather_helmet",
  chainmail_chestplate: "chainmail_chestplate",
  muttonRaw: "mutton",
  muttonCooked: "cooked_mutton",
  spawn_egg: "pig_spawn_egg",
  golden_apple: "golden_apple",
};
export function itemID(raw, data) {
  // 旧掉落表把文件后缀写进了方块 ID。
  if (raw === "dec:scale_block.json") return "dec:scale_block";
  if (raw.startsWith("dec:")) {
    if (!registered.has(raw)) throw Error("未注册 " + raw);
    return raw;
  }
  // 部分旧版熔炉配方直接将 data 附在带命名空间的物品名后面。
  const legacy = raw.match(/^minecraft:([a-z_0-9]+):(\d+)$/);
  if (legacy) return itemID("minecraft:" + legacy[1], Number(legacy[2]));
  const name = short(raw).replace(/^record_/, "music_disc_");
  const values = variants[name]?.split(" ");
  const id = values?.[data ?? 0] ?? values?.[0] ?? aliases[name] ?? name;
  if (!/^[a-z0-9_]+$/.test(id)) throw Error("需映射原版 ID " + raw);
  return "minecraft:" + id;
}
function ingredient(value) {
  if (typeof value === "string") value = { item: value };
  if (value.tag) return { tag: value.tag };
  const key = short(value.item);
  if (
    (value.data === -1 || value.data === 32767) &&
    ["log", "planks", "wool", "leaves"].includes(key)
  )
    return { tag: "minecraft:" + (key === "log" ? "logs" : key) };
  return itemID(value.item, value.data);
}
const safe = (name) => name.toLowerCase().replace(/[^a-z0-9_]/g, "_");
export function recipes() {
  let out = header + 'import { defineRecipe } from "@dec-development/rimeweave/recipe";\n';
  const used = new Set();
  for (const x of definitions(bp, "recipes")) {
    const [type, r] = Object.entries(x.doc).find(([key]) => key.startsWith("minecraft:recipe_"));
    try {
      if (type.endsWith("_brewing_container")) continue; // 由原生酿造台单独注册。
      const output = [r.result ?? r.output].flat()[0];
      const result =
        typeof output === "string"
          ? { item: itemID(output) }
          : { item: itemID(output.item, output.data), count: output.count ?? 1 };
      for (const tag of r.tags) {
        const base = "r_" + safe(x.path.slice(8, -5)).slice(0, 46);
        const id = r.tags.length === 1 ? base : base + "_" + tag;
        if (used.has(id)) throw Error("重复配方 " + id);
        let recipe;
        if (type.endsWith("_shaped")) {
          const chars = new Set(r.pattern.join("").replaceAll(" ", ""));
          const key = Object.fromEntries([...chars].map((k) => [k, ingredient(r.key[k])]));
          const width = Math.max(...r.pattern.map((row) => row.trimEnd().length));
          recipe = {
            kind: "shaped",
            pattern: r.pattern.map((row) => row.padEnd(width).slice(0, width)),
            key,
          };
        } else if (type.endsWith("_shapeless")) {
          const ingredients = r.ingredients.flatMap((i) => Array(i.count ?? 1).fill(ingredient(i)));
          recipe =
            tag === "stonecutter"
              ? { kind: "stonecutting", ingredient: ingredients[0] }
              : { kind: "shapeless", ingredients };
        } else {
          const kind = {
            furnace: "smelting",
            blast_furnace: "blasting",
            smoker: "smoking",
            campfire: "campfire",
          }[tag];
          if (!kind) throw Error("未知工作台 " + tag);
          recipe = { kind, ingredient: ingredient(r.input) };
        }
        used.add(id);
        out += declare("defineRecipe", x, { id, ...recipe, result });
      }
    } catch (error) {
      note(x.path, error.message);
    }
  }
  write("src/generated/recipes.mts", out);
  return used.size;
}

const range = (v) => (typeof v === "object" ? [v.min, v.max] : v);
const pathKey = (path) => path.replace(/^loot_tables\//, "").replace(/\.json$/, "");
export function loot() {
  const nestedTables = [];
  const extras = {},
    vanillaDrops = {};
  const tables = definitions(bp, "loot_tables");
  const ids = new Map(),
    used = new Set();
  for (const { path } of tables) {
    const key = pathKey(path);
    let id = "l_" + safe(key).slice(0, 57);
    if (used.has(id)) id += "_" + used.size;
    ids.set(key, id);
    used.add(id);
  }
  let out = header + 'import { defineLootTable } from "@dec-development/rimeweave/loot";\n';
  for (const { path, doc } of tables) {
    const key = pathKey(path),
      id = ids.get(key),
      other = new Set();
    const context = JSON.stringify(doc).includes('"killed_by_player"') ? "entity" : undefined;
    function conditions(source) {
      const result = {};
      for (const c of source.conditions ?? []) {
        if (c.condition === "killed_by_player" && context) result.killedByPlayer = true;
        else if (c.condition === "random_chance_with_looting") {
          result.chance = c.chance;
        }
      }
      return result;
    }
    const pools = (doc.pools ?? [])
      .map((p) => {
        const entries = p.entries
          .map((e) => {
            const entry = { ...conditions(e), weight: e.weight };
            try {
              if (e.type === "loot_table") {
                const table = ids.get(pathKey(e.name));
                if (!table) throw Error("不存在的子表 " + e.name);
                return { ...entry, table };
              }
              if (e.type === "item") {
                let count, data, damageFraction, enchantLevels;
                for (const f of e.functions ?? []) {
                  const name = short(f.function);
                  if (name === "set_count") count = range(f.count);
                  else if (name === "set_data") data = f.data;
                  else if (name === "set_damage") damageFraction = range(f.damage);
                  else if (name === "enchant_with_levels")
                    enchantLevels = { levels: range(f.levels), treasure: f.treasure ?? false };
                }
                return { ...entry, item: itemID(e.name, data), count, damageFraction, enchantLevels };
              }
            } catch (error) {
              other.add(error.message);
            }
            // 保留空选项的权重，否则其他奖励的实际概率会升高。
            return { ...entry, empty: true };
          })
          .filter((e) => e.weight !== 0);
        return { rolls: range(p.rolls), ...conditions(p), entries };
      })
      .filter((p) => p.entries.length);
    const { changes, nestedTables: subtables } = javaLootExtras(doc, other, id, itemID);
    nestedTables.push(...subtables);
    if (changes.length) extras[id] = changes;
    if (other.size) note(path, "原生掉落扩展 " + [...other].join(", "));

    out +=
      "\n// " +
      path +
      "\nexport const " +
      id +
      " = defineLootTable(" +
      emit({ id, context, pools }) +
      ");\n";
  }
  write("src/generated/loot.mts", out);
  return {
    ids,
    extras,
    nestedTables,
    vanillaDrops,

    ref(path, entity) {
      if (!path) return {};
      const key = pathKey(path);
      const id =
        ids.get(key) ??
        ids.get(
          {
            "entities/empty": "empty",
            "entities/skeleton_assassin_iron_dart": "entities/skeleton_assassin_iron_dart_",
            rumorer: "entities/rumorer",
          }[key],
        );
      if (!id) {
        if (entity && /^entities\/(enderman|evocation_illager|creeper|skeleton)$/.test(key)) {
          vanillaDrops[entity] = "minecraft:" + key.replace("evocation_illager", "evoker");
          return {};
        }
        note(path, "找不到掉落表");
        return {};
      }
      return { loot: "loot." + id };
    },
  };
}
