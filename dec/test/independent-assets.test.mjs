import test from "node:test";
import assert from "node:assert/strict";
import { addBedrockStructures } from "./structures.mjs";
import { addBrewingRecipes } from "./brewing.mjs";
import { mergeBedrockLocales } from "./localization.mjs";
import { writeStormVariants } from "./storm-variants.mjs";
import { addBedrockSurfaceFeatures, addBedrockOres, addBedrockStructureFeatures, addBedrockUndergroundFeatures, addBedrockProcessors, addBedrockStructureSets, addBedrockTemplatePools, addBedrockStructureStarts } from "./worldgen-bedrock.mjs";

test("project assets and declared special recipes do not use the source directory", () => {
  const previous = process.env.DEC_SOURCE;
  process.env.DEC_SOURCE = "E:/missing-dec-source-for-test";
  try {
    const files = {};
    addBedrockStructures(files, "BP/");
    addBrewingRecipes(files, "BP/");
    addBedrockSurfaceFeatures(files, "BP/");
    addBedrockOres(files, "BP/");
    addBedrockStructureFeatures(files, "BP/");
    addBedrockUndergroundFeatures(files, "BP/");
    addBedrockProcessors(files, "BP/");
    addBedrockStructureSets(files, "BP/");
    addBedrockTemplatePools(files, "BP/");
    addBedrockStructureStarts(files, "BP/");
    const pools = Object.keys(files).filter(path => path.startsWith("BP/worldgen/template_pools/"));
    assert.equal(pools.length, 54);
    assert.equal(Object.keys(files).filter(path => path.startsWith("BP/worldgen/structures/")).length, 35);
    const start = JSON.parse(files["BP/worldgen/structures/abyssal_tower.json"])["minecraft:jigsaw"];
    assert.equal(start.start_height.value.absolute, -121);
    assert.equal(start.biome_filters[1].value, "ocean");
    const pool = JSON.parse(files["BP/worldgen/template_pools/abyssal_tower_pool.json"])["minecraft:template_pool"];
    assert.equal(pool.description.identifier, start.start_pool);
    assert.equal(pool.elements[0].weight, 1);
    mergeBedrockLocales(files, "RP/");
    const structuresInPack = Object.keys(files).filter(path => path.startsWith("BP/structures/"));
    assert.equal(structuresInPack.length, 179);
    assert.ok(!structuresInPack.some(path => path.includes("/mistvale_desert/") || path.includes("/mistvale_endgame/")));
    assert.equal(Object.keys(files).filter(path => path.startsWith("BP/recipes/")).length, 4);
    assert.equal(Object.keys(files).filter(path => path.startsWith("BP/features/")).length, 92);
    assert.equal(Object.keys(files).filter(path => path.startsWith("BP/feature_rules/")).length, 67);
    assert.equal(Object.keys(files).filter(path => path.startsWith("BP/worldgen/processors/")).length, 8);
    assert.equal(Object.keys(files).filter(path => path.startsWith("BP/worldgen/structure_sets/")).length, 35);
    const crate = JSON.parse(files["BP/feature_rules/crate_feature_rule.json"])["minecraft:feature_rules"];
    assert.equal(crate.distribution.iterations, 30);
    assert.equal(crate.distribution.scatter_chance, 2);
    assert.equal(crate.conditions["minecraft:biome_filter"][0].value, "plains");
    const scatter = JSON.parse(files["BP/features/scatter_houttuynia_crop_feature.json"])["minecraft:scatter_feature"];
    assert.equal(scatter.places_feature, "dec:houttuynia_crop_feature");
    assert.deepEqual(scatter.x.extent, [0, 15]);
    const ore = JSON.parse(files["BP/feature_rules/nether_diamond_ore_feature_rule.json"])["minecraft:feature_rules"];
    assert.equal(ore.distribution.iterations, 0.5);
    assert.deepEqual(ore.distribution.y.extent, [0, 128]);
    const structures = JSON.parse(files["BP/features/select_jungle_cave_feature.json"])["minecraft:weighted_random_feature"];
    assert.equal(structures.features.length, 18);
    assert.deepEqual(structures.features[0], ["dec:jungle_cave_1_mcstructure", 1]);
    const caveRule = JSON.parse(files["BP/feature_rules/jungle_cave_feature_rule.json"])["minecraft:feature_rules"];
    assert.equal(caveRule.distribution.scatter_chance, 36);
    assert.match(caveRule.distribution.y, /Math\.random\(37, 46\)/);
    const plant = JSON.parse(files["BP/features/fan_flower_crop_feature.json"])["minecraft:multiface_feature"];
    assert.equal(plant.chance_of_spreading, 0.2);
    assert.equal(plant.can_place_on_ceiling, false);
    const processor = JSON.parse(files["BP/worldgen/processors/blackstone_processor.json"])["minecraft:processor_list"];
    assert.equal(processor.processors.length, 4);
    assert.equal(processor.processors[1].rules[0].input_predicate.probability, 0.3);
    const set = JSON.parse(files["BP/worldgen/structure_sets/cemetery_set.json"])["minecraft:structure_set"];
    assert.equal(set.placement.spacing, 256);
    assert.equal(set.placement.separation, 120);
    assert.match(files["RP/texts/zh_CN.lang"], /item\.dec:rice\.name=大米/);
    for (const [reagent, output] of Object.entries({
      shell: "dec:resistance_potion",
      snailfish: "minecraft:potion_type:poison",
      spiral_shell: "dec:resistance_potion",
      steel_ingot: "dec:haste_potion",
    })) {
      const id = "brew_" + reagent;
      assert.deepEqual(JSON.parse(files[`BP/recipes/${id}.json`]), {
        format_version: "1.12",
        "minecraft:recipe_brewing_container": {
          description: { identifier: "dec:" + id },
          tags: ["brewing_stand"],
          input: "minecraft:potion:4",
          reagent: "dec:" + reagent,
          output,
        },
      }, id);
    }
  } finally {
    if (previous === undefined) delete process.env.DEC_SOURCE;
    else process.env.DEC_SOURCE = previous;
  }
});

test("storm variants use each projectile's declared motion values", () => {
  const values = [["a", 0.08, 1.01], ["b", 0.1, 1], ["d", 0.3, 1], ["e", 0.4, 1]];
  const projectiles = values.map(([suffix, speed, inertia]) => ({
    id: "storm_energy_" + suffix, damage: 4, speed, inertia, gravity: 0.01, liquidInertia: 1.3,
  }));
  const files = {};
  writeStormVariants(files, "BP/", "RP/", projectiles);
  for (const [suffix, speed, inertia] of values) {
    const entity = JSON.parse(files[`BP/entities/storm_energy_${suffix}.json`])["minecraft:entity"];
    const projectile = entity.components["minecraft:projectile"];
    assert.equal(projectile.power, speed);
    assert.equal(projectile.inertia, inertia);
    assert.equal(projectile.onHit.impact_damage.damage, 4);
    assert.equal(JSON.parse(files[`RP/entity/storm_energy_${suffix}.entity.json`])
      ["minecraft:client_entity"].description.identifier, `dec:storm_energy_${suffix}`);
  }
  assert.throws(() => writeStormVariants({}, "BP/", "RP/", projectiles.slice(1)), /缺少风暴能量声明/);
});
