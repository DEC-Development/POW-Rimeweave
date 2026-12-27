import { block_ash, block_lurk_block, block_lurk_end_stone } from "./construction.mts";
import {
  l_blocks_baby_blue_eyes_flower_crop,
  l_blocks_balloon_flower_crop,
  l_blocks_bizarre_chilli_crop,
  l_blocks_bracken_crop,
  l_blocks_breeze_flower_crop,
  l_blocks_butter_flower_crop,
  l_blocks_butterfly_pea_crop,
  l_blocks_cloud_flower_crop,
  l_blocks_corn_crop,
  l_blocks_crinum_crop,
  l_blocks_dandelion_crop,
  l_blocks_deep_dandelion_crop,
  l_blocks_depart_grass_crop,
  l_blocks_desert_fan_flower_crop,
  l_blocks_experience_flower_crop,
  l_blocks_fan_flower_crop,
  l_blocks_fritillary_crop,
  l_blocks_frozen_mirror_flower_crop,
  l_blocks_hammer_flower_crop,
  l_blocks_houttuynia_crop,
  l_blocks_lamp_flower_crop,
  l_blocks_lava_flower_crop,
  l_blocks_leaves_flower_crop,
  l_blocks_leek_crop,
  l_blocks_lurk_bud_crop,
  l_blocks_lurk_fruit_crop,
  l_blocks_lurk_orchid_crop,
  l_blocks_maple_flower_crop,
  l_blocks_mock_strawberry_crop,
  l_blocks_mooli_crop,
  l_blocks_mouth_flower_crop,
  l_blocks_pink_dandelion_crop,
  l_blocks_pink_fan_flower_crop,
  l_blocks_red_spider_lily_crop,
  l_blocks_rice_crop,
  l_blocks_rosemary_crop,
  l_blocks_russet_grass_crop,
  l_blocks_snow_flower_crop,
  l_blocks_snow_lotus_crop,
  l_blocks_soybean_crop,
  l_blocks_spark_flower_crop,
  l_blocks_spell_flower_crop,
  l_blocks_star_flower_crop,
  l_blocks_stick_flower_crop,
  l_blocks_thyme_crop,
  l_blocks_wither_cone_crop,
  l_blocks_yellow_butterfly_flower_crop,
} from "../loot/blocks.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { wildflower, fieldPlant, wildCrop, fieldCrop } from "./plants.mts";
import { block } from "@dec-development/rimeweave/block";
import { world, system, vec, type Dimension, type Player, type ScriptBlock, type Vector3 } from "@dec-development/rimeweave/runtime";
import { sound, particle } from "../effects.mts";
import { consume } from "../items/use.mts";
import { vines } from "./growth.mts";
import { crops } from "../creative.mts";

const plantDefaults = {
  creative: false,
  lightDampening: 0,
  redstoneConductor: false,
  collision: false,
  destroyTime: 0.001,
  dropsSelf: false,
} as const;

const cropDefaults = { ...plantDefaults, pistonReaction: "destroy" } as const;

const trellisDefaults = {
  creative: crops,
  lightDampening: 0,
  tags: ["wood"],
  opacity: "cutout",
  preferredTool: "axe",
  pistonReaction: "destroy",
  redstoneConductor: false,
  light: 0,
  destroyTime: 0.7,
  dropsSelf: true,
} as const;

const grassAndDirtSupport = {
  face: "up",
  blocks: ["minecraft:grass_block", "minecraft:dirt"],
} as const;

const rockySoilSupport = {
  face: "up",
  blocks: [
    "minecraft:stone",
    "minecraft:snow_block",
    "minecraft:grass_block",
    "minecraft:dirt",
    "minecraft:gravel",
  ],
} as const;

const farmlandSupport = {
  face: "up",
  blocks: ["minecraft:farmland"],
} as const;

const grassSupport = {
  face: "up",
  blocks: ["minecraft:grass_block"],
} as const;

const woodlandSupport = {
  face: "up",
  blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:podzol"],
} as const;

const sandySoilSupport = {
  face: "up",
  blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:sand", "minecraft:gravel"],
} as const;

const netherSoilSupport = {
  face: "up",
  blocks: ["minecraft:netherrack", "minecraft:nether_wart_block", "minecraft:crimson_nylium"],
} as const;

const lurkSoilSupport = {
  face: "up",
  blocks: [block_lurk_block, block_lurk_end_stone, "minecraft:end_stone"],
} as const;

const growthThroughStage2 = { growth_stage: [0, 1, 2] } as const;
const growthThroughStage3 = { growth_stage: [0, 1, 2, 3] } as const;
const growthThroughStage4 = { growth_stage: [0, 1, 2, 3, 4] } as const;

function cropSelection(size: readonly number[]) {
  const [width, height] = size;
  const edge = (16 - width) / 2;
  return { from: [edge, 0, edge], to: [16 - edge, height, 16 - edge] } as const;
}

// 水稻有几个阶段的选框偏离中心，保留原来的两侧边界。
function riceSelection(size: readonly number[]) {
  const [start, height, end] = size;
  return { from: [start, 0, start], to: [end, height, end] } as const;
}

export const block_baby_blue_eyes_flower_crop = block("baby_blue_eyes_flower_crop", {
  base: cropDefaults,
  mapColor: "#20D6C7",
  ...wildflower,
  support: grassAndDirtSupport,
  name: "喜林草",
  texture: "textures/blocks/baby_blue_eyes_flower_crop",
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 16, 12.5],
  },
  loot: l_blocks_baby_blue_eyes_flower_crop,
});

export const block_balloon_flower_crop = block("balloon_flower_crop", {
  base: cropDefaults,
  mapColor: "#65cddc",
  ...wildflower,
  support: rockySoilSupport,
  name: "桔梗花",
  texture: "textures/blocks/balloon_flower_crop",
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 15, 11.5],
  },
  loot: l_blocks_balloon_flower_crop,
});

export const block_bizarre_chilli_crop = block("bizarre_chilli_crop", {
  base: cropDefaults,
  mapColor: "#8FE08B",
  ...fieldPlant,
  support: farmlandSupport,
  name: "奇异椒",
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 9, 11.5],
  },
  state: {
    growth_stage: [0, 1, 2, 3, 4, 5, 6],
  },
  render(self) {
    const stage = self.state.growth_stage;
    const sizes = [[6, 3], [6, 6], [8, 8], [10, 11], [10, 14], [14, 16], [14, 16]];
    return {
      texture: `textures/blocks/bizarre_chilli_crop_stage_${stage}`,
      selection: cropSelection(sizes[stage]),
      drop: stage === 6 ? "block" : "none",
    };
  },
  loot: l_blocks_bizarre_chilli_crop,
  onInteract(self, player) {
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (self.state.growth_stage <= 5 && held === "bone_meal") {
      fertilizeCrop(self, player, stack?.typeId);
      tryGrowCrop(self, 6, 4 / 5);
      return;
    }
    if (self.state.growth_stage === 6) {
      player.giveLoot(l_blocks_bizarre_chilli_crop);
      self.state.growth_stage = 5;
      return;
    }
  },
  onRandomTick(self) {
    tryGrowCrop(self, 6, 4 / 5);
  },
});

export const block_bracken_crop = block("bracken_crop", {
  base: cropDefaults,
  mapColor: "#9DDF7B",
  ...wildCrop,
  support: grassSupport,
  name: "蕨菜",
  texture: "textures/blocks/bracken_crop",
  selection: {
    from: [2, 0, 2],
    to: [14, 13, 14],
  },
  loot: l_blocks_bracken_crop,
});

export const block_breeze_flower_crop = block("breeze_flower_crop", {
  base: cropDefaults,
  mapColor: "#DAE0EA",
  ...wildflower,
  support: woodlandSupport,
  name: "微风之歌",
  texture: "textures/blocks/breeze_flower_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 16, 13],
  },
  loot: l_blocks_breeze_flower_crop,
});

export const block_butter_flower_crop = block("butter_flower_crop", {
  base: cropDefaults,
  mapColor: "#fcbc2d",
  ...wildflower,
  support: grassAndDirtSupport,
  name: "黄油郁金香",
  texture: "textures/blocks/butter_flower_crop",
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 15, 12.5],
  },
  loot: l_blocks_butter_flower_crop,
});

export const block_butterfly_pea_crop = block("butterfly_pea_crop", {
  base: cropDefaults,
  mapColor: "#a6fcdb",
  ...wildflower,
  support: grassAndDirtSupport,
  name: "蝴蝶豌豆花",
  texture: "textures/blocks/butterfly_pea_crop",
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 14, 12.5],
  },
  loot: l_blocks_butterfly_pea_crop,
});

export const block_cloud_flower_crop = block("cloud_flower_crop", {
  base: cropDefaults,
  mapColor: "#cccdcf",
  ...wildflower,
  support: rockySoilSupport,
  name: "坠云",
  texture: "textures/blocks/cloud_flower_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 16, 13],
  },
  loot: l_blocks_cloud_flower_crop,
});

export const block_corn_crop = block("corn_crop", {
  base: cropDefaults,
  mapColor: "#365210",
  ...fieldPlant,
  // 玉米上半段依附于下半段，只有根部需要耕地。
  support: {
    ...farmlandSupport,
    upper: { when: self => self.state.crop_location === 1, block: "self" },
  },
  name: "玉米",
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 9, 11.5],
  },
  state: {
    ...growthThroughStage4,
    crop_location: [0, 1],
    harvestable: [false, true],
  },
  render(self) {
    const part = self.state.crop_location;
    const stage = self.state.growth_stage;
    const sizes = part === 0
      ? [[6, 6], [7, 9], [8, 14], [12, 16], [12, 16]]
      : [[8, 8], [10, 14], [11, 13], [12, 16]];
    return stage >= sizes.length ? {} : {
      texture: `textures/blocks/corn_crop_${part}_${stage}`,
      selection: cropSelection(sizes[stage]),
      drop: stage === sizes.length - 1 ? "block" : "none",
    };
  },
  loot: l_blocks_corn_crop,
  onInteract(block, player) {
    const states = block.dimension.getBlock(block.position)?.states;
    if (!states) return;
    const max = states.crop_location === 0 ? 4 : 3;
    if (states.growth_stage === max) {
      player.giveLoot(l_blocks_corn_crop);
      block.dimension.setBlock(block.position, block, { ...states, growth_stage: max - 1 });
      return;
    }
    if (Number(states.growth_stage) > max || player.equipment.get("mainhand")?.typeId !== "minecraft:bone_meal") return;
    fertilizeCrop(block, player, "minecraft:bone_meal");
    growCorn(block);
  },
  onRandomTick(block) {
    growCorn(block);
  },
});

export const block_crinum_crop = block("crinum_crop", {
  base: cropDefaults,
  mapColor: "#dae0ea",
  ...wildflower,
  support: grassAndDirtSupport,
  name: "海百合",
  texture: "textures/blocks/crinum_crop",
  selection: {
    from: [2, 0, 2],
    to: [14, 15, 14],
  },
  loot: l_blocks_crinum_crop,
});

export const block_dandelion_crop = block("dandelion_crop", {
  base: cropDefaults,
  mapColor: "#75c949",
  ...wildflower,
  support: grassAndDirtSupport,
  name: "蒲公英花苞",
  texture: "textures/blocks/dandelion_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  loot: l_blocks_dandelion_crop,
});

export const block_deep_dandelion_crop = block("deep_dandelion_crop", {
  base: cropDefaults,
  mapColor: "#871b44",
  ...wildflower,
  support: { face: "up", blocks: [block_ash, "minecraft:soul_sand", "minecraft:soul_soil"] },
  name: "深渊蒲公英",
  texture: "textures/blocks/deep_dandelion_crop",
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 15, 11.5],
  },
  loot: l_blocks_deep_dandelion_crop,
});

export const block_depart_grass_crop = block("depart_grass_crop", {
  base: cropDefaults,
  mapColor: "#1F663C",
  ...wildflower,
  support: woodlandSupport,
  name: "相思草",
  texture: "textures/blocks/depart_grass_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 14, 13],
  },
  loot: l_blocks_depart_grass_crop,
});

export const block_desert_fan_flower_crop = block("desert_fan_flower_crop", {
  base: cropDefaults,
  mapColor: "#20D6C7",
  ...wildflower,
  support: sandySoilSupport,
  name: "沙扇花",
  texture: "textures/blocks/desert_fan_flower_crop",
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 15, 12.5],
  },
  loot: l_blocks_desert_fan_flower_crop,
});

export const block_experience_flower_crop = block("experience_flower_crop", {
  ...plantDefaults,
  mapColor: "#9DDF7B",
  ...wildflower,
  support: grassSupport,
  name: "经验花",
  selection: {
    from: [5, 0, 5],
    to: [11, 13, 11],
  },
  state: growthThroughStage2,
  render(self) {
    const stage = self.state.growth_stage;
    const sizes = [[2, 5], [4, 8], [6, 13]];
    return {
      texture: `textures/blocks/experience_flower_stage_${stage}`,
      selection: cropSelection(sizes[stage]),
      drop: stage === 2 ? "block" : "none",
    };
  },
  loot: l_blocks_experience_flower_crop,
  // 破坏前读取成熟度，下一刻复查方块已被移除，避免取消挖掘也发奖励。
  beforeBreak({ player, block, canceled }) {
    if (canceled) return;
    const dim = world.getDimension(block.dimensionId);
    const pos = vec.of(block.x, block.y, block.z);
    if (dim.getBlock(pos)?.states.growth_stage !== 2) return;
    const timer = system.runInterval(() => {
      system.clearRun(timer);
      if (dim.getBlock(pos)?.typeId === block.typeId) return;
      world.getPlayer(player.id)?.addExperience(Math.random() < 0.5 ? 15 : 12);
    }, 1);
  },
  onInteract(self, player) {
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (held === "bone_meal") {
      fertilizeCrop(self, player, stack?.typeId);
      tryGrowCrop(self, 2, 1 / 2);
      return;
    }
  },
  onRandomTick(self) {
    tryGrowCrop(self, 2, 1 / 2);
  },
});

export const block_fan_flower_crop = block("fan_flower_crop", {
  base: cropDefaults,
  mapColor: "#78b651",
  ...wildflower,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:clay", "minecraft:moss_block"],
  },
  name: "扇叶菊",
  texture: "textures/blocks/fan_flower_crop",
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 16, 12.5],
  },
  loot: l_blocks_fan_flower_crop,
});

export const block_fritillary_crop = block("fritillary_crop", {
  base: cropDefaults,
  mapColor: "#8FE08B",
  ...fieldPlant,
  support: farmlandSupport,
  name: "贝母",
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 9, 11.5],
  },
  state: growthThroughStage4,
  render(self) {
    const stage = self.state.growth_stage;
    const sizes = [[7, 9], [7, 14], [12, 16], [12, 16], [12, 16]];
    return {
      texture: `textures/blocks/fritillary_crop_${stage}`,
      selection: cropSelection(sizes[stage]),
      drop: stage === 4 ? "block" : "none",
    };
  },
  loot: l_blocks_fritillary_crop,
  onInteract(self, player) {
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (self.state.growth_stage <= 3 && held === "bone_meal") {
      fertilizeCrop(self, player, stack?.typeId);
      tryGrowCrop(self, 4, 1 / 2);
      return;
    }
    if (self.state.growth_stage === 4) {
      player.giveLoot(l_blocks_fritillary_crop);
      self.state.growth_stage = 2;
      return;
    }
  },
  onRandomTick(self) {
    tryGrowCrop(self, 4, 1 / 2);
  },
});

export const block_frozen_mirror_flower_crop = block("frozen_mirror_flower_crop", {
  base: cropDefaults,
  mapColor: "#4fbedd",
  ...wildflower,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:snow_block"],
  },
  name: "冰镜花",
  texture: "textures/blocks/frozen_mirror_flower_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 16, 13],
  },
  loot: l_blocks_frozen_mirror_flower_crop,
});

export const block_gold_flower_crop = block("gold_flower_crop", {
  base: cropDefaults,
  mapColor: "#59c135",
  ...wildflower,
  support: netherSoilSupport,
  name: "金钱子",
  texture: "textures/blocks/gold_flower_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 14, 13],
  },
  dropsSelf: true,
});

export const block_hammer_flower_crop = block("hammer_flower_crop", {
  base: cropDefaults,
  mapColor: "#178D36",
  ...wildflower,
  support: woodlandSupport,
  name: "碧十字",
  texture: "textures/blocks/hammer_flower_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  loot: l_blocks_hammer_flower_crop,
});

export const block_houttuynia_crop = block("houttuynia_crop", {
  base: cropDefaults,
  mapColor: "#9DDF7B",
  opacity: "cutout",
  ...wildflower,
  support: grassSupport,
  name: "折耳根",
  selection: {
    from: [5, 0, 5],
    to: [11, 13, 11],
  },
  state: growthThroughStage3,
  render(self) {
    const stage = self.state.growth_stage;
    const sizes = [[2, 2], [4, 5], [6, 9], [8, 12]];
    return {
      texture: `textures/blocks/houttuynia_crop_stage_${stage}`,
      selection: cropSelection(sizes[stage]),
      ...(stage < 2 ? { drop: "none" as const } : stage === 3 ? { loot: l_blocks_houttuynia_crop } : {}),
    };
  },
  loot: l_blocks_experience_flower_crop,
  onInteract(self, player) {
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (held === "bone_meal") {
      fertilizeCrop(self, player, stack?.typeId);
      tryGrowCrop(self, 3, 1 / 2);
      return;
    }
  },
  onRandomTick(self) {
    tryGrowCrop(self, 3, 1 / 2);
  },
});

export const block_lamp_flower_crop = block("lamp_flower_crop", {
  base: cropDefaults,
  mapColor: "#f4d29c",
  ...wildflower,
  support: grassAndDirtSupport,
  name: "灯笼花",
  texture: "textures/blocks/lamp_flower_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  loot: l_blocks_lamp_flower_crop,
});

export const block_lava_flower_crop = block("lava_flower_crop", {
  base: cropDefaults,
  mapColor: "#A43544",
  ...wildflower,
  support: { face: "up", blocks: ["minecraft:netherrack", "minecraft:crimson_nylium"] },
  name: "岩浆花",
  selection: {
    from: [0, 0, 0],
    to: [16, 16, 16],
  },
  state: growthThroughStage4,
  render(self) {
    const stage = self.state.growth_stage;
    const sizes = [[3, 3], [9, 4], [13, 7], [13, 10], [13, 12]];
    return {
      texture: `textures/blocks/lava_flower_crop_${stage}`,
      selection: cropSelection(sizes[stage]),
      light: stage * 2 + 1,
      drop: stage === 4 ? "block" : "none",
    };
  },
  loot: l_blocks_lava_flower_crop,
  onInteract(self, player) {
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (self.state.growth_stage <= 3 && held === "bone_meal") {
      fertilizeCrop(self, player, stack?.typeId);
      tryGrowCrop(self, 4, 2 / 3);
      return;
    }
    if (self.state.growth_stage === 4) {
      player.giveLoot(l_blocks_lava_flower_crop);
      self.state.growth_stage = 2;
      return;
    }
  },
  onRandomTick(self) {
    tryGrowCrop(self, 4, 2 / 3);
  },
});

export const block_leaves_flower_crop = block("leaves_flower_crop", {
  base: cropDefaults,
  mapColor: "#59c135",
  ...wildflower,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:clay", "minecraft:moss_block"],
  },
  name: "绿叶花",
  texture: "textures/blocks/leaves_flower_crop",
  selection: {
    from: [2, 0, 2],
    to: [14, 15, 14],
  },
  loot: l_blocks_leaves_flower_crop,
});

export const block_leek_crop = block("leek_crop", {
  base: cropDefaults,
  mapColor: "#8FE08B",
  ...fieldCrop,
  support: farmlandSupport,
  name: "韭菜植物",
  selection: {
    from: [0, 0, 0],
    to: [16, 16, 16],
  },
  state: growthThroughStage2,
  render(self) {
    const stage = self.state.growth_stage;
    const sizes = [[10, 4], [10, 7], [16, 12]];
    return {
      texture: `textures/blocks/leek_stage_${stage}`,
      selection: cropSelection(sizes[stage]),
      drop: stage === 2 ? "block" : "none",
    };
  },
  loot: l_blocks_leek_crop,
  onInteract(self, player) {
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (self.state.growth_stage <= 1 && held === "bone_meal") {
      fertilizeCrop(self, player, stack?.typeId);
      tryGrowCrop(self, 2, 1 / 2);
      return;
    }
    if (self.state.growth_stage === 2) {
      player.giveLoot(l_blocks_leek_crop);
      self.state.growth_stage = 0;
      return;
    }
  },
  onRandomTick(self) {
    tryGrowCrop(self, 2, 1 / 2);
  },
});

export const block_lurk_bud_crop = block("lurk_bud_crop", {
  base: cropDefaults,
  mapColor: "#1baa9f",
  ...wildflower,
  support: lurkSoilSupport,
  name: "潜声芽",
  texture: "textures/blocks/lurk_bud_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 16, 13],
  },
  loot: l_blocks_lurk_bud_crop,
});

export const block_lurk_fruit_crop = block("lurk_fruit_crop", {
  base: cropDefaults,
  mapColor: "#1baa9f",
  ...wildflower,
  support: lurkSoilSupport,
  name: "潜声果",
  texture: "textures/blocks/lurk_fruit_crop",
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 16, 11.5],
  },
  loot: l_blocks_lurk_fruit_crop,
});

export const block_lurk_orchid_crop = block("lurk_orchid_crop", {
  base: cropDefaults,
  mapColor: "#1baa9f",
  ...wildflower,
  support: lurkSoilSupport,
  name: "潜声兰",
  texture: "textures/blocks/lurk_orchid_crop",
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 15, 11.5],
  },
  loot: l_blocks_lurk_orchid_crop,
});

export const block_maple_flower_crop = block("maple_flower_crop", {
  base: cropDefaults,
  mapColor: "#df3e23",
  ...wildflower,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:snow_block"],
  },
  name: "绫枫花",
  texture: "textures/blocks/maple_flower_crop",
  selection: {
    from: [2, 0, 2],
    to: [14, 14, 14],
  },
  loot: l_blocks_maple_flower_crop,
});

export const block_mock_strawberry_crop = block("mock_strawberry_crop", {
  base: cropDefaults,
  mapColor: "#ce3540",
  ...wildflower,
  support: {
    face: "up",
    blocks: [
      "minecraft:grass_block",
      "minecraft:dirt",
      "minecraft:mud",
      "minecraft:muddy_mangrove_roots",
    ],
  },
  name: "蛇莓",
  texture: "textures/blocks/mock_strawberry_crop",
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 16, 12.5],
  },
  loot: l_blocks_mock_strawberry_crop,
});

export const block_mooli_crop = block("mooli_crop", {
  base: cropDefaults,
  mapColor: "#8FE08B",
  ...fieldPlant,
  support: farmlandSupport,
  name: "白萝卜",
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 9, 11.5],
  },
  state: growthThroughStage3,
  render(self) {
    const stage = self.state.growth_stage;
    const sizes = [[2, 4], [6, 6], [10, 9], [10, 12]];
    return {
      texture: `textures/blocks/mooli_crop_${stage}`,
      selection: cropSelection(sizes[stage]),
      drop: stage === 3 ? "block" : "none",
    };
  },
  loot: l_blocks_mooli_crop,
  onInteract(self, player) {
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (self.state.growth_stage <= 3 && held === "bone_meal") {
      fertilizeCrop(self, player, stack?.typeId);
      tryGrowCrop(self, 3, 1 / 4);
      return;
    }
  },
  onRandomTick(self) {
    tryGrowCrop(self, 3, 1 / 4);
  },
});

export const block_mouth_flower_crop = block("mouth_flower_crop", {
  base: cropDefaults,
  mapColor: "#dd8f6d",
  ...wildflower,
  support: grassAndDirtSupport,
  name: "嘴唇花",
  texture: "textures/blocks/mouth_flower_crop",
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 15, 12.5],
  },
  loot: l_blocks_mouth_flower_crop,
});

export const block_nether_dandelion_crop = block("nether_dandelion_crop", {
  base: cropDefaults,
  mapColor: "#59c135",
  ...wildflower,
  support: netherSoilSupport,
  name: "地狱蒲公英",
  texture: "textures/blocks/nether_dandelion_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  dropsSelf: true,
});

export const block_nether_stick_flower_crop = block("nether_stick_flower_crop", {
  base: cropDefaults,
  mapColor: "#ffb341",
  ...wildflower,
  support: netherSoilSupport,
  name: "矮棍花",
  texture: "textures/blocks/nether_stick_flower_crop",
  selection: {
    from: [5, 0, 5],
    to: [11, 16, 11],
  },
  dropsSelf: true,
});

export const block_pink_dandelion_crop = block("pink_dandelion_crop", {
  base: cropDefaults,
  mapColor: "#e86a73",
  ...wildflower,
  support: grassAndDirtSupport,
  name: "星云蒲公英",
  texture: "textures/blocks/pink_dandelion_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  loot: l_blocks_pink_dandelion_crop,
});

export const block_pink_fan_flower_crop = block("pink_fan_flower_crop", {
  base: cropDefaults,
  mapColor: "#f5a097",
  ...wildflower,
  support: grassAndDirtSupport,
  name: "粉扇花",
  texture: "textures/blocks/pink_fan_flower_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  loot: l_blocks_pink_fan_flower_crop,
});

export const block_red_spider_lily_crop = block("red_spider_lily_crop", {
  base: cropDefaults,
  mapColor: "#EB4460",
  ...wildflower,
  support: { face: "up", blocks: ["minecraft:netherrack", "minecraft:crimson_nylium", block_ash] },
  name: "绽金彼岸",
  texture: "textures/blocks/red_spider_lily_crop",
  light: 7,
  selection: {
    from: [2, 0, 2],
    to: [14, 14, 14],
  },
  loot: l_blocks_red_spider_lily_crop,
});

export const block_rice_crop = block("rice_crop", {
  base: cropDefaults,
  mapColor: "#8FE08B",
  ...fieldCrop,
  support: farmlandSupport,
  name: "水稻植物",
  selection: {
    from: [0, 0, 0],
    to: [16, 16, 16],
  },
  state: {
    growth_stage: [0, 1, 2, 3, 4, 5],
  },
  render(self) {
    const stage = self.state.growth_stage;
    const sizes = [[3, 5, 13], [3, 5, 13], [1.5, 7, 13.5], [0, 12, 13], [0, 12, 13], [0, 12, 16]];
    return {
      texture: `textures/blocks/rice_stage_${stage}`,
      selection: riceSelection(sizes[stage]),
      drop: stage === 5 ? "block" : "none",
    };
  },
  loot: l_blocks_rice_crop,
  onInteract(self, player) {
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (self.state.growth_stage <= 4 && held === "bone_meal") {
      fertilizeCrop(self, player, stack?.typeId);
      tryGrowCrop(self, 5, 1 / 2);
      return;
    }
  },
  onRandomTick(self) {
    tryGrowCrop(self, 5, 1 / 2);
  },
});

export const block_rosemary_crop = block("rosemary_crop", {
  base: cropDefaults,
  mapColor: "#C055A1",
  ...wildflower,
  support: woodlandSupport,
  name: "迷迭香",
  texture: "textures/blocks/rosemary_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  loot: l_blocks_rosemary_crop,
});

export const block_russet_grass_crop = block("russet_grass_crop", {
  base: cropDefaults,
  mapColor: "#e7bb7f",
  ...wildflower,
  support: sandySoilSupport,
  name: "赤褐草",
  texture: "textures/blocks/russet_grass_crop",
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 16, 12.5],
  },
  loot: l_blocks_russet_grass_crop,
});

export const block_snow_flower_crop = block("snow_flower_crop", {
  base: cropDefaults,
  mapColor: "#ffffff",
  ...wildflower,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:snow_block"],
  },
  name: "雪地圣女",
  texture: "textures/blocks/snow_flower_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  loot: l_blocks_snow_flower_crop,
});

export const block_snow_lotus_crop = block("snow_lotus_crop", {
  base: cropDefaults,
  mapColor: "#00847D",
  ...wildflower,
  support: rockySoilSupport,
  name: "雪莲花",
  texture: "textures/blocks/snow_lotus_crop",
  selection: {
    from: [2, 0, 2],
    to: [14, 9, 14],
  },
  loot: l_blocks_snow_lotus_crop,
});

export const block_soybean_crop = block("soybean_crop", {
  base: cropDefaults,
  mapColor: "#8FE08B",
  ...fieldCrop,
  support: { face: "up", blocks: ["minecraft:farmland", "minecraft:podzol"] },
  name: "大豆植物",
  selection: {
    from: [0, 0, 0],
    to: [16, 16, 16],
  },
  state: growthThroughStage4,
  render(self) {
    const stage = self.state.growth_stage;
    const sizes = [[14, 3], [14, 4], [13, 9], [16, 11], [16, 13]];
    return {
      texture: `textures/blocks/soybean_stage_${stage}`,
      selection: cropSelection(sizes[stage]),
      drop: stage === 4 ? "block" : "none",
    };
  },
  loot: l_blocks_soybean_crop,
  onInteract(self, player) {
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (self.state.growth_stage <= 3 && held === "bone_meal") {
      fertilizeCrop(self, player, stack?.typeId);
      tryGrowCrop(self, 4, 1 / 2);
      return;
    }
    if (self.state.growth_stage === 4) {
      player.giveLoot(l_blocks_soybean_crop);
      self.state.growth_stage = 0;
      return;
    }
  },
  onRandomTick(self) {
    tryGrowCrop(self, 4, 1 / 2);
  },
});

export const block_spark_flower_crop = block("spark_flower_crop", {
  base: cropDefaults,
  mapColor: "#1A7A3E",
  ...wildflower,
  support: woodlandSupport,
  name: "庭院丁香",
  texture: "textures/blocks/spark_flower_crop",
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 16, 11.5],
  },
  loot: l_blocks_spark_flower_crop,
});

export const block_spell_flower_crop = block("spell_flower_crop", {
  base: cropDefaults,
  mapColor: "#b18847",
  ...wildflower,
  support: sandySoilSupport,
  name: "印法花",
  texture: "textures/blocks/spell_flower_crop",
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 15, 12.5],
  },
  loot: l_blocks_spell_flower_crop,
});

export const block_star_flower_crop = block("star_flower_crop", {
  base: cropDefaults,
  mapColor: "#fdde33",
  ...wildflower,
  support: rockySoilSupport,
  name: "星星花",
  texture: "textures/blocks/star_flower_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 14, 13],
  },
  loot: l_blocks_star_flower_crop,
});

export const block_stick_flower_crop = block("stick_flower_crop", {
  base: cropDefaults,
  mapColor: "#dae0ea",
  ...wildflower,
  support: grassAndDirtSupport,
  name: "点星花棒",
  texture: "textures/blocks/stick_flower_crop",
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 16, 11.5],
  },
  loot: l_blocks_stick_flower_crop,
});

export const block_thyme_crop = block("thyme_crop", {
  base: cropDefaults,
  mapColor: "#9CDB43",
  ...wildflower,
  support: woodlandSupport,
  name: "百里香",
  texture: "textures/blocks/thyme_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  loot: l_blocks_thyme_crop,
});

export const block_trellis = block("trellis", {
  ...trellisDefaults,
  mapColor: "#A36FD5",
  onPlace({ dimension, position }) {
    updateTrellisEnds(dimension, position);
  },
  afterBreak({ block }) {
    updateTrellisEnds(world.getDimension(block.dimensionId), vec.of(block.x, block.y, block.z));
  },
  model: { geometry: "models/dec/geometry.trellis.bottom.geo.json" },
  collision: { from: [0, 0, 0], to: [16, 16, 16] },
  support: { face: "up", blocks: ["minecraft:farmland", "self"] },
  name: "种植架",
  texture: "textures/blocks/empty",
  state: {
    is_bottom: [true, false],
    is_top: [true, false],
    may_wither: [true, false],
    crop_type: ["empty", "wither", "grape"],
    growth_stage: [0, 1, 2, 3, 4],
  },
  variants: [
    {
      when: self => self.state.is_bottom === true,
      texture: "textures/blocks/empty",
      model: { geometry: "models/dec/geometry.trellis.bottom.geo.json" },
      materials: {
        trellis_bottom: { texture: "textures/blocks/trellis", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
      collision: {
        from: [2, 0, 2],
        to: [14, 16, 14],
      },
      selection: {
        from: [2, 0, 2],
        to: [14, 16, 14],
      },
    },
    {
      when: self => self.state.is_bottom === false,
      texture: "textures/blocks/empty",
      model: { geometry: "models/dec/geometry.trellis.geo.json" },
      materials: {
        trellis_bottom: { texture: "textures/blocks/empty", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
      collision: {
        from: [2, 0, 2],
        to: [14, 16, 14],
      },
      selection: {
        from: [2, 0, 2],
        to: [14, 16, 14],
      },
    },
    {
      when: self => self.state.is_top === true,
      texture: "textures/blocks/empty",
      materials: {
        trellis: { texture: "textures/blocks/trellis", opacity: "cutout" },
        trellis_top: { texture: "textures/blocks/trellis", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
    {
      when: self => self.state.is_top === false,
      texture: "textures/blocks/empty",
      materials: {
        trellis: { texture: "textures/blocks/trellis", opacity: "cutout" },
        trellis_top: { texture: "textures/blocks/empty", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
    {
      when: self => self.state.crop_type === "empty" && self.state.is_bottom === true,
      texture: "textures/blocks/empty",
      materials: {
        crop: { texture: "textures/blocks/empty", opacity: "cutout" },
        crop_top: { texture: "textures/blocks/empty", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
    {
      when: self => self.state.crop_type === "wither" && self.state.is_top === true,
      texture: "textures/blocks/empty",
      materials: {
        crop: { texture: "textures/blocks/trellis_crop_wither", opacity: "cutout" },
        crop_top: { texture: "textures/blocks/trellis_crop_wither", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
    {
      when: self => self.state.crop_type === "wither" && self.state.is_top === false,
      texture: "textures/blocks/empty",
      materials: {
        crop: { texture: "textures/blocks/trellis_crop_wither", opacity: "cutout" },
        crop_top: { texture: "textures/blocks/empty", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
    {
      when: self => self.state.crop_type === "grape" && self.state.growth_stage === 0 && self.state.is_top === true,
      texture: "textures/blocks/empty",
      materials: {
        crop: { texture: "textures/blocks/grape_crop_0", opacity: "cutout" },
        crop_top: { texture: "textures/blocks/grape_crop_0", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
    {
      when: self => self.state.crop_type === "grape" && self.state.growth_stage === 0 && self.state.is_top === false,
      texture: "textures/blocks/empty",
      materials: {
        crop: { texture: "textures/blocks/grape_crop_0", opacity: "cutout" },
        crop_top: { texture: "textures/blocks/empty", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
    {
      when: self => self.state.crop_type === "grape" && self.state.growth_stage === 1 && self.state.is_top === true,
      texture: "textures/blocks/empty",
      materials: {
        crop: { texture: "textures/blocks/grape_crop_1", opacity: "cutout" },
        crop_top: { texture: "textures/blocks/grape_crop_1", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
    {
      when: self => self.state.crop_type === "grape" && self.state.growth_stage === 1 && self.state.is_top === false,
      texture: "textures/blocks/empty",
      materials: {
        crop: { texture: "textures/blocks/grape_crop_1", opacity: "cutout" },
        crop_top: { texture: "textures/blocks/empty", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
  ],
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block,
      states = dim.getBlock(pos)?.states;
    const held = player.equipment.get("mainhand")?.typeId;
    if (!states || !held) return;
    if (states.crop_type === "empty") {
      if (dim.getBlock(vec.add(pos, vec.of(0, -1, 0)))?.typeId === "minecraft:farmland" && held === "minecraft:apple") {
        consume(player, held);
        dim.setBlock(pos, block, {
          ...states,
          crop_type: "grape",
          may_wither: false,
          growth_stage: 0,
        });
      }
      return;
    }
    if (held === "minecraft:shears") {
      sound(dim, pos, vanillaSounds["entity.sheep.shear"]);
      vines(dim, pos, "wither", block_trellis, block_trellis_cover);
      consume(player, held);
      dim.setBlock(pos, block, { ...states, crop_type: "empty" });
    } else if (held === "minecraft:bone_meal") {
      fertilizeCrop(block, player, held);
      growVine(block);
    }
  },
  onRandomTick(block) {
    growVine(block);
  },
});

export const block_trellis_cover = block("trellis_cover", {
  ...trellisDefaults,
  mapColor: "#7A4F29",
  materials: {
    trellis: { texture: "textures/blocks/trellis", opacity: "cutout" },
    "*": { texture: "textures/blocks/trellis", opacity: "cutout" },
  },
  support: { face: "side", blocks: [block_trellis] },
  name: "横向种植架",
  texture: "textures/blocks/trellis",
  model: {
    geometry: "models/dec/geometry.trellis_cover.geo.json",
  },
  collision: {
    from: [0, 13, 0],
    to: [16, 16, 16],
  },
  selection: {
    from: [0, 13, 0],
    to: [16, 16, 16],
  },
  state: {
    may_wither: [true, false],
    crop_type: ["empty", "wither", "grape"],
    growth_stage: [0, 1, 2, 3, 4],
  },
  variants: [
    {
      when: self => self.state.crop_type === "empty",
      texture: "textures/blocks/empty",
      materials: {
        trellis: { texture: "textures/blocks/trellis", opacity: "cutout" },
        crop: { texture: "textures/blocks/empty", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
    // 非空作物先覆盖基础材质，后续排列再补充枯萎或葡萄阶段纹理。
    {
      when: self => self.state.crop_type === "wither",
      materials: {
        trellis: { texture: "textures/blocks/trellis", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
    {
      when: self => self.state.crop_type === "grape",
      materials: {
        trellis: { texture: "textures/blocks/trellis", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
    {
      when: self => self.state.crop_type === "wither",
      texture: "textures/blocks/empty",
      materials: {
        trellis: { texture: "textures/blocks/trellis", opacity: "cutout" },
        crop: { texture: "textures/blocks/trellis_crop_wither", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
    {
      when: self => self.state.crop_type === "grape" && self.state.growth_stage === 0,
      texture: "textures/blocks/empty",
      materials: {
        crop: { texture: "textures/blocks/grape_crop_0", opacity: "cutout" },
        trellis: { texture: "textures/blocks/trellis", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
    {
      when: self => self.state.crop_type === "grape" && self.state.growth_stage === 1,
      texture: "textures/blocks/empty",
      materials: {
        crop: { texture: "textures/blocks/grape_crop_1", opacity: "cutout" },
        trellis: { texture: "textures/blocks/trellis", opacity: "cutout" },
        "*": { texture: "textures/blocks/empty", opacity: "cutout" },
      },
    },
  ],
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block,
      states = dim.getBlock(pos)?.states;
    const held = player.equipment.get("mainhand")?.typeId;
    if (!states || !held) return;
    if (states.crop_type === "empty") {
      return;
    }
    if (held === "minecraft:shears") {
      consume(player, held);
      dim.setBlock(pos, block, { ...states, crop_type: "empty" });
    } else if (held === "minecraft:bone_meal") {
      fertilizeCrop(block, player, held);
      growVine(block);
    }
  },
  onRandomTick(block) {
    growVine(block);
  },
});

export const block_wither_cone_crop = block("wither_cone_crop", {
  base: cropDefaults,
  mapColor: "#6a393d",
  ...wildflower,
  support: sandySoilSupport,
  name: "枯萎锥",
  texture: "textures/blocks/wither_cone_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 12, 13],
  },
  loot: l_blocks_wither_cone_crop,
});

export const block_yellow_butterfly_flower_crop = block("yellow_butterfly_flower_crop", {
  base: cropDefaults,
  mapColor: "#ca8416",
  ...wildflower,
  support: sandySoilSupport,
  name: "黄蝴蝶花",
  texture: "textures/blocks/yellow_butterfly_flower_crop",
  selection: {
    from: [3, 0, 3],
    to: [13, 13, 13],
  },
  loot: l_blocks_yellow_butterfly_flower_crop,
});

function updateTrellisEnds(dim: Dimension, pos: Vector3) {
  for (const dy of [-1, 0, 1]) {
    const cell = dim.getBlock(vec.add(pos, vec.of(0, dy, 0)));
    if (!cell || !world.matchesType(cell, block_trellis)) continue;
    const below = dim.getBlock(vec.add(cell.position, vec.of(0, -1, 0)));
    const above = dim.getBlock(vec.add(cell.position, vec.of(0, 1, 0)));
    const is_bottom = below?.typeId === "minecraft:farmland";
    const is_top = !world.matchesType(above, block_trellis);
    if (cell.states.is_bottom !== is_bottom || cell.states.is_top !== is_top)
      dim.setBlock(cell.position, cell, { ...cell.states, is_bottom, is_top });
  }
}

function fertilizeCrop(block: ScriptBlock, player: Player, itemId: string | undefined) {
  if (itemId !== undefined) consume(player, itemId);
  particle(block.dimension, block.position, "minecraft:crop_growth_emitter");
}

function tryGrowCrop(self: { state: { growth_stage: number } }, maxStage: number, threshold: number) {
  if (Math.random() >= threshold && self.state.growth_stage < maxStage) self.state.growth_stage++;
}

// 下半株到第三阶段时先尝试长出上半株。顶部有障碍时保留当前阶段。
function growCorn(block: ScriptBlock) {
  if (Math.random() < 0.5) return;
  const { dimension: dim, position: pos, typeId } = block;
  const states = dim.getBlock(pos)?.states;
  if (!states) return;
  const lower = states.crop_location === 0,
    stage = Number(states.growth_stage);
  if (lower && stage === 3 && !states.harvestable) {
    const above = vec.add(pos, vec.of(0, 1, 0));
    if (dim.getBlock(above)?.typeId === "minecraft:air")
      dim.setBlock(above, block, { crop_location: 1, growth_stage: 0, harvestable: true });
    const top = dim.getBlock(above);
    if (
      top?.typeId !== typeId ||
      top.states.crop_location !== 1 ||
      top.states.growth_stage !== 0 ||
      !top.states.harvestable
    )
      return;
    dim.setBlock(pos, block, { ...states, harvestable: true });
  } else if (stage < (lower ? 4 : 3))
    dim.setBlock(pos, block, { ...states, growth_stage: stage + 1 });
}

// 架顶只接收藤蔓，不能作为新的传播起点。
function growVine(block: ScriptBlock) {
  const { dimension: dim, position: pos, typeId } = block,
    states = dim.getBlock(pos)?.states;
  if (states?.crop_type !== "grape") return;
  const post = world.matchesType(typeId, block_trellis);
  if (states.may_wither) {
    dim.setBlock(pos, block, { ...states, crop_type: "wither", growth_stage: 0 });
    if (post) vines(dim, pos, "wither_spread", block_trellis, block_trellis_cover);
  } else if (states.growth_stage === 0) dim.setBlock(pos, block, { ...states, growth_stage: 1 });
  else if (post && states.growth_stage === 1) vines(dim, pos, "grow_spread", block_trellis, block_trellis_cover);
}
