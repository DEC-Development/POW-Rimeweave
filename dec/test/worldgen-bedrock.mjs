import { surfaceFeatures, houttuyniaScatter } from "../src/worldgen/overworld.mts";
import { oreFeatures } from "../src/worldgen/ores.mts";
import { structureFeatures, structureChoices, structureRules } from "../src/worldgen/structures.mts";
import { cavePlants } from "../src/worldgen/cave-plants.mts";
import { structureProcessors } from "../src/worldgen/processors.mts";
import { structureSets } from "../src/worldgen/structure-sets.mts";
import { templatePools } from "../src/worldgen/template-pools.mts";
import { structureStarts } from "../src/worldgen/structure-starts.mts";

const tag = (value, operator = "==") => ({ test: "has_biome_tag", operator, value });
/** 从项目地物声明生成基岩原生地物和分布规则。 */
export function addBedrockSurfaceFeatures(output, prefix) {
  const ids = new Set();
  for (const feature of surfaceFeatures) {
    const { id, block, biome, attempts, chance, replace, ground } = feature;
    if (!/^[a-z][a-z0-9_]*$/.test(id) || ids.has(id) || !Number.isInteger(attempts) || attempts < 1 ||
        !Number.isFinite(chance) || chance < 0 || chance > 100 || !replace.length || !ground.length)
      throw Error("无效的主世界地物：" + id);
    ids.add(id);
    const idFeature = id + "_feature";
    const featureDoc = { format_version: "1.13.0", "minecraft:single_block_feature": {
      description: { identifier: "dec:" + idFeature }, places_block: block,
      enforce_survivability_rules: feature.enforceSurvival ?? true, enforce_placement_rules: true,
      may_replace: replace, may_attach_to: { bottom: ground },
    } };
    const height = "query.heightmap(variable.worldx, variable.worldz)";
    const ruleDoc = { format_version: "1.13.0", "minecraft:feature_rules": {
      description: { identifier: "dec:" + idFeature + "_rule", places_feature: feature.placedFeature ?? "dec:" + idFeature },
      conditions: { placement_pass: "surface_pass", "minecraft:biome_filter": [
        ...(biome ? [tag(biome)] : []), ...(feature.excludeBiomes ?? []).map(value => tag(value, "!=")),
        ...(feature.avoidWater === false ? [] : [{ any_of: [tag("river", "!="), tag("lakes", "!=")] }]),
      ] },
      distribution: { iterations: attempts, scatter_chance: chance, x: 0,
        y: feature.atOriginHeight ? 0 : { distribution: "uniform", extent: [height, height + " + 1"] }, z: 0 },
    } };
    output[prefix + "features/" + idFeature + ".json"] = JSON.stringify(featureDoc, null, 2);
    output[prefix + "feature_rules/" + idFeature + "_rule.json"] = JSON.stringify(ruleDoc, null, 2);
  }
  const scatter = houttuyniaScatter;
  const height = "query.heightmap(variable.worldx, variable.worldz)";
  const horizontal = { distribution: "uniform", extent: scatter.horizontalRange };
  output[prefix + "features/" + scatter.id + ".json"] = JSON.stringify({
    format_version: "1.13.0", "minecraft:scatter_feature": {
      description: { identifier: "dec:" + scatter.id }, places_feature: scatter.target,
      iterations: scatter.attempts, scatter_chance: scatter.chance,
      x: horizontal, y: { distribution: "uniform", extent: [height, height + " + 1"] }, z: horizontal,
    },
  }, null, 2);
}

export const surfaceFeatureIds = new Set(surfaceFeatures.map(feature => feature.id));

/** 生成原版矿脉与其独立的高度、群系和次数规则。 */
export function addBedrockOres(output, prefix) {
  for (const ore of oreFeatures) {
    if (!/^[a-z][a-z0-9_]*$/.test(ore.id) || !Number.isInteger(ore.size) || ore.size < 1 ||
        !Number.isFinite(ore.attempts) || ore.attempts <= 0 || ore.height[0] > ore.height[1] || !ore.replaces.length)
      throw Error("无效的矿脉生成声明：" + ore.id);
    const id = ore.id + "_feature";
    const ruleId = id + "_" + (ore.ruleSuffix ?? "rule");
    const biomes = ore.biome === "overworld" ? ["overworld", "overworld_generation"] : [ore.biome];
    const filter = { any_of: biomes.map(value => tag(value)) };
    const uniform = extent => ({ distribution: "uniform", extent });
    output[prefix + "features/" + id + ".json"] = JSON.stringify({
      format_version: ore.featureVersion ?? "1.16.0", "minecraft:ore_feature": {
        description: { identifier: "dec:" + id }, count: ore.size,
        replace_rules: [{ places_block: ore.block, may_replace: ore.replaces }],
      },
    }, null, 2);
    output[prefix + "feature_rules/" + ruleId + ".json"] = JSON.stringify({
      format_version: ore.ruleVersion ?? "1.16.0", "minecraft:feature_rules": {
        description: { identifier: "dec:" + ruleId, places_feature: "dec:" + id },
        conditions: { placement_pass: "underground_pass", "minecraft:biome_filter":
          ["overworld", "soulsand_valley"].includes(ore.biome) ? [filter] : filter },
        distribution: { iterations: ore.attempts, coordinate_eval_order: "zyx", x: uniform([0, 16]),
          y: uniform(ore.height), z: uniform([0, 16]) },
      },
    }, null, 2);
  }
}

export const oreFeatureIds = new Set(oreFeatures.map(feature => feature.id));

/** 输出结构片段及等权结构池；模板本身由 structures.mjs 校验并写入。 */
export function addBedrockStructureFeatures(output, prefix) {
  for (const feature of structureFeatures) {
    if (!/^[a-z][a-z0-9_]*$/.test(feature.template) || !Number.isInteger(feature.radius) || feature.radius < 0)
      throw Error("无效的结构地物：" + feature.template);
    const id = feature.template + "_mcstructure";
    output[prefix + "features/" + id + ".json"] = JSON.stringify({
      format_version: "1.13.0", "minecraft:structure_template_feature": {
        description: { identifier: "dec:" + id }, structure_name: "mystructure:" + feature.template,
        adjustment_radius: feature.radius, facing_direction: "random",
        constraints: feature.grounded ? { grounded: {} } : {},
      },
    }, null, 2);
  }
  for (const choice of structureChoices)
    output[prefix + "features/" + choice.id + ".json"] = JSON.stringify({
      format_version: "1.13.0", "minecraft:weighted_random_feature": {
        description: { identifier: "dec:" + choice.id },
        features: choice.features.map(name => ["dec:" + name + "_mcstructure", 1]),
      },
    }, null, 2);
  for (const rule of structureRules) {
    const isNether = rule.kind === "nether", isBeach = rule.kind === "beach";
    const allOf = [
      ...(rule.biome === "jungle" ? [tag("jungle")] : []),
      ...["lakes", "ocean", "river"].map(value => tag(value, "!=")),
      { any_of: (isBeach ? ["beach"] : ["overworld", "overworld_generation"]).map(value => tag(value)) },
    ];
    const biomeFilter = isNether ? [tag(rule.biome)] : [{ all_of: allOf }];
    const horizontal = isBeach ? 0 : { distribution: "uniform", extent: [0, 16] };
    const y = isBeach ? "query.heightmap(variable.worldx, variable.worldz) + 1"
      : isNether ? { distribution: "uniform", extent: rule.height }
      : `variable.random = (Math.random(${rule.height[0]}, ${rule.height[1]})); return variable.random > (query.above_top_solid(variable.worldx, variable.worldz) - ${rule.ceilingOffset}) ? -999 : variable.random;`;
    output[prefix + "feature_rules/" + rule.id + "_feature_rule.json"] = JSON.stringify({
      format_version: "1.13.0", "minecraft:feature_rules": {
        description: { identifier: "dec:" + rule.id + "_feature_rule", places_feature: "dec:" + rule.target },
        conditions: { placement_pass: "surface_pass", "minecraft:biome_filter": biomeFilter },
        distribution: { iterations: 1, scatter_chance: rule.chance, x: horizontal, y, z: horizontal },
      },
    }, null, 2);
  }
}

export const structureFeaturePaths = new Set([
  ...structureFeatures.map(feature => "features/" + feature.template + "_mcstructure.json"),
  ...structureChoices.map(choice => "features/" + choice.id + ".json"),
  ...structureRules.map(rule => "feature_rules/" + rule.id + "_feature_rule.json"),
]);

export function addBedrockCavePlants(output, prefix) {
  for (const plant of cavePlants) {
    const lush = plant.biome === "lush_caves", id = plant.id + "_feature";
    const support = lush ? ["minecraft:grass", "minecraft:dirt", "minecraft:clay", "minecraft:moss_block"]
      : ["minecraft:netherrack", "minecraft:nether_wart_block", "minecraft:crimson_nylium"];
    output[prefix + "features/" + id + ".json"] = JSON.stringify({
      format_version: "1.13.0", "minecraft:multiface_feature": {
        description: { identifier: "dec:" + id }, places_block: "dec:" + plant.id, search_range: 64,
        can_place_on_floor: true, can_place_on_ceiling: false, can_place_on_wall: false,
        chance_of_spreading: 0.2, can_place_on: support,
      },
    }, null, 2);
    const filter = lush ? [tag("lush_caves"), { any_of: [tag("river", "!="), tag("lakes", "!=")] }]
      : { any_of: [tag("crimson_forest")] };
    const uniform = extent => ({ distribution: "uniform", extent });
    output[prefix + "feature_rules/" + id + "_rule.json"] = JSON.stringify({
      format_version: "1.16.0", "minecraft:feature_rules": {
        description: { identifier: "dec:" + id + "_rule", places_feature: "dec:" + id },
        conditions: { placement_pass: "underground_pass", "minecraft:biome_filter": filter },
        distribution: { iterations: plant.attempts, scatter_chance: 100, coordinate_eval_order: "zyx",
          x: uniform([0, 16]), y: uniform(lush ? [-63, 64] : [0, 128]), z: uniform([0, 16]) },
      },
    }, null, 2);
  }
}

export const cavePlantIds = new Set(cavePlants.map(plant => plant.id));

/** 结构处理器按原有处理组顺序应用，不合并独立概率。 */
export function addBedrockProcessors(output, prefix) {
  for (const processor of structureProcessors) {
    const groups = processor.groups.map(group => ({
      processor_type: "minecraft:rule", rules: group.map(([input, result, chance]) => {
        if (!Number.isFinite(chance) || chance < 0 || chance > 1) throw Error("无效的结构处理概率");
        return { input_predicate: { predicate_type: "minecraft:random_block_match", block: input, probability: chance },
          output_state: { name: result } };
      }),
    }));
    output[prefix + "worldgen/processors/" + processor.id + ".json"] = JSON.stringify({
      format_version: "1.21.94", "minecraft:processor_list": {
        description: { identifier: "dec:" + processor.id }, processors: groups,
      },
    }, null, 2);
  }
}
export const processorPaths = new Set(structureProcessors.map(processor => "worldgen/processors/" + processor.id + ".json"));

export function addBedrockStructureSets(output, prefix) {
  const seen = new Set();
  for (const set of structureSets) {
    if (!/^[a-z][a-z0-9_]*$/.test(set.id) || seen.has(set.id) || !Number.isInteger(set.salt) ||
        !Number.isInteger(set.separation) || !Number.isInteger(set.spacing) || set.separation < 0 || set.separation >= set.spacing)
      throw Error("无效的结构集：" + set.id);
    seen.add(set.id);
    const id = set.id + "_set";
    output[prefix + "worldgen/structure_sets/" + (set.file ?? id) + ".json"] = JSON.stringify({
      format_version: "1.21.94", "minecraft:structure_set": {
        description: { identifier: "dec:" + id },
        placement: { type: "minecraft:random_spread", salt: set.salt, separation: set.separation,
          spacing: set.spacing, spread_type: "linear" },
        structures: [{ structure: "dec:" + set.id, weight: 1 }],
      },
    }, null, 2);
  }
}
export const structureSetPaths = new Set(structureSets.map(set =>
  "worldgen/structure_sets/" + (set.file ?? set.id + "_set") + ".json"));

/** 池内顺序与权重影响抽签，不能排序或合并。 */
export function addBedrockTemplatePools(output, prefix) {
  const seen = new Set();
  for (const pool of templatePools) {
    if (!/^[a-z0-9_/]+$/.test(pool.id) || pool.id.split("/").includes("..") || seen.has(pool.id) || !pool.elements.length)
      throw Error("无效的结构模板池：" + pool.id);
    seen.add(pool.id);
    const elements = pool.elements.map(part => {
      if (!/^[a-z0-9_/]+$/.test(part.template) || part.template.split("/").includes("..") ||
          !Number.isInteger(part.weight ?? 1) || (part.weight ?? 1) < 1)
        throw Error("无效的结构模板池条目：" + pool.id);
      return { element: { element_type: "minecraft:single_pool_element", location: part.template,
        processors: part.processor ?? "dec:empty", projection: part.projection ?? "rigid" }, weight: part.weight ?? 1 };
    });
    output[prefix + "worldgen/template_pools/" + (pool.file ?? pool.id) + ".json"] = JSON.stringify({
      format_version: "1.21.94", "minecraft:template_pool": {
        description: { identifier: "dec:" + pool.id }, ...(pool.fallback ? { fallback: pool.fallback } : {}), elements,
      },
    }, null, 2);
  }
}
export const templatePoolPaths = new Set(templatePools.map(pool => "worldgen/template_pools/" + (pool.file ?? pool.id) + ".json"));

function biomeFilter(value) {
  if (typeof value === "string") {
    if (!/^[+-][a-z0-9_]+$/.test(value)) throw Error("无效的结构群系条件：" + value);
    return tag(value.slice(1), value[0] === "+" ? "==" : "!=");
  }
  if (value.any) return { any_of: value.any.map(biomeFilter) };
  if (value.all) return { all_of: value.all.map(biomeFilter) };
  throw Error("无效的结构群系条件");
}

/** 将可读的群系条件、起始池和高度配置转换为原生结构入口。 */
export function addBedrockStructureStarts(output, prefix) {
  for (const start of structureStarts) {
    if (!/^[a-z][a-z0-9_]*$/.test(start.id) || !Number.isInteger(start.depth) || start.depth < 0 ||
        !start.pool.startsWith("dec:")) throw Error("无效的结构入口：" + start.id);
    const height = typeof start.height === "number"
      ? { type: "constant", value: { absolute: start.height } }
      : { type: "uniform", min: { absolute: start.height[0] }, max: { absolute: start.height[1] } };
    output[prefix + "worldgen/structures/" + (start.file ?? start.id) + ".json"] = JSON.stringify({
      format_version: "1.21.94", "minecraft:jigsaw": {
        description: { identifier: "dec:" + start.id }, biome_filters: start.biomes.map(biomeFilter),
        step: start.step, ...(start.adaptation ? { terrain_adaptation: start.adaptation } : {}),
        start_pool: start.pool, max_depth: start.depth, start_height: height,
        ...(start.projection ? { heightmap_projection: start.projection } : {}),
        ...(start.padding ? { dimension_padding: { bottom: start.padding[0], top: start.padding[1] } } : {}),
        ...(start.maxDistance !== undefined ? { max_distance_from_center: start.maxDistance } : {}),
      },
    }, null, 2);
  }
}
export const structureStartPaths = new Set(structureStarts.map(start => "worldgen/structures/" + (start.file ?? start.id) + ".json"));
