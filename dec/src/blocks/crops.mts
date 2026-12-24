import { defineBlock } from "@dec-development/rimeweave/block";
import { world, system, vec, type ScriptBlock } from "@dec-development/rimeweave/runtime";
import { sound, particle, consume } from "../player.mts";
import { reward } from "../rewards.mts";
import { vines } from "../blocks/growth.mts";
import { crops } from "../creative.mts";
import * as loot from "../generated/loot.mts";

// ex_blocks/baby_blue_eyes_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#20D6C7",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt"]}],
  id: "baby_blue_eyes_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt"] },
  displayName: "喜林草",
  texture: "textures/blocks/baby_blue_eyes_flower_crop",
  collision: false,
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 16, 12.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_baby_blue_eyes_flower_crop,
});

// ex_blocks/balloon_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#65cddc",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["stone","snow","minecraft:grass","dirt","gravel"]}],
  id: "balloon_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: [
      "minecraft:stone",
      "minecraft:snow_block",
      "minecraft:grass_block",
      "minecraft:dirt",
      "minecraft:gravel",
    ],
  },
  displayName: "桔梗花",
  texture: "textures/blocks/balloon_flower_crop",
  collision: false,
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 15, 11.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_balloon_flower_crop,
});

// ex_blocks/bizarre_chilli_crop.json
defineBlock({
  creative: false,
  mapColor: "#8FE08B",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["farmland"]}],
  id: "bizarre_chilli_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:farmland"] },
  displayName: "奇异椒",
  texture: "textures/blocks/bizarre_chilli_crop_stage_0",
  collision: false,
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 9, 11.5],
  },
  destroyTime: 0.001,
  states: {
    growth_stage: [0, 1, 2, 3, 4, 5, 6],
  },
  variants: [
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 0,
      },
      texture: "textures/blocks/bizarre_chilli_crop_stage_0",
      selection: {
        from: [5, 0, 5],
        to: [11, 3, 11],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 1,
      },
      texture: "textures/blocks/bizarre_chilli_crop_stage_1",
      selection: {
        from: [5, 0, 5],
        to: [11, 6, 11],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 2,
      },
      texture: "textures/blocks/bizarre_chilli_crop_stage_2",
      selection: {
        from: [4, 0, 4],
        to: [12, 8, 12],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 3,
      },
      texture: "textures/blocks/bizarre_chilli_crop_stage_3",
      selection: {
        from: [3, 0, 3],
        to: [13, 11, 13],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 4,
      },
      texture: "textures/blocks/bizarre_chilli_crop_stage_4",
      selection: {
        from: [3, 0, 3],
        to: [13, 14, 13],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 5,
      },
      texture: "textures/blocks/bizarre_chilli_crop_stage_5",
      selection: {
        from: [1, 0, 1],
        to: [15, 16, 15],
      },
    },
    {
      bedrockDrop: "block",
      when: {
        growth_stage: 6,
      },
      texture: "textures/blocks/bizarre_chilli_crop_stage_6",
      selection: {
        from: [1, 0, 1],
        to: [15, 16, 15],
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_bizarre_chilli_crop,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if ([0, 1, 2, 3, 4, 5].includes(Number(states.growth_stage)) && held === "bone_meal") {
      if (stack) consume(player, stack.typeId);
      particle(dim, pos, "minecraft:crop_growth_emitter");
      if (Math.random() >= 4 / 5) {
        dim.setBlock(pos, block.typeId, {
          ...states,
          growth_stage: Number(states.growth_stage) < 6 ? Number(states.growth_stage) + 1 : 6,
        });
      }
      return;
    }
    if (Number(states.growth_stage) === 6) {
      reward(player, loot.l_blocks_bizarre_chilli_crop);
      dim.setBlock(pos, block.typeId, { ...states, growth_stage: 5 });
      return;
    }
  },
  onRandomTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (Math.random() >= 4 / 5) {
      dim.setBlock(pos, block.typeId, {
        ...states,
        growth_stage: Number(states.growth_stage) < 6 ? Number(states.growth_stage) + 1 : 6,
      });
    }
  },
});

// ex_blocks/bracken.json
defineBlock({
  creative: false,
  mapColor: "#9DDF7B",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.hash.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass"]}],
  id: "bracken_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block"] },
  displayName: "蕨菜",
  texture: "textures/blocks/bracken_crop",
  collision: false,
  selection: {
    from: [2, 0, 2],
    to: [14, 13, 14],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_bracken_crop,
});

// ex_blocks/breeze_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#DAE0EA",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","podzol"]}],
  id: "breeze_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:podzol"] },
  displayName: "微风之歌",
  texture: "textures/blocks/breeze_flower_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 16, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_breeze_flower_crop,
});

// ex_blocks/butter_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#fcbc2d",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt"]}],
  id: "butter_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt"] },
  displayName: "黄油郁金香",
  texture: "textures/blocks/butter_flower_crop",
  collision: false,
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 15, 12.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_butter_flower_crop,
});

// ex_blocks/butterfly_pea_crop.json
defineBlock({
  creative: false,
  mapColor: "#a6fcdb",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt"]}],
  id: "butterfly_pea_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt"] },
  displayName: "蝴蝶豌豆花",
  texture: "textures/blocks/butterfly_pea_crop",
  collision: false,
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 14, 12.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_butterfly_pea_crop,
});

// ex_blocks/cloud_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#cccdcf",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["stone","snow","minecraft:grass","dirt","gravel"]}],
  id: "cloud_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: [
      "minecraft:stone",
      "minecraft:snow_block",
      "minecraft:grass_block",
      "minecraft:dirt",
      "minecraft:gravel",
    ],
  },
  displayName: "坠云",
  texture: "textures/blocks/cloud_flower_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 16, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_cloud_flower_crop,
});

// ex_blocks/corn_crop.json
defineBlock({
  creative: false,
  mapColor: "#365210",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  id: "corn_crop",
  // 玉米上半段依附于下半段，只有根部需要耕地。
  support: {
    face: "up",
    blocks: ["minecraft:farmland"],
    upper: { when: { crop_location: 1 }, block: "dec:corn_crop" },
  },
  pistonReaction: "destroy",
  redstoneConductor: false,
  displayName: "玉米",
  texture: "textures/blocks/corn_crop_0_0",
  collision: false,
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 9, 11.5],
  },
  destroyTime: 0.001,
  states: {
    growth_stage: [0, 1, 2, 3, 4],
    crop_location: [0, 1],
    harvestable: [false, true],
  },
  variants: [
    { when: { crop_location: 0 }, bedrockPlacement: [{"faces":["up"],"blocks":["farmland"]}] },
    { when: { crop_location: 1 }, bedrockPlacement: [{"faces":["up"],"blocks":["dec:corn_crop"]}] },
    {
      bedrockDrop: "none",
      when: {
        crop_location: 0,
        growth_stage: 0,
      },
      texture: "textures/blocks/corn_crop_0_0",
      selection: {
        from: [5, 0, 5],
        to: [11, 6, 11],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        crop_location: 0,
        growth_stage: 1,
      },
      texture: "textures/blocks/corn_crop_0_1",
      selection: {
        from: [4.5, 0, 4.5],
        to: [11.5, 9, 11.5],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        crop_location: 0,
        growth_stage: 2,
      },
      texture: "textures/blocks/corn_crop_0_2",
      selection: {
        from: [4, 0, 4],
        to: [12, 14, 12],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        crop_location: 0,
        growth_stage: 3,
      },
      texture: "textures/blocks/corn_crop_0_3",
      selection: {
        from: [2, 0, 2],
        to: [14, 16, 14],
      },
    },
    {
      bedrockDrop: "block",
      when: {
        crop_location: 0,
        growth_stage: 4,
      },
      texture: "textures/blocks/corn_crop_0_4",
      selection: {
        from: [2, 0, 2],
        to: [14, 16, 14],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        crop_location: 1,
        growth_stage: 0,
      },
      texture: "textures/blocks/corn_crop_1_0",
      selection: {
        from: [4, 0, 4],
        to: [12, 8, 12],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        crop_location: 1,
        growth_stage: 1,
      },
      texture: "textures/blocks/corn_crop_1_1",
      selection: {
        from: [3, 0, 3],
        to: [13, 14, 13],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        crop_location: 1,
        growth_stage: 2,
      },
      texture: "textures/blocks/corn_crop_1_2",
      selection: {
        from: [2.5, 0, 2.5],
        to: [13.5, 13, 13.5],
      },
    },
    {
      bedrockDrop: "block",
      when: {
        crop_location: 1,
        growth_stage: 3,
      },
      texture: "textures/blocks/corn_crop_1_3",
      selection: {
        from: [2, 0, 2],
        to: [14, 16, 14],
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_corn_crop,
  onInteract(block, player) {
    const states = block.dimension.getBlock(block.position)?.states;
    if (!states) return;
    const max = states.crop_location === 0 ? 4 : 3;
    if (states.growth_stage === max) {
      reward(player, loot.l_blocks_corn_crop);
      block.dimension.setBlock(block.position, block.typeId, { ...states, growth_stage: max - 1 });
      return;
    }
    if (player.equipment.get("mainhand")?.typeId !== "minecraft:bone_meal") return;
    consume(player, "minecraft:bone_meal");
    particle(block.dimension, block.position, "minecraft:crop_growth_emitter");
    growCorn(block);
  },
  onRandomTick(block) {
    growCorn(block);
  },
});

// ex_blocks/crinum_crop.json
defineBlock({
  creative: false,
  mapColor: "#dae0ea",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt"]}],
  id: "crinum_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt"] },
  displayName: "海百合",
  texture: "textures/blocks/crinum_crop",
  collision: false,
  selection: {
    from: [2, 0, 2],
    to: [14, 15, 14],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_crinum_crop,
});

// ex_blocks/dandelion_crop.json
defineBlock({
  creative: false,
  mapColor: "#75c949",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt"]}],
  id: "dandelion_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt"] },
  displayName: "蒲公英花苞",
  texture: "textures/blocks/dandelion_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_dandelion_crop,
});

// ex_blocks/deep_dandelion_crop.json
defineBlock({
  creative: false,
  mapColor: "#871b44",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["dec:ash","soul_sand","soul_soil"]}],
  id: "deep_dandelion_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["dec:ash", "minecraft:soul_sand", "minecraft:soul_soil"] },
  displayName: "深渊蒲公英",
  texture: "textures/blocks/deep_dandelion_crop",
  collision: false,
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 15, 11.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_deep_dandelion_crop,
});

// ex_blocks/depart_grass_crop.json
defineBlock({
  creative: false,
  mapColor: "#1F663C",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","podzol"]}],
  id: "depart_grass_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:podzol"] },
  displayName: "相思草",
  texture: "textures/blocks/depart_grass_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 14, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_depart_grass_crop,
});

// ex_blocks/desert_fan_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#20D6C7",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","sand","gravel"]}],
  id: "desert_fan_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:sand", "minecraft:gravel"],
  },
  displayName: "沙扇花",
  texture: "textures/blocks/desert_fan_flower_crop",
  collision: false,
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 15, 12.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_desert_fan_flower_crop,
});

// ex_blocks/experience_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#9DDF7B",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass"]}],
  id: "experience_flower_crop",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block"] },
  displayName: "经验花",
  texture: "textures/blocks/experience_flower_stage_0",
  collision: false,
  selection: {
    from: [5, 0, 5],
    to: [11, 13, 11],
  },
  destroyTime: 0.001,
  states: {
    growth_stage: [0, 1, 2],
  },
  variants: [
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 0,
      },
      texture: "textures/blocks/experience_flower_stage_0",
      selection: {
        from: [7, 0, 7],
        to: [9, 5, 9],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 1,
      },
      texture: "textures/blocks/experience_flower_stage_1",
      selection: {
        from: [6, 0, 6],
        to: [10, 8, 10],
      },
    },
    {
      bedrockDrop: "block",
      when: {
        growth_stage: 2,
      },
      texture: "textures/blocks/experience_flower_stage_2",
      selection: {
        from: [5, 0, 5],
        to: [11, 13, 11],
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_experience_flower_crop,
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
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (held === "bone_meal") {
      if (stack) consume(player, stack.typeId);
      particle(dim, pos, "minecraft:crop_growth_emitter");
      if (Math.random() >= 1 / 2) {
        dim.setBlock(pos, block.typeId, {
          ...states,
          growth_stage: Number(states.growth_stage) < 2 ? Number(states.growth_stage) + 1 : 2,
        });
      }
      return;
    }
  },
  onRandomTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (Math.random() >= 1 / 2) {
      dim.setBlock(pos, block.typeId, {
        ...states,
        growth_stage: Number(states.growth_stage) < 2 ? Number(states.growth_stage) + 1 : 2,
      });
    }
  },
});

// ex_blocks/fan_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#78b651",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","clay","moss_block"]}],
  id: "fan_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:clay", "minecraft:moss_block"],
  },
  displayName: "扇叶菊",
  texture: "textures/blocks/fan_flower_crop",
  collision: false,
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 16, 12.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_fan_flower_crop,
});

// ex_blocks/fritillary_crop.json
defineBlock({
  creative: false,
  mapColor: "#8FE08B",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["farmland"]}],
  id: "fritillary_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:farmland"] },
  displayName: "贝母",
  texture: "textures/blocks/fritillary_crop_0",
  collision: false,
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 9, 11.5],
  },
  destroyTime: 0.001,
  states: {
    growth_stage: [0, 1, 2, 3, 4],
  },
  variants: [
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 0,
      },
      texture: "textures/blocks/fritillary_crop_0",
      selection: {
        from: [4.5, 0, 4.5],
        to: [11.5, 9, 11.5],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 1,
      },
      texture: "textures/blocks/fritillary_crop_1",
      selection: {
        from: [4.5, 0, 4.5],
        to: [11.5, 14, 11.5],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 2,
      },
      texture: "textures/blocks/fritillary_crop_2",
      selection: {
        from: [2, 0, 2],
        to: [14, 16, 14],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 3,
      },
      texture: "textures/blocks/fritillary_crop_3",
      selection: {
        from: [2, 0, 2],
        to: [14, 16, 14],
      },
    },
    {
      bedrockDrop: "block",
      when: {
        growth_stage: 4,
      },
      texture: "textures/blocks/fritillary_crop_4",
      selection: {
        from: [2, 0, 2],
        to: [14, 16, 14],
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_fritillary_crop,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if ([0, 1, 2, 3].includes(Number(states.growth_stage)) && held === "bone_meal") {
      if (stack) consume(player, stack.typeId);
      particle(dim, pos, "minecraft:crop_growth_emitter");
      if (Math.random() >= 1 / 2) {
        dim.setBlock(pos, block.typeId, {
          ...states,
          growth_stage: Number(states.growth_stage) < 4 ? Number(states.growth_stage) + 1 : 4,
        });
      }
      return;
    }
    if (Number(states.growth_stage) === 4) {
      reward(player, loot.l_blocks_fritillary_crop);
      dim.setBlock(pos, block.typeId, { ...states, growth_stage: 2 });
      return;
    }
  },
  onRandomTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (Math.random() >= 1 / 2) {
      dim.setBlock(pos, block.typeId, {
        ...states,
        growth_stage: Number(states.growth_stage) < 4 ? Number(states.growth_stage) + 1 : 4,
      });
    }
  },
});

// ex_blocks/frozen_mirror_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#4fbedd",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","snow"]}],
  id: "frozen_mirror_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:snow_block"],
  },
  displayName: "冰镜花",
  texture: "textures/blocks/frozen_mirror_flower_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 16, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_frozen_mirror_flower_crop,
});

// ex_blocks/gold_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#59c135",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["netherrack","nether_wart_block","crimson_nylium"]}],
  id: "gold_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: ["minecraft:netherrack", "minecraft:nether_wart_block", "minecraft:crimson_nylium"],
  },
  displayName: "金钱子",
  texture: "textures/blocks/gold_flower_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 14, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_gold_flower_crop,
});

// ex_blocks/hammer_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#178D36",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","podzol"]}],
  id: "hammer_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:podzol"] },
  displayName: "碧十字",
  texture: "textures/blocks/hammer_flower_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_hammer_flower_crop,
});

// ex_blocks/houttuynia_crop.json
defineBlock({
  creative: false,
  mapColor: "#9DDF7B",
  lightDampening: 0,
  renderMethod: "alpha_test",
  id: "houttuynia_crop",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{ faces: ["up"], blocks: ["minecraft:grass"] }],
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block"] },
  displayName: "折耳根",
  texture: "textures/blocks/houttuynia_crop_stage_0",
  collision: false,
  selection: {
    from: [5, 0, 5],
    to: [11, 13, 11],
  },
  destroyTime: 0.001,
  states: {
    growth_stage: [0, 1, 2, 3],
  },
  variants: [
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 0,
      },
      texture: "textures/blocks/houttuynia_crop_stage_0",
      selection: {
        from: [7, 0, 7],
        to: [9, 2, 9],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 1,
      },
      texture: "textures/blocks/houttuynia_crop_stage_1",
      selection: {
        from: [6, 0, 6],
        to: [10, 5, 10],
      },
    },
    {
      when: {
        growth_stage: 2,
      },
      texture: "textures/blocks/houttuynia_crop_stage_2",
      selection: {
        from: [5, 0, 5],
        to: [11, 9, 11],
      },
    },
    {
      bedrockLoot: loot.l_blocks_houttuynia_crop,
      when: {
        growth_stage: 3,
      },
      texture: "textures/blocks/houttuynia_crop_stage_3",
      selection: {
        from: [4, 0, 4],
        to: [12, 12, 12],
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_experience_flower_crop,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (held === "bone_meal") {
      if (stack) consume(player, stack.typeId);
      particle(dim, pos, "minecraft:crop_growth_emitter");
      if (Math.random() >= 1 / 2) {
        dim.setBlock(pos, block.typeId, {
          ...states,
          growth_stage: Number(states.growth_stage) < 3 ? Number(states.growth_stage) + 1 : 3,
        });
      }
      return;
    }
  },
  onRandomTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (Math.random() >= 1 / 2) {
      dim.setBlock(pos, block.typeId, {
        ...states,
        growth_stage: Number(states.growth_stage) < 3 ? Number(states.growth_stage) + 1 : 3,
      });
    }
  },
});

// ex_blocks/lamp_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#f4d29c",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt"]}],
  id: "lamp_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt"] },
  displayName: "灯笼花",
  texture: "textures/blocks/lamp_flower_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_lamp_flower_crop,
});

// ex_blocks/lava_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#A43544",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["netherrack","crimson_nylium"]}],
  id: "lava_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:netherrack", "minecraft:crimson_nylium"] },
  displayName: "岩浆花",
  texture: "textures/blocks/lava_flower_crop_0",
  collision: false,
  selection: {
    from: [0, 0, 0],
    to: [16, 16, 16],
  },
  destroyTime: 0.001,
  states: {
    growth_stage: [0, 1, 2, 3, 4],
  },
  variants: [
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 0,
      },
      texture: "textures/blocks/lava_flower_crop_0",
      light: 1,
      selection: {
        from: [6.5, 0, 6.5],
        to: [9.5, 3, 9.5],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 1,
      },
      texture: "textures/blocks/lava_flower_crop_1",
      light: 3,
      selection: {
        from: [3.5, 0, 3.5],
        to: [12.5, 4, 12.5],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 2,
      },
      texture: "textures/blocks/lava_flower_crop_2",
      light: 5,
      selection: {
        from: [1.5, 0, 1.5],
        to: [14.5, 7, 14.5],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 3,
      },
      texture: "textures/blocks/lava_flower_crop_3",
      light: 7,
      selection: {
        from: [1.5, 0, 1.5],
        to: [14.5, 10, 14.5],
      },
    },
    {
      bedrockDrop: "block",
      when: {
        growth_stage: 4,
      },
      texture: "textures/blocks/lava_flower_crop_4",
      light: 9,
      selection: {
        from: [1.5, 0, 1.5],
        to: [14.5, 12, 14.5],
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_lava_flower_crop,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if ([0, 1, 2, 3].includes(Number(states.growth_stage)) && held === "bone_meal") {
      if (stack) consume(player, stack.typeId);
      particle(dim, pos, "minecraft:crop_growth_emitter");
      if (Math.random() >= 2 / 3) {
        dim.setBlock(pos, block.typeId, {
          ...states,
          growth_stage: Number(states.growth_stage) < 4 ? Number(states.growth_stage) + 1 : 4,
        });
      }
      return;
    }
    if (Number(states.growth_stage) === 4) {
      reward(player, loot.l_blocks_lava_flower_crop);
      dim.setBlock(pos, block.typeId, { ...states, growth_stage: 2 });
      return;
    }
  },
  onRandomTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (Math.random() >= 2 / 3) {
      dim.setBlock(pos, block.typeId, {
        ...states,
        growth_stage: Number(states.growth_stage) < 4 ? Number(states.growth_stage) + 1 : 4,
      });
    }
  },
});

// ex_blocks/leaves_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#59c135",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","clay","moss_block"]}],
  id: "leaves_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:clay", "minecraft:moss_block"],
  },
  displayName: "绿叶花",
  texture: "textures/blocks/leaves_flower_crop",
  collision: false,
  selection: {
    from: [2, 0, 2],
    to: [14, 15, 14],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_leaves_flower_crop,
});

// ex_blocks/leek_crop.json
defineBlock({
  creative: false,
  mapColor: "#8FE08B",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.hash",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["farmland"]}],
  id: "leek_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:farmland"] },
  displayName: "韭菜植物",
  texture: "textures/blocks/leek_stage_0",
  collision: false,
  selection: {
    from: [0, 0, 0],
    to: [16, 16, 16],
  },
  destroyTime: 0.001,
  states: {
    growth_stage: [0, 1, 2],
  },
  variants: [
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 0,
      },
      texture: "textures/blocks/leek_stage_0",
      selection: {
        from: [3, 0, 3],
        to: [13, 4, 13],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 1,
      },
      texture: "textures/blocks/leek_stage_1",
      selection: {
        from: [3, 0, 3],
        to: [13, 7, 13],
      },
    },
    {
      bedrockDrop: "block",
      when: {
        growth_stage: 2,
      },
      texture: "textures/blocks/leek_stage_2",
      selection: {
        from: [0, 0, 0],
        to: [16, 12, 16],
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_leek_crop,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if ([0, 1].includes(Number(states.growth_stage)) && held === "bone_meal") {
      if (stack) consume(player, stack.typeId);
      particle(dim, pos, "minecraft:crop_growth_emitter");
      if (Math.random() >= 1 / 2) {
        dim.setBlock(pos, block.typeId, {
          ...states,
          growth_stage: Number(states.growth_stage) < 2 ? Number(states.growth_stage) + 1 : 2,
        });
      }
      return;
    }
    if (Number(states.growth_stage) === 2) {
      reward(player, loot.l_blocks_leek_crop);
      dim.setBlock(pos, "dec:leek_crop");
      return;
    }
  },
  onRandomTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (Math.random() >= 1 / 2) {
      dim.setBlock(pos, block.typeId, {
        ...states,
        growth_stage: Number(states.growth_stage) < 2 ? Number(states.growth_stage) + 1 : 2,
      });
    }
  },
});

// ex_blocks/lurk_bud_crop.json
defineBlock({
  creative: false,
  mapColor: "#1baa9f",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["dec:lurk_block","dec:lurk_end_stone","end_stone"]}],
  id: "lurk_bud_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["dec:lurk_block", "dec:lurk_end_stone", "minecraft:end_stone"] },
  displayName: "潜声芽",
  texture: "textures/blocks/lurk_bud_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 16, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_lurk_bud_crop,
});

// ex_blocks/lurk_fruit_crop.json
defineBlock({
  creative: false,
  mapColor: "#1baa9f",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["dec:lurk_block","dec:lurk_end_stone","end_stone"]}],
  id: "lurk_fruit_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["dec:lurk_block", "dec:lurk_end_stone", "minecraft:end_stone"] },
  displayName: "潜声果",
  texture: "textures/blocks/lurk_fruit_crop",
  collision: false,
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 16, 11.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_lurk_fruit_crop,
});

// ex_blocks/lurk_orchid_crop.json
defineBlock({
  creative: false,
  mapColor: "#1baa9f",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["dec:lurk_block","dec:lurk_end_stone","end_stone"]}],
  id: "lurk_orchid_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["dec:lurk_block", "dec:lurk_end_stone", "minecraft:end_stone"] },
  displayName: "潜声兰",
  texture: "textures/blocks/lurk_orchid_crop",
  collision: false,
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 15, 11.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_lurk_orchid_crop,
});

// ex_blocks/maple_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#df3e23",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","snow"]}],
  id: "maple_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:snow_block"],
  },
  displayName: "绫枫花",
  texture: "textures/blocks/maple_flower_crop",
  collision: false,
  selection: {
    from: [2, 0, 2],
    to: [14, 14, 14],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_maple_flower_crop,
});

// ex_blocks/mock_strawberry_crop.json
defineBlock({
  creative: false,
  mapColor: "#ce3540",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","mud","muddy_mangrove_roots"]}],
  id: "mock_strawberry_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: [
      "minecraft:grass_block",
      "minecraft:dirt",
      "minecraft:mud",
      "minecraft:muddy_mangrove_roots",
    ],
  },
  displayName: "蛇莓",
  texture: "textures/blocks/mock_strawberry_crop",
  collision: false,
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 16, 12.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_mock_strawberry_crop,
});

// ex_blocks/mooli_crop.json
defineBlock({
  creative: false,
  mapColor: "#8FE08B",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["farmland"]}],
  id: "mooli_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:farmland"] },
  displayName: "白萝卜",
  texture: "textures/blocks/mooli_crop_0",
  collision: false,
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 9, 11.5],
  },
  destroyTime: 0.001,
  states: {
    growth_stage: [0, 1, 2, 3],
  },
  variants: [
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 0,
      },
      texture: "textures/blocks/mooli_crop_0",
      selection: {
        from: [7, 0, 7],
        to: [9, 4, 9],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 1,
      },
      texture: "textures/blocks/mooli_crop_1",
      selection: {
        from: [5, 0, 5],
        to: [11, 6, 11],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 2,
      },
      texture: "textures/blocks/mooli_crop_2",
      selection: {
        from: [3, 0, 3],
        to: [13, 9, 13],
      },
    },
    {
      bedrockDrop: "block",
      when: {
        growth_stage: 3,
      },
      texture: "textures/blocks/mooli_crop_3",
      selection: {
        from: [3, 0, 3],
        to: [13, 12, 13],
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_mooli_crop,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if ([0, 1, 2, 3].includes(Number(states.growth_stage)) && held === "bone_meal") {
      if (stack) consume(player, stack.typeId);
      particle(dim, pos, "minecraft:crop_growth_emitter");
      if (Math.random() >= 1 / 4) {
        dim.setBlock(pos, block.typeId, {
          ...states,
          growth_stage: Number(states.growth_stage) < 3 ? Number(states.growth_stage) + 1 : 3,
        });
      }
      return;
    }
  },
  onRandomTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (Math.random() >= 1 / 4) {
      dim.setBlock(pos, block.typeId, {
        ...states,
        growth_stage: Number(states.growth_stage) < 3 ? Number(states.growth_stage) + 1 : 3,
      });
    }
  },
});

// ex_blocks/mouth_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#dd8f6d",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt"]}],
  id: "mouth_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt"] },
  displayName: "嘴唇花",
  texture: "textures/blocks/mouth_flower_crop",
  collision: false,
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 15, 12.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_mouth_flower_crop,
});

// ex_blocks/nether_dandelion_crop.json
defineBlock({
  creative: false,
  mapColor: "#59c135",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["netherrack","nether_wart_block","crimson_nylium"]}],
  id: "nether_dandelion_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: ["minecraft:netherrack", "minecraft:nether_wart_block", "minecraft:crimson_nylium"],
  },
  displayName: "地狱蒲公英",
  texture: "textures/blocks/nether_dandelion_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_nether_dandelion_crop,
});

// ex_blocks/nether_stick_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#ffb341",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["netherrack","nether_wart_block","crimson_nylium"]}],
  id: "nether_stick_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: ["minecraft:netherrack", "minecraft:nether_wart_block", "minecraft:crimson_nylium"],
  },
  displayName: "矮棍花",
  texture: "textures/blocks/nether_stick_flower_crop",
  collision: false,
  selection: {
    from: [5, 0, 5],
    to: [11, 16, 11],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_nether_stick_flower_crop,
});

// ex_blocks/pink_dandelion_crop.json
defineBlock({
  creative: false,
  mapColor: "#e86a73",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt"]}],
  id: "pink_dandelion_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt"] },
  displayName: "星云蒲公英",
  texture: "textures/blocks/pink_dandelion_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_pink_dandelion_crop,
});

// ex_blocks/pink_fan_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#f5a097",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt"]}],
  id: "pink_fan_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt"] },
  displayName: "粉扇花",
  texture: "textures/blocks/pink_fan_flower_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_pink_fan_flower_crop,
});

// ex_blocks/red_spider_lily_crop.json
defineBlock({
  creative: false,
  mapColor: "#EB4460",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockDefaultExplosion: true,
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockPlacement: [{"faces":["up"],"blocks":["netherrack","crimson_nylium","dec:ash"]}],
  id: "red_spider_lily_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:netherrack", "minecraft:crimson_nylium", "dec:ash"] },
  displayName: "绽金彼岸",
  texture: "textures/blocks/red_spider_lily_crop",
  light: 7,
  collision: false,
  selection: {
    from: [2, 0, 2],
    to: [14, 14, 14],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_red_spider_lily_crop,
});

// ex_blocks/rice_crop.json
defineBlock({
  creative: false,
  mapColor: "#8FE08B",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.hash",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["farmland"]}],
  id: "rice_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:farmland"] },
  displayName: "水稻植物",
  texture: "textures/blocks/rice_stage_0",
  collision: false,
  selection: {
    from: [0, 0, 0],
    to: [16, 16, 16],
  },
  destroyTime: 0.001,
  states: {
    growth_stage: [0, 1, 2, 3, 4, 5],
  },
  variants: [
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 0,
      },
      texture: "textures/blocks/rice_stage_0",
      selection: {
        from: [3, 0, 3],
        to: [13, 5, 13],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 1,
      },
      texture: "textures/blocks/rice_stage_1",
      selection: {
        from: [3, 0, 3],
        to: [13, 5, 13],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 2,
      },
      texture: "textures/blocks/rice_stage_2",
      selection: {
        from: [1.5, 0, 1.5],
        to: [13.5, 7, 13.5],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 3,
      },
      texture: "textures/blocks/rice_stage_3",
      selection: {
        from: [0, 0, 0],
        to: [13, 12, 13],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 4,
      },
      texture: "textures/blocks/rice_stage_4",
      selection: {
        from: [0, 0, 0],
        to: [13, 12, 13],
      },
    },
    {
      bedrockDrop: "block",
      when: {
        growth_stage: 5,
      },
      texture: "textures/blocks/rice_stage_5",
      selection: {
        from: [0, 0, 0],
        to: [16, 12, 16],
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_rice_crop,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if ([0, 1, 2, 3, 4].includes(Number(states.growth_stage)) && held === "bone_meal") {
      if (stack) consume(player, stack.typeId);
      particle(dim, pos, "minecraft:crop_growth_emitter");
      if (Math.random() >= 1 / 2) {
        dim.setBlock(pos, block.typeId, {
          ...states,
          growth_stage: Number(states.growth_stage) < 5 ? Number(states.growth_stage) + 1 : 5,
        });
      }
      return;
    }
  },
  onRandomTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (Math.random() >= 1 / 2) {
      dim.setBlock(pos, block.typeId, {
        ...states,
        growth_stage: Number(states.growth_stage) < 5 ? Number(states.growth_stage) + 1 : 5,
      });
    }
  },
});

// ex_blocks/rosemary_crop.json
defineBlock({
  creative: false,
  mapColor: "#C055A1",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","podzol"]}],
  id: "rosemary_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:podzol"] },
  displayName: "迷迭香",
  texture: "textures/blocks/rosemary_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_rosemary_crop,
});

// ex_blocks/russet_grass_crop.json
defineBlock({
  creative: false,
  mapColor: "#e7bb7f",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","sand","gravel"]}],
  id: "russet_grass_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:sand", "minecraft:gravel"],
  },
  displayName: "赤褐草",
  texture: "textures/blocks/russet_grass_crop",
  collision: false,
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 16, 12.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_russet_grass_crop,
});

// ex_blocks/snow_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#ffffff",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","snow"]}],
  id: "snow_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:snow_block"],
  },
  displayName: "雪地圣女",
  texture: "textures/blocks/snow_flower_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_snow_flower_crop,
});

// ex_blocks/snow_lotus_crop.json
defineBlock({
  creative: false,
  mapColor: "#00847D",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["stone","snow","minecraft:grass","dirt","gravel"]}],
  id: "snow_lotus_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: [
      "minecraft:stone",
      "minecraft:snow_block",
      "minecraft:grass_block",
      "minecraft:dirt",
      "minecraft:gravel",
    ],
  },
  displayName: "雪莲花",
  texture: "textures/blocks/snow_lotus_crop",
  collision: false,
  selection: {
    from: [2, 0, 2],
    to: [14, 9, 14],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_snow_lotus_crop,
});

// ex_blocks/soybean_crop.json
defineBlock({
  creative: false,
  mapColor: "#8FE08B",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.hash",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["farmland","podzol"]}],
  id: "soybean_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:farmland", "minecraft:podzol"] },
  displayName: "大豆植物",
  texture: "textures/blocks/soybean_stage_0",
  collision: false,
  selection: {
    from: [0, 0, 0],
    to: [16, 16, 16],
  },
  destroyTime: 0.001,
  states: {
    growth_stage: [0, 1, 2, 3, 4],
  },
  variants: [
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 0,
      },
      texture: "textures/blocks/soybean_stage_0",
      selection: {
        from: [1, 0, 1],
        to: [15, 3, 15],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 1,
      },
      texture: "textures/blocks/soybean_stage_1",
      selection: {
        from: [1, 0, 1],
        to: [15, 4, 15],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 2,
      },
      texture: "textures/blocks/soybean_stage_2",
      selection: {
        from: [1.5, 0, 1.5],
        to: [14.5, 9, 14.5],
      },
    },
    {
      bedrockDrop: "none",
      when: {
        growth_stage: 3,
      },
      texture: "textures/blocks/soybean_stage_3",
      selection: {
        from: [0, 0, 0],
        to: [16, 11, 16],
      },
    },
    {
      bedrockDrop: "block",
      when: {
        growth_stage: 4,
      },
      texture: "textures/blocks/soybean_stage_4",
      selection: {
        from: [0, 0, 0],
        to: [16, 13, 16],
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_soybean_crop,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if ([0, 1, 2, 3].includes(Number(states.growth_stage)) && held === "bone_meal") {
      if (stack) consume(player, stack.typeId);
      particle(dim, pos, "minecraft:crop_growth_emitter");
      if (Math.random() >= 1 / 2) {
        dim.setBlock(pos, block.typeId, {
          ...states,
          growth_stage: Number(states.growth_stage) < 4 ? Number(states.growth_stage) + 1 : 4,
        });
      }
      return;
    }
    if (Number(states.growth_stage) === 4) {
      reward(player, loot.l_blocks_soybean_crop);
      dim.setBlock(pos, "dec:soybean_crop");
      return;
    }
  },
  onRandomTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (Math.random() >= 1 / 2) {
      dim.setBlock(pos, block.typeId, {
        ...states,
        growth_stage: Number(states.growth_stage) < 4 ? Number(states.growth_stage) + 1 : 4,
      });
    }
  },
});

// ex_blocks/spark_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#1A7A3E",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","podzol"]}],
  id: "spark_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:podzol"] },
  displayName: "庭院丁香",
  texture: "textures/blocks/spark_flower_crop",
  collision: false,
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 16, 11.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_spark_flower_crop,
});

// ex_blocks/spell_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#b18847",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","sand","gravel"]}],
  id: "spell_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:sand", "minecraft:gravel"],
  },
  displayName: "印法花",
  texture: "textures/blocks/spell_flower_crop",
  collision: false,
  selection: {
    from: [3.5, 0, 3.5],
    to: [12.5, 15, 12.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_spell_flower_crop,
});

// ex_blocks/star_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#fdde33",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["stone","snow","minecraft:grass","dirt","gravel"]}],
  id: "star_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: [
      "minecraft:stone",
      "minecraft:snow_block",
      "minecraft:grass_block",
      "minecraft:dirt",
      "minecraft:gravel",
    ],
  },
  displayName: "星星花",
  texture: "textures/blocks/star_flower_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 14, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_star_flower_crop,
});

// ex_blocks/stick_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#dae0ea",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt"]}],
  id: "stick_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt"] },
  displayName: "点星花棒",
  texture: "textures/blocks/stick_flower_crop",
  collision: false,
  selection: {
    from: [4.5, 0, 4.5],
    to: [11.5, 16, 11.5],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_stick_flower_crop,
});

// ex_blocks/thyme_crop.json
defineBlock({
  creative: false,
  mapColor: "#9CDB43",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","podzol"]}],
  id: "thyme_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:podzol"] },
  displayName: "百里香",
  texture: "textures/blocks/thyme_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 15, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_thyme_crop,
});

// ex_blocks/trellis.json
defineBlock({
  creative: crops,
  mapColor: "#A36FD5",
  lightDampening: 0,
  tags: ["wood"],
  renderMethod: "alpha_test",
  id: "trellis",
  bedrockGeometry: "geometry.trellis.bottom",
  bedrockFullCollision: true,
  bedrockDefaultExplosion: true,
  bedrockPlacement: [{ faces: ["up"], blocks: ["farmland", "dec:trellis"] }],
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:farmland", "dec:trellis"] },
  displayName: "种植架",
  texture: "textures/blocks/empty",
  light: 0,
  destroyTime: 0.7,
  states: {
    is_bottom: [true, false],
    is_top: [true, false],
    may_wither: [true, false],
    crop_type: ["empty", "wither", "grape"],
    growth_stage: [0, 1, 2, 3, 4],
  },
  variants: [
    {
      when: {
        is_bottom: true,
      },
      texture: "textures/blocks/empty",
      bedrockGeometry: "geometry.trellis.bottom",
      bedrockMaterials: {
        trellis_bottom: { texture: "textures/blocks/trellis", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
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
      when: {
        is_bottom: false,
      },
      texture: "textures/blocks/empty",
      bedrockGeometry: "geometry.trellis",
      bedrockMaterials: {
        trellis_bottom: { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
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
      when: {
        is_top: true,
      },
      texture: "textures/blocks/empty",
      bedrockMaterials: {
        trellis: { texture: "textures/blocks/trellis", renderMethod: "alpha_test" },
        trellis_top: { texture: "textures/blocks/trellis", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
    {
      when: {
        is_top: false,
      },
      texture: "textures/blocks/empty",
      bedrockMaterials: {
        trellis: { texture: "textures/blocks/trellis", renderMethod: "alpha_test" },
        trellis_top: { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
    {
      when: {
        crop_type: "empty",
        is_bottom: true,
      },
      texture: "textures/blocks/empty",
      bedrockMaterials: {
        crop: { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
        crop_top: { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
    {
      when: {
        crop_type: "wither",
        is_top: true,
      },
      texture: "textures/blocks/empty",
      bedrockMaterials: {
        crop: { texture: "textures/blocks/trellis_crop_wither", renderMethod: "alpha_test" },
        crop_top: { texture: "textures/blocks/trellis_crop_wither", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
    {
      when: {
        crop_type: "wither",
        is_top: false,
      },
      texture: "textures/blocks/empty",
      bedrockMaterials: {
        crop: { texture: "textures/blocks/trellis_crop_wither", renderMethod: "alpha_test" },
        crop_top: { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
    {
      when: {
        crop_type: "grape",
        growth_stage: 0,
        is_top: true,
      },
      texture: "textures/blocks/empty",
      bedrockMaterials: {
        crop: { texture: "textures/blocks/grape_crop_0", renderMethod: "alpha_test" },
        crop_top: { texture: "textures/blocks/grape_crop_0", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
    {
      when: {
        crop_type: "grape",
        growth_stage: 0,
        is_top: false,
      },
      texture: "textures/blocks/empty",
      bedrockMaterials: {
        crop: { texture: "textures/blocks/grape_crop_0", renderMethod: "alpha_test" },
        crop_top: { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
    {
      when: {
        crop_type: "grape",
        growth_stage: 1,
        is_top: true,
      },
      texture: "textures/blocks/empty",
      bedrockMaterials: {
        crop: { texture: "textures/blocks/grape_crop_1", renderMethod: "alpha_test" },
        crop_top: { texture: "textures/blocks/grape_crop_1", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
    {
      when: {
        crop_type: "grape",
        growth_stage: 1,
        is_top: false,
      },
      texture: "textures/blocks/empty",
      bedrockMaterials: {
        crop: { texture: "textures/blocks/grape_crop_1", renderMethod: "alpha_test" },
        crop_top: { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_trellis,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block,
      states = dim.getBlock(pos)?.states;
    const held = player.equipment.get("mainhand")?.typeId;
    if (!states || !held) return;
    if (states.crop_type === "empty") {
      if (states.is_bottom && held === "minecraft:apple") {
        consume(player, held);
        dim.setBlock(pos, block.typeId, {
          ...states,
          crop_type: "grape",
          may_wither: false,
          growth_stage: 0,
        });
      }
      return;
    }
    if (held === "minecraft:shears") {
      sound(dim, pos, "mob.sheep.shear");
      vines(dim, pos, "wither");
      consume(player, held);
      dim.setBlock(pos, block.typeId, { ...states, crop_type: "empty" });
    } else if (held === "minecraft:bone_meal") {
      consume(player, held);
      particle(dim, pos, "minecraft:crop_growth_emitter");
      growVine(block);
    }
  },
  onRandomTick(block) {
    growVine(block);
  },
});

// ex_blocks/trellis_cover.json
defineBlock({
  creative: crops,
  mapColor: "#7A4F29",
  lightDampening: 0,
  tags: ["wood"],
  id: "trellis_cover",
  renderMethod: "alpha_test",
  bedrockDefaultExplosion: true,
  bedrockPlacement: [{ faces: ["side"], blocks: ["dec:trellis"] }],
  bedrockMaterials: {
    trellis: { texture: "textures/blocks/trellis", renderMethod: "alpha_test" },
    "*": { texture: "textures/blocks/trellis", renderMethod: "alpha_test" },
  },
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "side", blocks: ["dec:trellis"] },
  displayName: "横向种植架",
  texture: "textures/blocks/trellis",
  model: {
    geometry: "models/dec/geometry.trellis_cover.geo.json",
  },
  light: 0,
  collision: {
    from: [0, 13, 0],
    to: [16, 16, 16],
  },
  selection: {
    from: [0, 13, 0],
    to: [16, 16, 16],
  },
  destroyTime: 0.7,
  states: {
    may_wither: [true, false],
    crop_type: ["empty", "wither", "grape"],
    growth_stage: [0, 1, 2, 3, 4],
  },
  variants: [
    {
      when: {
        crop_type: "empty",
      },
      texture: "textures/blocks/empty",
      bedrockMaterials: {
        trellis: { texture: "textures/blocks/trellis", renderMethod: "alpha_test" },
        crop: { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
    // 非空作物先覆盖基础材质，后续排列再补充枯萎或葡萄阶段纹理。
    {
      when: { crop_type: "wither" },
      bedrockMaterials: {
        trellis: { texture: "textures/blocks/trellis", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
    {
      when: { crop_type: "grape" },
      bedrockMaterials: {
        trellis: { texture: "textures/blocks/trellis", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
    {
      when: {
        crop_type: "wither",
      },
      texture: "textures/blocks/empty",
      bedrockMaterials: {
        trellis: { texture: "textures/blocks/trellis", renderMethod: "alpha_test" },
        crop: { texture: "textures/blocks/trellis_crop_wither", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
    {
      when: {
        crop_type: "grape",
        growth_stage: 0,
      },
      texture: "textures/blocks/empty",
      bedrockMaterials: {
        crop: { texture: "textures/blocks/grape_crop_0", renderMethod: "alpha_test" },
        trellis: { texture: "textures/blocks/trellis", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
    {
      when: {
        crop_type: "grape",
        growth_stage: 1,
      },
      texture: "textures/blocks/empty",
      bedrockMaterials: {
        crop: { texture: "textures/blocks/grape_crop_1", renderMethod: "alpha_test" },
        trellis: { texture: "textures/blocks/trellis", renderMethod: "alpha_test" },
        "*": { texture: "textures/blocks/empty", renderMethod: "alpha_test" },
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_trellis_cover,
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
      dim.setBlock(pos, block.typeId, { ...states, crop_type: "empty" });
    } else if (held === "minecraft:bone_meal") {
      consume(player, held);
      particle(dim, pos, "minecraft:crop_growth_emitter");
      growVine(block);
    }
  },
  onRandomTick(block) {
    growVine(block);
  },
});

// ex_blocks/wither_cone_crop.json
defineBlock({
  creative: false,
  mapColor: "#6a393d",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","sand","gravel"]}],
  id: "wither_cone_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:sand", "minecraft:gravel"],
  },
  displayName: "枯萎锥",
  texture: "textures/blocks/wither_cone_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 12, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_wither_cone_crop,
});

// ex_blocks/yellow_butterfly_flower_crop.json
defineBlock({
  creative: false,
  mapColor: "#ca8416",
  lightDampening: 0,
  renderMethod: "alpha_test",
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockDefaultExplosion: true,
  bedrockDefaultLight: true,
  bedrockPlacement: [{"faces":["up"],"blocks":["minecraft:grass","dirt","sand","gravel"]}],
  id: "yellow_butterfly_flower_crop",
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: {
    face: "up",
    blocks: ["minecraft:grass_block", "minecraft:dirt", "minecraft:sand", "minecraft:gravel"],
  },
  displayName: "黄蝴蝶花",
  texture: "textures/blocks/yellow_butterfly_flower_crop",
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 13, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  loot: loot.l_blocks_yellow_butterfly_flower_crop,
});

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
    const top = dim.getBlock(above);
    if (top?.typeId === "minecraft:air")
      dim.setBlock(above, typeId, { crop_location: 1, growth_stage: 0, harvestable: true });
    else if (
      top?.typeId !== typeId ||
      top.states.crop_location !== 1 ||
      top.states.growth_stage !== 0 ||
      !top.states.harvestable
    )
      return;
    dim.setBlock(pos, typeId, { ...states, harvestable: true });
  } else if (stage < (lower ? 4 : 3))
    dim.setBlock(pos, typeId, { ...states, growth_stage: stage + 1 });
}

// 架顶只接收藤蔓，不能作为新的传播起点。
function growVine(block: ScriptBlock) {
  const { dimension: dim, position: pos, typeId } = block,
    states = dim.getBlock(pos)?.states;
  if (states?.crop_type !== "grape") return;
  const post = typeId === "dec:trellis";
  if (states.may_wither) {
    dim.setBlock(pos, typeId, { ...states, crop_type: "wither", growth_stage: 0 });
    if (post) vines(dim, pos, "wither_spread");
  } else if (states.growth_stage === 0) dim.setBlock(pos, typeId, { ...states, growth_stage: 1 });
  else if (post && states.growth_stage === 1) vines(dim, pos, "grow_spread");
}
