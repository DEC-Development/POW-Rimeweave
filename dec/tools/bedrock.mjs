import { strToU8, unzipSync, zipSync } from "fflate";

import { addNativeContent } from "./native-content.mjs";
import { frameworkBlocks, frameworkBlockLoot } from "./framework-blocks.mjs";
import { addBedrockStructures } from "./structures.mjs";
import { frameworkRecipes } from "./framework-recipes.mjs";
import { addBrewingRecipes } from "./brewing.mjs";
import { mergeBedrockLocales } from "./localization.mjs";
import { writeStormVariants } from "./storm-variants.mjs";
import { addBedrockSurfaceFeatures, addBedrockOres, addBedrockStructureFeatures, addBedrockCavePlants, addBedrockProcessors, addBedrockStructureSets, addBedrockTemplatePools, addBedrockStructureStarts } from "./worldgen-bedrock.mjs";

const emit = value => JSON.stringify(value, null, 2);
const ticks = seconds => Math.round(20 * seconds);


const B = "dec_BP/",
  R = "dec_RP/";
const projectGeometries = [
  ["models/blocks/crop_sparse.on_dirt.geo.json", "geometry.crop.sparse.on_dirt"],
  ["models/blocks/crops_hash_on_dirt.geo.json", "geometry.crop.hash.on_dirt"],
  ["models/blocks/crops_sparse.geo.json", "geometry.crop.sparse"],
  ["models/blocks/crops_hash.geo.json", "geometry.crop.hash"],
  ["models/blocks/christmas_gift_block.geo.json", "geometry.christmas_gift_block"],
  ["models/blocks/red_lantern.geo.json", "geometry.red_lantern"],
  ["models/blocks/golden_chain.geo.json", "geometry.golden_chain"],
  ["models/blocks/lampshade.geo.json", "geometry.lampshade"],
  ["models/entity/small_stone.geo.json", "geometry.small_stone"],
  ["models/entity/stone_heap.geo.json", "geometry.stone_heap"],
  ["models/entity/stone_road.json", "geometry.stone_road"],
  ["models/blocks/patterned_vase_red.geo.json", "geometry.patterned_vase_red"],
  ["models/blocks/patterned_vase_red_up.geo.json", "geometry.patterned_vase_red_up"],
  ["models/blocks/golden_fence_block.geo.json", "geometry.golden_fence_block"],
  ["models/blocks/trellis.geo.json", "geometry.trellis"],
  ["models/blocks/trellis.bottom.geo.json", "geometry.trellis.bottom"],
  ["models/blocks/trellis_cover.geo.json", "geometry.trellis_cover"],
];
const parse = (value) =>
  JSON.parse(typeof value === "string" ? value : Buffer.from(value).toString("utf8"));

// 已核对的简单材料、弹药和副手饰品，由各分类中的 defineItem 生成。
// 此清单独立于原包；带使用行为或特殊原生组件的物品继续逐项迁移。
export const frameworkItems = new Set([
  "bat_wing", "blue_gem_debris", "complete_bat_wing", "coral_ingot", "dark_debris",
  "diamond_nugget", "emerald_nugget", "empty_totem", "ender_bone", "ender_breath",
  "ender_core", "ender_powder", "ender_stone", "ender_substance", "enriched_uranium",
  "everlasting_winter_ingot", "eye_of_nature", "flower_essence", "frozen_power_debris",
  "ghost_essence", "ghost_ingot", "glass_ingot", "gold_yuanbao", "health_nugget",
  "health_stone", "hemp_rope", "high_concentration_uranium", "ice_brick", "ice_heart",
  "ice_ingot", "ice_nugget", "ice_rod", "lapis_nugget", "lava_essence", "lava_ingot",
  "lava_nugget", "lightning_stone", "magic_powder", "mysterious_key_debris", "pure_ingot",
  "rough_steel", "shell", "sliver_yuanbao", "soul", "spiral_shell", "steel_ingot",
  "steel_nugget", "straw_rope", "stream_stone", "sun_stone", "uranium", "waste",
  "wine_glass", "wither_substance", "ash_key", "book_of_deep", "challenge_of_ash",
  "dark_pearl", "entity_soul", "iron_key", "magic_article", "soul_key",
  "alchemic_stone", "archer_bullet_bag", "archer_stones_bag", "blood_bullet_bag",
  "bomber_bullet", "bullet_bag", "dust_ring", "ender_ring", "exploding_pellets",
  "fire_heart", "fire_ring", "herb_bag", "hunter_bullet_bag", "lava_bullet_bag",
  "magic_surge_core", "natural_ring", "pirate_bullet_bag", "shadow_feather",
  "stones_bag", "tear_from_dream", "time_compass",
  "diamond_ring", "emerald_ring", "gold_ring", "heart_ring", "firefly_bottle",
  "autumn_leaves", "ash_pufferfish", "cob", "star_debris", "hook_rope", "ice_hook_rope",
  "levitation_dirt_wall", "coal_nugget", "soul_blaze_rod",
  "diamond_apple", "uranium_apple", "haste_potion", "resistance_potion", "nautilus_alive",
  "sea_urchin", "energy_totem", "fire_totem", "gingerbread_totem", "ocean_totem",
  "old_book", "pulse_stone", "radiate_crystal", "magic_scroll_blue", "paraffin_bucket",
  "hunter_book", "bat_bait", "dark_stone", "frozen_power", "magic_chest_debris",
  "mysterious_key", "nature_essence",
  "final_crystal_nucleus", "infinite_crystal_nucleus_1", "infinite_crystal_nucleus_2",
  "infinite_crystal_nucleus_3", "ender_egg", "heart_egg", "spurt_egg", "lapis_magic_book",
  "diamond_staff", "frozen_staff", "grapeshot_frozen_ball", "poison_bag", "christmas_sock",
  "magic_mask_bag", "red_bag", "experience_book", "experience_book_empty",
  "experience_book_pro_empty", "guide_book",
  "scarecrow", "shadow_crystal", "simple_car", "simple_glider",
  "diamond_apple_enchanted", "emerald_apple_enchanted", "iron_apple_enchanted", "redstone_apple_enchanted",
  "steel_boots", "piglin_chestplate", "steel_chestplate", "knight_helmet", "steel_helmet",
  "piglin_leggings", "steel_leggings",
]);

// 这些食物的营养、饱和度、使用时长与移动速度均由物品声明给出；
// 食用效果仍由各物品的 onConsume 回调结算。
export const frameworkFoods = new Set([
  "cooked_brain", "crab_leg_cooked", "fried_egg", "fried_melon_seed", "perch_cooked",
  "tropical_fish_cooked", "emerald_apple", "iron_apple", "redstone_apple", "a_bowl_of_rice",
  "apple_juice", "apple_pie", "brain_rice", "candy", "chocolate_cookie", "chocolates",
  "coffee_of_lileyi", "gingerbread_man", "ice_cream", "leek_cooked", "potato_rice",
  "pumpkin_candy", "rice", "rice_wine", "tofu", "a_piece_of_salmon", "blood_worm",
  "blue_jellyfish", "crab_leg", "diamond_fish", "emerald_fish", "frozen_fish", "gold_fish",
  "intestine", "iron_fish", "lamprey", "moon_jellyfish", "muddy_fish", "perch",
  "pink_jellyfish", "poison_fish", "sardine", "skeleton_fish", "snailfish", "tropical_fish",
  "yellow_jellyfish", "zombie_brain", "zombie_fish", "poison_gland", "pollution_algae",
  "bizarre_chilli", "bracken", "corn", "fritillary", "houttuynia", "lapis_apple", "leek",
  "melon_piece", "mooli", "pine_cone", "magic_ice_cream", "coal_fish", "ender_fish",
]);
// 使用声明中的附魔槽、冷却、材料比例和 onUse 实现法杖与远程武器。
export const frameworkMagic = new Set([
  "flare_magic_book", "snowball_magic_book", "wave_magic_book", "wooden_enchant_book",
  "amethyst_ray_staff", "bat_staff", "blaze_staff", "blizzard_staff", "chaos_staff",
  "chicken_staff", "deep_staff", "dust_staff", "emerald_staff", "energy_ray_staff",
  "everlasting_winter_staff", "frozen_ray_staff", "ghost_summoner", "giant_ivy", "god_of_sun",
  "golden_staff", "iron_staff", "jellyfish_staff", "lapis_staff", "natural_spear", "nightmare",
  "radiate_spreader", "soul_staff", "spider_staff", "storm_staff", "thunder_staff", "wooden_staff",
  "bomber", "catapult", "echo_of_deep", "everlasting_winter_flintlock", "flintlock", "flintlock_pro",
  "ghost_flintlock", "lava_flintlock", "short_flintlock", "star_flintlock", "storm_flintlock",
]);
// 面具除了弗兰克面具都没有额外原生标签；玻璃缸的组件也已逐项对齐。
// 根据物品声明中的分类选择，不读取原包来决定构建内容。
export const frameworkWearables = (declarations) => declarations.items
  .filter((item) => (item.creative?.id === "masks" && item.id !== "frank_mask") || item.id === "glass_tank")
  .map((item) => item.id);

// 基岩版原生支持附加包的 AI、动画、结构和生成规则。用原始定义替换有损的通用表示。
// 同一个标识符只保留一个文件，避免同名资源顺序不同而加载错误。
export function nativeItem(x, generated) {
  const doc = structuredClone(x.doc);
  const item = doc["minecraft:item"],
    c = item.components;
  delete item.events;
  delete c.category;
  delete c.trade_reference;
  // 竹长剑只使用投掷动画，由物品方法校验剩余耐久并发射，避免空的原生射弹。
  if (c["minecraft:throwable"] && !c["minecraft:projectile"]) delete c["minecraft:throwable"];
  if (c["minecraft:food"]) {
    delete c["minecraft:food"].on_consume;
    delete c["minecraft:food"].using_converts_to;
  }
  if (c["minecraft:digger"]) delete c["minecraft:digger"].on_dig;
  if (c["minecraft:on_use"])
    c["minecraft:use_modifiers"] ??= { use_duration: 10, movement_modifier: 0.7 };
  for (const k of ["on_use", "weapon", "chargeable"]) delete c["minecraft:" + k];
  if (generated["minecraft:use_animation"] && !c["minecraft:use_animation"])
    c["minecraft:use_animation"] = generated["minecraft:use_animation"];
  const components = generated["minecraft:custom_components"];
  if (components) c["minecraft:custom_components"] = components;
  if (generated["minecraft:food"]?.using_converts_to)
    c["minecraft:food"].using_converts_to = generated["minecraft:food"].using_converts_to;
  // 放置在此端由原生组件处理，避免脚本和原生同时放置。
  if (c["minecraft:block_placer"] || c["minecraft:entity_placer"])
    delete c["minecraft:custom_components"];
  return doc;
}

export function nativeBlock(x, generated) {
  const doc = structuredClone(x.doc);
  const block = doc["minecraft:block"],
    base = block.components;
  delete block.events;

  for (const part of [block, ...(block.permutations ?? [])]) {
    const c = part.components;

    for (const name of [
      "on_interact",
      "on_step_on",
      "on_player_placing",
      "on_player_destroyed",
      "random_ticking",
      "ticking",
    ]) {
      const key = "minecraft:" + name;
      if (!c[key]) continue;
      if (name === "ticking")
        c["minecraft:tick"] = {
          interval_range: c[key].range.map(ticks),
          looping: c[key].looping ?? true,
        };

      delete c[key];
    }
    delete c["minecraft:breathability"];
    if (c["minecraft:unit_cube"]) {
      delete c["minecraft:unit_cube"];
      c["minecraft:geometry"] ??= "minecraft:geometry.full_block";
    }
    if (c["minecraft:light_emission"] === 0.3) c["minecraft:light_emission"] = 5;
    for (const tag of c["minecraft:tags"]?.tags ?? []) c["tag:" + tag] = {};
    delete c["minecraft:tags"];
  }
  if (generated["minecraft:random_ticking"]) base["minecraft:random_ticking"] = {};
  if (generated["minecraft:custom_components"])
    base["minecraft:custom_components"] = generated["minecraft:custom_components"];
  for (const [key, value] of Object.entries(generated))
    if (key.startsWith("dec:rw_")) base[key] = value;
  return doc;
}

async function enhance(input, declarations) {
  // 所有物品均从项目声明生成，不再从原物品目录提取或拼接组件。
  const frameworkOwnedItems = new Set(declarations.items.map((item) => item.id));
  const output = {};
  for (const [path, value] of Object.entries(input)) {
    if (
      path.startsWith(B + "scripts/") ||
      path === R + "animations/rw_player_motions.json" ||
      path === B + "manifest.json" ||
      path === R + "manifest.json"
    )
      output[path] = value;
  }
  await addNativeContent(output, B, R, { geometry: projectGeometries });
  for (const [path, value] of Object.entries(input))
    if (path.startsWith(R + "textures/") && !path.endsWith("_texture.json")) output[path] = value;
  // 原资源包的文件名含大写；共享资源使用小写路径，打包时保留原大小写别名。
  output[R + "textures/entity/WhatIsThis.png"] = input[R + "textures/entity/whatisthis.png"];
  delete output[R + "textures/entity/whatisthis.png"];
  addBedrockStructures(output, B);
  addBedrockSurfaceFeatures(output, B);
  addBedrockOres(output, B);
  addBedrockStructureFeatures(output, B);
  addBedrockCavePlants(output, B);
  addBedrockProcessors(output, B);
  addBedrockStructureSets(output, B);
  addBedrockTemplatePools(output, B);
  addBedrockStructureStarts(output, B);
  // 地雷爆炸体由 defineEntity 的基岩装置配置生成。
  if (!input[B + "entities/mine.json"]) throw Error("缺少框架生成的地雷实体");
  output[B + "entities/mine.json"] = input[B + "entities/mine.json"];
  addBrewingRecipes(output, B);
  for (const id of frameworkRecipes) {
    const path = B + "recipes/r_" + id + ".json";
    if (!input[path]) throw Error("框架未生成配方 " + id);
    const recipe = parse(input[path]);
    const body = recipe["minecraft:recipe_shaped"];
    if (!body) throw Error("配方类型与已核对类型不符 " + id);
    body.description.identifier = "dec:" + id;
    // 原配方没有显式对称设置，沿用基岩引擎默认值。
    delete body.assume_symmetry;
    output[B + "recipes/" + id + ".json"] = emit(recipe);
  }
  // 已核对的模型从项目资产打包，避免读取原资源包中的同名几何。
  for (const [, id] of projectGeometries) {
    const path = R + "models/dec/" + id + ".geo.json";
    if (!input[path]) throw Error("缺少项目植株模型 " + id);
    output[path] = input[path];
  }
  for (const id of frameworkBlocks) {
    const path = B + "blocks/" + id + ".json";
    const compiled = parse(input[path]);
    const generated = compiled["minecraft:block"];
    if (generated.description.identifier !== "dec:" + id) throw Error("注册 ID 不一致 " + id);
    generated.components["minecraft:display_name"] = "tile.dec:" + id + ".name";
    output[path] = emit(compiled);
  }
  for (const id of frameworkBlockLoot) {
    const path = B + "loot_tables/blocks/" + id + ".json";
    if (!input[path]) throw Error("框架未生成方块掉落表 " + id);
    output[path] = input[path];
  }
  for (const block of declarations.blocks) {
    if (!frameworkBlocks.has(block.id)) continue;
    for (const variant of block.variants ?? []) {
      if (!variant.bedrockLoot) continue;
      const path = B + "loot_tables/rimeweave/" + variant.bedrockLoot.id + ".json";
      if (!input[path]) throw Error("框架未生成状态掉落表 " + variant.bedrockLoot.id);
      output[path] = input[path];
    }
  }
  const emptyBlockLoot = B + "loot_tables/rimeweave/empty_block.json";
  if (input[emptyBlockLoot]) output[emptyBlockLoot] = input[emptyBlockLoot];
  const terrainAtlas = R + "textures/terrain_texture.json";
  const originalTerrain = parse(output[terrainAtlas]);
  const generatedTerrain = parse(input[terrainAtlas]);
  for (const id of frameworkBlocks) {
    const key = "dec_" + id;
    if (!generatedTerrain.texture_data[key]) throw Error("缺少框架生成的方块纹理 " + key);
    originalTerrain.texture_data[key] = generatedTerrain.texture_data[key];
    for (const [name, value] of Object.entries(generatedTerrain.texture_data))
      if (name.startsWith(key + "_mat_") || name.startsWith(key + "_variant_")) originalTerrain.texture_data[name] = value;
  }
  output[terrainAtlas] = emit(originalTerrain);
  // 框架图标使用独立键名，合并图集而不覆盖其他尚未迁移的资源。
  const itemAtlas = R + "textures/item_texture.json";
  const originalAtlas = parse(output[itemAtlas]);
  const generatedAtlas = parse(input[itemAtlas]);
  for (const id of frameworkOwnedItems) {
    const key = "dec_" + id;
    if (!generatedAtlas.texture_data[key]) throw Error("缺少框架生成的图标 " + key);
    originalAtlas.texture_data[key] = generatedAtlas.texture_data[key];
    const path = B + "items/" + id + ".json";
    const compiled = parse(input[path]);
    // 名称通过语言文件在中英文客户端切换，其余组件直接使用框架输出。
    compiled["minecraft:item"].components["minecraft:display_name"] = { value: "item.dec:" + id + ".name" };
    output[path] = emit(compiled);
  }
  output[itemAtlas] = emit(originalAtlas);
  output[R + "textures/blocks/flesh_block.png"] ??=
    output[R + "textures/blocks/rotten_flesh_block.png"];
  // 模型和本地化使用项目资源。菜单与脚本必须和本次编译的同一组声明对应。
  for (const [path, data] of Object.entries(input)) {
    if (
      path.startsWith(B + "item_catalog/") ||
      path.startsWith(R + "ui/") ||
      path.startsWith(R + "textures/ui/")
    )
      output[path] = data;
  }
  mergeBedrockLocales(output, R, input);
  writeStormVariants(output, B, R, declarations.projectiles);
  return output;
}

export async function compilePack(base, context) {
  // 旧格式的护甲击退抗性尚未确认适用于该游戏版本，继续单独复核。
  const d = context.declarations;
  const portable = d.items.map((item) =>
    item.equipment
      ? { ...item, equipment: { ...item.equipment, knockbackResistance: undefined } }
      : item,
  );
  // 基岩原生组件组已负责阶段切换，避免再请求框架为它注册第二套状态。
  const entities = d.entities.map(
    ({ stateMachine, events, triggers, controller, parallelActions, ...entity }) =>
      entity.id === "nuke" ? { ...entity, controller } : entity,
  );
  const artifact = await base.compile({
    ...context,
    declarations: { ...d, entities, items: portable },
  });
  if (base.target === "bedrock") artifact.files = await enhance(artifact.files, d);
  else {
    const addon = await enhance(unzipSync(artifact.files["dec.mcaddon"]), d);
    artifact.files["dec.mcaddon"] = zipSync(
      Object.fromEntries(
        Object.entries(addon).map(([k, v]) => [k, typeof v === "string" ? strToU8(v) : v]),
      ),
      { level: 6, mtime: new Date(2000, 0, 1) },
    );
  }
  return artifact;
}
