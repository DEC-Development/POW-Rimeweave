import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import {
  entity_abyssal_controller,
  entity_ash_horse,
  entity_ash_knight,
  entity_chester,
  entity_enchant_illager,
  entity_escaped_soul,
  entity_everlasting_winter_ghast,
  entity_host_of_deep,
  entity_king_of_pillager,
  entity_leaves_golem,
  entity_predators,
  entity_radiate_crystal,
} from "../content.mts";
import { defineBlock } from "@dec-development/rimeweave/block";
import { world, vec } from "@dec-development/rimeweave/runtime";
import { sound, particle, consume } from "../player.mts";
import { clearArea, abyssOpen } from "../blocks/area.mts";
import { summoners } from "../creative.mts";
import * as loot from "../loot/index.mts";

// ex_blocks/abyssal_summoner.json
export const block_abyssal_summoner = defineBlock({
  creative: summoners,
  mapColor: "#A2FFFF",
  lightDampening: 15,
  materials: "variants",
  id: "abyssal_summoner",
  pistonReaction: "block",
  redstoneConductor: true,
  displayName: "深海召唤者",
  texture: "textures/blocks/abyssal_summoner_locked",
  light: 0,
  destroyTime: 3,
  explosionResistance: 100,
  states: {
    state: ["locked", "empty", "activated"],
  },
  variants: [
    {
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "locked",
      },
      texture: "textures/blocks/abyssal_summoner_locked",
      light: 0,
    },
    {
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "empty",
      },
      texture: "textures/blocks/abyssal_summoner",
      light: 0,
    },
    {
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "activated",
      },
      texture: "textures/blocks/abyssal_summoner_activated",
      light: 7,
    },
  ],
  dropsSelf: false,
  tickInterval: 12000,
  tickRanges: [{ when: { state: "empty" }, range: [12000, 24000] }],
  loot: loot.l_empty,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.state === "locked" && held === "iron_key") {
      if (abyssOpen(dim, pos)) {
        sound(dim, pos, vanillaSounds["block.conduit.activate"]);
        dim.setBlock(pos, block.typeId, { ...states, state: "empty" });
      } else {
        for (const viewer of world.getPlayers()) viewer.sendMessage("§a下层的鱼鳞封印未被解开");
        sound(dim, pos, vanillaSounds["block.anvil.destroy"]);
      }
      return;
    }
    if (states.state === "empty" && held === "dark_stone") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
    if (states.state === "activated" && held === "iron_key") {
      for (const viewer of world.getPlayers()) viewer.sendMessage("§e深海牢笼已被召唤");
      dim.spawnEntity(entity_abyssal_controller, vec.add(pos, vec.of(0, 1, 0)));
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "empty" });
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      return;
    }
  },
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (states.state === "empty") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
  },
});

// ex_blocks/ash_summoner.json
export const block_ash_summoner = defineBlock({
  creative: summoners,
  mapColor: "#7D3E34",
  lightDampening: 15,
  materials: "variants",
  id: "ash_summoner",
  pistonReaction: "block",
  redstoneConductor: true,
  displayName: "灰烬召唤者",
  texture: "textures/blocks/ash_summoner_locked",
  light: 0,
  destroyTime: 3,
  explosionResistance: 100,
  states: {
    state: ["locked", "empty", "activated"],
  },
  variants: [
    {
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "locked",
      },
      texture: "textures/blocks/ash_summoner_locked",
      light: 0,
    },
    {
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "empty",
      },
      texture: "textures/blocks/ash_summoner",
      light: 0,
    },
    {
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "activated",
      },
      texture: "textures/blocks/ash_summoner_activated",
      light: 7,
    },
  ],
  dropsSelf: false,
  tickInterval: 12000,
  tickRanges: [{ when: { state: "empty" }, range: [12000, 24000] }],
  loot: loot.l_empty,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.state === "locked" && held === "ash_key") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      particle(dim, pos, "minecraft:critical_hit_emitter");
      sound(dim, pos, vanillaSounds["block.anvil.destroy"]);
      dim.setBlock(pos, block.typeId, { ...states, state: "empty" });
      return;
    }
    if (states.state === "empty" && held === "challenge_of_ash") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
    if (states.state === "activated" && held === "iron_key") {
      for (const viewer of world.getPlayers()) viewer.sendMessage("§e灰烬骑士已被召唤");
      const spawn = vec.add(pos, vec.of(0, 1, 0));
      const knight = dim.spawnEntity(entity_ash_knight, spawn);
      knight.ride(dim.spawnEntity(entity_ash_horse, spawn));
      particle(dim, vec.add(pos, vec.of(0, 1, 0)), "dec:ash_spawn_particle");
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "empty" });
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      return;
    }
  },
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (states.state === "empty") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
  },
});

// ex_blocks/bat_summoner.json
export const block_bat_summoner = defineBlock({
  creative: summoners,
  mapColor: "#63513C",
  lightDampening: 15,
  materials: "variants",
  id: "bat_summoner",
  pistonReaction: "block",
  redstoneConductor: true,
  displayName: "蝙蝠召唤者",
  texture: "textures/blocks/bat_summoner",
  light: 0,
  destroyTime: 3,
  explosionResistance: 100,
  states: {
    state: ["empty", "activated"],
  },
  variants: [
    {
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "empty",
      },
      texture: "textures/blocks/bat_summoner",
      light: 0,
    },
    {
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "activated",
      },
      texture: "textures/blocks/bat_summoner_activated",
      light: 7,
    },
  ],
  dropsSelf: false,
  tickInterval: 12000,
  tickRanges: [{ when: { state: "empty" }, range: [12000, 24000] }],
  loot: loot.l_empty,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.state === "empty" && held === "bat_bait") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
    if (states.state === "activated" && held === "iron_key") {
      for (const viewer of world.getPlayers()) viewer.sendMessage("§e扑食者已被召唤");
      particle(dim, pos, "dec:bat_dust_rising_particle");
      particle(dim, vec.add(pos, vec.of(0, 15, 0)), "dec:bat_dust_spurt_big_particle");
      dim.spawnEntity(entity_predators, vec.add(pos, vec.of(0, 15, 0)));
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "empty" });
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      return;
    }
  },
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (states.state === "empty") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
  },
});

// ex_blocks/deep_summoner.json
export const block_deep_summoner = defineBlock({
  creative: summoners,
  mapColor: "#63513C",
  lightDampening: 15,
  materials: "variants",
  id: "deep_summoner",
  pistonReaction: "block",
  redstoneConductor: true,
  displayName: "深渊召唤者",
  texture: "textures/blocks/deep_summoner",
  light: 0,
  destroyTime: 3,
  explosionResistance: 100,
  states: {
    state: ["empty", "activated"],
  },
  variants: [
    {
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "empty",
      },
      texture: "textures/blocks/deep_summoner",
      light: 0,
    },
    {
      mapColor: "#897053",
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "activated",
      },
      texture: "textures/blocks/deep_summoner_activated",
      light: 7,
    },
  ],
  dropsSelf: false,
  tickInterval: 12000,
  tickRanges: [{ when: { state: "empty" }, range: [12000, 24000] }],
  loot: loot.l_empty,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.state === "empty" && held === "book_of_deep") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
    if (states.state === "activated" && held === "iron_key") {
      for (const viewer of world.getPlayers()) viewer.sendMessage("§e深渊之主已被召唤");
      dim.spawnEntity(entity_host_of_deep, vec.add(pos, vec.of(0, 1, 0)));
      particle(dim, vec.add(pos, vec.of(0, 1, 0)), "dec:host_of_deep_spawn_particle");
      clearArea(dim, pos, [-4, -1, -4], [-3, 5, 4]);
      clearArea(dim, pos, [0, -1, 3], [4, 5, 4]);
      clearArea(dim, pos, [3, -1, 0], [4, 5, -4]);
      clearArea(dim, pos, [0, -1, -3], [0, 5, -4]);
      clearArea(dim, pos, [-2, 0, -2], [-1, 5, 2]);
      clearArea(dim, pos, [0, 0, 1], [2, 5, 2]);
      clearArea(dim, pos, [1, 0, 0], [2, 5, -2]);
      clearArea(dim, pos, [0, 0, -1], [0, 5, -2]);
      clearArea(dim, pos, [0, 1, 0], [0, 5, 0]);
      clearArea(dim, pos, [-1, -1, -1], [1, -1, 1], "minecraft:crimson_nylium");
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "empty" });
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      return;
    }
  },
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (states.state === "empty") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
  },
});

// ex_blocks/enchanted_summoner.json
export const block_enchanted_summoner = defineBlock({
  creative: summoners,
  mapColor: "#63513C",
  lightDampening: 15,
  materials: "variants",
  id: "enchanted_summoner",
  preferredTool: "axe",
  pistonReaction: "block",
  redstoneConductor: true,
  displayName: "附魔召唤者",
  texture: "textures/blocks/enchanted_summoner_side",
  light: 0,
  destroyTime: 3,
  explosionResistance: 100,
  states: {
    state: ["empty", "activated"],
  },
  variants: [
    {
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      materials: {
        "north": "sides",
        "south": "sides",
        "east": "sides",
        "west": "sides",
        "sides": { texture: "textures/blocks/enchanted_summoner_side" },
        "up": { texture: "textures/blocks/enchanted_summoner_up" },
        "down": { texture: "textures/blocks/enchanted_summoner_up" },
      },
      when: {
        state: "empty",
      },
      texture: "textures/blocks/enchanted_summoner_side",
      light: 0,
    },
    {
      mapColor: "#897053",
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      materials: {
        "north": "sides",
        "south": "sides",
        "east": "sides",
        "west": "sides",
        "sides": { texture: "textures/blocks/enchanted_summoner_activated_side" },
        "up": { texture: "textures/blocks/enchanted_summoner_up" },
        "down": { texture: "textures/blocks/enchanted_summoner_up" },
      },
      when: {
        state: "activated",
      },
      texture: "textures/blocks/enchanted_summoner_activated_side",
      light: 7,
    },
  ],
  dropsSelf: false,
  tickInterval: 12000,
  tickRanges: [{ when: { state: "empty" }, range: [12000, 24000] }],
  loot: loot.l_empty,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.state === "empty" && held === "dark_pearl") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
    if (states.state === "activated" && held === "iron_key") {
      for (const viewer of world.getPlayers()) viewer.sendMessage("§e附魔师已被召唤");
      dim.spawnEntity(entity_enchant_illager, vec.add(pos, vec.of(0, 1, 0)));
      clearArea(dim, pos, [-2, 0, -2], [-1, 5, 2]);
      clearArea(dim, pos, [0, 0, 1], [2, 5, 2]);
      clearArea(dim, pos, [1, 0, 0], [2, 5, -2]);
      clearArea(dim, pos, [0, 0, -1], [0, 5, -2]);
      clearArea(dim, pos, [0, 1, 0], [0, 5, 0]);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "empty" });
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      return;
    }
  },
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (states.state === "empty") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
  },
});

// ex_blocks/everlasting_winter_summoner.json
export const block_everlasting_winter_summoner = defineBlock({
  creative: summoners,
  mapColor: "#BBDBFF",
  lightDampening: 15,
  materials: "variants",
  id: "everlasting_winter_summoner",
  pistonReaction: "block",
  redstoneConductor: true,
  displayName: "永冬召唤者",
  texture: "textures/blocks/everlasting_winter_summoner_locked",
  light: 0,
  destroyTime: 3,
  explosionResistance: 100,
  states: {
    state: ["locked", "empty", "activated"],
  },
  variants: [
    {
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "locked",
      },
      texture: "textures/blocks/everlasting_winter_summoner_locked",
      light: 0,
    },
    {
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "empty",
      },
      texture: "textures/blocks/everlasting_winter_summoner",
      light: 0,
    },
    {
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "activated",
      },
      texture: "textures/blocks/everlasting_winter_summoner_activated",
      light: 7,
    },
  ],
  dropsSelf: true,
  tickInterval: 12000,
  tickRanges: [{ when: { state: "empty" }, range: [12000, 24000] }],
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.state === "locked" && held === "frozen_power") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      particle(dim, pos, "minecraft:critical_hit_emitter");
      sound(dim, pos, vanillaSounds["block.anvil.destroy"]);
      dim.setBlock(pos, block.typeId, { ...states, state: "empty" });
      return;
    }
    if (states.state === "empty" && held === "ice_ingot") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
    if (states.state === "activated" && held === "iron_key") {
      for (const viewer of world.getPlayers()) viewer.sendMessage("§e永冬恶魂已被召唤");
      dim.spawnEntity(entity_everlasting_winter_ghast, vec.add(pos, vec.of(0, 1, 0)));
      clearArea(dim, pos, [-4, -1, -4], [4, -1, 4], "minecraft:snow_block");
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "empty" });
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      return;
    }
  },
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (states.state === "empty") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
  },
});

// ex_blocks/forest_summoner.json
export const block_forest_summoner = defineBlock({
  creative: summoners,
  mapColor: "#081908",
  lightDampening: 15,
  materials: "variants",
  id: "forest_summoner",
  pistonReaction: "block",
  redstoneConductor: true,
  displayName: "深林召唤者",
  texture: "textures/blocks/forest_summoner",
  light: 0,
  destroyTime: 3,
  explosionResistance: 100,
  states: {
    state: ["empty", "activated"],
  },
  variants: [
    {
      mapColor: "#081908",
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "empty",
      },
      texture: "textures/blocks/forest_summoner",
      light: 0,
    },
    {
      mapColor: "#153F15",
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "activated",
      },
      texture: "textures/blocks/forest_summoner_activated",
      light: 7,
    },
  ],
  dropsSelf: false,
  tickInterval: 12000,
  tickRanges: [{ when: { state: "empty" }, range: [12000, 24000] }],
  loot: loot.l_empty,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.state === "empty" && held === "nature_essence") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
    if (states.state === "activated" && held === "iron_key") {
      for (const viewer of world.getPlayers()) viewer.sendMessage("§e自然精华已被召唤");
      dim.spawnEntity(entity_leaves_golem, vec.add(pos, vec.of(0, 1, 0)));
      clearArea(dim, pos, [-2, 0, -2], [-1, 0, 2]);
      clearArea(dim, pos, [0, 0, 1], [2, 0, 2]);
      clearArea(dim, pos, [1, 0, 0], [2, 0, -2]);
      clearArea(dim, pos, [0, 0, -1], [0, 0, -2]);
      clearArea(dim, pos, [-3, 1, -3], [3, 1, 3]);
      clearArea(dim, pos, [-5, 2, -5], [5, 6, 5]);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "empty" });
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      return;
    }
  },
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (states.state === "empty") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
  },
});

// ex_blocks/lightning_summoner.json
export const block_lightning_summoner = defineBlock({
  creative: summoners,
  mapColor: "#ECECEC",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    "north": "sides",
    "south": "sides",
    "east": "sides",
    "west": "sides",
    "sides": { texture: "textures/blocks/lightning_summoner" },
    "up": { texture: "textures/blocks/weather_console_up" },
    "down": { texture: "textures/blocks/weather_console_down" },
  },
  id: "lightning_summoner",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "雷电召唤者",
  texture: "textures/blocks/lightning_summoner",
  light: 0,
  destroyTime: 3,
  explosionResistance: 10,
  dropsSelf: true,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (held === "pulse_stone") {
      dim.setWeather?.("thunder");
      if (stack) consume(player, stack.typeId);
      return;
    }
  },
});

// ex_blocks/plain_tower_summoner.json
export const block_plain_tower_summoner = defineBlock({
  creative: summoners,
  mapColor: "#719EF2",
  lightDampening: 15,
  materials: "variants",
  id: "plain_tower_summoner",
  preferredTool: "axe",
  pistonReaction: "block",
  redstoneConductor: true,
  displayName: "平原塔召唤者",
  texture: "textures/blocks/plain_tower_summoner_side",
  light: 0,
  destroyTime: 3,
  explosionResistance: 100,
  states: {
    state: ["empty", "activated"],
  },
  variants: [
    {
      mapColor: "#2E539C",
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      materials: {
        "north": "sides",
        "south": "sides",
        "east": "sides",
        "west": "sides",
        "sides": { texture: "textures/blocks/plain_tower_summoner_side" },
        "up": { texture: "textures/blocks/plain_tower_summoner_up" },
        "down": { texture: "textures/blocks/plain_tower_summoner_up" },
      },
      when: {
        state: "empty",
      },
      texture: "textures/blocks/plain_tower_summoner_side",
      light: 0,
    },
    {
      mapColor: "#719EF2",
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      materials: {
        "north": "sides",
        "south": "sides",
        "east": "sides",
        "west": "sides",
        "sides": { texture: "textures/blocks/plain_tower_summoner_side" },
        "up": { texture: "textures/blocks/plain_tower_summoner_activated_up" },
        "down": { texture: "textures/blocks/plain_tower_summoner_activated_up" },
      },
      when: {
        state: "activated",
      },
      texture: "textures/blocks/plain_tower_summoner_side",
      light: 7,
    },
  ],
  dropsSelf: false,
  tickInterval: 12000,
  tickRanges: [{ when: { state: "empty" }, range: [12000, 24000] }],
  loot: loot.l_empty,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.state === "empty" && held === "lapis_lazuli") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
    if (states.state === "activated" && held === "mysterious_key") {
      for (const viewer of world.getPlayers()) viewer.sendMessage("§e掠夺者之王已被召唤");
      dim.spawnEntity(entity_king_of_pillager, vec.add(pos, vec.of(0, 1, 0)));
      clearArea(dim, pos, [-4, 0, -4], [-1, 9, 4]);
      clearArea(dim, pos, [0, 0, 1], [4, 9, 4]);
      clearArea(dim, pos, [1, 0, 0], [4, 9, -4]);
      clearArea(dim, pos, [0, 0, -1], [0, 9, -4]);
      clearArea(dim, pos, [0, 1, 0], [0, 9, 0]);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "empty" });
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      return;
    }
  },
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (states.state === "empty") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
  },
});

// ex_blocks/purpur_summoner.json
export const block_purpur_summoner = defineBlock({
  creative: summoners,
  mapColor: "#270E3C",
  lightDampening: 15,
  id: "purpur_summoner",
  preferredTool: "axe",
  materials: {
    north: "sides", south: "sides", east: "sides", west: "sides",
    sides: { texture: "textures/blocks/purpur_summoner_side" },
    up: { texture: "textures/blocks/purpur_summoner_up" },
    down: { texture: "textures/blocks/purpur_summoner_up" },
  },
  pistonReaction: "block",
  redstoneConductor: true,
  displayName: "紫铂召唤者",
  texture: "textures/blocks/purpur_summoner_side",
  light: 0,
  destroyTime: 5,
  explosionResistance: 100,
  dropsSelf: true,
});

// ex_blocks/raining_summoner.json
export const block_raining_summoner = defineBlock({
  creative: summoners,
  mapColor: "#ECECEC",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    "north": "sides",
    "south": "sides",
    "east": "sides",
    "west": "sides",
    "sides": { texture: "textures/blocks/raining_summoner" },
    "up": { texture: "textures/blocks/weather_console_up" },
    "down": { texture: "textures/blocks/weather_console_down" },
  },
  id: "raining_summoner",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "求雨者",
  texture: "textures/blocks/raining_summoner",
  light: 0,
  destroyTime: 3,
  explosionResistance: 10,
  dropsSelf: true,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (held === "pulse_stone") {
      dim.setWeather?.("rain");
      if (stack) consume(player, stack.typeId);
      return;
    }
  },
});

// ex_blocks/soul_summoner.json
export const block_soul_summoner = defineBlock({
  creative: summoners,
  mapColor: "#27221C",
  lightDampening: 15,
  materials: "variants",
  id: "soul_summoner",
  pistonReaction: "block",
  redstoneConductor: true,
  displayName: "灵魂召唤者",
  texture: "textures/blocks/soul_summoner",
  light: 0,
  destroyTime: 3,
  explosionResistance: 100,
  states: {
    state: ["empty", "activated"],
  },
  variants: [
    {
      mapColor: "#27221C",
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "empty",
      },
      texture: "textures/blocks/soul_summoner",
      light: 0,
    },
    {
      mapColor: "#27221C",
      lightDampening: 15,
      destroyTime: 3,
      explosionResistance: 100,
      when: {
        state: "activated",
      },
      texture: "textures/blocks/soul_summoner_activated",
      light: 7,
    },
  ],
  dropsSelf: false,
  tickInterval: 12000,
  tickRanges: [{ when: { state: "empty" }, range: [12000, 24000] }],
  loot: loot.l_empty,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (states.state === "empty" && held === "entity_soul") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
    if (states.state === "activated" && held === "soul_key") {
      for (const viewer of world.getPlayers()) viewer.sendMessage("§e逃逸之魂已被召唤");
      dim.spawnEntity(entity_escaped_soul, vec.add(pos, vec.of(0, 1, 0)));
      particle(dim, vec.add(pos, vec.of(0, 1, 0)), "dec:ghost_spurt_big_particle");
      clearArea(dim, vec.add(pos, vec.of(24, 3, 0)), [-1, 0, -1], [1, 6, 1]);
      clearArea(dim, vec.add(pos, vec.of(-24, 3, 0)), [-1, 0, -1], [1, 6, 1]);
      clearArea(dim, vec.add(pos, vec.of(0, 3, 24)), [-1, 0, -1], [1, 6, 1]);
      clearArea(dim, vec.add(pos, vec.of(0, 3, -24)), [-1, 0, -1], [1, 6, 1]);
      clearArea(dim, vec.add(pos, vec.of(17, 3, 17)), [-1, 0, -1], [1, 6, 1]);
      clearArea(dim, vec.add(pos, vec.of(-17, 3, -17)), [-1, 0, -1], [1, 6, 1]);
      clearArea(dim, vec.add(pos, vec.of(17, 3, -17)), [-1, 0, -1], [1, 6, 1]);
      clearArea(dim, vec.add(pos, vec.of(-17, 3, 17)), [-1, 0, -1], [1, 6, 1]);
      if (stack) consume(player, stack.typeId);
      dim.setBlock(pos, block.typeId, { ...states, state: "empty" });
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      return;
    }
  },
  onTick(block) {
    const { dimension: dim, position: pos } = block;
    const states = dim.getBlock(pos)?.states;
    if (!states) return;
    if (states.state === "empty") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      dim.setBlock(pos, block.typeId, { ...states, state: "activated" });
      return;
    }
  },
});

// ex_blocks/summoner.json
export const block_summoner = defineBlock({
  creative: summoners,
  mapColor: "#79553A",
  lightDampening: 15,
  opacity: "cutout",
  id: "summoner",
  redstoneConductor: true,
  displayName: "召唤者",
  texture: "textures/blocks/summoner",
  light: 0,
  destroyTime: 1,
  explosionResistance: 5,
  dropsSelf: true,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (held === "magic_chest_debris") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      dim.spawnEntity(entity_chester, vec.add(pos, vec.of(0, 1, 0)));
    }
    if (held === "radiate_crystal") {
      sound(dim, pos, vanillaSounds["block.conduit.activate"]);
      dim.spawnEntity(entity_radiate_crystal, vec.add(pos, vec.of(0, 1, 0)));
      for (const viewer of world.getPlayers()) viewer.sendMessage("§e辐射水晶已被召唤");
    }
  },
});

// ex_blocks/sunny_summoner.json
export const block_sunny_summoner = defineBlock({
  creative: summoners,
  mapColor: "#ECECEC",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    "north": "sides",
    "south": "sides",
    "east": "sides",
    "west": "sides",
    "sides": { texture: "textures/blocks/sunny_summoner" },
    "up": { texture: "textures/blocks/weather_console_up" },
    "down": { texture: "textures/blocks/weather_console_down" },
  },
  id: "sunny_summoner",
  preferredTool: "pickaxe",
  redstoneConductor: true,
  displayName: "晴天召唤者",
  texture: "textures/blocks/sunny_summoner",
  light: 0,
  destroyTime: 3,
  explosionResistance: 10,
  dropsSelf: true,
  onInteract(block, player) {
    const { dimension: dim, position: pos } = block;
    const stack = player.equipment.get("mainhand");
    const held = stack?.typeId.split(":").at(-1);
    if (held === "pulse_stone") {
      dim.setWeather?.("clear");
      if (stack) consume(player, stack.typeId);
      return;
    }
  },
});
