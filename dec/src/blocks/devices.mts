import { defineBlock } from "@dec-development/rimeweave/block";
import { world, vec } from "@dec-development/rimeweave/runtime";
import { sound, particle, consume } from "../player.mts";
import { destroy } from "../terrain.mts";
import { spreadFlesh } from "../blocks/growth.mts";
import { mining, cage } from "../blocks/area.mts";
import { devices } from "../creative.mts";
import * as loot from "../generated/loot.mts";

// ex_blocks/ash_cage.json
defineBlock({
  creative: devices,
  mapColor: "#BBDBFF",
  lightDampening: 15,
  tags: ["stone"],
  renderMethod: "alpha_test",
  id: "ash_cage",
  friction: 0.45,
  redstoneConductor: true,
  displayName: "灰烬牢笼",
  texture: "textures/blocks/ash_cage",
  light: 0,
  destroyTime: 3.2,
  explosionResistance: 500,
  dropsSelf: true,
  tickInterval: 200,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    cage(dim, pos, "ash");
    particle(dim, pos, "dec:ash_cage_huge_particle");
    particle(dim, pos, "dec:ash_cage_small_particle");
  },
});

// ex_blocks/broken_dirt.json
defineBlock({
  creative: devices,
  mapColor: "#8E6045",
  lightDampening: 15,
  renderMethod: "alpha_test",
  id: "broken_dirt",
  redstoneConductor: true,
  displayName: "破碎土",
  texture: "textures/blocks/broken_dirt",
  light: 0,
  destroyTime: 0.7,
  explosionResistance: 0,
  dropsSelf: true,
});

// ex_blocks/cave_crate.json
defineBlock({
  creative: devices,
  mapColor: "#6E6B66",
  lightDampening: 15,
  tags: ["wood"],
  id: "cave_crate",
  bedrockVariantMaterialsOnly: true,
  redstoneConductor: true,
  displayName: "洞穴板条箱",
  texture: "textures/blocks/cave_crate_locked",
  light: 0,
  destroyTime: 2.2,
  explosionResistance: 10,
  states: {
    is_unlocked: [0, 1],
  },
  variants: [
    {
      when: {
        is_unlocked: 0,
      },
      texture: "textures/blocks/cave_crate_locked",
      bedrockDrop: "none",
    },
    {
      when: {
        is_unlocked: 1,
      },
      texture: "textures/blocks/cave_crate",
      bedrockDrop: "block",
    },
  ],
  // 只有解锁状态掉落内容物，Java 的状态条件见 tools/block-loot.mjs。
  dropsSelf: false,
  loot: loot.l_blocks_cave_crate,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.is_unlocked === 0 && held === "iron_key") {
      sound(dim, pos, "random.anvil_land");
      particle(dim, pos, "minecraft:critical_hit_emitter");
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, is_unlocked: 1 });
      return;
    }
  },
});

// ex_blocks/crate.json
defineBlock({
  creative: devices,
  mapColor: "#C29D62",
  lightDampening: 15,
  tags: ["wood"],
  id: "crate",
  bedrockVariantMaterialsOnly: true,
  redstoneConductor: true,
  displayName: "板条箱",
  texture: "textures/blocks/crate_locked",
  light: 0,
  destroyTime: 2,
  explosionResistance: 10,
  states: {
    is_unlocked: [0, 1],
  },
  variants: [
    {
      when: {
        is_unlocked: 0,
      },
      texture: "textures/blocks/crate_locked",
      bedrockDrop: "none",
    },
    {
      when: {
        is_unlocked: 1,
      },
      texture: "textures/blocks/crate",
      bedrockDrop: "block",
    },
  ],
  // 只有解锁状态掉落内容物，Java 的状态条件见 tools/block-loot.mjs。
  dropsSelf: false,
  loot: loot.l_blocks_crate,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.is_unlocked === 0 && held === "iron_key") {
      sound(dim, pos, "random.anvil_land");
      particle(dim, pos, "minecraft:critical_hit_emitter");
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, is_unlocked: 1 });
      return;
    }
  },
});

// ex_blocks/dirt_ghost_block.json
defineBlock({
  creative: devices,
  mapColor: "#704527",
  lightDampening: 0,
  renderMethod: "blend",
  id: "dirt_ghost_block",
  redstoneConductor: false,
  displayName: "幽魂土块",
  texture: "textures/blocks/dirt_ghost_block",
  light: 0,
  destroyTime: 0.01,
  explosionResistance: 0,
  dropsSelf: false,
  tickInterval: 80,
  tickRanges: [{ when: {}, range: [80, 140] }],
  loot: loot.l_empty,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    sound(dim, pos, "dig.gravel");
    destroy(dim, pos);
  },
});

// ex_blocks/eye_of_nature_log.json
defineBlock({
  creative: devices,
  mapColor: "#4C3D26",
  lightDampening: 15,
  renderMethod: "alpha_test",
  id: "eye_of_nature_log",
  redstoneConductor: true,
  displayName: "自然之眼木",
  texture: "textures/blocks/eye_of_nature_log",
  light: 0,
  destroyTime: 3,
  explosionResistance: 0,
  dropsSelf: false,
  tickInterval: 200,
  loot: loot.l_blocks_eye_of_nature_log,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    for (const viewer of world.getPlayers())
      if (
        viewer.dimension.id === dim.id &&
        vec.distance(viewer.position, pos) <= 6 &&
        !(["head", "chest", "legs", "feet"] as const).some((slot) =>
          viewer.equipment.get(slot)?.typeId.startsWith("dec:wood_"),
        )
      )
        viewer.addEffect("minecraft:mining_fatigue", { duration: 220, amplifier: 1 });
    particle(dim, pos, "dec:eye_of_nature_watching_particle");
  },
});

// ex_blocks/flesh_block.json
defineBlock({
  creative: devices,
  mapColor: "#A2FFFF",
  lightDampening: 15,
  renderMethod: "alpha_test",
  id: "flesh_block",
  redstoneConductor: true,
  displayName: "肉块",
  texture: "textures/blocks/flesh_block",
  light: 0,
  destroyTime: 1,
  explosionResistance: 0,
  states: {
    age: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  },
  dropsSelf: false,
  loot: loot.l_empty,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (Number(states.age) <= 15 && held === "bone_meal") {
      if (stack) consume(player, stack.typeId);
      particle(dim, pos, "minecraft:crop_growth_emitter");
      if (Math.random() < 1 / 5) {
        spreadFlesh(dim, pos, Number(states.age));
      } else {
        dim.setBlock(pos, block.typeId, {
          ...states,
          age: Number(states.age) < 15 ? Number(states.age) + 1 : 15,
        });
      }
      return;
    }
  },
  onRandomTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (Math.random() < 1 / 5) {
      spreadFlesh(dim, pos, Number(states.age));
    } else {
      dim.setBlock(pos, block.typeId, {
        ...states,
        age: Number(states.age) < 15 ? Number(states.age) + 1 : 15,
      });
    }
  },
});

// ex_blocks/flower_ghost_block.json
defineBlock({
  creative: devices,
  mapColor: "#1C92D6",
  lightDampening: 0,
  renderMethod: "blend",
  id: "flower_ghost_block",
  pistonReaction: "destroy",
  redstoneConductor: false,
  displayName: "幽魂花团",
  texture: "textures/blocks/flower_ghost_block",
  light: 0,
  destroyTime: 0.01,
  explosionResistance: 0,
  dropsSelf: false,
  tickInterval: 20,
  tickRanges: [{ when: {}, range: [20, 40] }],
  loot: loot.l_empty,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    particle(dim, pos, "dec:flower_ghost_block_particle");
    dim.setBlock(pos, "minecraft:air");
  },
});

// ex_blocks/flowing_block.json
defineBlock({
  creative: devices,
  mapColor: "#130672",
  lightDampening: 15,
  tags: ["stone"],
  id: "flowing_block",
  // 各能量阶段只改变侧面纹理和亮度，顶面、底面保持一致。
  bedrockVariantMaterialsOnly: true,
  redstoneConductor: true,
  displayName: "流动块",
  texture: "textures/blocks/flowing_block_side_0",
  light: 0,
  destroyTime: 3,
  explosionResistance: 100,
  states: {
    energy: [0, 1, 2, 3, 4],
  },
  variants: [
    {
      when: {
        energy: 0,
      },
      texture: "textures/blocks/flowing_block_side_0",
      light: 0,
      bedrockMaterials: {
        north: "sides", south: "sides", east: "sides", west: "sides",
        sides: { texture: "textures/blocks/flowing_block_side_0" },
        up: { texture: "textures/blocks/flowing_block_up" },
        down: { texture: "textures/blocks/flowing_block_down" },
      },
    },
    {
      when: {
        energy: 1,
      },
      texture: "textures/blocks/flowing_block_side_1",
      light: 2,
      bedrockMaterials: {
        north: "sides", south: "sides", east: "sides", west: "sides",
        sides: { texture: "textures/blocks/flowing_block_side_1" },
        up: { texture: "textures/blocks/flowing_block_up" },
        down: { texture: "textures/blocks/flowing_block_down" },
      },
    },
    {
      when: {
        energy: 2,
      },
      texture: "textures/blocks/flowing_block_side_2",
      light: 4,
      bedrockMaterials: {
        north: "sides", south: "sides", east: "sides", west: "sides",
        sides: { texture: "textures/blocks/flowing_block_side_2" },
        up: { texture: "textures/blocks/flowing_block_up" },
        down: { texture: "textures/blocks/flowing_block_down" },
      },
    },
    {
      when: {
        energy: 3,
      },
      texture: "textures/blocks/flowing_block_side_3",
      light: 6,
      bedrockMaterials: {
        north: "sides", south: "sides", east: "sides", west: "sides",
        sides: { texture: "textures/blocks/flowing_block_side_3" },
        up: { texture: "textures/blocks/flowing_block_up" },
        down: { texture: "textures/blocks/flowing_block_down" },
      },
    },
    {
      when: {
        energy: 4,
      },
      texture: "textures/blocks/flowing_block_side_4",
      light: 8,
      bedrockMaterials: {
        north: "sides", south: "sides", east: "sides", west: "sides",
        sides: { texture: "textures/blocks/flowing_block_side_4" },
        up: { texture: "textures/blocks/flowing_block_up" },
        down: { texture: "textures/blocks/flowing_block_down" },
      },
    },
  ],
  dropsSelf: false,
  loot: loot.l_blocks_flowing_block,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if ([0, 1, 2, 3].includes(Number(states.energy)) && held === "magic_article") {
      sound(dim, pos, "conduit.activate");
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, {
        ...states,
        energy: Number(states.energy) < 4 ? Number(states.energy) + 1 : 4,
      });
      return;
    }
  },
});

// ex_blocks/frozen_cage.json
defineBlock({
  creative: devices,
  mapColor: "#BBDBFF",
  lightDampening: 15,
  tags: ["stone"],
  renderMethod: "alpha_test",
  id: "frozen_cage",
  friction: 0.45,
  redstoneConductor: true,
  displayName: "极寒牢笼",
  texture: "textures/blocks/frozen_cage",
  light: 0,
  destroyTime: 3.2,
  explosionResistance: 500,
  dropsSelf: true,
  tickInterval: 20,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    cage(dim, pos, "frozen");
    particle(dim, vec.of(pos.x, -64, pos.z), "dec:frozen_cage_huge_particle");
    particle(dim, pos, "dec:frozen_cage_small_particle");
  },
});

// ex_blocks/frozen_crate.json
defineBlock({
  creative: devices,
  mapColor: "#FFFFFF",
  lightDampening: 15,
  tags: ["wood"],
  id: "frozen_crate",
  bedrockVariantMaterialsOnly: true,
  redstoneConductor: true,
  displayName: "冰冻板条箱",
  texture: "textures/blocks/frozen_crate_locked",
  light: 0,
  destroyTime: 2,
  explosionResistance: 10,
  states: {
    is_unlocked: [0, 1],
  },
  variants: [
    {
      when: {
        is_unlocked: 0,
      },
      texture: "textures/blocks/frozen_crate_locked",
      bedrockDrop: "none",
      bedrockMaterials: {
        north: "sides", south: "sides", east: "sides", west: "sides",
        sides: { texture: "textures/blocks/frozen_crate_locked" },
        up: { texture: "textures/blocks/frozen_crate_up" },
        down: { texture: "textures/blocks/crate_locked" },
      },
    },
    {
      when: {
        is_unlocked: 1,
      },
      texture: "textures/blocks/frozen_crate",
      bedrockDrop: "block",
      bedrockMaterials: {
        north: "sides", south: "sides", east: "sides", west: "sides",
        sides: { texture: "textures/blocks/frozen_crate" },
        up: { texture: "textures/blocks/frozen_crate_up" },
        down: { texture: "textures/blocks/crate" },
      },
    },
  ],
  // 只有解锁状态掉落内容物，Java 的状态条件见 tools/block-loot.mjs。
  dropsSelf: false,
  loot: loot.l_blocks_frozen_crate,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.is_unlocked === 0 && held === "iron_key") {
      sound(dim, pos, "random.anvil_land");
      particle(dim, pos, "minecraft:critical_hit_emitter");
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, is_unlocked: 1 });
      return;
    }
  },
});

// ex_blocks/ghost_ice.json
defineBlock({
  creative: devices,
  mapColor: "#99C1FF",
  lightDampening: 0,
  renderMethod: "blend",
  id: "ghost_ice",
  pistonReaction: "destroy",
  redstoneConductor: false,
  displayName: "幽魂冰",
  texture: "textures/blocks/ghost_ice",
  light: 0,
  destroyTime: 1,
  explosionResistance: 10,
  dropsSelf: false,
  tickInterval: 40,
  tickRanges: [{ when: {}, range: [40, 80] }],
  loot: loot.l_empty,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    dim.setBlock(pos, "minecraft:air");
  },
});

// ex_blocks/ice_rope_block.json
defineBlock({
  creative: devices,
  mapColor: "#500B28",
  lightDampening: 7,
  renderMethod: "blend",
  id: "ice_rope_block",
  redstoneConductor: true,
  displayName: "冰绳块",
  texture: "textures/blocks/ice_rope_block_0",
  light: 0,
  destroyTime: 0.01,
  explosionResistance: 0,
  states: {
    stage: [0, 1, 2],
  },
  variants: [
    {
      when: {
        stage: 0,
      },
      texture: "textures/blocks/ice_rope_block_0",
      light: 7,
      destroyTime: 1,
    },
    {
      when: {
        stage: 1,
      },
      texture: "textures/blocks/ice_rope_block_1",
      light: 5,
      destroyTime: 0.5,
    },
    {
      when: {
        stage: 2,
      },
      texture: "textures/blocks/ice_rope_block_2",
      light: 3,
      destroyTime: 0.01,
    },
  ],
  dropsSelf: false,
  tickInterval: 400,
  // 冰绳逐段融化，每一阶段都从原区间重新抽取等待时间。
  tickRanges: [
    { when: { stage: 0 }, range: [400, 600] },
    { when: { stage: 1 }, range: [200, 400] },
    { when: { stage: 2 }, range: [100, 200] },
  ],
  loot: loot.l_empty,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if ([0, 1].includes(Number(states.stage))) {
      dim.setBlock(pos, block.typeId, {
        ...states,
        stage: Number(states.stage) < 2 ? Number(states.stage) + 1 : 2,
      });
      return;
    }
    if (Number(states.stage) === 2) {
      dim.setBlock(pos, "minecraft:air");
      return;
    }
  },
});

// ex_blocks/item_picker.json
defineBlock({
  creative: devices,
  mapColor: "#858585",
  lightDampening: 15,
  tags: ["stone"],
  bedrockMaterials: {
    "north": "sides",
    "south": "sides",
    "east": "sides",
    "west": "sides",
    "sides": { texture: "textures/blocks/item_picker_side" },
    "up": { texture: "textures/blocks/item_picker_up" },
    "down": { texture: "textures/blocks/item_picker_down" },
  },
  id: "item_picker",
  redstoneConductor: true,
  displayName: "物品捡拾机",
  texture: "textures/blocks/item_picker_side",
  light: 0,
  destroyTime: 3,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_item_picker,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (held === "pulse_stone") {
      for (const entity of dim.getEntities({ location: pos, radius: 64 }))
        if (entity.typeId === "minecraft:item") entity.teleport({ ...pos, dimension: dim.id });
      return;
    }
  },
});

// ex_blocks/lurk_mushroom_lit.json
defineBlock({
  creative: devices,
  mapColor: "#00847D",
  lightDampening: 0,
  renderMethod: "alpha_test",
  id: "lurk_mushroom_lit",
  bedrockDefaultExplosion: true,
  bedrockGeometry: "geometry.crop.sparse.on_dirt",
  bedrockPlacement: [{ faces: ["up"], blocks: ["end_stone", "dec:lurk_end_stone"] }],
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:end_stone", "dec:lurk_end_stone"] },
  displayName: "发光的潜影蘑菇",
  texture: "textures/blocks/lurk_mushroom_lit",
  light: 6,
  collision: false,
  selection: {
    from: [3, 0, 3],
    to: [13, 9, 13],
  },
  destroyTime: 0.001,
  dropsSelf: false,
  tickInterval: 60,
  tickRanges: [{ when: {}, range: [60, 100] }],
  loot: loot.l_blocks_lurk_mushroom,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    dim.setBlock(pos, "dec:lurk_mushroom");
  },
});

// ex_blocks/mine.json
defineBlock({
  creative: devices,
  mapColor: "#8E6045",
  lightDampening: 15,
  id: "mine",
  bedrockMaterials: {
    north: "sides", south: "sides", east: "sides", west: "sides",
    sides: { texture: "textures/blocks/mine" },
    up: { texture: "textures/blocks/mine_top" },
    down: { texture: "textures/blocks/mine" },
  },
  redstoneConductor: true,
  displayName: "地雷",
  texture: "textures/blocks/mine",
  light: 0,
  destroyTime: 1.2,
  explosionResistance: 7,
  dropsSelf: false,
  loot: loot.l_blocks_radiate_dirt,
});

// ex_blocks/mining_machine.json
defineBlock({
  creative: devices,
  mapColor: "#3C3B3B",
  lightDampening: 15,
  tags: ["stone"],
  bedrockMaterials: {
    "north": "sides",
    "south": "sides",
    "east": "sides",
    "west": "sides",
    "sides": { texture: "textures/blocks/mining_machine_side" },
    "up": { texture: "textures/blocks/mining_machine_up" },
    "down": { texture: "textures/blocks/mining_machine_down" },
  },
  id: "mining_machine",
  redstoneConductor: true,
  displayName: "挖掘机器",
  texture: "textures/blocks/mining_machine_side",
  light: 0,
  destroyTime: 3,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_mining_machine,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (held === "pulse_stone") {
      mining(dim, pos);
      if (stack) consume(player, stack.typeId);
      return;
    }
  },
});

// ex_blocks/monitor_activated.json
defineBlock({
  creative: devices,
  mapColor: "#27C3C2",
  lightDampening: 15,
  tags: ["wood"],
  id: "monitor_activated",
  bedrockMaterials: {
    north: "sides", south: "sides", east: "sides", west: "sides",
    sides: { texture: "textures/blocks/monitor_activated" },
    up: { texture: "textures/blocks/lurk_log_up" },
    down: { texture: "textures/blocks/lurk_log_up" },
  },
  redstoneConductor: true,
  displayName: "激活的监察者",
  texture: "textures/blocks/monitor_activated",
  light: 5,
  destroyTime: 3,
  explosionResistance: 50,
  dropsSelf: false,
  tickInterval: 40,
  tickRanges: [{ when: {}, range: [40, 80] }],
  loot: loot.l_blocks_monitor,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    for (const viewer of world.getPlayers())
      if (viewer.dimension.id === dim.id && vec.distance(viewer.position, pos) <= 10)
        viewer.addEffect("minecraft:mining_fatigue", { duration: 100, amplifier: 0 });
  },
});

// ex_blocks/nightmare_block.json
defineBlock({
  creative: devices,
  mapColor: "#000000",
  lightDampening: 0,
  renderMethod: "blend",
  id: "nightmare_block",
  redstoneConductor: false,
  displayName: "夜魔块",
  texture: "textures/blocks/nightmare_block",
  light: 3,
  destroyTime: 1,
  explosionResistance: 50,
  dropsSelf: false,
  tickInterval: 100,
  loot: loot.l_empty,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    particle(dim, pos, "dec:nightmare_block_particle");
    dim.setBlock(pos, "minecraft:air");
  },
});

// ex_blocks/nuke_block.json
defineBlock({
  creative: devices,
  mapColor: "#B11527",
  lightDampening: 15,
  bedrockMaterials: {
    "north": "sides",
    "south": "sides",
    "east": "sides",
    "west": "sides",
    "sides": { texture: "textures/blocks/nuke_side" },
    "up": { texture: "textures/blocks/tnt_up" },
    "down": { texture: "textures/blocks/tnt_down" },
  },
  id: "nuke_block",
  redstoneConductor: true,
  displayName: "核弹",
  texture: "textures/blocks/nuke_side",
  light: 0,
  destroyTime: 1,
  explosionResistance: 10,
  dropsSelf: false,
  loot: loot.l_blocks_nuke_block,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (held === "flint_and_steel") {
      sound(dim, pos, "random.fuse");
      dim.spawnEntity("dec:nuke", pos);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, "minecraft:air");
      return;
    }
  },
});

// ex_blocks/radiate_dirt.json
defineBlock({
  creative: devices,
  mapColor: "#8E6045",
  lightDampening: 15,
  renderMethod: "alpha_test",
  id: "radiate_dirt",
  redstoneConductor: true,
  displayName: "辐射土",
  texture: "textures/blocks/radiate_dirt",
  light: 0,
  destroyTime: 1,
  explosionResistance: 5,
  dropsSelf: false,
  loot: loot.l_blocks_radiate_dirt,
});

// ex_blocks/radiate_stone.json
defineBlock({
  creative: devices,
  mapColor: "#747474",
  lightDampening: 15,
  tags: ["stone"],
  renderMethod: "alpha_test",
  id: "radiate_stone",
  redstoneConductor: true,
  displayName: "辐射石头",
  texture: "textures/blocks/radiate_stone",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 15,
  dropsSelf: false,
  loot: loot.l_blocks_radiate_stone,
});

// ex_blocks/radiate_stonebrick.json
defineBlock({
  creative: devices,
  mapColor: "#747474",
  lightDampening: 15,
  tags: ["stone"],
  renderMethod: "alpha_test",
  id: "radiate_stonebrick",
  redstoneConductor: true,
  displayName: "辐射石砖",
  texture: "textures/blocks/radiate_stonebrick",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 15,
  dropsSelf: false,
  loot: loot.l_blocks_radiate_stone,
});
