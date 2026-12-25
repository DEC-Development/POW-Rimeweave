import * as refs from "../references.mts";
import * as crops from "../../blocks/crops.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { place } from "../use.mts";
import { seed } from "../../creative.mts";

export const item_bizarre_chilli_seeds = defineItem({
  creative: seed,
  blockPlacer: crops.block_bizarre_chilli_crop,
  use: { animation: "eat" },
  ...refs.item_bizarre_chilli_seeds,
  compostChance: 0.3,
  displayName: "奇异椒种子",
  texture: "textures/items/bizarre_chilli_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_bizarre_chilli_crop }, ["minecraft:farmland"]);
  },
});

export const item_corn_seeds = defineItem({
  creative: seed,
  blockPlacer: crops.block_corn_crop,
  use: { animation: "eat" },
  id: "corn_seeds",
  compostChance: 0.3,
  displayName: "玉米粒",
  texture: "textures/items/corn_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_corn_crop }, ["minecraft:farmland"]);
  },
});

export const item_experience_flower_seeds = defineItem({
  creative: seed,
  blockPlacer: crops.block_experience_flower_crop,
  use: { animation: "eat" },
  ...refs.item_experience_flower_seeds,
  compostChance: 0.3,
  displayName: "经验花种",
  texture: "textures/items/experience_flower_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_experience_flower_crop }, ["minecraft:grass"]);
  },
});

export const item_fritillary_seeds = defineItem({
  creative: seed,
  blockPlacer: crops.block_fritillary_crop,
  use: { animation: "eat" },
  id: "fritillary_seeds",
  compostChance: 0.3,
  displayName: "贝母种子",
  texture: "textures/items/fritillary_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_fritillary_crop }, ["minecraft:farmland"]);
  },
});

export const item_houttuynia_seeds = defineItem({
  creative: seed,
  blockPlacer: crops.block_houttuynia_crop,
  use: { animation: "eat" },
  ...refs.item_houttuynia_seeds,
  compostChance: 0.3,
  displayName: "折耳根种子",
  texture: "textures/items/houttuynia_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_houttuynia_crop }, ["minecraft:grass"]);
  },
});

export const item_lava_flower_seeds = defineItem({
  creative: seed,
  blockPlacer: crops.block_lava_flower_crop,
  use: { animation: "eat" },
  ...refs.item_lava_flower_seeds,
  compostChance: 0.4,
  displayName: "岩浆花种子",
  texture: "textures/items/lava_flower_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_lava_flower_crop }, [
      "minecraft:netherrack",
      "minecraft:crimson_nylium",
    ]);
  },
});

export const item_leek_seeds = defineItem({
  creative: seed,
  blockPlacer: crops.block_leek_crop,
  use: { animation: "eat" },
  ...refs.item_leek_seeds,
  compostChance: 0.3,
  displayName: "韭菜种子",
  texture: "textures/items/leek_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_leek_crop }, ["minecraft:farmland"]);
  },
});

export const item_mooli_seeds = defineItem({
  creative: seed,
  blockPlacer: crops.block_mooli_crop,
  use: { animation: "eat" },
  ...refs.item_mooli_seeds,
  compostChance: 0.3,
  displayName: "白萝卜种子",
  texture: "textures/items/mooli_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_mooli_crop }, ["minecraft:farmland"]);
  },
});

export const item_rice_seeds = defineItem({
  creative: seed,
  blockPlacer: crops.block_rice_crop,
  use: { animation: "eat" },
  ...refs.item_rice_seeds,
  compostChance: 0.3,
  displayName: "水稻种子",
  texture: "textures/items/rice_seeds",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_rice_crop }, ["minecraft:farmland"]);
  },
});

export const item_soybean = defineItem({
  creative: seed,
  blockPlacer: crops.block_soybean_crop,
  ...refs.item_soybean,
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
    place(self, player, block, { block: crops.block_soybean_crop }, ["minecraft:farmland", "minecraft:podzol"]);
  },
});
