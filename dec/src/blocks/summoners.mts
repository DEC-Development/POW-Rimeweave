import { ashSpawnParticle, batDustRisingParticle, batDustSpurtBigParticle, hostOfDeepSpawnParticle, ghostSpurtBigParticle } from "../particles/bursts.mts";
import { crystalAt, purpurSummoner } from "./summoner-types.mts";
import * as bosses from "../entities/bosses.mts";
import { entity_chester } from "../entities/creatures/monsters.mts";
import { l_empty } from "../loot/empty.mts";
import { vanillaBlocks, vanillaItems, vanillaParticles, vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { block } from "@dec-development/rimeweave/block";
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

const summonerProperties = {
  lightDampening: 15,
  destroyTime: 3,
  explosionResistance: 100,
} as const;

const summonerBase = {
  ...summonerProperties,
  creative: summoners,
  redstoneConductor: true,
  light: 0,
  dropsSelf: true,
} as const;

const lockedState = { state: ["locked", "empty", "activated"] } as const;
type SummonerState = (typeof lockedState.state)[number];

const ritualBase = {
  ...summonerBase,
  materials: "variants",
  pistonReaction: "block",
  tickInterval: 12000,
  tickRanges: [{
    when: (self: { state: { state: SummonerState } }) => self.state.state === "empty",
    range: [12000, 24000],
  }],
  onTick: activateNaturally,
} as const;

const ritualSummoner = {
  ...ritualBase,
  state: { state: ["empty", "activated"] },
  dropsSelf: false,
  loot: l_empty,
} as const;

const lockedSummoner = { ...ritualSummoner, state: lockedState } as const;
const sideFaces = { north: "sides", south: "sides", east: "sides", west: "sides" } as const;
const activatedColor = { mapColor: "#897053" } as const;

function summonerView(name: string, state: SummonerState, changingFace?: "side" | "up") {
  const base = `textures/blocks/${name}_summoner` as const;
  const texture = state === "empty" ? base : `${base}_${state}` as const;
  const sides = { texture: `${changingFace === "side" ? texture : base}_side` } as const;
  const cap = { texture: `${changingFace === "up" ? texture : base}_up` } as const;
  return {
    ...summonerProperties,
    ...(changingFace ? { materials: { ...sideFaces, sides, up: cap, down: cap } } : {}),
    texture: changingFace ? sides.texture : texture,
    light: state === "activated" ? 7 : 0,
  } as const;
}

export const block_abyssal_summoner = block("abyssal_summoner", {
  base: lockedSummoner,
  name: "深海召唤者",
  mapColor: "#A2FFFF",
  render(self) {
    return summonerView("abyssal", self.state.state);
  },
  onInteract(block, player) {
    useSummoner(block, player, {
      unlock: item_iron_key, charge: item_dark_stone,
      stages: [bosses.entity_abyssal_controller],
      message: "§e深海牢笼已被召唤",
    });
  },
});

export const block_ash_summoner = block("ash_summoner", {
  base: lockedSummoner,
  name: "灰烬召唤者",
  mapColor: "#7D3E34",
  render(self) {
    return summonerView("ash", self.state.state);
  },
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
});

export const block_bat_summoner = block("bat_summoner", {
  base: ritualSummoner,
  name: "蝙蝠召唤者",
  mapColor: "#63513C",
  render(self) {
    return summonerView("bat", self.state.state);
  },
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
});

export const block_deep_summoner = block("deep_summoner", {
  base: ritualSummoner,
  name: "深渊召唤者",
  mapColor: "#63513C",
  render(self) {
    const state = self.state.state;
    return {
      ...(state === "activated" ? activatedColor : {}),
      ...summonerView("deep", state),
    };
  },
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
});

export const block_enchanted_summoner = block("enchanted_summoner", {
  base: ritualSummoner,
  name: "附魔召唤者",
  mapColor: "#63513C",
  preferredTool: "axe",
  render(self) {
    const state = self.state.state;
    return {
      ...(state === "activated" ? activatedColor : {}),
      ...summonerView("enchanted", state, "side"),
    };
  },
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
});

export const block_everlasting_winter_summoner = block("everlasting_winter_summoner", {
  base: ritualBase,
  name: "永冬召唤者",
  mapColor: "#BBDBFF",
  state: lockedState,
  render(self) {
    return summonerView("everlasting_winter", self.state.state);
  },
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
});

export const block_forest_summoner = block("forest_summoner", {
  base: ritualSummoner,
  name: "深林召唤者",
  mapColor: "#081908",
  render(self) {
    const state = self.state.state;
    return {
      mapColor: state === "activated" ? "#153F15" : "#081908",
      ...summonerView("forest", state),
    };
  },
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
});

const weatherSummoner = {
  ...summonerBase,
  mapColor: "#ECECEC",
  tags: ["stone"],
  preferredTool: "pickaxe",
  explosionResistance: 10,
} as const;

const weatherCaps = {
  up: { texture: "textures/blocks/weather_console_up" },
  down: { texture: "textures/blocks/weather_console_down" },
} as const;

const weatherSides = {
  lightning: { texture: "textures/blocks/lightning_summoner" },
  raining: { texture: "textures/blocks/raining_summoner" },
  sunny: { texture: "textures/blocks/sunny_summoner" },
} as const;

export const block_lightning_summoner = block("lightning_summoner", {
  base: weatherSummoner,
  name: "雷电召唤者",
  texture: weatherSides.lightning.texture,
  materials: { ...sideFaces, sides: weatherSides.lightning, ...weatherCaps },
  onInteract(block, player) {
    const dim = block.dimension;
    if (dim.setWeather && consumeSummonItem(player, item_pulse_stone)) dim.setWeather("thunder");
  },
});

export const block_plain_tower_summoner = block("plain_tower_summoner", {
  base: ritualSummoner,
  name: "平原塔召唤者",
  mapColor: "#719EF2",
  preferredTool: "axe",
  render(self) {
    const state = self.state.state;
    return {
      mapColor: state === "activated" ? "#719EF2" : "#2E539C",
      ...summonerView("plain_tower", state, "up"),
    };
  },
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
});

const purpurSide = { texture: "textures/blocks/purpur_summoner_side" } as const;
const purpurCap = { texture: "textures/blocks/purpur_summoner_up" } as const;

export const block_purpur_summoner = block(purpurSummoner, {
  base: summonerBase,
  name: "紫铂召唤者",
  mapColor: "#270E3C",
  preferredTool: "axe",
  pistonReaction: "block",
  destroyTime: 5,
  texture: purpurSide.texture,
  materials: { ...sideFaces, sides: purpurSide, up: purpurCap, down: purpurCap },
  beforeInteract(event) {
    const { block, player } = event;
    const held = world.getPlayer(player.id)?.equipment.get("mainhand");
    if (!world.matchesType(held, item_shadow_crystal)) return;
    const dim = world.getDimension(block.dimensionId);
    if (crystalAt(dim, vec.of(block.x, block.y + 1, block.z), entity_shadow_crystal).length) event.cancel();
  },
});

export const block_raining_summoner = block("raining_summoner", {
  base: weatherSummoner,
  name: "求雨者",
  texture: weatherSides.raining.texture,
  materials: { ...sideFaces, sides: weatherSides.raining, ...weatherCaps },
  onInteract(block, player) {
    const dim = block.dimension;
    if (dim.setWeather && consumeSummonItem(player, item_pulse_stone)) dim.setWeather("rain");
  },
});

export const block_soul_summoner = block("soul_summoner", {
  base: ritualSummoner,
  name: "灵魂召唤者",
  mapColor: "#27221C",
  render(self) {
    const state = self.state.state;
    return {
      mapColor: "#27221C",
      ...summonerView("soul", state),
    };
  },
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
});

export const block_summoner = block("summoner", {
  base: summonerBase,
  name: "召唤者",
  mapColor: "#79553A",
  opacity: "cutout",
  texture: "textures/blocks/summoner",
  destroyTime: 1,
  explosionResistance: 5,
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

export const block_sunny_summoner = block("sunny_summoner", {
  base: weatherSummoner,
  name: "晴天召唤者",
  texture: weatherSides.sunny.texture,
  materials: { ...sideFaces, sides: weatherSides.sunny, ...weatherCaps },
  onInteract(block, player) {
    const dim = block.dimension;
    if (dim.setWeather && consumeSummonItem(player, item_pulse_stone)) dim.setWeather("clear");
  },
});
