import { ashCageHugeParticle, ashCageSmallParticle, frozenCageHugeParticle, frozenCageSmallParticle } from "../particles/ambient.mts";
import { eyeOfNatureWatchingParticle, flowerGhostBlockParticle, nightmareBlockParticle } from "../particles/bursts.mts";
import * as refs from "./references.mts";
import { block_lurk_end_stone, block_lurk_mushroom } from "./construction.mts";
import { entity_nuke } from "../entities/devices.mts";
import {
  l_blocks_cave_crate,
  l_blocks_crate,
  l_blocks_eye_of_nature_log,
  l_blocks_frozen_crate,
  l_blocks_lurk_mushroom,
  l_blocks_monitor,
  l_blocks_radiate_dirt,
  l_blocks_radiate_stone,
} from "../loot/blocks.mts";
import { l_empty } from "../loot/empty.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { wildflower } from "./plants.mts";
import { block } from "@dec-development/rimeweave/block";
import { world, vec } from "@dec-development/rimeweave/runtime";
import { sound, particle } from "../effects.mts";
import { consume } from "../items/use.mts";
import { destroy } from "./terrain.mts";
import { spreadFlesh } from "./growth.mts";
import { mining, cage } from "./area.mts";
import { devices } from "../creative.mts";

export const block_ash_cage = block("ash_cage", {
  creative: devices,
  mapColor: "#BBDBFF",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  friction: 0.45,
  redstoneConductor: true,
  name: "灰烬牢笼",
  texture: "textures/blocks/ash_cage",
  light: 0,
  destroyTime: 3.2,
  explosionResistance: 500,
  dropsSelf: true,
  tickInterval: 200,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    cage(dim, pos, "ash");
    particle(dim, pos, ashCageHugeParticle);
    particle(dim, pos, ashCageSmallParticle);
  },
});

export const block_broken_dirt = block(refs.block_broken_dirt, {
  creative: devices,
  mapColor: "#8E6045",
  lightDampening: 15,
  opacity: "cutout",
  redstoneConductor: true,
  name: "破碎土",
  texture: "textures/blocks/broken_dirt",
  light: 0,
  destroyTime: 0.7,
  explosionResistance: 0,
  dropsSelf: true,
});

export const block_cave_crate = block("cave_crate", {
  creative: devices,
  mapColor: "#6E6B66",
  lightDampening: 15,
  tags: ["wood"],
  preferredTool: "pickaxe",
  materials: "variants",
  redstoneConductor: true,
  name: "洞穴板条箱",
  texture: "textures/blocks/cave_crate_locked",
  light: 0,
  destroyTime: 2.2,
  explosionResistance: 10,
  state: {
    is_unlocked: [0, 1],
  },
  variants: [
    {
      when: self => self.state.is_unlocked === 0,
      texture: "textures/blocks/cave_crate_locked",
      drop: "none",
    },
    {
      when: self => self.state.is_unlocked === 1,
      texture: "textures/blocks/cave_crate",
      drop: "block",
    },
  ],
  // 只有解锁状态掉落内容物。
  dropsSelf: false,
  loot: l_blocks_cave_crate,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.is_unlocked === 0 && held === "iron_key") {
      sound(dim, pos, vanillaSounds["block.anvil.land"]);
      particle(dim, pos, "minecraft:critical_hit_emitter");
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block, { ...states, is_unlocked: 1 });
      return;
    }
  },
});

export const block_crate = block("crate", {
  creative: devices,
  mapColor: "#C29D62",
  lightDampening: 15,
  tags: ["wood"],
  preferredTool: "axe",
  materials: "variants",
  redstoneConductor: true,
  name: "板条箱",
  texture: "textures/blocks/crate_locked",
  light: 0,
  destroyTime: 2,
  explosionResistance: 10,
  state: {
    is_unlocked: [0, 1],
  },
  variants: [
    {
      when: self => self.state.is_unlocked === 0,
      texture: "textures/blocks/crate_locked",
      drop: "none",
    },
    {
      when: self => self.state.is_unlocked === 1,
      texture: "textures/blocks/crate",
      drop: "block",
    },
  ],
  // 只有解锁状态掉落内容物。
  dropsSelf: false,
  loot: l_blocks_crate,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.is_unlocked === 0 && held === "iron_key") {
      sound(dim, pos, vanillaSounds["block.anvil.land"]);
      particle(dim, pos, "minecraft:critical_hit_emitter");
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block, { ...states, is_unlocked: 1 });
      return;
    }
  },
});

export const block_dirt_ghost_block = block("dirt_ghost_block", {
  creative: devices,
  mapColor: "#704527",
  lightDampening: 0,
  opacity: "translucent",
  redstoneConductor: false,
  name: "幽魂土块",
  texture: "textures/blocks/dirt_ghost_block",
  light: 0,
  destroyTime: 0.01,
  explosionResistance: 0,
  dropsSelf: false,
  tickInterval: 80,
  tickRanges: [{ range: [80, 140] }],
  loot: l_empty,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    sound(dim, pos, vanillaSounds["block.gravel.break"]);
    destroy(dim, pos);
  },
});

export const block_eye_of_nature_log = block("eye_of_nature_log", {
  creative: devices,
  mapColor: "#4C3D26",
  lightDampening: 15,
  opacity: "cutout",
  preferredTool: "axe",
  redstoneConductor: true,
  name: "自然之眼木",
  texture: "textures/blocks/eye_of_nature_log",
  light: 0,
  destroyTime: 3,
  explosionResistance: 0,
  dropsSelf: false,
  tickInterval: 200,
  loot: l_blocks_eye_of_nature_log,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    for (const viewer of world.getPlayers())
      if (
        viewer.dimension.id === dim.id &&
        vec.distance(viewer.position, pos) <= 6 &&
        !(["head", "chest", "legs", "feet"] as const).some((slot) =>
          world.matchesTypePrefix(viewer.equipment.get(slot), "wood_"),
        )
      )
        viewer.addEffect("minecraft:mining_fatigue", { duration: 220, amplifier: 1 });
    particle(dim, pos, eyeOfNatureWatchingParticle);
  },
});

export const block_flesh_block = block("flesh_block", {
  creative: devices,
  mapColor: "#A2FFFF",
  lightDampening: 15,
  opacity: "cutout",
  redstoneConductor: true,
  name: "肉块",
  texture: "textures/blocks/flesh_block",
  light: 0,
  destroyTime: 1,
  explosionResistance: 0,
  state: {
    age: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  },
  dropsSelf: false,
  loot: l_empty,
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
        spreadFlesh(dim, pos, Number(states.age), block_flesh_block);
      } else {
        dim.setBlock(pos, block, {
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
      spreadFlesh(dim, pos, Number(states.age), block_flesh_block);
    } else {
      dim.setBlock(pos, block, {
        ...states,
        age: Number(states.age) < 15 ? Number(states.age) + 1 : 15,
      });
    }
  },
});

export const block_flower_ghost_block = block(refs.block_flower_ghost_block, {
  creative: devices,
  mapColor: "#1C92D6",
  lightDampening: 0,
  opacity: "translucent",
  pistonReaction: "destroy",
  redstoneConductor: false,
  name: "幽魂花团",
  texture: "textures/blocks/flower_ghost_block",
  light: 0,
  destroyTime: 0.01,
  explosionResistance: 0,
  dropsSelf: false,
  tickInterval: 20,
  tickRanges: [{ range: [20, 40] }],
  loot: l_empty,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    particle(dim, pos, flowerGhostBlockParticle);
    dim.setBlock(pos, "minecraft:air");
  },
});

export const block_flowing_block = block("flowing_block", {
  creative: devices,
  mapColor: "#130672",
  lightDampening: 15,
  tags: ["stone"],
  preferredTool: "pickaxe",
  // 各能量阶段只改变侧面纹理和亮度，顶面、底面保持一致。
  materials: "variants",
  redstoneConductor: true,
  name: "流动块",
  texture: "textures/blocks/flowing_block_side_0",
  light: 0,
  destroyTime: 3,
  explosionResistance: 100,
  state: {
    energy: [0, 1, 2, 3, 4],
  },
  render(self) {
    const energy = self.state.energy;
    const side = `textures/blocks/flowing_block_side_${energy}` as const;
    return {
      texture: side,
      light: energy * 2,
      materials: {
        north: "sides", south: "sides", east: "sides", west: "sides",
        sides: { texture: side },
        up: { texture: "textures/blocks/flowing_block_up" },
        down: { texture: "textures/blocks/flowing_block_down" },
      },
    };
  },
  dropsSelf: true,
  onInteract(self, player) {
    const { dimension: dim, position: pos } = self;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (self.state.energy < 4 && held === "magic_article") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      if (stack) consume(player, stack.typeId);
      self.state.energy++;
    }
  },
});

export const block_frozen_cage = block("frozen_cage", {
  creative: devices,
  mapColor: "#BBDBFF",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  friction: 0.45,
  redstoneConductor: true,
  name: "极寒牢笼",
  texture: "textures/blocks/frozen_cage",
  light: 0,
  destroyTime: 3.2,
  explosionResistance: 500,
  dropsSelf: true,
  tickInterval: 20,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    cage(dim, pos, "frozen");
    particle(dim, vec.of(pos.x, -64, pos.z), frozenCageHugeParticle);
    particle(dim, pos, frozenCageSmallParticle);
  },
});

export const block_frozen_crate = block("frozen_crate", {
  creative: devices,
  mapColor: "#FFFFFF",
  lightDampening: 15,
  tags: ["wood"],
  preferredTool: "axe",
  materials: "variants",
  redstoneConductor: true,
  name: "冰冻板条箱",
  texture: "textures/blocks/frozen_crate_locked",
  light: 0,
  destroyTime: 2,
  explosionResistance: 10,
  state: {
    is_unlocked: [0, 1],
  },
  variants: [
    {
      when: self => self.state.is_unlocked === 0,
      texture: "textures/blocks/frozen_crate_locked",
      drop: "none",
      materials: {
        north: "sides", south: "sides", east: "sides", west: "sides",
        sides: { texture: "textures/blocks/frozen_crate_locked" },
        up: { texture: "textures/blocks/frozen_crate_up" },
        down: { texture: "textures/blocks/crate_locked" },
      },
    },
    {
      when: self => self.state.is_unlocked === 1,
      texture: "textures/blocks/frozen_crate",
      drop: "block",
      materials: {
        north: "sides", south: "sides", east: "sides", west: "sides",
        sides: { texture: "textures/blocks/frozen_crate" },
        up: { texture: "textures/blocks/frozen_crate_up" },
        down: { texture: "textures/blocks/crate" },
      },
    },
  ],
  // 只有解锁状态掉落内容物。
  dropsSelf: false,
  loot: l_blocks_frozen_crate,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.is_unlocked === 0 && held === "iron_key") {
      sound(dim, pos, vanillaSounds["block.anvil.land"]);
      particle(dim, pos, "minecraft:critical_hit_emitter");
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block, { ...states, is_unlocked: 1 });
      return;
    }
  },
});

export const block_ghost_ice = block(refs.block_ghost_ice, {
  creative: devices,
  mapColor: "#99C1FF",
  lightDampening: 0,
  opacity: "translucent",
  preferredTool: "pickaxe",
  pistonReaction: "destroy",
  redstoneConductor: false,
  name: "幽魂冰",
  texture: "textures/blocks/ghost_ice",
  light: 0,
  destroyTime: 1,
  explosionResistance: 10,
  dropsSelf: false,
  tickInterval: 40,
  tickRanges: [{ range: [40, 80] }],
  loot: l_empty,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    dim.setBlock(pos, "minecraft:air");
  },
});

export const block_ice_rope_block = block(refs.block_ice_rope_block, {
  creative: devices,
  mapColor: "#500B28",
  lightDampening: 7,
  opacity: "translucent",
  redstoneConductor: true,
  name: "冰绳块",
  texture: "textures/blocks/ice_rope_block_0",
  light: 0,
  destroyTime: 0.01,
  explosionResistance: 0,
  state: {
    stage: [0, 1, 2],
  },
  variants: [
    {
      when: self => self.state.stage === 0,
      texture: "textures/blocks/ice_rope_block_0",
      light: 7,
      destroyTime: 1,
    },
    {
      when: self => self.state.stage === 1,
      texture: "textures/blocks/ice_rope_block_1",
      light: 5,
      destroyTime: 0.5,
    },
    {
      when: self => self.state.stage === 2,
      texture: "textures/blocks/ice_rope_block_2",
      light: 3,
      destroyTime: 0.01,
    },
  ],
  dropsSelf: false,
  tickInterval: 400,
  // 冰绳逐段融化，每一阶段都从原区间重新抽取等待时间。
  tickRanges: [
    { when: self => self.state.stage === 0, range: [400, 600] },
    { when: self => self.state.stage === 1, range: [200, 400] },
    { when: self => self.state.stage === 2, range: [100, 200] },
  ],
  loot: l_empty,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if ([0, 1].includes(Number(states.stage))) {
      dim.setBlock(pos, block, {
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

export const block_item_picker = block("item_picker", {
  creative: devices,
  mapColor: "#858585",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    north: "sides",
    south: "sides",
    east: "sides",
    west: "sides",
    sides: { texture: "textures/blocks/item_picker_side" },
    up: { texture: "textures/blocks/item_picker_up" },
    down: { texture: "textures/blocks/item_picker_down" },
  },
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "物品捡拾机",
  texture: "textures/blocks/item_picker_side",
  light: 0,
  destroyTime: 3,
  explosionResistance: 10,
  dropsSelf: true,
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

export const block_lurk_mushroom_lit = block("lurk_mushroom_lit", {
  creative: devices,
  mapColor: "#00847D",
  lightDampening: 0,
  opacity: "cutout",
  ...wildflower,
  pistonReaction: "destroy",
  redstoneConductor: false,
  support: { face: "up", blocks: ["minecraft:end_stone", block_lurk_end_stone] },
  name: "发光的潜影蘑菇",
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
  tickRanges: [{ range: [60, 100] }],
  loot: l_blocks_lurk_mushroom,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    dim.setBlock(pos, block_lurk_mushroom);
  },
});

export const block_mine = block("mine", {
  creative: devices,
  mapColor: "#8E6045",
  lightDampening: 15,
  preferredTool: "pickaxe",
  materials: {
    north: "sides", south: "sides", east: "sides", west: "sides",
    sides: { texture: "textures/blocks/mine" },
    up: { texture: "textures/blocks/mine_top" },
    down: { texture: "textures/blocks/mine" },
  },
  redstoneConductor: true,
  name: "地雷",
  texture: "textures/blocks/mine",
  light: 0,
  destroyTime: 1.2,
  explosionResistance: 7,
  dropsSelf: false,
  loot: l_blocks_radiate_dirt,
});

export const block_mining_machine = block("mining_machine", {
  creative: devices,
  mapColor: "#3C3B3B",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    north: "sides",
    south: "sides",
    east: "sides",
    west: "sides",
    sides: { texture: "textures/blocks/mining_machine_side" },
    up: { texture: "textures/blocks/mining_machine_up" },
    down: { texture: "textures/blocks/mining_machine_down" },
  },
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "挖掘机器",
  texture: "textures/blocks/mining_machine_side",
  light: 0,
  destroyTime: 3,
  explosionResistance: 10,
  dropsSelf: true,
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

export const block_monitor_activated = block("monitor_activated", {
  creative: devices,
  mapColor: "#27C3C2",
  lightDampening: 15,
  tags: ["wood"],
  preferredTool: "axe",
  materials: {
    north: "sides", south: "sides", east: "sides", west: "sides",
    sides: { texture: "textures/blocks/monitor_activated" },
    up: { texture: "textures/blocks/lurk_log_up" },
    down: { texture: "textures/blocks/lurk_log_up" },
  },
  redstoneConductor: true,
  name: "激活的监察者",
  texture: "textures/blocks/monitor_activated",
  light: 5,
  destroyTime: 3,
  explosionResistance: 50,
  dropsSelf: false,
  tickInterval: 40,
  tickRanges: [{ range: [40, 80] }],
  loot: l_blocks_monitor,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    for (const viewer of world.getPlayers())
      if (viewer.dimension.id === dim.id && viewer.tags.includes("gaming") && vec.distance(viewer.position, pos) <= 10)
        viewer.addEffect("minecraft:mining_fatigue", { duration: 100, amplifier: 0 });
  },
});

export const block_nightmare_block = block(refs.block_nightmare_block, {
  creative: devices,
  mapColor: "#000000",
  lightDampening: 0,
  opacity: "translucent",
  redstoneConductor: false,
  name: "夜魔块",
  texture: "textures/blocks/nightmare_block",
  light: 3,
  destroyTime: 1,
  explosionResistance: 50,
  dropsSelf: false,
  tickInterval: 100,
  loot: l_empty,
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    particle(dim, pos, nightmareBlockParticle);
    dim.setBlock(pos, "minecraft:air");
  },
});

export const block_nuke_block = block("nuke_block", {
  creative: devices,
  mapColor: "#B11527",
  lightDampening: 15,
  materials: {
    north: "sides",
    south: "sides",
    east: "sides",
    west: "sides",
    sides: { texture: "textures/blocks/nuke_side" },
    up: { texture: "textures/blocks/tnt_up" },
    down: { texture: "textures/blocks/tnt_down" },
  },
  redstoneConductor: true,
  name: "核弹",
  texture: "textures/blocks/nuke_side",
  light: 0,
  destroyTime: 1,
  explosionResistance: 10,
  dropsSelf: true,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (held === "flint_and_steel") {
      sound(dim, pos, vanillaSounds["entity.tnt.primed"]);
      dim.spawnEntity(entity_nuke, { x: pos.x + 0.5, y: pos.y, z: pos.z + 0.5 });
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, "minecraft:air");
      return;
    }
  },
});

export const block_radiate_dirt = block(refs.block_radiate_dirt, {
  creative: devices,
  mapColor: "#8E6045",
  lightDampening: 15,
  opacity: "cutout",
  redstoneConductor: true,
  name: "辐射土",
  texture: "textures/blocks/radiate_dirt",
  light: 0,
  destroyTime: 1,
  explosionResistance: 5,
  dropsSelf: false,
  loot: l_blocks_radiate_dirt,
});

export const block_radiate_stone = block(refs.block_radiate_stone, {
  creative: devices,
  mapColor: "#747474",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "辐射石头",
  texture: "textures/blocks/radiate_stone",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 15,
  dropsSelf: false,
  loot: l_blocks_radiate_stone,
});

export const block_radiate_stonebrick = block("radiate_stonebrick", {
  creative: devices,
  mapColor: "#747474",
  lightDampening: 15,
  tags: ["stone"],
  opacity: "cutout",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  name: "辐射石砖",
  texture: "textures/blocks/radiate_stonebrick",
  light: 0,
  destroyTime: 1.5,
  explosionResistance: 15,
  dropsSelf: false,
  loot: l_blocks_radiate_stone,
});
