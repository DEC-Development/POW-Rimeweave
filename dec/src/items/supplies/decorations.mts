import { block_christmas_gift_block, block_small_stone_block_entity } from "../../blocks/references.mts";
import * as refs from "../references.mts";
import { l_items_christmas_sock, l_items_red_bag } from "../../loot/items.mts";
import { l_template_mask } from "../../loot/template.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { item } from "@dec-development/rimeweave/item";
import { sound } from "../../effects.mts";
import { place, consume } from "../use.mts";
import { readPage } from "../../quests/story.mts";
import { decorations } from "../../creative.mts";

export const item_bat_wing = item("bat_wing", {
  creative: decorations,
  name: "残缺蝙蝠翅",
  texture: "textures/items/bat_wing",
  maxStackSize: 64,
});

export const item_blue_gem_debris = item("blue_gem_debris", {
  creative: decorations,
  name: "蓝宝石碎片",
  texture: "textures/items/blue_gem_debris",
  maxStackSize: 64,
});

export const item_christmas_gift = item("christmas_gift", {
  creative: decorations,
  blockPlacer: block_christmas_gift_block,
  name: "圣诞礼物",
  texture: "textures/items/christmas_gift",
  maxStackSize: 64,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_christmas_gift_block }, []);
  },
});

export const item_christmas_sock = item("christmas_sock", {
  creative: decorations,
  stackedByData: true,
  use: { durationTicks: 200, movementModifier: 0.7 },
  cooldownCategory: "christmas_sock",
  name: "圣诞袜",
  texture: "textures/items/christmas_sock",
  maxStackSize: 64,
  cooldown: 60,
  onUse(self, player) {
    player.giveLoot(l_items_christmas_sock);
    consume(player, self.typeId);
    sound(player.dimension, player.position, vanillaSounds["block.vault.insert_item"]);
  },
});

export const item_cob = item("cob", {
  creative: decorations,
  compostChance: 0.3,
  name: "玉米棒",
  texture: "textures/items/cob",
  maxStackSize: 64,
});

export const item_complete_bat_wing = item("complete_bat_wing", {
  creative: decorations,
  name: "完整蝙蝠翅",
  texture: "textures/items/complete_bat_wing",
  maxStackSize: 64,
});

// 原委托 030 直接检查 dec:echo_shard，独立于原版回响碎片。
export const item_echo_shard = item("echo_shard", {
  creative: decorations,
  name: "影击碎片",
  texture: "textures/items/echo_shard",
  maxStackSize: 64,
});

export const item_dark_debris = item(refs.item_dark_debris, {
  creative: decorations,
  name: "暗夜碎片",
  texture: "textures/items/dark_debris",
  maxStackSize: 64,
});

export const item_drift_bottle = item("drift_bottle", {
  creative: decorations,
  stackedByData: false,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
  glint: true,
  cooldownCategory: "drift_bottle",
  name: "漂流瓶",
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

export const item_empty_totem = item("empty_totem", {
  creative: decorations,
  name: "空图腾",
  texture: "textures/items/empty_totem",
  maxStackSize: 64,
});

export const item_ender_bone = item("ender_bone", {
  creative: decorations,
  name: "末影骨",
  texture: "textures/items/ender_bone",
  maxStackSize: 64,
});

export const item_ender_breath = item(refs.item_ender_breath, {
  creative: decorations,
  name: "末影之息",
  texture: "textures/items/ender_breath",
  maxStackSize: 64,
});

export const item_ender_core = item(refs.item_ender_core, {
  creative: decorations,
  name: "末影核心",
  texture: "textures/items/ender_core",
  maxStackSize: 64,
});

export const item_ender_powder = item(refs.item_ender_powder, {
  creative: decorations,
  name: "末影粉末",
  texture: "textures/items/ender_powder",
  maxStackSize: 64,
});

export const item_ender_stone = item(refs.item_ender_stone, {
  creative: decorations,
  name: "末影石",
  texture: "textures/items/ender_stone",
  maxStackSize: 64,
});

export const item_ender_substance = item("ender_substance", {
  creative: decorations,
  name: "潜影物质",
  texture: "textures/items/ender_substance",
  maxStackSize: 64,
});

export const item_enriched_uranium = item(refs.item_enriched_uranium, {
  creative: decorations,
  name: "浓缩铀",
  texture: "textures/items/enriched_uranium",
  maxStackSize: 64,
});

export const item_eye_of_nature = item("eye_of_nature", {
  creative: decorations,
  name: "自然之眼",
  texture: "textures/items/eye_of_nature",
  maxStackSize: 64,
});

export const item_flower_essence = item(refs.item_flower_essence, {
  creative: decorations,
  name: "花之精华",
  texture: "textures/items/flower_essence",
  maxStackSize: 64,
});

export const item_frozen_power_debris = item("frozen_power_debris", {
  creative: decorations,
  name: "冰霜能量碎片",
  texture: "textures/items/frozen_power_debris",
  maxStackSize: 64,
});

export const item_ghost_essence = item(refs.item_ghost_essence, {
  creative: decorations,
  name: "幽魂精华",
  texture: "textures/items/ghost_essence",
  maxStackSize: 64,
});

export const item_gold_yuanbao = item(refs.item_gold_yuanbao, {
  creative: decorations,
  name: "金元宝",
  texture: "textures/items/gold_yuanbao",
  maxStackSize: 64,
});

export const item_golden_fence = item("golden_fence", {
  creative: decorations,
  use: { animation: "eat" },
  name: "流金栅栏",
  texture: "textures/items/golden_fence",
  maxStackSize: 64,
});

export const item_health_stone = item(refs.item_health_stone, {
  creative: decorations,
  name: "生命石",
  texture: "textures/items/health_stone",
  maxStackSize: 64,
});

export const item_hemp_rope = item("hemp_rope", {
  creative: decorations,
  name: "麻绳",
  texture: "textures/items/hemp_rope",
  maxStackSize: 64,
});

export const item_high_concentration_uranium = item(refs.item_high_concentration_uranium, {
  creative: decorations,
  name: "高纯度铀",
  texture: "textures/items/high_concentration_uranium",
  maxStackSize: 64,
});

export const item_ice_heart = item("ice_heart", {
  creative: decorations,
  name: "冰冻之心",
  texture: "textures/items/ice_heart",
  maxStackSize: 64,
});

export const item_iron_key = item("iron_key", {
  creative: decorations,
  glint: false,
  name: "铁钥匙",
  texture: "textures/items/iron_key",
  maxStackSize: 64,
});

export const item_lava_essence = item("lava_essence", {
  creative: decorations,
  name: "岩浆精华",
  texture: "textures/items/lava_essence",
  maxStackSize: 64,
});

export const item_lightning_stone = item(refs.item_lightning_stone, {
  creative: decorations,
  name: "雷电石",
  texture: "textures/items/lightning_stone",
  maxStackSize: 64,
});

export const item_magic_article = item("magic_article", {
  creative: decorations,
  glint: true,
  name: "魔法充能条",
  texture: "textures/items/magic_article",
  maxStackSize: 64,
});

export const item_magic_mask_bag = item("magic_mask_bag", {
  creative: decorations,
  stackedByData: true,
  use: { durationTicks: 200, movementModifier: 0.7 },
  cooldownCategory: "magic_mask_bag",
  name: "魔法面具袋",
  texture: "textures/items/magic_mask_bag",
  maxStackSize: 64,
  cooldown: 60,
  onUse(self, player) {
    player.giveLoot(l_template_mask);
    consume(player, self.typeId);
    sound(player.dimension, player.position, vanillaSounds["block.vault.insert_item"]);
  },
});

export const item_magic_powder = item(refs.item_magic_powder, {
  creative: decorations,
  name: "魔法粉末",
  texture: "textures/items/magic_powder",
  maxStackSize: 64,
});

export const item_mysterious_key_debris = item("mysterious_key_debris", {
  creative: decorations,
  name: "神秘钥匙碎片",
  texture: "textures/items/mysterious_key_debris",
  maxStackSize: 64,
});

export const item_old_book = item(refs.item_old_book, {
  creative: decorations,
  stackedByData: false,
  glint: false,
  fuelTicks: 200,
  name: "古老的书",
  texture: "textures/items/old_book",
  maxStackSize: 1,
});

export const item_patterned_vase_red = item("patterned_vase_red", {
  creative: decorations,
  use: { animation: "eat" },
  name: "红色纹饰花瓶",
  texture: "textures/items/patterned_vase_red",
  maxStackSize: 64,
});

export const item_poison_gland = item("poison_gland", {
  creative: decorations,
  name: "剧毒腺体",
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

export const item_pollution_algae = item(refs.item_pollution_algae, {
  creative: decorations,
  name: "污染海藻",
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

export const item_pulse_stone = item("pulse_stone", {
  creative: decorations,
  stackedByData: false,
  name: "脉冲石",
  texture: "textures/items/pulse_stone",
  maxStackSize: 64,
});

export const item_red_bag = item("red_bag", {
  creative: decorations,
  stackedByData: true,
  use: { durationTicks: 200, movementModifier: 0.7 },
  cooldownCategory: "red_bag",
  name: "红包",
  texture: "textures/items/red_bag",
  maxStackSize: 64,
  cooldown: 60,
  onUse(self, player) {
    player.giveLoot(l_items_red_bag);
    consume(player, self.typeId);
    sound(player.dimension, player.position, vanillaSounds["block.vault.insert_item"]);
  },
});

export const item_red_gem_debris = item("red_gem_debris", {
  creative: decorations,
  use: { animation: "eat" },
  name: "红宝石碎片",
  texture: "textures/items/red_gem_debris",
  maxStackSize: 64,
});

export const item_rough_steel = item("rough_steel", {
  creative: decorations,
  name: "粗制钢料",
  texture: "textures/items/rough_steel",
  maxStackSize: 64,
});

export const item_shell = item("shell", {
  creative: decorations,
  name: "贝壳",
  texture: "textures/items/shell",
  maxStackSize: 64,
});

export const item_sliver_yuanbao = item(refs.item_sliver_yuanbao, {
  creative: decorations,
  name: "银元宝",
  texture: "textures/items/sliver_yuanbao",
  maxStackSize: 64,
});

export const item_small_stone = item(refs.item_small_stone, {
  creative: decorations,
  stackedByData: true,
  blockPlacer: block_small_stone_block_entity,
  name: "小石子",
  texture: "textures/items/small_stone",
  maxStackSize: 64,
  allowOffhand: true,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { block: block_small_stone_block_entity }, []);
  },
});

export const item_soul = item(refs.item_soul, {
  creative: decorations,
  name: "灵魂",
  texture: "textures/items/soul",
  maxStackSize: 64,
});

export const item_spiral_shell = item("spiral_shell", {
  creative: decorations,
  name: "螺蛳",
  texture: "textures/items/spiral_shell",
  maxStackSize: 64,
});

export const item_star_debris = item(refs.item_star_debris, {
  creative: decorations,
  fuelTicks: 1600,
  name: "星体碎片",
  texture: "textures/items/star_debris",
  maxStackSize: 64,
});

export const item_straw_rope = item("straw_rope", {
  creative: decorations,
  name: "草绳",
  texture: "textures/items/straw_rope",
  maxStackSize: 64,
});

export const item_stream_stone = item(refs.item_stream_stone, {
  creative: decorations,
  name: "溪流石",
  texture: "textures/items/stream_stone",
  maxStackSize: 64,
});

export const item_sun_stone = item("sun_stone", {
  creative: decorations,
  name: "日光石",
  texture: "textures/items/sun_stone",
  maxStackSize: 64,
});

export const item_unknow_book = item("unknow_book", {
  creative: decorations,
  stackedByData: false,
  use: { animation: "eat", durationTicks: 200, movementModifier: 0.7 },
  glint: true,
  fuelTicks: 200,
  cooldownCategory: "unknow_book",
  name: "未知的书",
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

export const item_uranium = item(refs.item_uranium, {
  creative: decorations,
  name: "铀",
  texture: "textures/items/uranium",
  maxStackSize: 64,
});

export const item_waste = item(refs.item_waste, {
  creative: decorations,
  name: "废料",
  texture: "textures/items/waste",
  maxStackSize: 64,
});

export const item_wine_glass = item(refs.item_wine_glass, {
  creative: decorations,
  name: "酒杯",
  texture: "textures/items/wine_glass",
  maxStackSize: 64,
});

export const item_wither_substance = item(refs.item_wither_substance, {
  creative: decorations,
  name: "凋零物质",
  texture: "textures/items/wither_substance",
  maxStackSize: 64,
});
