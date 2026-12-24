import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { brewingItems } from "../brewing-ids.mts";
import { block_christmas_gift_block, block_small_stone_block_entity } from "../../content.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { sound } from "../../effects.mts";
import { place, consume } from "../use.mts";
import { readPage } from "../../quests/story.mts";
import { decorations } from "../../creative.mts";
import * as loot from "../../loot/index.mts";

// ex_items/bat_wing.json
export const item_bat_wing = defineItem({
  creative: decorations,
  id: "bat_wing",
  displayName: "残缺蝙蝠翅",
  texture: "textures/items/bat_wing",
  maxStackSize: 64,
});

// ex_items/blue_gem_debris.json
export const item_blue_gem_debris = defineItem({
  creative: decorations,
  id: "blue_gem_debris",
  displayName: "蓝宝石碎片",
  texture: "textures/items/blue_gem_debris",
  maxStackSize: 64,
});

// ex_items/christmas_gift_block.json
export const item_christmas_gift = defineItem({
  creative: decorations,
  blockPlacer: block_christmas_gift_block,
  id: "christmas_gift",
  displayName: "圣诞礼物",
  texture: "textures/items/christmas_gift",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_christmas_gift_block }, []);
  },
});

// ex_items/christmas_sock.json
export const item_christmas_sock = defineItem({
  creative: decorations,
  stackedByData: true,
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "christmas_sock",
  cooldownCategory: "christmas_sock",
  displayName: "圣诞袜",
  texture: "textures/items/christmas_sock",
  maxStackSize: 64,
  cooldown: 60,
  onUse(self, player) {
    player.giveLoot(loot.l_items_christmas_sock);
    consume(player, self.typeId);
    sound(player.dimension, player.position, vanillaSounds["block.vault.insert_item"]);
  },
});

// ex_items/cob.json
export const item_cob = defineItem({
  creative: decorations,
  id: "cob",
  compostChance: 0.3,
  displayName: "玉米棒",
  texture: "textures/items/cob",
  maxStackSize: 64,
});

// ex_items/complete_bat_wing.json
export const item_complete_bat_wing = defineItem({
  creative: decorations,
  id: "complete_bat_wing",
  displayName: "完整蝙蝠翅",
  texture: "textures/items/complete_bat_wing",
  maxStackSize: 64,
});

// ex_items/dark_debris.json
export const item_dark_debris = defineItem({
  creative: decorations,
  id: "dark_debris",
  displayName: "暗夜碎片",
  texture: "textures/items/dark_debris",
  maxStackSize: 64,
});

// ex_items/drift_bottle.json
export const item_drift_bottle = defineItem({
  creative: decorations,
  stackedByData: false,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
  id: "drift_bottle",
  glint: true,
  cooldownCategory: "drift_bottle",
  displayName: "漂流瓶",
  texture: "textures/items/drift_bottle",
  maxStackSize: 1,
  cooldown: 60,
  onUse(self, player) {
    if (Math.random() < 1 / 2) {
      readPage(player);
      player.equipment.set("mainhand", { typeId: "minecraft:glass_bottle", count: 1 });
    } else {
      readPage(player);
      readPage(player);
      player.equipment.set("mainhand", { typeId: "minecraft:glass_bottle", count: 1 });
    }
  },
});

// ex_items/empty_totem.json
export const item_empty_totem = defineItem({
  creative: decorations,
  id: "empty_totem",
  displayName: "空图腾",
  texture: "textures/items/empty_totem",
  maxStackSize: 64,
});

// ex_items/ender_bone.json
export const item_ender_bone = defineItem({
  creative: decorations,
  id: "ender_bone",
  displayName: "末影骨",
  texture: "textures/items/ender_bone",
  maxStackSize: 64,
});

// ex_items/ender_breath.json
export const item_ender_breath = defineItem({
  creative: decorations,
  id: "ender_breath",
  displayName: "末影之息",
  texture: "textures/items/ender_breath",
  maxStackSize: 64,
});

// ex_items/ender_core.json
export const item_ender_core = defineItem({
  creative: decorations,
  id: "ender_core",
  displayName: "末影核心",
  texture: "textures/items/ender_core",
  maxStackSize: 64,
});

// ex_items/ender_powder.json
export const item_ender_powder = defineItem({
  creative: decorations,
  id: "ender_powder",
  displayName: "末影粉末",
  texture: "textures/items/ender_powder",
  maxStackSize: 64,
});

// ex_items/ender_stone.json
export const item_ender_stone = defineItem({
  creative: decorations,
  id: "ender_stone",
  displayName: "末影石",
  texture: "textures/items/ender_stone",
  maxStackSize: 64,
});

// ex_items/ender_substance.json
export const item_ender_substance = defineItem({
  creative: decorations,
  id: "ender_substance",
  displayName: "潜影物质",
  texture: "textures/items/ender_substance",
  maxStackSize: 64,
});

// ex_items/enriched_uranium.json
export const item_enriched_uranium = defineItem({
  creative: decorations,
  id: "enriched_uranium",
  displayName: "浓缩铀",
  texture: "textures/items/enriched_uranium",
  maxStackSize: 64,
});

// ex_items/eye_of_nature.json
export const item_eye_of_nature = defineItem({
  creative: decorations,
  id: "eye_of_nature",
  displayName: "自然之眼",
  texture: "textures/items/eye_of_nature",
  maxStackSize: 64,
});

// ex_items/flower_essence.json
export const item_flower_essence = defineItem({
  creative: decorations,
  id: "flower_essence",
  displayName: "花之精华",
  texture: "textures/items/flower_essence",
  maxStackSize: 64,
});

// ex_items/frozen_power_debris.json
export const item_frozen_power_debris = defineItem({
  creative: decorations,
  id: "frozen_power_debris",
  displayName: "冰霜能量碎片",
  texture: "textures/items/frozen_power_debris",
  maxStackSize: 64,
});

// ex_items/ghost_essence.json
export const item_ghost_essence = defineItem({
  creative: decorations,
  id: "ghost_essence",
  displayName: "幽魂精华",
  texture: "textures/items/ghost_essence",
  maxStackSize: 64,
});

// ex_items/gold_yuanbao.json
export const item_gold_yuanbao = defineItem({
  creative: decorations,
  id: "gold_yuanbao",
  displayName: "金元宝",
  texture: "textures/items/gold_yuanbao",
  maxStackSize: 64,
});

// ex_items/golden_fence.json
export const item_golden_fence = defineItem({
  creative: decorations,
  use: { animation: "eat" },
  id: "golden_fence",
  displayName: "流金栅栏",
  texture: "textures/items/golden_fence",
  maxStackSize: 64,
});

// ex_items/health_stone.json
export const item_health_stone = defineItem({
  creative: decorations,
  id: "health_stone",
  displayName: "生命石",
  texture: "textures/items/health_stone",
  maxStackSize: 64,
});

// ex_items/hemp_rope.json
export const item_hemp_rope = defineItem({
  creative: decorations,
  id: "hemp_rope",
  displayName: "麻绳",
  texture: "textures/items/hemp_rope",
  maxStackSize: 64,
});

// ex_items/high_concentration_uranium.json
export const item_high_concentration_uranium = defineItem({
  creative: decorations,
  id: "high_concentration_uranium",
  displayName: "高纯度铀",
  texture: "textures/items/high_concentration_uranium",
  maxStackSize: 64,
});

// ex_items/ice_heart.json
export const item_ice_heart = defineItem({
  creative: decorations,
  id: "ice_heart",
  displayName: "冰冻之心",
  texture: "textures/items/ice_heart",
  maxStackSize: 64,
});

// ex_items/iron_key.json
export const item_iron_key = defineItem({
  creative: decorations,
  id: "iron_key",
  glint: false,
  displayName: "铁钥匙",
  texture: "textures/items/iron_key",
  maxStackSize: 64,
});

// ex_items/lava_essence.json
export const item_lava_essence = defineItem({
  creative: decorations,
  id: "lava_essence",
  displayName: "岩浆精华",
  texture: "textures/items/lava_essence",
  maxStackSize: 64,
});

// ex_items/lightning_stone.json
export const item_lightning_stone = defineItem({
  creative: decorations,
  id: "lightning_stone",
  displayName: "雷电石",
  texture: "textures/items/lightning_stone",
  maxStackSize: 64,
});

// ex_items/magic_article.json
export const item_magic_article = defineItem({
  creative: decorations,
  id: "magic_article",
  glint: true,
  displayName: "魔法充能条",
  texture: "textures/items/magic_article",
  maxStackSize: 64,
});

// ex_items/magic_mask_bag.json
export const item_magic_mask_bag = defineItem({
  creative: decorations,
  stackedByData: true,
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "magic_mask_bag",
  cooldownCategory: "magic_mask_bag",
  displayName: "魔法面具袋",
  texture: "textures/items/magic_mask_bag",
  maxStackSize: 64,
  cooldown: 60,
  onUse(self, player) {
    player.giveLoot(loot.l_template_mask);
    consume(player, self.typeId);
    sound(player.dimension, player.position, vanillaSounds["block.vault.insert_item"]);
  },
});

// ex_items/magic_powder.json
export const item_magic_powder = defineItem({
  creative: decorations,
  id: "magic_powder",
  displayName: "魔法粉末",
  texture: "textures/items/magic_powder",
  maxStackSize: 64,
});

// ex_items/mysterious_key_debris.json
export const item_mysterious_key_debris = defineItem({
  creative: decorations,
  id: "mysterious_key_debris",
  displayName: "神秘钥匙碎片",
  texture: "textures/items/mysterious_key_debris",
  maxStackSize: 64,
});

// ex_items/old_book.json
export const item_old_book = defineItem({
  creative: decorations,
  stackedByData: false,
  id: "old_book",
  glint: false,
  fuelTicks: 200,
  displayName: "古老的书",
  texture: "textures/items/old_book",
  maxStackSize: 1,
});

// ex_items/patterned_vase_red.json
export const item_patterned_vase_red = defineItem({
  creative: decorations,
  use: { animation: "eat" },
  id: "patterned_vase_red",
  displayName: "红色纹饰花瓶",
  texture: "textures/items/patterned_vase_red",
  maxStackSize: 64,
});

// ex_items/poison_gland.json
export const item_poison_gland = defineItem({
  creative: decorations,
  id: "poison_gland",
  displayName: "剧毒腺体",
  texture: "textures/items/poison_gland",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.4,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:poison", { duration: 400, amplifier: 4 });
  },
});

// ex_items/pollution_algae.json
export const item_pollution_algae = defineItem({
  creative: decorations,
  id: "pollution_algae",
  displayName: "污染海藻",
  texture: "textures/items/pollution_algae",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.4,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 1 / 2) {
      player.addEffect("minecraft:poison", { duration: 200, amplifier: 0 });
    }
    if (Math.random() < 1 / 2) {
      player.addEffect("minecraft:nausea", { duration: 600, amplifier: 0 });
    }
    if (Math.random() < 1 / 2) {
      player.addEffect("minecraft:wither", { duration: 200, amplifier: 0 });
    }
  },
});

// ex_items/pulse_stone.json
export const item_pulse_stone = defineItem({
  creative: decorations,
  stackedByData: false,
  id: "pulse_stone",
  displayName: "脉冲石",
  texture: "textures/items/pulse_stone",
  maxStackSize: 64,
});

// ex_items/red_bag.json
export const item_red_bag = defineItem({
  creative: decorations,
  stackedByData: true,
  use: { durationTicks: 200, movementModifier: 0.7 },
  id: "red_bag",
  cooldownCategory: "red_bag",
  displayName: "红包",
  texture: "textures/items/red_bag",
  maxStackSize: 64,
  cooldown: 60,
  onUse(self, player) {
    player.giveLoot(loot.l_items_red_bag);
    consume(player, self.typeId);
    sound(player.dimension, player.position, vanillaSounds["block.vault.insert_item"]);
  },
});

// ex_items/red_gem_debris.json
export const item_red_gem_debris = defineItem({
  creative: decorations,
  use: { animation: "eat" },
  id: "red_gem_debris",
  displayName: "红宝石碎片",
  texture: "textures/items/red_gem_debris",
  maxStackSize: 64,
});

// ex_items/rough_steel.json
export const item_rough_steel = defineItem({
  creative: decorations,
  id: "rough_steel",
  displayName: "粗制钢料",
  texture: "textures/items/rough_steel",
  maxStackSize: 64,
});

// ex_items/shell.json
export const item_shell = defineItem({
  creative: decorations,
  id: brewingItems.shell,
  displayName: "贝壳",
  texture: "textures/items/shell",
  maxStackSize: 64,
});

// ex_items/sliver_yuanbao.json
export const item_sliver_yuanbao = defineItem({
  creative: decorations,
  id: "sliver_yuanbao",
  displayName: "银元宝",
  texture: "textures/items/sliver_yuanbao",
  maxStackSize: 64,
});

// ex_items/small_stone.json
export const item_small_stone = defineItem({
  creative: decorations,
  stackedByData: true,
  blockPlacer: block_small_stone_block_entity,
  id: "small_stone",
  displayName: "小石子",
  texture: "textures/items/small_stone",
  maxStackSize: 64,
  allowOffhand: true,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_small_stone_block_entity }, []);
  },
});

// ex_items/soul.json
export const item_soul = defineItem({
  creative: decorations,
  id: "soul",
  displayName: "灵魂",
  texture: "textures/items/soul",
  maxStackSize: 64,
});

// ex_items/spiral_shell.json
export const item_spiral_shell = defineItem({
  creative: decorations,
  id: brewingItems.spiral_shell,
  displayName: "螺蛳",
  texture: "textures/items/spiral_shell",
  maxStackSize: 64,
});

// ex_items/star_debris.json
export const item_star_debris = defineItem({
  creative: decorations,
  id: "star_debris",
  fuelTicks: 1600,
  displayName: "星体碎片",
  texture: "textures/items/star_debris",
  maxStackSize: 64,
});

// ex_items/straw_rope.json
export const item_straw_rope = defineItem({
  creative: decorations,
  id: "straw_rope",
  displayName: "草绳",
  texture: "textures/items/straw_rope",
  maxStackSize: 64,
});

// ex_items/stream_stone.json
export const item_stream_stone = defineItem({
  creative: decorations,
  id: "stream_stone",
  displayName: "溪流石",
  texture: "textures/items/stream_stone",
  maxStackSize: 64,
});

// ex_items/sun_stone.json
export const item_sun_stone = defineItem({
  creative: decorations,
  id: "sun_stone",
  displayName: "日光石",
  texture: "textures/items/sun_stone",
  maxStackSize: 64,
});

// ex_items/unknow_book.json
export const item_unknow_book = defineItem({
  creative: decorations,
  stackedByData: false,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
  id: "unknow_book",
  glint: true,
  fuelTicks: 200,
  cooldownCategory: "unknow_book",
  displayName: "未知的书",
  texture: "textures/items/unknow_book",
  maxStackSize: 1,
  cooldown: 20,
  onUse(self, player) {
    const roll1 = Math.random() * 12;
    if (roll1 < 1) {
      readPage(player);
      player.equipment.set("mainhand", { typeId: "minecraft:book", count: 1 });
    }
    if (roll1 >= 1 && roll1 < 4) {
      readPage(player);
      readPage(player);
      player.equipment.set("mainhand", { typeId: "minecraft:book", count: 1 });
    }
    if (roll1 >= 4 && roll1 < 8) {
      readPage(player);
      readPage(player);
      readPage(player);
      player.equipment.set("mainhand", { typeId: "minecraft:book", count: 1 });
    }
    if (roll1 >= 8 && roll1 < 11) {
      readPage(player);
      readPage(player);
      readPage(player);
      readPage(player);
      player.equipment.set("mainhand", { typeId: "minecraft:book", count: 1 });
    }
    if (roll1 >= 11 && roll1 < 12) {
      readPage(player);
      readPage(player);
      readPage(player);
      readPage(player);
      readPage(player);
      player.equipment.set("mainhand", { typeId: "minecraft:book", count: 1 });
    }
  },
});

// ex_items/uranium.json
export const item_uranium = defineItem({
  creative: decorations,
  id: "uranium",
  displayName: "铀",
  texture: "textures/items/uranium",
  maxStackSize: 64,
});

// ex_items/waste.json
export const item_waste = defineItem({
  creative: decorations,
  id: "waste",
  displayName: "废料",
  texture: "textures/items/waste",
  maxStackSize: 64,
});

// ex_items/wine_glass.json
export const item_wine_glass = defineItem({
  creative: decorations,
  id: "wine_glass",
  displayName: "酒杯",
  texture: "textures/items/wine_glass",
  maxStackSize: 64,
});

// ex_items/wither_substance.json
export const item_wither_substance = defineItem({
  creative: decorations,
  id: "wither_substance",
  displayName: "凋零物质",
  texture: "textures/items/wither_substance",
  maxStackSize: 64,
});
