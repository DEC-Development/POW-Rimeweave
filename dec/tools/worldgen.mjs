import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { bp, root, definitions, write } from "./source.mjs";
import { biomeTag } from "./biomes.mjs";

const id = (x) => x.description.identifier.slice(4);
const data = (dir) =>
  definitions(bp, dir).map(
    ({ doc }) => Object.entries(doc).find(([key]) => key.startsWith("minecraft:"))[1],
  );
const uniform = (a, b) => ({
  type: "minecraft:uniform",
  min_inclusive: { absolute: Math.min(a, b) },
  max_inclusive: { absolute: Math.max(a, b) },
});
const name = (block) =>
  ({
    "minecraft:grass": "minecraft:grass_block",
    "minecraft:snow": "minecraft:snow_block",
    "minecraft:snow_layer": "minecraft:snow",
  })[block] ?? block;
const matching = (blocks, dy) => ({
  type: "minecraft:matching_blocks",
  offset: [0, dy, 0],
  blocks: blocks.flatMap((b) => (b === "minecraft:air" ? [b, "minecraft:cave_air"] : [name(b)])),
});

// count 放在坐标采样之前，先按整块概率决定是否尝试，再展开次数。保留 0.2% 和半次等小数。
function attempts(d) {
  const n = Math.max(1, d.iterations);
  const chance = Math.round((d.scatter_chance ?? 100) * Math.min(1, d.iterations) * 100);
  if (chance === 10000) return [{ type: "minecraft:count", count: n }];
  return [
    {
      type: "minecraft:count",
      count: {
        type: "minecraft:weighted_list",
        distribution: [
          { data: n, weight: chance },
          { data: 0, weight: 10000 - chance },
        ],
      },
    },
  ];
}
function placement(d) {
  const result = attempts(d);
  if (d.x || d.z) result.push({ type: "minecraft:in_square" });
  if (typeof d.y?.extent?.[0] === "number")
    result.push({ type: "minecraft:height_range", height: uniform(...d.y.extent) });
  else if (d.y !== 0) result.push({ type: "minecraft:heightmap", heightmap: "WORLD_SURFACE_WG" });
  return result;
}
function feature(f) {
  if (f.replace_rules)
    return {
      type: "minecraft:ore",
      config: {
        size: f.count,
        discard_chance_on_air_exposure: 0,
        targets: f.replace_rules.flatMap((r) =>
          r.may_replace.map((block) => ({
            target: { predicate_type: "minecraft:block_match", block: name(block) },
            state: { Name: name(r.places_block) },
          })),
        ),
      },
    };
  return {
    type: "minecraft:simple_block",
    config: {
      to_place: { type: "minecraft:simple_state_provider", state: { Name: name(f.places_block) } },
    },
  };
}
function jigsaw(s) {
  const height = s.start_height;
  // 四座无高度图投影的下界建筑用负偏移表示距顶部的距离，按下界可生成高度换算。
  const offset = s.heightmap_projection ? 0 : 128;
  const start =
    height.type === "constant"
      ? { absolute: height.value.absolute + offset }
      : uniform(height.min.absolute + offset, height.max.absolute + offset);
  const terrain = s.terrain_adaptation ?? "none";
  return {
    type: "minecraft:jigsaw",
    biomes: "#" + biomeTag("structure_" + id(s), s.biome_filters),
    step: s.step,
    start_pool: s.start_pool,
    start_height: start,
    size: s.max_depth,
    project_start_to_heightmap: s.heightmap_projection?.toUpperCase(),
    terrain_adaptation: terrain,
    max_distance_from_center: Math.min(
      terrain === "none" ? 128 : 116,
      s.max_distance_from_center ?? 128,
    ),
    use_expansion_hack: false,
    spawn_overrides: {},
  };
}

// 旧版网易没有拼图池，只放置首节，保留起始模板权重、群系和每区块平均频率。
function legacyStart(s, pool, set) {
  const docs = {};
  const key = "start_" + id(s);
  const add = (dir, k, type, props) => {
    docs[dir + "/" + k + ".json"] = {
      format_version: "1.13.0",
      ["minecraft:" + type]: { description: { identifier: "dec:" + k }, ...props },
    };
  };
  const features = pool.elements.map(({ element, weight }, i) => {
    const part = key + "_" + i;
    add("features", part, "structure_template_feature", {
      structure_name: "mystructure:" + element.location,
      adjustment_radius: 0,
      facing_direction: "random",
      constraints: {},
    });
    return ["dec:" + part, weight];
  });
  add("features", key, "weighted_random_feature", { features });
  const h = s.start_height;
  const height = (n) =>
    s.heightmap_projection
      ? "query.heightmap(variable.worldx, variable.worldz) + (" + n + ")"
      : 128 + n;
  const y =
    h.type === "constant"
      ? height(h.value.absolute)
      : { distribution: "uniform", extent: [height(h.min.absolute), height(h.max.absolute)] };
  docs["feature_rules/" + key + ".json"] = {
    format_version: "1.13.0",
    "minecraft:feature_rules": {
      description: { identifier: "dec:" + key + "_rule", places_feature: "dec:" + key },
      conditions: { placement_pass: "surface_pass", "minecraft:biome_filter": s.biome_filters },
      distribution: {
        iterations: 1,
        scatter_chance: 100 / set.placement.spacing ** 2,
        x: 0,
        y,
        z: 0,
      },
    },
  };
  return docs;
}
export function worldgen(tables) {
  const report = JSON.parse(
    execFileSync(
      "python",
      [join(root, "tools/structures.py"), join(bp, "structures"), join(root, "worldgen/structure")],
      { input: JSON.stringify(Object.fromEntries(tables.ids)), encoding: "utf8" },
    ),
  );
  if (Object.keys(report.missing_loot).length) throw Error(JSON.stringify(report.missing_loot));
  const resources = {},
    features = [],
    legacy = {};
  function add(dir, key, doc) {
    const path = "worldgen/" + dir + "/" + key + ".json";
    if (resources[path]) throw Error("重复生成 " + path);
    resources[path] = doc;
  }
  for (const p of data("worldgen/processors"))
    add("processor_list", id(p), {
      processors: p.processors.map((v) => ({
        ...v,
        rules: v.rules.map((r) => ({
          ...r,
          location_predicate: { predicate_type: "minecraft:always_true" },
          output_state: { Name: r.output_state.name },
        })),
      })),
    });
  const pools = data("worldgen/template_pools"),
    sets = data("worldgen/structure_sets");
  for (const p of pools)
    add("template_pool", id(p), {
      fallback: p.fallback ?? "minecraft:empty",
      elements: p.elements.map(({ element, weight }) => ({
        weight,
        element: { ...element, location: "dec:" + element.location },
      })),
    });
  for (const s of data("worldgen/structures")) {
    add("structure", id(s), jigsaw(s));
    Object.assign(
      legacy,
      legacyStart(
        s,
        pools.find((p) => p.description.identifier === s.start_pool),
        sets.find((v) => v.structures.some((t) => t.structure === s.description.identifier)),
      ),
    );
  }
  for (const s of sets)
    add("structure_set", id(s), { placement: s.placement, structures: s.structures });
  const catalog = new Map(data("features").map((f) => [f.description.identifier, f]));
  let salt = 921347;
  for (const r of data("feature_rules")) {
    const key = id(r),
      d = r.distribution;
    let f = catalog.get(r.description.places_feature);
    if (f.structure_name || f.features) {
      // 单体建筑以零深度拼图加载，随机扩散间隔 1 时 frequency 就是每区块的概率。
      const pool = "feature_" + key;
      const elements = (f.features ?? [[f.description.identifier, 1]]).map(([ref, weight]) => ({
        weight,
        element: {
          element_type: "minecraft:single_pool_element",
          location: "dec:" + catalog.get(ref).structure_name.split(":")[1],
          projection: "rigid",
          processors: "minecraft:empty",
        },
      }));
      add("template_pool", pool, { fallback: "minecraft:empty", elements });
      const range =
        typeof d.y === "string"
          ? d.y
              .match(/Math\.random\((-?\d+),\s*(-?\d+)\)/)
              ?.slice(1)
              .map(Number)
          : d.y.extent;
      add("structure", pool, {
        type: "minecraft:jigsaw",
        biomes: "#" + biomeTag("structure_" + key, r.conditions["minecraft:biome_filter"]),
        step: range ? "underground_structures" : "surface_structures",
        start_pool: "dec:" + pool,
        start_height: range ? uniform(...range) : { absolute: 1 },
        project_start_to_heightmap: range ? undefined : "WORLD_SURFACE",
        size: 0,
        max_distance_from_center: 116,
        use_expansion_hack: false,
        spawn_overrides: {},
      });
      add("structure_set", pool, {
        structures: [{ structure: "dec:" + pool, weight: 1 }],
        placement: {
          type: "minecraft:random_spread",
          spacing: 1,
          separation: 0,
          salt: salt++,
          frequency: d.scatter_chance / 100,
        },
      });
      continue;
    }
    const modifiers = placement(d);
    if (f.places_feature) {
      modifiers.push(...placement(f));
      f = catalog.get(f.places_feature);
    }
    if (!f.replace_rules) {
      const floor = f.may_attach_to?.bottom ?? f.can_place_on;
      const predicates = [matching(f.may_replace ?? ["minecraft:air"], 0)];
      if (floor) predicates.push(matching(floor, -1));
      const predicate = { type: "minecraft:all_of", predicates };
      // Java 1.21.1 的单次垂直搜索最多 32 格。只沿空气向下寻找可附着表面。
      if (f.can_place_on_floor && f.search_range)
        modifiers.push({
          type: "minecraft:environment_scan",
          direction_of_search: "down",
          target_condition: predicate,
          allowed_search_condition: matching(["minecraft:air"], 0),
          max_steps: Math.min(f.search_range, 32),
        });
      modifiers.push({ type: "minecraft:block_predicate_filter", predicate });
    }
    modifiers.push({ type: "minecraft:biome" });
    add("configured_feature", key, feature(f));
    add("placed_feature", key, { feature: "dec:" + key, placement: modifiers });
    features.push({
      tag: biomeTag("feature_" + key, r.conditions["minecraft:biome_filter"]),
      id: "dec:" + key,
      block: f.places_block ?? f.replace_rules[0].places_block,
      step: f.replace_rules ? "underground_ores" : "vegetal_decoration",
    });
  }
  for (const [path, doc] of Object.entries(resources)) {
    if (path.startsWith("worldgen/template_pool/"))
      for (const { element } of doc.elements) {
        if (!report.templates[element.location.slice(4)])
          throw Error(path + " " + element.location);
      }
    write(path, JSON.stringify(doc, null, 2) + "\n");
  }
  report.resources = Object.keys(resources);
  report.features = features;
  write("worldgen-report.json", JSON.stringify(report, null, 2) + "\n");
  write("worldgen/netease.json", JSON.stringify(legacy, null, 2) + "\n");
  return {
    templates: Object.keys(report.templates).length,
    worldgen: report.resources.length,
    features: features.length,
  };
}
