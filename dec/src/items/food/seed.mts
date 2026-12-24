import {
  block_bizarre_chilli_crop,
  block_corn_crop,
  block_experience_flower_crop,
  block_fritillary_crop,
  block_houttuynia_crop,
  block_lava_flower_crop,
  block_leek_crop,
  block_mooli_crop,
  block_rice_crop,
  block_soybean_crop,
} from "../../content.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { place } from "../../player.mts";
import { seed } from "../../creative.mts";

// ex_items/bizarre_chilli_seeds.json
export const item_bizarre_chilli_seeds = defineItem({
  creative: seed,
  blockPlacer: block_bizarre_chilli_crop,
  use: { animation: "eat" },
  id: "bizarre_chilli_seeds",
  compostChance: 0.3,
  displayName: "奇异椒种子",
  texture: "textures/items/bizarre_chilli_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_bizarre_chilli_crop }, ["minecraft:farmland"]);
  },
});

// ex_items/corn_seeds.json
export const item_corn_seeds = defineItem({
  creative: seed,
  blockPlacer: block_corn_crop,
  use: { animation: "eat" },
  id: "corn_seeds",
  compostChance: 0.3,
  displayName: "玉米粒",
  texture: "textures/items/corn_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_corn_crop }, ["minecraft:farmland"]);
  },
});

// ex_items/experience_flower_seeds.json
export const item_experience_flower_seeds = defineItem({
  creative: seed,
  blockPlacer: block_experience_flower_crop,
  use: { animation: "eat" },
  id: "experience_flower_seeds",
  compostChance: 0.3,
  displayName: "经验花种",
  texture: "textures/items/experience_flower_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_experience_flower_crop }, ["minecraft:grass"]);
  },
});

// ex_items/fritillary_seeds.json
export const item_fritillary_seeds = defineItem({
  creative: seed,
  blockPlacer: block_fritillary_crop,
  use: { animation: "eat" },
  id: "fritillary_seeds",
  compostChance: 0.3,
  displayName: "贝母种子",
  texture: "textures/items/fritillary_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_fritillary_crop }, ["minecraft:farmland"]);
  },
});

// ex_items/houttuynia_seeds.json
export const item_houttuynia_seeds = defineItem({
  creative: seed,
  blockPlacer: block_houttuynia_crop,
  use: { animation: "eat" },
  id: "houttuynia_seeds",
  compostChance: 0.3,
  displayName: "折耳根种子",
  texture: "textures/items/houttuynia_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_houttuynia_crop }, ["minecraft:grass"]);
  },
});

// ex_items/lava_flower_seeds.json
export const item_lava_flower_seeds = defineItem({
  creative: seed,
  blockPlacer: block_lava_flower_crop,
  use: { animation: "eat" },
  id: "lava_flower_seeds",
  compostChance: 0.4,
  displayName: "岩浆花种子",
  texture: "textures/items/lava_flower_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_lava_flower_crop }, [
      "minecraft:netherrack",
      "minecraft:crimson_nylium",
    ]);
  },
});

// ex_items/leek_seeds.json
export const item_leek_seeds = defineItem({
  creative: seed,
  blockPlacer: block_leek_crop,
  use: { animation: "eat" },
  id: "leek_seeds",
  compostChance: 0.3,
  displayName: "韭菜种子",
  texture: "textures/items/leek_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_leek_crop }, ["minecraft:farmland"]);
  },
});

// ex_items/mooli_seeds.json
export const item_mooli_seeds = defineItem({
  creative: seed,
  blockPlacer: block_mooli_crop,
  use: { animation: "eat" },
  id: "mooli_seeds",
  compostChance: 0.3,
  displayName: "白萝卜种子",
  texture: "textures/items/mooli_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_mooli_crop }, ["minecraft:farmland"]);
  },
});

// ex_items/rice_seeds.json
export const item_rice_seeds = defineItem({
  creative: seed,
  blockPlacer: block_rice_crop,
  use: { animation: "eat" },
  id: "rice_seeds",
  compostChance: 0.3,
  displayName: "水稻种子",
  texture: "textures/items/rice_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_rice_crop }, ["minecraft:farmland"]);
  },
});

// ex_items/soybean.json
export const item_soybean = defineItem({
  creative: seed,
  blockPlacer: block_soybean_crop,
  id: "soybean",
  compostChance: 0.5,
  displayName: "大豆",
  texture: "textures/items/soybean",
  maxStackSize: 64,
  food: {
    nutrition: 1,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 20,
    animation: "eat",
  },
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_soybean_crop }, ["minecraft:farmland", "minecraft:podzol"]);
  },
});
