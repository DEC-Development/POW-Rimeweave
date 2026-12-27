import * as refs from "../references.mts";
import * as crops from "../../blocks/crops.mts";
import { item, type ItemInstance, type ItemUseOnBlockEvent } from "@dec-development/rimeweave/item";
import type { Player } from "@dec-development/rimeweave/runtime";
import { place } from "../use.mts";
import { seed } from "../../creative.mts";

const seedDefaults = {
  creative: seed,
  use: { animation: "eat" },
  compostChance: 0.3,
  maxStackSize: 64,
} as const;

type SeedTrait = { onUseOnBlock(self: ItemInstance, player: Player, event: ItemUseOnBlockEvent): void };

function onUseOnBlock(
  self: ItemInstance,
  player: Player,
  { block }: ItemUseOnBlockEvent,
  substrates: readonly string[] = ["minecraft:farmland"],
) {
  const target = self.definition.blockPlacer;
  if (!target || typeof target === "string") return;
  place(self, player, block, { block: target }, substrates);
}

const plantOnFarmland = { onUseOnBlock };
const plantOnGrass: SeedTrait = {
  onUseOnBlock: (...args) => onUseOnBlock(...args, ["minecraft:grass"]),
};
const plantOnNetherrackOrCrimsonNylium: SeedTrait = {
  onUseOnBlock: (...args) => onUseOnBlock(...args, ["minecraft:netherrack", "minecraft:crimson_nylium"]),
};
const plantOnFarmlandOrPodzol: SeedTrait = {
  onUseOnBlock: (...args) => onUseOnBlock(...args, ["minecraft:farmland", "minecraft:podzol"]),
};

export const item_bizarre_chilli_seeds = item(refs.item_bizarre_chilli_seeds, {
  base: seedDefaults,
  traits: [plantOnFarmland],
  blockPlacer: crops.block_bizarre_chilli_crop,
  name: "奇异椒种子",
  texture: "textures/items/bizarre_chilli_seeds",
});

export const item_corn_seeds = item("corn_seeds", {
  base: seedDefaults,
  traits: [plantOnFarmland],
  blockPlacer: crops.block_corn_crop,
  name: "玉米粒",
  texture: "textures/items/corn_seeds",
});

export const item_experience_flower_seeds = item(refs.item_experience_flower_seeds, {
  base: seedDefaults,
  traits: [plantOnGrass],
  blockPlacer: crops.block_experience_flower_crop,
  name: "经验花种",
  texture: "textures/items/experience_flower_seeds",
});

export const item_fritillary_seeds = item("fritillary_seeds", {
  base: seedDefaults,
  traits: [plantOnFarmland],
  blockPlacer: crops.block_fritillary_crop,
  name: "贝母种子",
  texture: "textures/items/fritillary_seeds",
});

export const item_houttuynia_seeds = item(refs.item_houttuynia_seeds, {
  base: seedDefaults,
  traits: [plantOnGrass],
  blockPlacer: crops.block_houttuynia_crop,
  name: "折耳根种子",
  texture: "textures/items/houttuynia_seeds",
});

export const item_lava_flower_seeds = item(refs.item_lava_flower_seeds, {
  base: seedDefaults,
  traits: [plantOnNetherrackOrCrimsonNylium],
  blockPlacer: crops.block_lava_flower_crop,
  compostChance: 0.4,
  name: "岩浆花种子",
  texture: "textures/items/lava_flower_seeds",
});

export const item_leek_seeds = item(refs.item_leek_seeds, {
  base: seedDefaults,
  traits: [plantOnFarmland],
  blockPlacer: crops.block_leek_crop,
  name: "韭菜种子",
  texture: "textures/items/leek_seeds",
});

export const item_mooli_seeds = item(refs.item_mooli_seeds, {
  base: seedDefaults,
  traits: [plantOnFarmland],
  blockPlacer: crops.block_mooli_crop,
  name: "白萝卜种子",
  texture: "textures/items/mooli_seeds",
});

export const item_rice_seeds = item(refs.item_rice_seeds, {
  base: seedDefaults,
  traits: [plantOnFarmland],
  blockPlacer: crops.block_rice_crop,
  name: "水稻种子",
  texture: "textures/items/rice_seeds",
});

export const item_soybean = item(refs.item_soybean, {
  base: seedDefaults,
  traits: [plantOnFarmlandOrPodzol],
  blockPlacer: crops.block_soybean_crop,
  compostChance: 0.5,
  name: "大豆",
  texture: "textures/items/soybean",
  food: {
    nutrition: 1,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 20,
    animation: "eat",
  },
});
