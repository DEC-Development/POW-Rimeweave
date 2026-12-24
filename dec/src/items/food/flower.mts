import { defineItem } from "@dec-development/rimeweave/item";
import { place } from "../../player.mts";
import { flower } from "../../creative.mts";

// ex_items/baby_blue_eyes_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:baby_blue_eyes_flower_crop",
  id: "baby_blue_eyes_flower",
  displayName: "喜林草",
  texture: "textures/items/baby_blue_eyes_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:baby_blue_eyes_flower_crop", [
      "minecraft:grass",
      "minecraft:dirt",
    ]);
  },
});

// ex_items/balloon_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:balloon_flower_crop",
  id: "balloon_flower",
  displayName: "桔梗花",
  texture: "textures/items/balloon_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:balloon_flower_crop", [
      "minecraft:stone",
      "minecraft:snow",
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:gravel",
    ]);
  },
});

// ex_items/breeze_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:breeze_flower_crop",
  id: "breeze_flower",
  displayName: "微风之歌",
  texture: "textures/items/breeze_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:breeze_flower_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:podzol",
    ]);
  },
});

// ex_items/butter_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:butter_flower_crop",
  id: "butter_flower",
  displayName: "黄油郁金香",
  texture: "textures/items/butter_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:butter_flower_crop", ["minecraft:grass", "minecraft:dirt"]);
  },
});

// ex_items/butterfly_pea.json
defineItem({
  creative: flower,
  blockPlacer: "dec:butterfly_pea_crop",
  id: "butterfly_pea",
  displayName: "蝴蝶豌豆花",
  texture: "textures/items/butterfly_pea",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:butterfly_pea_crop", ["minecraft:grass", "minecraft:dirt"]);
  },
});

// ex_items/cloud_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:cloud_flower_crop",
  id: "cloud_flower",
  displayName: "坠云",
  texture: "textures/items/cloud_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:cloud_flower_crop", [
      "minecraft:stone",
      "minecraft:snow",
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:gravel",
    ]);
  },
});

// ex_items/crinum.json
defineItem({
  creative: flower,
  blockPlacer: "dec:crinum_crop",
  id: "crinum",
  displayName: "海百合",
  texture: "textures/items/crinum",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:crinum_crop", ["minecraft:grass", "minecraft:dirt"]);
  },
});

// ex_items/dandelion.json
defineItem({
  creative: flower,
  blockPlacer: "dec:dandelion_crop",
  id: "dandelion",
  displayName: "蒲公英花苞",
  texture: "textures/items/dandelion",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:dandelion_crop", ["minecraft:grass", "minecraft:dirt"]);
  },
});

// ex_items/deep_dandelion.json
defineItem({
  creative: flower,
  blockPlacer: "dec:deep_dandelion_crop",
  id: "deep_dandelion",
  displayName: "深渊蒲公英",
  texture: "textures/items/deep_dandelion",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:deep_dandelion_crop", [
      "dec:ash",
      "minecraft:soul_sand",
      "minecraft:soul_soil",
    ]);
  },
});

// ex_items/depart_grass.json
defineItem({
  creative: flower,
  blockPlacer: "dec:depart_grass_crop",
  id: "depart_grass",
  displayName: "相思草",
  texture: "textures/items/depart_grass",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:depart_grass_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:podzol",
    ]);
  },
});

// ex_items/desert_fan_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:desert_fan_flower_crop",
  id: "desert_fan_flower",
  displayName: "沙扇花",
  texture: "textures/items/desert_fan_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:desert_fan_flower_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:sand",
      "minecraft:gravel",
    ]);
  },
});

// ex_items/fan_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:fan_flower_crop",
  id: "fan_flower",
  displayName: "扇叶菊",
  texture: "textures/items/fan_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:fan_flower_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:clay",
      "minecraft:moss_block",
    ]);
  },
});

// ex_items/frozen_mirror_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:frozen_mirror_flower_crop",
  id: "frozen_mirror_flower",
  displayName: "冰镜花",
  texture: "textures/items/frozen_mirror_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:frozen_mirror_flower_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:snow",
    ]);
  },
});

// ex_items/gold_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:gold_flower_crop",
  id: "gold_flower",
  displayName: "金钱子",
  texture: "textures/items/gold_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:gold_flower_crop", [
      "minecraft:netherrack",
      "minecraft:nether_wart_block",
      "minecraft:crimson_nylium",
    ]);
  },
});

// ex_items/hammer_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:hammer_flower_crop",
  id: "hammer_flower",
  displayName: "碧十字",
  texture: "textures/items/hammer_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:hammer_flower_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:podzol",
    ]);
  },
});

// ex_items/lamp_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:lamp_flower_crop",
  id: "lamp_flower",
  displayName: "灯笼花",
  texture: "textures/items/lamp_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:lamp_flower_crop", ["minecraft:grass", "minecraft:dirt"]);
  },
});

// ex_items/leaves_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:leaves_flower_crop",
  id: "leaves_flower",
  displayName: "绿叶花",
  texture: "textures/items/leaves_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:leaves_flower_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:clay",
      "minecraft:moss_block",
    ]);
  },
});

// ex_items/lurk_bud.json
defineItem({
  creative: flower,
  blockPlacer: "dec:lurk_bud_crop",
  id: "lurk_bud",
  displayName: "潜声芽",
  texture: "textures/items/lurk_bud",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:lurk_bud_crop", [
      "dec:lurk_block",
      "dec:lurk_end_stone",
      "minecraft:end_stone",
    ]);
  },
});

// ex_items/lurk_fruit.json
defineItem({
  creative: flower,
  blockPlacer: "dec:lurk_fruit_crop",
  id: "lurk_fruit",
  displayName: "潜声果",
  texture: "textures/items/lurk_fruit",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:lurk_fruit_crop", [
      "dec:lurk_block",
      "dec:lurk_end_stone",
      "minecraft:end_stone",
    ]);
  },
});

// ex_items/lurk_orchid.json
defineItem({
  creative: flower,
  blockPlacer: "dec:lurk_orchid_crop",
  id: "lurk_orchid",
  displayName: "潜声兰",
  texture: "textures/items/lurk_orchid",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:lurk_orchid_crop", [
      "dec:lurk_block",
      "dec:lurk_end_stone",
      "minecraft:end_stone",
    ]);
  },
});

// ex_items/maple_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:maple_flower_crop",
  id: "maple_flower",
  displayName: "绫枫花",
  texture: "textures/items/maple_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:maple_flower_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:snow",
    ]);
  },
});

// ex_items/mock_strawberry.json
defineItem({
  creative: flower,
  blockPlacer: "dec:mock_strawberry_crop",
  id: "mock_strawberry",
  displayName: "蛇莓",
  texture: "textures/items/mock_strawberry",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:mock_strawberry_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:mud",
      "minecraft:muddy_mangrove_roots",
    ]);
  },
});

// ex_items/mouth_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:mouth_flower_crop",
  id: "mouth_flower",
  displayName: "嘴唇花",
  texture: "textures/items/mouth_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:mouth_flower_crop", ["minecraft:grass", "minecraft:dirt"]);
  },
});

// ex_items/nether_dandelion.json
defineItem({
  creative: flower,
  blockPlacer: "dec:nether_dandelion_crop",
  id: "nether_dandelion",
  displayName: "地狱蒲公英",
  texture: "textures/items/nether_dandelion",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:nether_dandelion_crop", [
      "minecraft:netherrack",
      "minecraft:nether_wart_block",
      "minecraft:crimson_nylium",
    ]);
  },
});

// ex_items/nether_stick_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:nether_stick_flower_crop",
  id: "nether_stick_flower",
  displayName: "矮棍花",
  texture: "textures/items/nether_stick_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:nether_stick_flower_crop", [
      "minecraft:netherrack",
      "minecraft:nether_wart_block",
      "minecraft:crimson_nylium",
    ]);
  },
});

// ex_items/pink_dandelion.json
defineItem({
  creative: flower,
  blockPlacer: "dec:pink_dandelion_crop",
  id: "pink_dandelion",
  displayName: "星云蒲公英",
  texture: "textures/items/pink_dandelion",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:pink_dandelion_crop", ["minecraft:grass", "minecraft:dirt"]);
  },
});

// ex_items/pink_fan_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:pink_fan_flower_crop",
  id: "pink_fan_flower",
  displayName: "粉扇花",
  texture: "textures/items/pink_fan_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:pink_fan_flower_crop", ["minecraft:grass", "minecraft:dirt"]);
  },
});

// ex_items/red_spider_lily.json
defineItem({
  creative: flower,
  blockPlacer: "dec:red_spider_lily_crop",
  use: { animation: "eat" },
  id: "red_spider_lily",
  displayName: "绽金彼岸",
  texture: "textures/items/red_spider_lily",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:red_spider_lily_crop", [
      "minecraft:netherrack",
      "minecraft:crimson_nylium",
      "dec:ash",
    ]);
  },
});

// ex_items/rosemary.json
defineItem({
  creative: flower,
  blockPlacer: "dec:rosemary_crop",
  id: "rosemary",
  displayName: "迷迭香",
  texture: "textures/items/rosemary",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:rosemary_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:podzol",
    ]);
  },
});

// ex_items/russet_grass.json
defineItem({
  creative: flower,
  blockPlacer: "dec:russet_grass_crop",
  id: "russet_grass",
  displayName: "赤褐草",
  texture: "textures/items/russet_grass",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:russet_grass_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:sand",
      "minecraft:gravel",
    ]);
  },
});

// ex_items/snow_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:snow_flower_crop",
  id: "snow_flower",
  displayName: "雪地圣女",
  texture: "textures/items/snow_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:snow_flower_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:snow",
    ]);
  },
});

// ex_items/snow_lotus.json
defineItem({
  creative: flower,
  blockPlacer: "dec:snow_lotus_crop",
  use: { animation: "eat" },
  id: "snow_lotus",
  displayName: "雪莲花",
  texture: "textures/items/snow_lotus",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:snow_lotus_crop", [
      "minecraft:stone",
      "minecraft:snow",
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:gravel",
    ]);
  },
});

// ex_items/spark_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:spark_flower_crop",
  id: "spark_flower",
  displayName: "庭院丁香",
  texture: "textures/items/spark_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:spark_flower_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:podzol",
    ]);
  },
});

// ex_items/spell_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:spell_flower_crop",
  id: "spell_flower",
  displayName: "印法花",
  texture: "textures/items/spell_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:spell_flower_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:sand",
      "minecraft:gravel",
    ]);
  },
});

// ex_items/star_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:star_flower_crop",
  id: "star_flower",
  displayName: "星星花",
  texture: "textures/items/star_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:star_flower_crop", [
      "minecraft:stone",
      "minecraft:snow",
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:gravel",
    ]);
  },
});

// ex_items/stick_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:stick_flower_crop",
  id: "stick_flower",
  displayName: "点星花棒",
  texture: "textures/items/stick_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:stick_flower_crop", ["minecraft:grass", "minecraft:dirt"]);
  },
});

// ex_items/thyme.json
defineItem({
  creative: flower,
  blockPlacer: "dec:thyme_crop",
  id: "thyme",
  displayName: "百里香",
  texture: "textures/items/thyme",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:thyme_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:podzol",
    ]);
  },
});

// ex_items/wither_cone.json
defineItem({
  creative: flower,
  blockPlacer: "dec:wither_cone_crop",
  id: "wither_cone",
  displayName: "枯萎锥",
  texture: "textures/items/wither_cone",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:wither_cone_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:sand",
      "minecraft:gravel",
    ]);
  },
});

// ex_items/yellow_butterfly_flower.json
defineItem({
  creative: flower,
  blockPlacer: "dec:yellow_butterfly_flower_crop",
  id: "yellow_butterfly_flower",
  displayName: "黄蝴蝶花",
  texture: "textures/items/yellow_butterfly_flower",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:yellow_butterfly_flower_crop", [
      "minecraft:grass",
      "minecraft:dirt",
      "minecraft:sand",
      "minecraft:gravel",
    ]);
  },
});
