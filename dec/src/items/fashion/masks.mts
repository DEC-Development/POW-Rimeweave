import { defineItem } from "@dec-development/rimeweave/item";
import { masks } from "../../creative.mts";

const paperMaskRepair = {
  rates: [
    { items: ["minecraft:wool"], fraction: 0.1 },
    { items: ["minecraft:paper"], fraction: 0.05 },
    { items: ["minecraft:planks"], fraction: 0.1 },
    { items: ["minecraft:stick"], fraction: 0.04 },
  ],
  items: ["minecraft:white_wool", "minecraft:paper", "minecraft:oak_planks", "minecraft:stick"],
} as const;

const maskDefaults = {
  creative: masks,
  maxStackSize: 1,
  durabilityDamageChance: { min: 60, max: 100 },
  enchantable: { slot: "armor_head", value: 30 },
  durability: 256,
  repair: paperMaskRepair,
} as const;

const maskEquipment = {
  slot: "head",
  protection: 1,
  enchantability: 30,
  geometry: "models/armor/head_geometry.clothes.geo.json",
} as const;

export const item_frank_mask = defineItem({
  ...maskDefaults,
  id: "frank_mask",
  displayName: "弗兰克面具",
  texture: "textures/items/frank_mask",
  equipment: {
    ...maskEquipment,
    category: "decoration",
    texture: "textures/models/armor/frank_mask",
  },
  repair: {
    rates: [
      { items: ["minecraft:wool"], fraction: 0.5 },
      { items: ["minecraft:string"], fraction: 0.15 },
      { items: ["minecraft:leather"], fraction: 0.6 },
      { items: ["minecraft:slime_ball"], fraction: 0.6 },
    ],
    items: [
      "minecraft:white_wool",
      "minecraft:string",
      "minecraft:leather",
      "minecraft:slime_ball",
    ],
  },
});

export const item_abyssal_controller_mask = defineItem({
  ...maskDefaults,
  id: "abyssal_controller_mask",
  displayName: "深海牢笼面具",
  texture: "textures/items/abyssal_controller_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/abyssal_controller_mask",
  },
});

export const item_agent_mask = defineItem({
  ...maskDefaults,
  id: "agent_mask",
  displayName: "机器人面具",
  texture: "textures/items/agent_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/agent_mask",
  },
});

export const item_alex_mask = defineItem({
  ...maskDefaults,
  id: "alex_mask",
  displayName: "艾利克斯面具",
  texture: "textures/items/alex_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/alex_mask",
  },
});

export const item_allay_mask = defineItem({
  ...maskDefaults,
  id: "allay_mask",
  displayName: "悦灵面具",
  texture: "textures/items/allay_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/allay_mask",
  },
});

export const item_arctic_fox_mask = defineItem({
  ...maskDefaults,
  id: "arctic_fox_mask",
  displayName: "雪狐面具",
  texture: "textures/items/arctic_fox_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/arctic_fox_mask",
  },
});

export const item_ash_blaze_mask = defineItem({
  ...maskDefaults,
  id: "ash_blaze_mask",
  displayName: "灰烬烈焰人面具",
  texture: "textures/items/ash_blaze_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ash_blaze_mask",
  },
});

export const item_ash_knight_mask = defineItem({
  ...maskDefaults,
  id: "ash_knight_mask",
  displayName: "灰烬骑士面具",
  texture: "textures/items/ash_knight_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ash_knight_mask",
  },
});

export const item_ash_pufferfish_mask = defineItem({
  ...maskDefaults,
  id: "ash_pufferfish_mask",
  displayName: "灰烬河豚面具",
  texture: "textures/items/ash_pufferfish_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ash_pufferfish_mask",
  },
});

export const item_axolotl_blue_mask = defineItem({
  ...maskDefaults,
  id: "axolotl_blue_mask",
  displayName: "蓝色美西螈面具",
  texture: "textures/items/axolotl_blue_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/axolotl_blue_mask",
  },
});

export const item_axolotl_cyan_mask = defineItem({
  ...maskDefaults,
  id: "axolotl_cyan_mask",
  displayName: "青色美西螈面具",
  texture: "textures/items/axolotl_cyan_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/axolotl_cyan_mask",
  },
});

export const item_axolotl_gold_mask = defineItem({
  ...maskDefaults,
  id: "axolotl_gold_mask",
  displayName: "金色美西螈面具",
  texture: "textures/items/axolotl_gold_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/axolotl_gold_mask",
  },
});

export const item_axolotl_lucy_mask = defineItem({
  ...maskDefaults,
  id: "axolotl_lucy_mask",
  displayName: "粉红色美西螈面具",
  texture: "textures/items/axolotl_lucy_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/axolotl_lucy_mask",
  },
});

export const item_axolotl_wild_mask = defineItem({
  ...maskDefaults,
  id: "axolotl_wild_mask",
  displayName: "棕色面具",
  texture: "textures/items/axolotl_wild_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/axolotl_wild_mask",
  },
});

export const item_bat_mask = defineItem({
  ...maskDefaults,
  id: "bat_mask",
  displayName: "蝙蝠面具",
  texture: "textures/items/bat_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/bat_mask",
  },
});

export const item_bee_mask = defineItem({
  ...maskDefaults,
  id: "bee_mask",
  displayName: "蜜蜂面具",
  texture: "textures/items/bee_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/bee_mask",
  },
});

export const item_blaze_mask = defineItem({
  ...maskDefaults,
  id: "blaze_mask",
  displayName: "烈焰人面具",
  texture: "textures/items/blaze_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/blaze_mask",
  },
});

export const item_boomber_mask = defineItem({
  ...maskDefaults,
  id: "boomber_mask",
  displayName: "轰炸者面具",
  texture: "textures/items/boomber_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/boomber_mask",
  },
});

export const item_brown_bear_mask = defineItem({
  ...maskDefaults,
  id: "brown_bear_mask",
  displayName: "棕熊面具",
  texture: "textures/items/brown_bear_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/brown_bear_mask",
  },
});

export const item_brown_mooshroom_mask = defineItem({
  ...maskDefaults,
  id: "brown_mooshroom_mask",
  displayName: "棕色蘑菇牛面具",
  texture: "textures/items/brown_mooshroom_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/brown_mooshroom_mask",
  },
});

export const item_cave_spider_mask = defineItem({
  ...maskDefaults,
  id: "cave_spider_mask",
  displayName: "洞穴蜘蛛面具",
  texture: "textures/items/cave_spider_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/cave_spider_mask",
  },
});

export const item_chicken_mask = defineItem({
  ...maskDefaults,
  id: "chicken_mask",
  displayName: "小鸡面具",
  texture: "textures/items/chicken_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/chicken_mask",
  },
});

export const item_cow_mask = defineItem({
  ...maskDefaults,
  id: "cow_mask",
  displayName: "牛面具",
  texture: "textures/items/cow_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/cow_mask",
  },
});

export const item_creeper_mask = defineItem({
  ...maskDefaults,
  id: "creeper_mask",
  displayName: "苦力怕面具",
  texture: "textures/items/creeper_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/creeper_mask",
  },
});

export const item_crimson_slime_mask = defineItem({
  ...maskDefaults,
  id: "crimson_slime_mask",
  displayName: "猩红史莱姆面具",
  texture: "textures/items/crimson_slime_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/crimson_slime_mask",
  },
});

export const item_dark_snow_man_mask = defineItem({
  ...maskDefaults,
  id: "dark_snow_man_mask",
  displayName: "暗黑雪人面具",
  texture: "textures/items/dark_snow_man_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/dark_snow_man_mask",
  },
});

export const item_dark_werewolf_mask = defineItem({
  ...maskDefaults,
  id: "dark_werewolf_mask",
  displayName: "暗狼人面具",
  texture: "textures/items/dark_werewolf_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/dark_werewolf_mask",
  },
});

export const item_dark_zombie_mask = defineItem({
  ...maskDefaults,
  id: "dark_zombie_mask",
  displayName: "暗黑僵尸面具",
  texture: "textures/items/dark_zombie_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/dark_zombie_mask",
  },
});

export const item_dolphin_mask = defineItem({
  ...maskDefaults,
  id: "dolphin_mask",
  displayName: "海豚面具",
  texture: "textures/items/dolphin_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/dolphin_mask",
  },
});

export const item_drowned_mask = defineItem({
  ...maskDefaults,
  id: "drowned_mask",
  displayName: "溺尸面具",
  texture: "textures/items/drowned_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/drowned_mask",
  },
});

export const item_elf_of_ash_mask = defineItem({
  ...maskDefaults,
  id: "elf_of_ash_mask",
  displayName: "灰烬精灵面具",
  texture: "textures/items/elf_of_ash_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/elf_of_ash_mask",
  },
});

export const item_elf_of_chaos_mask = defineItem({
  ...maskDefaults,
  id: "elf_of_chaos_mask",
  displayName: "混乱精灵面具面具",
  texture: "textures/items/elf_of_chaos_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/elf_of_chaos_mask",
  },
});

export const item_elf_of_deep_mask = defineItem({
  ...maskDefaults,
  id: "elf_of_deep_mask",
  displayName: "深渊精灵面具",
  texture: "textures/items/elf_of_deep_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/elf_of_deep_mask",
  },
});

export const item_elf_of_leaves_mask = defineItem({
  ...maskDefaults,
  id: "elf_of_leaves_mask",
  displayName: "绿叶精灵面具",
  texture: "textures/items/elf_of_leaves_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/elf_of_leaves_mask",
  },
});

export const item_end_stone_golem_mask = defineItem({
  ...maskDefaults,
  id: "end_stone_golem_mask",
  displayName: "末地石傀儡面具",
  texture: "textures/items/end_stone_golem_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/end_stone_golem_mask",
  },
});

export const item_ender_witch_mask = defineItem({
  ...maskDefaults,
  id: "ender_witch_mask",
  displayName: "末影女巫面具",
  texture: "textures/items/ender_witch_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ender_witch_mask",
  },
});

export const item_enderman_mask = defineItem({
  ...maskDefaults,
  id: "enderman_mask",
  displayName: "末影人面具",
  texture: "textures/items/enderman_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/enderman_mask",
  },
});

export const item_entity_soul_mask = defineItem({
  ...maskDefaults,
  id: "entity_soul_mask",
  displayName: "实体灵魂面具",
  texture: "textures/items/entity_soul_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/entity_soul_mask",
  },
});

export const item_everlasting_winter_ghast_mask = defineItem({
  ...maskDefaults,
  id: "everlasting_winter_ghast_mask",
  displayName: "永冬恶魂面具",
  texture: "textures/items/everlasting_winter_ghast_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/everlasting_winter_ghast_mask",
  },
});

export const item_evil_snow_man_mask = defineItem({
  ...maskDefaults,
  id: "evil_snow_man_mask",
  displayName: "邪恶雪人面具",
  texture: "textures/items/evil_snow_man_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/evil_snow_man_mask",
  },
});

export const item_fox_mask = defineItem({
  ...maskDefaults,
  id: "fox_mask",
  displayName: "狐狸面具",
  texture: "textures/items/fox_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/fox_mask",
  },
});

export const item_frozen_spider_mask = defineItem({
  ...maskDefaults,
  id: "frozen_spider_mask",
  displayName: "冰冻蜘蛛面具",
  texture: "textures/items/frozen_spider_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/frozen_spider_mask",
  },
});

export const item_gargoyle_mask = defineItem({
  ...maskDefaults,
  id: "gargoyle_mask",
  displayName: "石像鬼面具",
  texture: "textures/items/gargoyle_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/gargoyle_mask",
  },
});

export const item_ghast_mask = defineItem({
  ...maskDefaults,
  id: "ghast_mask",
  displayName: "恶魂面具",
  texture: "textures/items/ghast_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ghast_mask",
  },
});

export const item_gingerbread_man_mask = defineItem({
  ...maskDefaults,
  id: "gingerbread_man_mask",
  displayName: "姜饼人面具",
  texture: "textures/items/gingerbread_man_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/gingerbread_man_mask",
  },
});

export const item_goblin_mask = defineItem({
  ...maskDefaults,
  id: "goblin_mask",
  displayName: "哥布林面具",
  texture: "textures/items/goblin_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/goblin_mask",
  },
});

export const item_guardian_elder_mask = defineItem({
  ...maskDefaults,
  id: "guardian_elder_mask",
  displayName: "守卫者面具",
  texture: "textures/items/guardian_elder_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/guardian_elder_mask",
  },
});

export const item_guardian_mask = defineItem({
  ...maskDefaults,
  id: "guardian_mask",
  displayName: "远古守卫者面具",
  texture: "textures/items/guardian_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/guardian_mask",
  },
});

export const item_host_of_deep_mask = defineItem({
  ...maskDefaults,
  id: "host_of_deep_mask",
  displayName: "深渊之主面具",
  texture: "textures/items/host_of_deep_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/host_of_deep_mask",
  },
});

export const item_husk_mask = defineItem({
  ...maskDefaults,
  id: "husk_mask",
  displayName: "剥皮者面具",
  texture: "textures/items/husk_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/husk_mask",
  },
});

export const item_ice_blaze_mask = defineItem({
  ...maskDefaults,
  id: "ice_blaze_mask",
  displayName: "寒霜人面具",
  texture: "textures/items/ice_blaze_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ice_blaze_mask",
  },
});

export const item_ice_zombie_mask = defineItem({
  ...maskDefaults,
  id: "ice_zombie_mask",
  displayName: "寒冰僵尸面具",
  texture: "textures/items/ice_zombie_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ice_zombie_mask",
  },
});

export const item_illager_mask = defineItem({
  ...maskDefaults,
  id: "illager_mask",
  displayName: "刌民面具",
  texture: "textures/items/illager_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/illager_mask",
  },
});

export const item_iron_golem_mask = defineItem({
  ...maskDefaults,
  id: "iron_golem_mask",
  displayName: "铁傀儡面具",
  texture: "textures/items/iron_golem_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/iron_golem_mask",
  },
});

export const item_leaves_golem_mask = defineItem({
  ...maskDefaults,
  id: "leaves_golem_mask",
  displayName: "绿叶精华面具",
  texture: "textures/items/leaves_golem_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/leaves_golem_mask",
  },
});

export const item_magma_cube_mask = defineItem({
  ...maskDefaults,
  id: "magma_cube_mask",
  displayName: "岩浆怪面具",
  texture: "textures/items/magma_cube_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/magma_cube_mask",
  },
});

export const item_mooshroom_mask = defineItem({
  ...maskDefaults,
  id: "mooshroom_mask",
  displayName: "蘑菇牛面具",
  texture: "textures/items/mooshroom_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/mooshroom_mask",
  },
});

export const item_mummy_mask = defineItem({
  ...maskDefaults,
  id: "mummy_mask",
  displayName: "木乃伊面具",
  texture: "textures/items/mummy_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/mummy_mask",
  },
});

export const item_mummy_skeleton_mask = defineItem({
  ...maskDefaults,
  id: "mummy_skeleton_mask",
  displayName: "干尸面具",
  texture: "textures/items/mummy_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/mummy_skeleton_mask",
  },
});

export const item_mushroom_mask = defineItem({
  ...maskDefaults,
  id: "mushroom_mask",
  displayName: "蘑菇面具",
  texture: "textures/items/mushroom_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/mushroom_mask",
  },
});

export const item_mystical_skeleton_mask = defineItem({
  ...maskDefaults,
  id: "mystical_skeleton_mask",
  displayName: "神秘骷髅面具",
  texture: "textures/items/mystical_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/mystical_skeleton_mask",
  },
});

export const item_nether_creeper_mask = defineItem({
  ...maskDefaults,
  id: "nether_creeper_mask",
  displayName: "地狱苦力怕面具",
  texture: "textures/items/nether_creeper_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/nether_creeper_mask",
  },
});

export const item_nether_golem_mask = defineItem({
  ...maskDefaults,
  id: "nether_golem_mask",
  displayName: "地狱傀儡面具",
  texture: "textures/items/nether_golem_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/nether_golem_mask",
  },
});

export const item_nether_phantom_mask = defineItem({
  ...maskDefaults,
  id: "nether_phantom_mask",
  displayName: "地狱幻翼面具",
  texture: "textures/items/nether_phantom_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/nether_phantom_mask",
  },
});

export const item_nether_skeleton_mask = defineItem({
  ...maskDefaults,
  id: "nether_skeleton_mask",
  displayName: "地狱骷髅面具",
  texture: "textures/items/nether_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/nether_skeleton_mask",
  },
});

export const item_nether_skeleton_wizard_mask = defineItem({
  ...maskDefaults,
  id: "nether_skeleton_wizard_mask",
  displayName: "地狱骷髅法师面具",
  texture: "textures/items/nether_skeleton_wizard_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/nether_skeleton_wizard_mask",
  },
});

export const item_obsidian_golem_mask = defineItem({
  ...maskDefaults,
  id: "obsidian_golem_mask",
  displayName: "黑曜石傀儡面具",
  texture: "textures/items/obsidian_golem_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/obsidian_golem_mask",
  },
});

export const item_old_monster_mask = defineItem({
  ...maskDefaults,
  id: "old_monster_mask",
  displayName: "老怪物面具",
  texture: "textures/items/old_monster_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/old_monster_mask",
  },
});

export const item_phantom_mask = defineItem({
  ...maskDefaults,
  id: "phantom_mask",
  displayName: "幻翼面具面具",
  texture: "textures/items/phantom_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/phantom_mask",
  },
});

export const item_pig_mask = defineItem({
  ...maskDefaults,
  id: "pig_mask",
  displayName: "猪面具",
  texture: "textures/items/pig_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/pig_mask",
  },
});

export const item_pigzombie_mask = defineItem({
  ...maskDefaults,
  id: "pigzombie_mask",
  displayName: "僵尸猪人面具",
  texture: "textures/items/pigzombie_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/pigzombie_mask",
  },
});

export const item_player_ghost_mask = defineItem({
  ...maskDefaults,
  id: "player_ghost_mask",
  displayName: "鬼魂面具",
  texture: "textures/items/player_ghost_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/player_ghost_mask",
  },
});

export const item_polar_wolf_mask = defineItem({
  ...maskDefaults,
  id: "polar_wolf_mask",
  displayName: "北极狼面具",
  texture: "textures/items/polar_wolf_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/polar_wolf_mask",
  },
});

export const item_polarbear_mask = defineItem({
  ...maskDefaults,
  id: "polarbear_mask",
  displayName: "北极熊面具",
  texture: "textures/items/polarbear_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/polarbear_mask",
  },
});

export const item_predators_mask = defineItem({
  ...maskDefaults,
  id: "predators_mask",
  displayName: "扑食者面具",
  texture: "textures/items/predators_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/predators_mask",
  },
});

export const item_prehistoric_monster_mask = defineItem({
  ...maskDefaults,
  id: "prehistoric_monster_mask",
  displayName: "远古怪物面具",
  texture: "textures/items/prehistoric_monster_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/prehistoric_monster_mask",
  },
});

export const item_pufferfish_mask = defineItem({
  ...maskDefaults,
  id: "pufferfish_mask",
  displayName: "河豚面具",
  texture: "textures/items/pufferfish_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/pufferfish_mask",
  },
});

export const item_radiate_creeper_mask = defineItem({
  ...maskDefaults,
  id: "radiate_creeper_mask",
  displayName: "辐射苦力怕面具",
  texture: "textures/items/radiate_creeper_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/radiate_creeper_mask",
  },
});

export const item_radiate_enderman_mask = defineItem({
  ...maskDefaults,
  id: "radiate_enderman_mask",
  displayName: "辐射末影人面具",
  texture: "textures/items/radiate_enderman_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/radiate_enderman_mask",
  },
});

export const item_rumorer_mask = defineItem({
  ...maskDefaults,
  id: "rumorer_mask",
  displayName: "灵异面具",
  texture: "textures/items/rumorer_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/rumorer_mask",
  },
});

export const item_sea_turtle_mask = defineItem({
  ...maskDefaults,
  id: "sea_turtle_mask",
  displayName: "海龟面具",
  texture: "textures/items/sea_turtle_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/sea_turtle_mask",
  },
});

export const item_shadow_creeper_mask = defineItem({
  ...maskDefaults,
  id: "shadow_creeper_mask",
  displayName: "暗影苦力怕面具",
  texture: "textures/items/shadow_creeper_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/shadow_creeper_mask",
  },
});

export const item_shadow_of_sea_mask = defineItem({
  ...maskDefaults,
  id: "shadow_of_sea_mask",
  displayName: "幻翼海妖面具",
  texture: "textures/items/shadow_of_sea_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/shadow_of_sea_mask",
  },
});

export const item_shadow_skeleton_mask = defineItem({
  ...maskDefaults,
  id: "shadow_skeleton_mask",
  displayName: "幻翼骷髅面具",
  texture: "textures/items/shadow_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/shadow_skeleton_mask",
  },
});

export const item_shadow_zombie_mask = defineItem({
  ...maskDefaults,
  id: "shadow_zombie_mask",
  displayName: "幻翼僵尸面具",
  texture: "textures/items/shadow_zombie_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/shadow_zombie_mask",
  },
});

export const item_shulker_mask = defineItem({
  ...maskDefaults,
  id: "shulker_mask",
  displayName: "潜影贝面具",
  texture: "textures/items/shulker_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/shulker_mask",
  },
});

export const item_skeleton_assassin_mask = defineItem({
  ...maskDefaults,
  id: "skeleton_assassin_mask",
  displayName: "骷髅刺客面具",
  texture: "textures/items/skeleton_assassin_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/skeleton_assassin_mask",
  },
});

export const item_skeleton_knight_mask = defineItem({
  ...maskDefaults,
  id: "skeleton_knight_mask",
  displayName: "骷髅骑士面具",
  texture: "textures/items/skeleton_knight_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/skeleton_knight_mask",
  },
});

export const item_skeleton_mask = defineItem({
  ...maskDefaults,
  id: "skeleton_mask",
  displayName: "骷髅面具",
  texture: "textures/items/skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/skeleton_mask",
  },
});

export const item_slime_mask = defineItem({
  ...maskDefaults,
  id: "slime_mask",
  displayName: "史莱姆面具",
  texture: "textures/items/slime_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/slime_mask",
  },
});

export const item_soul_blaze_mask = defineItem({
  ...maskDefaults,
  id: "soul_blaze_mask",
  displayName: "灵魂烈焰人面具",
  texture: "textures/items/soul_blaze_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/soul_blaze_mask",
  },
});

export const item_soul_skeleton_mask = defineItem({
  ...maskDefaults,
  id: "soul_skeleton_mask",
  displayName: "灵魂骷髅面具",
  texture: "textures/items/soul_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/soul_skeleton_mask",
  },
});

export const item_soul_zombie_mask = defineItem({
  ...maskDefaults,
  id: "soul_zombie_mask",
  displayName: "灵魂僵尸面具",
  texture: "textures/items/soul_zombie_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/soul_zombie_mask",
  },
});

export const item_spider_mask = defineItem({
  ...maskDefaults,
  id: "spider_mask",
  displayName: "蜘蛛面具",
  texture: "textures/items/spider_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/spider_mask",
  },
});

export const item_squid_mask = defineItem({
  ...maskDefaults,
  id: "squid_mask",
  displayName: "鱿鱼面具",
  texture: "textures/items/squid_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/squid_mask",
  },
});

export const item_steve_mask = defineItem({
  ...maskDefaults,
  id: "steve_mask",
  displayName: "史蒂夫面具",
  texture: "textures/items/steve_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/steve_mask",
  },
});

export const item_stray_mask = defineItem({
  ...maskDefaults,
  id: "stray_mask",
  displayName: "流浪者面具",
  texture: "textures/items/stray_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/stray_mask",
  },
});

export const item_strider_mask = defineItem({
  ...maskDefaults,
  id: "strider_mask",
  displayName: "炽足兽面具",
  texture: "textures/items/strider_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/strider_mask",
  },
});

export const item_swamp_drowned_mask = defineItem({
  ...maskDefaults,
  id: "swamp_drowned_mask",
  displayName: "淤骸面具",
  texture: "textures/items/swamp_drowned_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/swamp_drowned_mask",
  },
});

export const item_swamp_golem_mask = defineItem({
  ...maskDefaults,
  id: "swamp_golem_mask",
  displayName: "沼泽巨怪面具",
  texture: "textures/items/swamp_golem_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/swamp_golem_mask",
  },
});

export const item_tnt_creeper_mask = defineItem({
  ...maskDefaults,
  id: "tnt_creeper_mask",
  displayName: "TNT苦力怕面具",
  texture: "textures/items/tnt_creeper_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/tnt_creeper_mask",
  },
});

export const item_vengeful_ghost_mask = defineItem({
  ...maskDefaults,
  id: "vengeful_ghost_mask",
  displayName: "怨魂面具",
  texture: "textures/items/vengeful_ghost_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/vengeful_ghost_mask",
  },
});

export const item_vex_mask = defineItem({
  ...maskDefaults,
  id: "vex_mask",
  displayName: "恼鬼面具",
  texture: "textures/items/vex_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/vex_mask",
  },
});

export const item_villager_mask = defineItem({
  ...maskDefaults,
  id: "villager_mask",
  displayName: "村民面具",
  texture: "textures/items/villager_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/villager_mask",
  },
});

export const item_wandering_trader_mask = defineItem({
  ...maskDefaults,
  id: "wandering_trader_mask",
  displayName: "流浪商人面具",
  texture: "textures/items/wandering_trader_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/wandering_trader_mask",
  },
});

export const item_warped_skeleton_mask = defineItem({
  ...maskDefaults,
  id: "warped_skeleton_mask",
  displayName: "扭曲骷髅面具",
  texture: "textures/items/warped_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/warped_skeleton_mask",
  },
});

export const item_werewolf_mask = defineItem({
  ...maskDefaults,
  id: "werewolf_mask",
  displayName: "狼人面具",
  texture: "textures/items/werewolf_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/werewolf_mask",
  },
});

export const item_witch_mask = defineItem({
  ...maskDefaults,
  id: "witch_mask",
  displayName: "女巫面具",
  texture: "textures/items/witch_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/witch_mask",
  },
});

export const item_wither_invulnerable_mask = defineItem({
  ...maskDefaults,
  id: "wither_invulnerable_mask",
  displayName: "坚固凋灵面具面具",
  texture: "textures/items/wither_invulnerable_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/wither_invulnerable_mask",
  },
});

export const item_wither_mask = defineItem({
  ...maskDefaults,
  id: "wither_mask",
  displayName: "凋零面具",
  texture: "textures/items/wither_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/wither_mask",
  },
});

export const item_wither_skeleton_mask = defineItem({
  ...maskDefaults,
  id: "wither_skeleton_mask",
  displayName: "凋灵骷髅面具",
  texture: "textures/items/wither_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/wither_skeleton_mask",
  },
});

export const item_wolf_mask = defineItem({
  ...maskDefaults,
  id: "wolf_mask",
  displayName: "狼面具",
  texture: "textures/items/wolf_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/wolf_mask",
  },
});

export const item_zombie_mask = defineItem({
  ...maskDefaults,
  id: "zombie_mask",
  displayName: "僵尸面具",
  texture: "textures/items/zombie_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/zombie_mask",
  },
});

export const item_zombie_summoner_mask = defineItem({
  ...maskDefaults,
  id: "zombie_summoner_mask",
  displayName: "僵尸召唤师面具",
  texture: "textures/items/zombie_summoner_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/zombie_summoner_mask",
  },
});

export const item_zombie_villager_mask = defineItem({
  ...maskDefaults,
  id: "zombie_villager_mask",
  displayName: "僵尸村民面具",
  texture: "textures/items/zombie_villager_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/zombie_villager_mask",
  },
});

export const item_zombie_warrior_mask = defineItem({
  ...maskDefaults,
  id: "zombie_warrior_mask",
  displayName: "僵尸战士面具",
  texture: "textures/items/zombie_warrior_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/zombie_warrior_mask",
  },
});
