import { block_ash, block_lurk_block, block_lurk_end_stone } from "../../blocks/construction.mts";
import * as refs from "../references.mts";
import * as crops from "../../blocks/crops.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { place } from "../use.mts";
import { flower } from "../../creative.mts";

export const item_baby_blue_eyes_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_baby_blue_eyes_flower_crop,
  ...refs.item_baby_blue_eyes_flower,
  displayName: "喜林草",
  texture: "textures/items/baby_blue_eyes_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_baby_blue_eyes_flower_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
    ]);
  },
});

export const item_balloon_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_balloon_flower_crop,
  ...refs.item_balloon_flower,
  displayName: "桔梗花",
  texture: "textures/items/balloon_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_balloon_flower_crop }, [
      "minecraft:stone",
      "minecraft:snow",
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:gravel",
    ]);
  },
});

export const item_breeze_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_breeze_flower_crop,
  ...refs.item_breeze_flower,
  displayName: "微风之歌",
  texture: "textures/items/breeze_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_breeze_flower_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:podzol",
    ]);
  },
});

export const item_butter_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_butter_flower_crop,
  ...refs.item_butter_flower,
  displayName: "黄油郁金香",
  texture: "textures/items/butter_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_butter_flower_crop }, ["minecraft:grass", "minecraft:dirt"]);
  },
});

export const item_butterfly_pea = defineItem({
  creative: flower,
  blockPlacer: crops.block_butterfly_pea_crop,
  ...refs.item_butterfly_pea,
  displayName: "蝴蝶豌豆花",
  texture: "textures/items/butterfly_pea",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_butterfly_pea_crop }, ["minecraft:grass", "minecraft:dirt"]);
  },
});

export const item_cloud_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_cloud_flower_crop,
  ...refs.item_cloud_flower,
  displayName: "坠云",
  texture: "textures/items/cloud_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_cloud_flower_crop }, [
      "minecraft:stone",
      "minecraft:snow",
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:gravel",
    ]);
  },
});

export const item_crinum = defineItem({
  creative: flower,
  blockPlacer: crops.block_crinum_crop,
  ...refs.item_crinum,
  displayName: "海百合",
  texture: "textures/items/crinum",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_crinum_crop }, ["minecraft:grass", "minecraft:dirt"]);
  },
});

export const item_dandelion = defineItem({
  creative: flower,
  blockPlacer: crops.block_dandelion_crop,
  ...refs.item_dandelion,
  displayName: "蒲公英花苞",
  texture: "textures/items/dandelion",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_dandelion_crop }, ["minecraft:grass", "minecraft:dirt"]);
  },
});

export const item_deep_dandelion = defineItem({
  creative: flower,
  blockPlacer: crops.block_deep_dandelion_crop,
  ...refs.item_deep_dandelion,
  displayName: "深渊蒲公英",
  texture: "textures/items/deep_dandelion",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_deep_dandelion_crop }, [
      block_ash,
      "minecraft:soul_sand",
      "minecraft:soul_soil",
    ]);
  },
});

export const item_depart_grass = defineItem({
  creative: flower,
  blockPlacer: crops.block_depart_grass_crop,
  ...refs.item_depart_grass,
  displayName: "相思草",
  texture: "textures/items/depart_grass",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_depart_grass_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:podzol",
    ]);
  },
});

export const item_desert_fan_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_desert_fan_flower_crop,
  ...refs.item_desert_fan_flower,
  displayName: "沙扇花",
  texture: "textures/items/desert_fan_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_desert_fan_flower_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:sand",
      "minecraft:gravel",
    ]);
  },
});

export const item_fan_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_fan_flower_crop,
  ...refs.item_fan_flower,
  displayName: "扇叶菊",
  texture: "textures/items/fan_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_fan_flower_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:clay",
      "minecraft:moss_block",
    ]);
  },
});

export const item_frozen_mirror_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_frozen_mirror_flower_crop,
  ...refs.item_frozen_mirror_flower,
  displayName: "冰镜花",
  texture: "textures/items/frozen_mirror_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_frozen_mirror_flower_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:snow",
    ]);
  },
});

export const item_gold_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_gold_flower_crop,
  id: "gold_flower",
  displayName: "金钱子",
  texture: "textures/items/gold_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_gold_flower_crop }, [
      "minecraft:netherrack",
      "minecraft:nether_wart_block",
      "minecraft:crimson_nylium",
    ]);
  },
});

export const item_hammer_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_hammer_flower_crop,
  ...refs.item_hammer_flower,
  displayName: "碧十字",
  texture: "textures/items/hammer_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_hammer_flower_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:podzol",
    ]);
  },
});

export const item_lamp_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_lamp_flower_crop,
  ...refs.item_lamp_flower,
  displayName: "灯笼花",
  texture: "textures/items/lamp_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_lamp_flower_crop }, ["minecraft:grass", "minecraft:dirt"]);
  },
});

export const item_leaves_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_leaves_flower_crop,
  ...refs.item_leaves_flower,
  displayName: "绿叶花",
  texture: "textures/items/leaves_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_leaves_flower_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:clay",
      "minecraft:moss_block",
    ]);
  },
});

export const item_lurk_bud = defineItem({
  creative: flower,
  blockPlacer: crops.block_lurk_bud_crop,
  ...refs.item_lurk_bud,
  displayName: "潜声芽",
  texture: "textures/items/lurk_bud",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_lurk_bud_crop }, [
      block_lurk_block,
      block_lurk_end_stone,
      "minecraft:end_stone",
    ]);
  },
});

export const item_lurk_fruit = defineItem({
  creative: flower,
  blockPlacer: crops.block_lurk_fruit_crop,
  ...refs.item_lurk_fruit,
  displayName: "潜声果",
  texture: "textures/items/lurk_fruit",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_lurk_fruit_crop }, [
      block_lurk_block,
      block_lurk_end_stone,
      "minecraft:end_stone",
    ]);
  },
});

export const item_lurk_orchid = defineItem({
  creative: flower,
  blockPlacer: crops.block_lurk_orchid_crop,
  ...refs.item_lurk_orchid,
  displayName: "潜声兰",
  texture: "textures/items/lurk_orchid",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_lurk_orchid_crop }, [
      block_lurk_block,
      block_lurk_end_stone,
      "minecraft:end_stone",
    ]);
  },
});

export const item_maple_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_maple_flower_crop,
  ...refs.item_maple_flower,
  displayName: "绫枫花",
  texture: "textures/items/maple_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_maple_flower_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:snow",
    ]);
  },
});

export const item_mock_strawberry = defineItem({
  creative: flower,
  blockPlacer: crops.block_mock_strawberry_crop,
  ...refs.item_mock_strawberry,
  displayName: "蛇莓",
  texture: "textures/items/mock_strawberry",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_mock_strawberry_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:mud",
      "minecraft:muddy_mangrove_roots",
    ]);
  },
});

export const item_mouth_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_mouth_flower_crop,
  ...refs.item_mouth_flower,
  displayName: "嘴唇花",
  texture: "textures/items/mouth_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_mouth_flower_crop }, ["minecraft:grass", "minecraft:dirt"]);
  },
});

export const item_nether_dandelion = defineItem({
  creative: flower,
  blockPlacer: crops.block_nether_dandelion_crop,
  id: "nether_dandelion",
  displayName: "地狱蒲公英",
  texture: "textures/items/nether_dandelion",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_nether_dandelion_crop }, [
      "minecraft:netherrack",
      "minecraft:nether_wart_block",
      "minecraft:crimson_nylium",
    ]);
  },
});

export const item_nether_stick_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_nether_stick_flower_crop,
  id: "nether_stick_flower",
  displayName: "矮棍花",
  texture: "textures/items/nether_stick_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_nether_stick_flower_crop }, [
      "minecraft:netherrack",
      "minecraft:nether_wart_block",
      "minecraft:crimson_nylium",
    ]);
  },
});

export const item_pink_dandelion = defineItem({
  creative: flower,
  blockPlacer: crops.block_pink_dandelion_crop,
  ...refs.item_pink_dandelion,
  displayName: "星云蒲公英",
  texture: "textures/items/pink_dandelion",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_pink_dandelion_crop }, ["minecraft:grass", "minecraft:dirt"]);
  },
});

export const item_pink_fan_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_pink_fan_flower_crop,
  ...refs.item_pink_fan_flower,
  displayName: "粉扇花",
  texture: "textures/items/pink_fan_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_pink_fan_flower_crop }, ["minecraft:grass", "minecraft:dirt"]);
  },
});

export const item_red_spider_lily = defineItem({
  creative: flower,
  blockPlacer: crops.block_red_spider_lily_crop,
  use: { animation: "eat" },
  ...refs.item_red_spider_lily,
  displayName: "绽金彼岸",
  texture: "textures/items/red_spider_lily",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_red_spider_lily_crop }, [
      "minecraft:netherrack",
      "minecraft:crimson_nylium",
      block_ash,
    ]);
  },
});

export const item_rosemary = defineItem({
  creative: flower,
  blockPlacer: crops.block_rosemary_crop,
  ...refs.item_rosemary,
  displayName: "迷迭香",
  texture: "textures/items/rosemary",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_rosemary_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:podzol",
    ]);
  },
});

export const item_russet_grass = defineItem({
  creative: flower,
  blockPlacer: crops.block_russet_grass_crop,
  ...refs.item_russet_grass,
  displayName: "赤褐草",
  texture: "textures/items/russet_grass",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_russet_grass_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:sand",
      "minecraft:gravel",
    ]);
  },
});

export const item_snow_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_snow_flower_crop,
  ...refs.item_snow_flower,
  displayName: "雪地圣女",
  texture: "textures/items/snow_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_snow_flower_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:snow",
    ]);
  },
});

export const item_snow_lotus = defineItem({
  creative: flower,
  blockPlacer: crops.block_snow_lotus_crop,
  use: { animation: "eat" },
  ...refs.item_snow_lotus,
  displayName: "雪莲花",
  texture: "textures/items/snow_lotus",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_snow_lotus_crop }, [
      "minecraft:stone",
      "minecraft:snow",
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:gravel",
    ]);
  },
});

export const item_spark_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_spark_flower_crop,
  ...refs.item_spark_flower,
  displayName: "庭院丁香",
  texture: "textures/items/spark_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_spark_flower_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:podzol",
    ]);
  },
});

export const item_spell_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_spell_flower_crop,
  ...refs.item_spell_flower,
  displayName: "印法花",
  texture: "textures/items/spell_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_spell_flower_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:sand",
      "minecraft:gravel",
    ]);
  },
});

export const item_star_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_star_flower_crop,
  id: "star_flower",
  displayName: "星星花",
  texture: "textures/items/star_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_star_flower_crop }, [
      "minecraft:stone",
      "minecraft:snow",
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:gravel",
    ]);
  },
});

export const item_stick_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_stick_flower_crop,
  ...refs.item_stick_flower,
  displayName: "点星花棒",
  texture: "textures/items/stick_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_stick_flower_crop }, ["minecraft:grass", "minecraft:dirt"]);
  },
});

export const item_thyme = defineItem({
  creative: flower,
  blockPlacer: crops.block_thyme_crop,
  ...refs.item_thyme,
  displayName: "百里香",
  texture: "textures/items/thyme",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_thyme_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:podzol",
    ]);
  },
});

export const item_wither_cone = defineItem({
  creative: flower,
  blockPlacer: crops.block_wither_cone_crop,
  ...refs.item_wither_cone,
  displayName: "枯萎锥",
  texture: "textures/items/wither_cone",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_wither_cone_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:sand",
      "minecraft:gravel",
    ]);
  },
});

export const item_yellow_butterfly_flower = defineItem({
  creative: flower,
  blockPlacer: crops.block_yellow_butterfly_flower_crop,
  ...refs.item_yellow_butterfly_flower,
  displayName: "黄蝴蝶花",
  texture: "textures/items/yellow_butterfly_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: crops.block_yellow_butterfly_flower_crop }, [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:sand",
      "minecraft:gravel",
    ]);
  },
});
