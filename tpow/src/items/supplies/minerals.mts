import { block } from "@dec-development/rimeweave/block";
import { creative } from "@dec-development/rimeweave/creative";
import { item } from "@dec-development/rimeweave/item";
import { defineRecipe } from "@dec-development/rimeweave/recipe";
import { vanillaBlocks, vanillaItems } from "@dec-development/rimeweave/vanilla";
import { defineOre } from "@dec-development/rimeweave/worldgen";
import * as drops from "./ruin-drops.mts";

// 与遗迹掉落共用同一套锭、精华和火之能量。配方保留 WPB 中各个阶段的原材料。
const material = {
  creative: "materials", handEquipped: false, glint: false,
  maxStackSize: 64, stackedByData: true, hoverTextColor: "light_purple",
} as const;
const gem = { ...material, glint: true } as const;
const element = { ...gem, creative: "nature" } as const;

const base_core_a = item("base_core_a", {
  ...material, name: "简陋的魔法核心", texture: "textures/items/base_core_a",
});
const base_core_b = item("base_core_b", {
  ...material, name: "破旧的魔法核心", texture: "textures/items/base_core_b",
});
const base_core_c = item("base_core_c", {
  ...material, name: "普通的魔法核心", texture: "textures/items/base_core_c",
});
const base_core_d = item("base_core_d", {
  ...material, name: "精致的魔法核心", texture: "textures/items/base_core_d",
});
const base_core_e = item("base_core_e", {
  ...material, name: "多次加工的魔法核心", texture: "textures/items/base_core_e",
});
const base_core_f = item("base_core_f", {
  ...material, name: "闪光的魔法核心", texture: "textures/items/base_core_f",
});
const base_core_g = item("base_core_g", {
  ...material, name: "传神的魔法核心", texture: "textures/items/base_core_g",
});
const crystal_evolution = item("crystal_evolution", {
  ...gem, name: "合成宝石", texture: "textures/items/crystal_evolution",
});
const crystal_fuse = item("crystal_fuse", {
  ...gem, name: "融合宝石", texture: "textures/items/crystal_fuse",
});
const element_base = item("element_base", {
  ...element, name: "魔法能量基础", texture: "textures/items/element_base",
});
const element_bluemark = item("element_bluemark", {
  ...element, name: "蓝痕logo", texture: "textures/items/element_bluemark",
});
const element_bright = item("element_bright", {
  ...element, name: "光之能量", texture: "textures/items/element_bright",
});
const element_frost = item("element_frost", {
  ...element, name: "冰之能量", texture: "textures/items/element_frost",
});
const element_soil = item("element_soil", {
  ...element, name: "土之能量", texture: "textures/items/element_soil",
});
const element_summon = item("element_summon", {
  ...element, name: "圣灵能量", texture: "textures/items/element_summon",
});
const element_wind = item("element_wind", {
  ...element, name: "风之能量", texture: "textures/items/element_wind",
});
const mineral_energy_seal = item("mineral_energy_seal", {
  ...material, name: "封尘精华§9§o[普通]", texture: "textures/items/mineral_energy_seal",
});
const mineral_senior_seal = item("mineral_senior_seal", {
  ...material, name: "封尘精华§9§o[高级]", texture: "textures/items/mineral_senior_seal",
});

const barrier = { creative: "building", dropsSelf: true, lightDampening: 15 } as const;
const solid = { ...barrier, preferredTool: "pickaxe", tags: ["stone"] } as const;
const ore = { ...solid, creative: creative.vanilla("ores") } as const;

const block_energy_boundary = block("block_energy_boundary", {
  ...solid, name: "朱红块§9§o[普通]",
  texture: "textures/blocks/block_energy_boundary", destroyTime: 6, explosionResistance: 6,
});
const block_energy_boundary_ore = block("block_energy_boundary_ore", {
  ...ore, name: "朱红矿石§9§o[普通]",
  texture: "textures/blocks/block_energy_boundary_ore", destroyTime: 2, explosionResistance: 2,
});
const block_energy_seal = block("block_energy_seal", {
  ...solid, name: "封尘块§9§o[普通]",
  texture: "textures/blocks/block_energy_seal", destroyTime: 6, explosionResistance: 6,
});
const block_energy_seal_ore = block("block_energy_seal_ore", {
  ...ore, name: "封尘矿石§9§o[普通]",
  texture: "textures/blocks/block_energy_seal_ore", destroyTime: 2, explosionResistance: 2,
});
const block_energy_water = block("block_energy_water", {
  ...solid, name: "水源块§9§o[普通]",
  texture: "textures/blocks/block_energy_water", destroyTime: 6, explosionResistance: 6,
});
const block_energy_water_ore = block("block_energy_water_ore", {
  ...ore, name: "水源矿石§9§o[普通]",
  texture: "textures/blocks/block_energy_water_ore", destroyTime: 2, explosionResistance: 2,
});
const block_magic_barrier = block("block_magic_barrier", {
  ...barrier, name: "魔能屏障§9§o[普通]",
  texture: "textures/blocks/block_magic_barrier", destroyTime: 0.01, explosionResistance: 100,
});
const block_magic_barrier_ore = block("block_magic_barrier_ore", {
  ...ore, name: "结界矿石§9§o[普通]",
  texture: "textures/blocks/block_magic_barrier_ore", destroyTime: 1, explosionResistance: 10,
});
const block_magic_equipment = block("block_magic_equipment", {
  ...solid, name: "魔能块§9§o[普通]",
  texture: "textures/blocks/block_magic_equipment", destroyTime: 12, explosionResistance: 3,
});
const block_magic_equipment_ore = block("block_magic_equipment_ore", {
  ...ore, name: "魔能矿石§9§o[普通]",
  texture: "textures/blocks/block_magic_equipment_ore", destroyTime: 5, explosionResistance: 1,
});
const block_magic_forget = block("block_magic_forget", {
  ...solid, name: "遗忘块§9§o[普通]",
  texture: "textures/blocks/block_magic_forget", destroyTime: 9, explosionResistance: 9,
});
const block_magic_forget_ore = block("block_magic_forget_ore", {
  ...ore, name: "遗忘矿石§9§o[普通]",
  texture: "textures/blocks/block_magic_forget_ore", destroyTime: 3, explosionResistance: 3,
});
const block_magic_ink = block("block_magic_ink", {
  ...solid, name: "魔墨块§9§o[普通]",
  texture: "textures/blocks/block_magic_ink", destroyTime: 9, explosionResistance: 9,
});
const block_magic_ink_ore = block("block_magic_ink_ore", {
  ...ore, name: "魔墨矿石§9§o[普通]",
  texture: "textures/blocks/block_magic_ink_ore", destroyTime: 3, explosionResistance: 3,
});
const block_senior_boundary = block("block_senior_boundary", {
  ...solid, name: "朱红块§9§o[高级]",
  texture: "textures/blocks/block_senior_boundary", destroyTime: 18, explosionResistance: 18,
});
const block_senior_boundary_ore = block("block_senior_boundary_ore", {
  ...ore, name: "朱红矿石§9§o[高级]",
  texture: "textures/blocks/block_senior_boundary_ore", destroyTime: 6, explosionResistance: 6,
});
const block_senior_equipment = block("block_senior_equipment", {
  ...solid, name: "魔能块§9§o[高级]",
  texture: "textures/blocks/block_senior_equipment", destroyTime: 18, explosionResistance: 18,
});
const block_senior_equipment_ore = block("block_senior_equipment_ore", {
  ...ore, name: "魔能矿石§9§o[高级]",
  texture: "textures/blocks/block_senior_equipment_ore", destroyTime: 6, explosionResistance: 6,
});
const block_senior_forget = block("block_senior_forget", {
  ...solid, name: "遗忘块§9§o[高级]",
  texture: "textures/blocks/block_senior_forget", destroyTime: 18, explosionResistance: 18,
});
const block_senior_forget_ore = block("block_senior_forget_ore", {
  ...ore, name: "遗忘矿石§9§o[高级]",
  texture: "textures/blocks/block_senior_forget_ore", destroyTime: 6, explosionResistance: 6,
});
const block_senior_ink = block("block_senior_ink", {
  ...solid, name: "魔墨块§9§o[高级]",
  texture: "textures/blocks/block_senior_ink", destroyTime: 18, explosionResistance: 18,
});
const block_senior_ink_ore = block("block_senior_ink_ore", {
  ...ore, name: "魔墨矿石§9§o[高级]",
  texture: "textures/blocks/block_senior_ink_ore", destroyTime: 6, explosionResistance: 6,
});
const block_senior_seal = block("block_senior_seal", {
  ...solid, name: "封尘块§9§o[高级]",
  texture: "textures/blocks/block_senior_seal", destroyTime: 18, explosionResistance: 18,
});
const block_senior_seal_ore = block("block_senior_seal_ore", {
  ...ore, name: "封尘矿石§9§o[高级]",
  texture: "textures/blocks/block_senior_seal_ore", destroyTime: 6, explosionResistance: 6,
});
const block_senior_water = block("block_senior_water", {
  ...solid, name: "水源块§9§o[高级]",
  texture: "textures/blocks/block_senior_water", destroyTime: 18, explosionResistance: 18,
});
const block_senior_water_ore = block("block_senior_water_ore", {
  ...ore, name: "水源矿石§9§o[高级]",
  texture: "textures/blocks/block_senior_water_ore", destroyTime: 6, explosionResistance: 6,
});

// 原 stone_type 的七个取值在新版中分别对应七种原生石材。
const stone = [
  vanillaBlocks.stone, vanillaBlocks.andesite, vanillaBlocks.polished_andesite,
  vanillaBlocks.diorite, vanillaBlocks.polished_diorite, vanillaBlocks.granite, vanillaBlocks.polished_granite,
] as const;
defineOre({ id: "overworld_underground_block_energy_boundary_ore", block: block_energy_boundary_ore, replaces: stone,
  biomes: b => b.overworld, size: 4, attempts: 8, height: [0, 64] });
defineOre({ id: "overworld_underground_block_energy_seal_ore", block: block_energy_seal_ore, replaces: stone,
  biomes: b => b.overworld, size: 4, attempts: 8, height: [0, 64] });
defineOre({ id: "overworld_underground_block_energy_water_ore", block: block_energy_water_ore, replaces: stone,
  biomes: b => b.overworld, size: 4, attempts: 8, height: [0, 64] });
defineOre({ id: "overworld_underground_block_magic_barrier_ore", block: block_magic_barrier_ore, replaces: stone,
  biomes: b => b.overworld, size: 4, attempts: 4, height: [0, 16] });
defineOre({ id: "overworld_underground_block_magic_equipment_ore", block: block_magic_equipment_ore, replaces: stone,
  biomes: b => b.overworld, size: 4, attempts: 4, height: [0, 16] });
defineOre({ id: "overworld_underground_block_magic_forget_ore", block: block_magic_forget_ore, replaces: stone,
  biomes: b => b.overworld, size: 4, attempts: 4, height: [0, 16] });
defineOre({ id: "overworld_underground_block_magic_ink_ore", block: block_magic_ink_ore, replaces: stone,
  biomes: b => b.overworld, size: 4, attempts: 4, height: [0, 16] });
defineOre({ id: "overworld_underground_block_senior_boundary_ore", block: block_senior_boundary_ore, replaces: stone,
  biomes: b => b.overworld, size: 2, attempts: 4, height: [-20, 8] });
defineOre({ id: "overworld_underground_block_senior_equipment_ore", block: block_senior_equipment_ore, replaces: stone,
  biomes: b => b.overworld, size: 2, attempts: 4, height: [-20, 8] });
defineOre({ id: "overworld_underground_block_senior_forget_ore", block: block_senior_forget_ore, replaces: stone,
  biomes: b => b.overworld, size: 2, attempts: 4, height: [-20, 8] });
defineOre({ id: "overworld_underground_block_senior_ink_ore", block: block_senior_ink_ore, replaces: stone,
  biomes: b => b.overworld, size: 2, attempts: 4, height: [-20, 8] });
defineOre({ id: "overworld_underground_block_senior_seal_ore", block: block_senior_seal_ore, replaces: stone,
  biomes: b => b.overworld, size: 2, attempts: 4, height: [-20, 8] });
defineOre({ id: "overworld_underground_block_senior_water_ore", block: block_senior_water_ore, replaces: stone,
  biomes: b => b.overworld, size: 2, attempts: 4, height: [-20, 8] });

defineRecipe({
  id: "base_core_a", kind: "shaped", pattern: ["###", "#Y#", "###"],
  key: { "#": drops.item_mineral_senior_equipment, "Y": vanillaItems.nether_star }, result: base_core_a,
});
defineRecipe({
  id: "base_core_b", kind: "shaped", pattern: ["###", "#Y#", "###"],
  key: { "#": drops.item_mineral_senior_equipment, "Y": base_core_a }, result: base_core_b,
});
defineRecipe({
  id: "base_core_c", kind: "shaped", pattern: ["###", "#Y#", "###"],
  key: { "#": drops.item_mineral_senior_equipment, "Y": base_core_b }, result: base_core_c,
});
defineRecipe({
  id: "base_core_d", kind: "shaped", pattern: ["###", "#Y#", "###"],
  key: { "#": drops.item_mineral_senior_equipment, "Y": base_core_c }, result: base_core_d,
});
defineRecipe({
  id: "base_core_e", kind: "shaped", pattern: ["#X#", "#Y#", "#X#"],
  key: { "#": drops.item_mineral_senior_equipment, "Y": base_core_d, "X": block_senior_equipment }, result: base_core_e,
});
defineRecipe({
  id: "base_core_f", kind: "shaped", pattern: ["###", "#Y#", "###"],
  key: { "#": vanillaItems.gold_block, "Y": base_core_e }, result: base_core_f,
});
defineRecipe({
  id: "base_core_g", kind: "shaped", pattern: ["#X#", "XYX", "#X#"],
  key: { "#": drops.item_mineral_senior_equipment, "Y": base_core_f, "X": block_senior_equipment }, result: base_core_g,
});
defineRecipe({
  id: "block_energy_boundary", kind: "shaped", pattern: ["###", "###", "###"],
  key: { "#": drops.item_mineral_energy_boundary }, result: block_energy_boundary,
});
defineRecipe({ id: "block_energy_boundary_ore", kind: "smelting",
  ingredient: block_energy_boundary_ore, result: drops.item_mineral_energy_boundary });
defineRecipe({ id: "block_energy_boundary_ore_blasting", kind: "blasting",
  ingredient: block_energy_boundary_ore, result: drops.item_mineral_energy_boundary });
defineRecipe({
  id: "block_energy_seal", kind: "shaped", pattern: ["###", "###", "###"],
  key: { "#": mineral_energy_seal }, result: block_energy_seal,
});
defineRecipe({ id: "block_energy_seal_ore", kind: "smelting",
  ingredient: block_energy_seal_ore, result: mineral_energy_seal });
defineRecipe({ id: "block_energy_seal_ore_blasting", kind: "blasting",
  ingredient: block_energy_seal_ore, result: mineral_energy_seal });
defineRecipe({
  id: "block_energy_water", kind: "shaped", pattern: ["###", "###", "###"],
  key: { "#": drops.item_mineral_energy_water }, result: block_energy_water,
});
defineRecipe({ id: "block_energy_water_ore", kind: "smelting",
  ingredient: block_energy_water_ore, result: drops.item_mineral_energy_water });
defineRecipe({ id: "block_energy_water_ore_blasting", kind: "blasting",
  ingredient: block_energy_water_ore, result: drops.item_mineral_energy_water });
defineRecipe({
  id: "block_magic_barrier", kind: "shaped", pattern: ["###", "###", "###"],
  key: { "#": drops.item_mineral_magic_barrier }, result: block_magic_barrier,
});
defineRecipe({ id: "block_magic_barrier_ore", kind: "smelting",
  ingredient: block_magic_barrier_ore, result: drops.item_mineral_magic_barrier });
defineRecipe({ id: "block_magic_barrier_ore_blasting", kind: "blasting",
  ingredient: block_magic_barrier_ore, result: drops.item_mineral_magic_barrier });
defineRecipe({
  id: "block_magic_equipment", kind: "shaped", pattern: ["###", "###", "###"],
  key: { "#": drops.item_mineral_magic_equipment }, result: block_magic_equipment,
});
defineRecipe({ id: "block_magic_equipment_ore", kind: "smelting",
  ingredient: block_magic_equipment_ore, result: drops.item_mineral_magic_equipment });
defineRecipe({ id: "block_magic_equipment_ore_blasting", kind: "blasting",
  ingredient: block_magic_equipment_ore, result: drops.item_mineral_magic_equipment });
defineRecipe({
  id: "block_magic_forget", kind: "shaped", pattern: ["###", "###", "###"],
  key: { "#": drops.item_mineral_magic_forget }, result: block_magic_forget,
});
defineRecipe({ id: "block_magic_forget_ore", kind: "smelting",
  ingredient: block_magic_forget_ore, result: drops.item_mineral_magic_forget });
defineRecipe({ id: "block_magic_forget_ore_blasting", kind: "blasting",
  ingredient: block_magic_forget_ore, result: drops.item_mineral_magic_forget });
defineRecipe({
  id: "block_magic_ink", kind: "shaped", pattern: ["###", "###", "###"],
  key: { "#": drops.item_mineral_magic_ink }, result: block_magic_ink,
});
defineRecipe({ id: "block_magic_ink_ore", kind: "smelting",
  ingredient: block_magic_ink_ore, result: drops.item_mineral_magic_ink });
defineRecipe({ id: "block_magic_ink_ore_blasting", kind: "blasting",
  ingredient: block_magic_ink_ore, result: drops.item_mineral_magic_ink });
defineRecipe({
  id: "block_senior_boundary", kind: "shaped", pattern: ["###", "###", "###"],
  key: { "#": drops.item_mineral_senior_boundary }, result: block_senior_boundary,
});
defineRecipe({
  id: "block_senior_boundary_ore", kind: "shaped", pattern: ["###", "#Y#", "###"],
  key: { "#": drops.item_mineral_energy_boundary, "Y": vanillaItems.diamond }, result: block_senior_boundary_ore,
});
defineRecipe({ id: "block_senior_boundary_ore_out", kind: "smelting",
  ingredient: block_senior_boundary_ore, result: drops.item_mineral_senior_boundary });
defineRecipe({ id: "block_senior_boundary_ore_out_blasting", kind: "blasting",
  ingredient: block_senior_boundary_ore, result: drops.item_mineral_senior_boundary });
defineRecipe({
  id: "block_senior_equipment", kind: "shaped", pattern: ["###", "###", "###"],
  key: { "#": drops.item_mineral_senior_equipment }, result: block_senior_equipment,
});
defineRecipe({
  id: "block_senior_equipment_ore", kind: "shaped", pattern: ["###", "#Y#", "###"],
  key: { "#": drops.item_mineral_magic_equipment, "Y": vanillaItems.diamond }, result: block_senior_equipment_ore,
});
defineRecipe({ id: "block_senior_equipment_ore_out", kind: "smelting",
  ingredient: block_senior_equipment_ore, result: drops.item_mineral_senior_equipment });
defineRecipe({ id: "block_senior_equipment_ore_out_blasting", kind: "blasting",
  ingredient: block_senior_equipment_ore, result: drops.item_mineral_senior_equipment });
defineRecipe({
  id: "block_senior_forget", kind: "shaped", pattern: ["###", "###", "###"],
  key: { "#": drops.item_mineral_senior_forget }, result: block_senior_forget,
});
defineRecipe({
  id: "block_senior_forget_ore", kind: "shaped", pattern: ["###", "#Y#", "###"],
  key: { "#": drops.item_mineral_magic_forget, "Y": vanillaItems.diamond }, result: block_senior_forget_ore,
});
defineRecipe({ id: "block_senior_forget_ore_out", kind: "smelting",
  ingredient: block_senior_forget_ore, result: drops.item_mineral_senior_forget });
defineRecipe({ id: "block_senior_forget_ore_out_blasting", kind: "blasting",
  ingredient: block_senior_forget_ore, result: drops.item_mineral_senior_forget });
defineRecipe({
  id: "block_senior_ink", kind: "shaped", pattern: ["###", "###", "###"],
  key: { "#": drops.item_mineral_senior_ink }, result: block_senior_ink,
});
defineRecipe({
  id: "block_senior_ink_ore", kind: "shaped", pattern: ["###", "#Y#", "###"],
  key: { "#": drops.item_mineral_magic_ink, "Y": vanillaItems.diamond }, result: block_senior_ink_ore,
});
defineRecipe({ id: "block_senior_ink_ore_out", kind: "smelting",
  ingredient: block_senior_ink_ore, result: drops.item_mineral_senior_ink });
defineRecipe({ id: "block_senior_ink_ore_out_blasting", kind: "blasting",
  ingredient: block_senior_ink_ore, result: drops.item_mineral_senior_ink });
defineRecipe({
  id: "block_senior_seal", kind: "shaped", pattern: ["###", "###", "###"],
  key: { "#": mineral_senior_seal }, result: block_senior_seal,
});
defineRecipe({
  id: "block_senior_seal_ore", kind: "shaped", pattern: ["###", "#Y#", "###"],
  key: { "#": mineral_energy_seal, "Y": vanillaItems.diamond }, result: block_senior_seal_ore,
});
defineRecipe({ id: "block_senior_seal_ore_out", kind: "smelting",
  ingredient: block_senior_seal_ore, result: mineral_senior_seal });
defineRecipe({ id: "block_senior_seal_ore_out_blasting", kind: "blasting",
  ingredient: block_senior_seal_ore, result: mineral_senior_seal });
defineRecipe({
  id: "block_senior_water", kind: "shaped", pattern: ["###", "###", "###"],
  key: { "#": drops.item_mineral_senior_water }, result: block_senior_water,
});
defineRecipe({
  id: "block_senior_water_ore", kind: "shaped", pattern: ["###", "#Y#", "###"],
  key: { "#": drops.item_mineral_energy_water, "Y": vanillaItems.diamond }, result: block_senior_water_ore,
});
defineRecipe({ id: "block_senior_water_ore_out", kind: "smelting",
  ingredient: block_senior_water_ore, result: drops.item_mineral_senior_water });
defineRecipe({ id: "block_senior_water_ore_out_blasting", kind: "blasting",
  ingredient: block_senior_water_ore, result: drops.item_mineral_senior_water });
defineRecipe({
  id: "crystal_evolution", kind: "shaped", pattern: ["###", "#Y#", "###"],
  key: { "#": vanillaItems.gold_ingot, "Y": vanillaItems.emerald }, result: crystal_evolution,
});
defineRecipe({
  id: "crystal_fuse", kind: "shaped", pattern: ["###", "#Y#", "###"],
  key: { "#": drops.item_mineral_senior_equipment, "Y": vanillaItems.end_crystal }, result: crystal_fuse,
});
defineRecipe({
  id: "element_base", kind: "shaped", pattern: [" # ", "#Y#", " # "],
  key: { "#": vanillaItems.diamond, "Y": vanillaItems.obsidian }, result: element_base,
});
defineRecipe({
  id: "element_bluemark", kind: "shaped", pattern: ["###", "#Y#", "#X#"],
  key: { "#": vanillaItems.diamond, "Y": element_base, "X": crystal_evolution }, result: element_bluemark,
});
defineRecipe({
  id: "element_bright", kind: "shaped", pattern: ["###", "#Y#", "#X#"],
  key: { "#": vanillaItems.glowstone_dust, "Y": element_base, "X": crystal_evolution }, result: element_bright,
});
defineRecipe({
  id: "element_fire", kind: "shaped", pattern: ["###", "#Y#", "#X#"],
  key: { "#": vanillaItems.flint_and_steel, "Y": element_base, "X": crystal_evolution }, result: drops.item_element_flame,
});
defineRecipe({
  id: "element_frost", kind: "shaped", pattern: ["###", "#Y#", "#X#"],
  key: { "#": vanillaItems.ice, "Y": element_base, "X": crystal_evolution }, result: element_frost,
});
defineRecipe({
  id: "element_soil", kind: "shaped", pattern: ["###", "#Y#", "#X#"],
  key: { "#": vanillaItems.stone, "Y": element_base, "X": crystal_evolution }, result: element_soil,
});
defineRecipe({
  id: "element_summon", kind: "shaped", pattern: ["###", "#Y#", "#X#"],
  key: { "#": vanillaItems.gold_ingot, "Y": element_base, "X": crystal_evolution }, result: element_summon,
});
defineRecipe({
  id: "element_wind", kind: "shaped", pattern: ["###", "#Y#", "#X#"],
  key: { "#": vanillaItems.sand, "Y": element_base, "X": crystal_evolution }, result: element_wind,
});
defineRecipe({
  id: "mineral_energy_boundary", kind: "shaped", pattern: ["#"],
  key: { "#": block_energy_boundary }, result: { item: drops.item_mineral_energy_boundary, count: 9 },
});
defineRecipe({
  id: "mineral_energy_seal", kind: "shaped", pattern: ["#"],
  key: { "#": block_energy_seal }, result: { item: mineral_energy_seal, count: 9 },
});
defineRecipe({
  id: "mineral_energy_water", kind: "shaped", pattern: ["#"],
  key: { "#": block_energy_water }, result: { item: drops.item_mineral_energy_water, count: 9 },
});
defineRecipe({
  id: "mineral_magic_barrier", kind: "shaped", pattern: ["#"],
  key: { "#": block_magic_barrier }, result: { item: drops.item_mineral_magic_barrier, count: 9 },
});
defineRecipe({
  id: "mineral_magic_equipment", kind: "shaped", pattern: ["#"],
  key: { "#": block_magic_equipment }, result: { item: drops.item_mineral_magic_equipment, count: 9 },
});
defineRecipe({
  id: "mineral_magic_forget", kind: "shaped", pattern: ["#"],
  key: { "#": block_magic_forget }, result: { item: drops.item_mineral_magic_forget, count: 9 },
});
defineRecipe({
  id: "mineral_magic_ink", kind: "shaped", pattern: ["#"],
  key: { "#": block_magic_ink }, result: { item: drops.item_mineral_magic_ink, count: 9 },
});
defineRecipe({
  id: "mineral_senior_boundary", kind: "shaped", pattern: ["#"],
  key: { "#": block_senior_boundary }, result: { item: drops.item_mineral_senior_boundary, count: 9 },
});
defineRecipe({
  id: "mineral_senior_equipment", kind: "shaped", pattern: ["#"],
  key: { "#": block_senior_equipment }, result: { item: drops.item_mineral_senior_equipment, count: 9 },
});
defineRecipe({
  id: "mineral_senior_forget", kind: "shaped", pattern: ["#"],
  key: { "#": block_senior_forget }, result: { item: drops.item_mineral_senior_forget, count: 9 },
});
defineRecipe({
  id: "mineral_senior_ink", kind: "shaped", pattern: ["#"],
  key: { "#": block_senior_ink }, result: { item: drops.item_mineral_senior_ink, count: 9 },
});
defineRecipe({
  id: "mineral_senior_seal", kind: "shaped", pattern: ["#"],
  key: { "#": block_senior_seal }, result: { item: mineral_senior_seal, count: 9 },
});
defineRecipe({
  id: "mineral_senior_water", kind: "shaped", pattern: ["#"],
  key: { "#": block_senior_water }, result: { item: drops.item_mineral_senior_water, count: 9 },
});
