import { ashSpawnParticle, batDustRisingParticle, batDustSpurtBigParticle, hostOfDeepSpawnParticle, ghostSpurtBigParticle } from "../particles/bursts.mts";
import { crystalAt, purpurSummoner } from "./summoner-types.mts";
import * as bosses from "../entities/bosses.mts";
import { entity_chester } from "../entities/creatures/monsters.mts";
import { l_empty } from "../loot/empty.mts";
import { vanillaBlocks, vanillaItems, vanillaParticles, vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { defineBlock } from "@dec-development/rimeweave/block";
import { world, vec, type EntityRef, type ItemType, type Player, type ScriptBlock } from "@dec-development/rimeweave/runtime";
import { sound, particle } from "../effects.mts";
import { item_iron_key, item_pulse_stone } from "../items/supplies/decorations.mts";
import { item_ice_ingot } from "../items/supplies/ingots.mts";
import { item_radiate_crystal, item_shadow_crystal } from "../items/supplies/evil-crystals.mts";
import { entity_shadow_crystal } from "../entities/references.mts";
import {
  consumeSummonItem, item_ash_key, item_bat_bait, item_book_of_deep, item_challenge_of_ash,
  item_dark_pearl, item_dark_stone, item_entity_soul, item_frozen_power, item_magic_chest_debris,
  item_mysterious_key, item_nature_essence, item_soul_key,
} from "../items/supplies/summon-items.mts";
import { clearArea, abyssOpen } from "./area.mts";
import { summoners } from "../creative.mts";

function activateNaturally(block: ScriptBlock) {
  const { dimension: dim, position: pos } = block;
  const current = dim.getBlock(pos);
  if (current?.typeId !== block.typeId || current.states.state !== "empty") return;
  dim.setBlock(pos, block, { ...current.states, state: "activated" });
  sound(dim, pos, vanillaSounds["block.conduit.activate"]);
}

function useSummoner(block: ScriptBlock, player: Player, ritual: {
  unlock?: ItemType;
  charge: ItemType;
  key?: ItemType;
  stages: readonly [EntityRef, ...EntityRef[]];
  message: string;
  height?: number;
}) {
  const { dimension: dim, position: pos } = block;
  const current = dim.getBlock(pos);
  if (current?.typeId !== block.typeId) return;
  const { states } = current;
  const { unlock, charge, key = item_iron_key, stages, message, height = 1 } = ritual;
  const activate = vanillaSounds["block.conduit.activate"];
  if (states.state === "locked") {
    if (!unlock || !world.matchesType(player.equipment.get("mainhand"), unlock)) return;
    const abyss = stages[0] === bosses.entity_abyssal_controller;
    if (abyss && !abyssOpen(dim, pos)) {
      world.sendMessage("§a下层的鱼鳞封印未被解开");
      sound(dim, pos, vanillaSounds["block.anvil.destroy"]);
      return;
    }
    dim.setBlock(pos, block, { ...states, state: "empty" });
    sound(dim, pos, activate);
    particle(dim, pos, vanillaParticles.crit);
    if (!abyss) sound(dim, pos, vanillaSounds["block.anvil.destroy"]);
    return;
  }
  if (states.state === "empty") {
    if (!consumeSummonItem(player, charge)) return;
    dim.setBlock(pos, block, { ...states, state: "activated" });
    sound(dim, pos, activate);
    return;
  }
  if (states.state !== "activated" || !world.matchesType(player.equipment.get("mainhand"), key)) return;
  const spawn = vec.add(pos, vec.of(0, height, 0));
  // 与 boss-barrier 的边界一致，按出生点每轴 32 格检查同一阶段链，包含立方体角落。
  const extent = 32;
  const occupied = dim.getEntities({ location: spawn, radius: extent * Math.sqrt(3) }).some(entity => {
    if (!stages.some(stage => world.matchesType(entity, stage))) return false;
    // 这两段致命伤后仍留在场内 60 刻，直至后继实体接管。
    if (!entity.isAlive && !world.matchesType(entity, bosses.entity_escaped_soul_1) &&
        !world.matchesType(entity, bosses.entity_escaped_soul_2)) return false;
    const delta = vec.subtract(entity.position, spawn);
    return Math.max(Math.abs(delta.x), Math.abs(delta.y), Math.abs(delta.z)) <= extent;
  });
  if (occupied || !consumeSummonItem(player, key)) return;
  let boss;
  try {
    boss = dim.spawnEntity(stages[0], spawn);
  } catch (error) {
    if (player.gameMode !== "creative") player.inventory?.add(key, 1);
    throw error;
  }
  dim.setBlock(pos, block, { ...states, state: "empty" });
  world.sendMessage(message);
  sound(dim, pos, activate);
  return boss;
}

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
  loot: l_empty,
  onInteract(block, player) {
    useSummoner(block, player, {
      unlock: item_iron_key, charge: item_dark_stone,
      stages: [bosses.entity_abyssal_controller],
      message: "§e深海牢笼已被召唤",
    });
  },
  onTick: activateNaturally,
});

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
  loot: l_empty,
  onInteract(block, player) {
    const boss = useSummoner(block, player, {
      unlock: item_ash_key, charge: item_challenge_of_ash,
      stages: [bosses.entity_ash_knight],
      message: "§e灰烬骑士已被召唤",
    });
    if (!boss) return;
    const { dimension: dim, position: pos } = block;
    boss.ride(dim.spawnEntity(bosses.entity_ash_horse, boss.position));
    particle(dim, vec.add(pos, vec.of(0, 1, 0)), ashSpawnParticle);
  },
  onTick: activateNaturally,
});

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
  loot: l_empty,
  onInteract(block, player) {
    const boss = useSummoner(block, player, {
      charge: item_bat_bait, height: 15,
      stages: [bosses.entity_predators],
      message: "§e扑食者已被召唤",
    });
    if (!boss) return;
    const { dimension: dim, position: pos } = block;
    particle(dim, pos, batDustRisingParticle);
    particle(dim, vec.add(pos, vec.of(0, 15, 0)), batDustSpurtBigParticle);
  },
  onTick: activateNaturally,
});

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
  loot: l_empty,
  onInteract(block, player) {
    const boss = useSummoner(block, player, {
      charge: item_book_of_deep,
      stages: [bosses.entity_host_of_deep, bosses.entity_host_of_deep_1, bosses.entity_host_of_deep_2],
      message: "§e深渊之主已被召唤",
    });
    if (!boss) return;
    const { dimension: dim, position: pos } = block;
    particle(dim, vec.add(pos, vec.of(0, 1, 0)), hostOfDeepSpawnParticle);
    clearArea(dim, pos, [-4, -1, -4], [-3, 5, 4]);
    clearArea(dim, pos, [0, -1, 3], [4, 5, 4]);
    clearArea(dim, pos, [3, -1, 0], [4, 5, -4]);
    clearArea(dim, pos, [0, -1, -3], [0, 5, -4]);
    clearArea(dim, pos, [-2, 0, -2], [-1, 5, 2]);
    clearArea(dim, pos, [0, 0, 1], [2, 5, 2]);
    clearArea(dim, pos, [1, 0, 0], [2, 5, -2]);
    clearArea(dim, pos, [0, 0, -1], [0, 5, -2]);
    clearArea(dim, pos, [0, 1, 0], [0, 5, 0]);
    clearArea(dim, pos, [-1, -1, -1], [1, -1, 1], vanillaBlocks.crimson_nylium);
  },
  onTick: activateNaturally,
});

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
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: { texture: "textures/blocks/enchanted_summoner_side" },
        up: { texture: "textures/blocks/enchanted_summoner_up" },
        down: { texture: "textures/blocks/enchanted_summoner_up" },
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
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: { texture: "textures/blocks/enchanted_summoner_activated_side" },
        up: { texture: "textures/blocks/enchanted_summoner_up" },
        down: { texture: "textures/blocks/enchanted_summoner_up" },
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
  loot: l_empty,
  onInteract(block, player) {
    const boss = useSummoner(block, player, {
      charge: item_dark_pearl,
      stages: [bosses.entity_enchant_illager, bosses.entity_enchant_illager_1, bosses.entity_enchant_illager_2],
      message: "§e附魔师已被召唤",
    });
    if (!boss) return;
    const { dimension: dim, position: pos } = block;
    clearArea(dim, pos, [-2, 0, -2], [-1, 5, 2]);
    clearArea(dim, pos, [0, 0, 1], [2, 5, 2]);
    clearArea(dim, pos, [1, 0, 0], [2, 5, -2]);
    clearArea(dim, pos, [0, 0, -1], [0, 5, -2]);
    clearArea(dim, pos, [0, 1, 0], [0, 5, 0]);
  },
  onTick: activateNaturally,
});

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
    const boss = useSummoner(block, player, {
      unlock: item_frozen_power, charge: item_ice_ingot,
      stages: [bosses.entity_everlasting_winter_ghast, bosses.entity_everlasting_winter_ghast_1],
      message: "§e永冬恶魂已被召唤",
    });
    if (!boss) return;
    const { dimension: dim, position: pos } = block;
    clearArea(dim, pos, [-4, -1, -4], [4, -1, 4], vanillaBlocks.snow_block);
  },
  onTick: activateNaturally,
});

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
  loot: l_empty,
  onInteract(block, player) {
    const boss = useSummoner(block, player, {
      charge: item_nature_essence,
      stages: [bosses.entity_leaves_golem],
      message: "§e绿叶精华已被召唤",
    });
    if (!boss) return;
    const { dimension: dim, position: pos } = block;
    clearArea(dim, pos, [-2, 0, -2], [-1, 0, 2]);
    clearArea(dim, pos, [0, 0, 1], [2, 0, 2]);
    clearArea(dim, pos, [1, 0, 0], [2, 0, -2]);
    clearArea(dim, pos, [0, 0, -1], [0, 0, -2]);
    clearArea(dim, pos, [-3, 1, -3], [3, 1, 3]);
    clearArea(dim, pos, [-5, 2, -5], [5, 6, 5]);
  },
  onTick: activateNaturally,
});

export const block_lightning_summoner = defineBlock({
  creative: summoners,
  mapColor: "#ECECEC",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    north: "sides",
    south: "sides",
    east: "sides",
    west: "sides",
    sides: { texture: "textures/blocks/lightning_summoner" },
    up: { texture: "textures/blocks/weather_console_up" },
    down: { texture: "textures/blocks/weather_console_down" },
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
    const dim = block.dimension;
    if (dim.setWeather && consumeSummonItem(player, item_pulse_stone)) dim.setWeather("thunder");
  },
});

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
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: { texture: "textures/blocks/plain_tower_summoner_side" },
        up: { texture: "textures/blocks/plain_tower_summoner_up" },
        down: { texture: "textures/blocks/plain_tower_summoner_up" },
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
        north: "sides",
        south: "sides",
        east: "sides",
        west: "sides",
        sides: { texture: "textures/blocks/plain_tower_summoner_side" },
        up: { texture: "textures/blocks/plain_tower_summoner_activated_up" },
        down: { texture: "textures/blocks/plain_tower_summoner_activated_up" },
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
  loot: l_empty,
  onInteract(block, player) {
    const boss = useSummoner(block, player, {
      charge: vanillaItems.lapis_lazuli, key: item_mysterious_key,
      stages: [bosses.entity_king_of_pillager],
      message: "§e掠夺者之王已被召唤",
    });
    if (!boss) return;
    const { dimension: dim, position: pos } = block;
    clearArea(dim, pos, [-4, 0, -4], [-1, 9, 4]);
    clearArea(dim, pos, [0, 0, 1], [4, 9, 4]);
    clearArea(dim, pos, [1, 0, 0], [4, 9, -4]);
    clearArea(dim, pos, [0, 0, -1], [0, 9, -4]);
    clearArea(dim, pos, [0, 1, 0], [0, 9, 0]);
  },
  onTick: activateNaturally,
});

export const block_purpur_summoner = defineBlock({
  creative: summoners,
  mapColor: "#270E3C",
  lightDampening: 15,
  ...purpurSummoner,
  beforeInteract(event) {
    const { block, player } = event;
    const held = world.getPlayer(player.id)?.equipment.get("mainhand");
    if (!world.matchesType(held, item_shadow_crystal)) return;
    const dim = world.getDimension(block.dimensionId);
    if (crystalAt(dim, vec.of(block.x, block.y + 1, block.z), entity_shadow_crystal).length) event.cancel();
  },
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

export const block_raining_summoner = defineBlock({
  creative: summoners,
  mapColor: "#ECECEC",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    north: "sides",
    south: "sides",
    east: "sides",
    west: "sides",
    sides: { texture: "textures/blocks/raining_summoner" },
    up: { texture: "textures/blocks/weather_console_up" },
    down: { texture: "textures/blocks/weather_console_down" },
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
    const dim = block.dimension;
    if (dim.setWeather && consumeSummonItem(player, item_pulse_stone)) dim.setWeather("rain");
  },
});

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
  loot: l_empty,
  onInteract(block, player) {
    const boss = useSummoner(block, player, {
      charge: item_entity_soul, key: item_soul_key,
      stages: [
        bosses.entity_escaped_soul,
        bosses.entity_escaped_soul_1,
        bosses.entity_escaped_soul_2,
        bosses.entity_escaped_soul_3,
        bosses.entity_escaped_soul_entity,
      ],
      message: "§e逃逸之魂已被召唤",
    });
    if (!boss) return;
    const { dimension: dim, position: pos } = block;
    particle(dim, vec.add(pos, vec.of(0, 1, 0)), ghostSpurtBigParticle);
    clearArea(dim, vec.add(pos, vec.of(24, 3, 0)), [-1, 0, -1], [1, 6, 1]);
    clearArea(dim, vec.add(pos, vec.of(-24, 3, 0)), [-1, 0, -1], [1, 6, 1]);
    clearArea(dim, vec.add(pos, vec.of(0, 3, 24)), [-1, 0, -1], [1, 6, 1]);
    clearArea(dim, vec.add(pos, vec.of(0, 3, -24)), [-1, 0, -1], [1, 6, 1]);
    clearArea(dim, vec.add(pos, vec.of(17, 3, 17)), [-1, 0, -1], [1, 6, 1]);
    clearArea(dim, vec.add(pos, vec.of(-17, 3, -17)), [-1, 0, -1], [1, 6, 1]);
    clearArea(dim, vec.add(pos, vec.of(17, 3, -17)), [-1, 0, -1], [1, 6, 1]);
    clearArea(dim, vec.add(pos, vec.of(-17, 3, 17)), [-1, 0, -1], [1, 6, 1]);
  },
  onTick: activateNaturally,
});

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
    const held = player.equipment.get("mainhand");
    const spawn = vec.add(pos, vec.of(0, 1, 0));
    if (world.matchesType(held, item_magic_chest_debris)) {
      dim.spawnEntity(entity_chester, spawn);
    } else if (world.matchesType(held, item_radiate_crystal)) {
      if (crystalAt(dim, spawn, bosses.entity_radiate_crystal).length) return;
      dim.spawnEntity(bosses.entity_radiate_crystal, spawn);
      world.sendMessage("§e辐射水晶已被召唤");
    } else return;
    sound(dim, pos, vanillaSounds["block.conduit.activate"]);
  },
});

export const block_sunny_summoner = defineBlock({
  creative: summoners,
  mapColor: "#ECECEC",
  lightDampening: 15,
  tags: ["stone"],
  materials: {
    north: "sides",
    south: "sides",
    east: "sides",
    west: "sides",
    sides: { texture: "textures/blocks/sunny_summoner" },
    up: { texture: "textures/blocks/weather_console_up" },
    down: { texture: "textures/blocks/weather_console_down" },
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
    const dim = block.dimension;
    if (dim.setWeather && consumeSummonItem(player, item_pulse_stone)) dim.setWeather("clear");
  },
});
