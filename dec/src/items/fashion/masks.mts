import { item } from "@dec-development/rimeweave/item";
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

export const item_frank_mask = item("frank_mask", {
  ...maskDefaults,
  name: "弗兰克面具",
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

export const item_abyssal_controller_mask = item("abyssal_controller_mask", {
  ...maskDefaults,
  name: "深海牢笼面具",
  texture: "textures/items/abyssal_controller_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/abyssal_controller_mask",
  },
});

export const item_agent_mask = item("agent_mask", {
  ...maskDefaults,
  name: "机器人面具",
  texture: "textures/items/agent_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/agent_mask",
  },
});

export const item_alex_mask = item("alex_mask", {
  ...maskDefaults,
  name: "艾利克斯面具",
  texture: "textures/items/alex_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/alex_mask",
  },
});

export const item_allay_mask = item("allay_mask", {
  ...maskDefaults,
  name: "悦灵面具",
  texture: "textures/items/allay_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/allay_mask",
  },
});

export const item_arctic_fox_mask = item("arctic_fox_mask", {
  ...maskDefaults,
  name: "雪狐面具",
  texture: "textures/items/arctic_fox_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/arctic_fox_mask",
  },
});

export const item_ash_blaze_mask = item("ash_blaze_mask", {
  ...maskDefaults,
  name: "灰烬烈焰人面具",
  texture: "textures/items/ash_blaze_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ash_blaze_mask",
  },
});

export const item_ash_knight_mask = item("ash_knight_mask", {
  ...maskDefaults,
  name: "灰烬骑士面具",
  texture: "textures/items/ash_knight_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ash_knight_mask",
  },
});

export const item_ash_pufferfish_mask = item("ash_pufferfish_mask", {
  ...maskDefaults,
  name: "灰烬河豚面具",
  texture: "textures/items/ash_pufferfish_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ash_pufferfish_mask",
  },
});

export const item_axolotl_blue_mask = item("axolotl_blue_mask", {
  ...maskDefaults,
  name: "蓝色美西螈面具",
  texture: "textures/items/axolotl_blue_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/axolotl_blue_mask",
  },
});

export const item_axolotl_cyan_mask = item("axolotl_cyan_mask", {
  ...maskDefaults,
  name: "青色美西螈面具",
  texture: "textures/items/axolotl_cyan_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/axolotl_cyan_mask",
  },
});

export const item_axolotl_gold_mask = item("axolotl_gold_mask", {
  ...maskDefaults,
  name: "金色美西螈面具",
  texture: "textures/items/axolotl_gold_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/axolotl_gold_mask",
  },
});

export const item_axolotl_lucy_mask = item("axolotl_lucy_mask", {
  ...maskDefaults,
  name: "粉红色美西螈面具",
  texture: "textures/items/axolotl_lucy_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/axolotl_lucy_mask",
  },
});

export const item_axolotl_wild_mask = item("axolotl_wild_mask", {
  ...maskDefaults,
  name: "棕色面具",
  texture: "textures/items/axolotl_wild_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/axolotl_wild_mask",
  },
});

export const item_bat_mask = item("bat_mask", {
  ...maskDefaults,
  name: "蝙蝠面具",
  texture: "textures/items/bat_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/bat_mask",
  },
});

export const item_bee_mask = item("bee_mask", {
  ...maskDefaults,
  name: "蜜蜂面具",
  texture: "textures/items/bee_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/bee_mask",
  },
});

export const item_blaze_mask = item("blaze_mask", {
  ...maskDefaults,
  name: "烈焰人面具",
  texture: "textures/items/blaze_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/blaze_mask",
  },
});

export const item_boomber_mask = item("boomber_mask", {
  ...maskDefaults,
  name: "轰炸者面具",
  texture: "textures/items/boomber_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/boomber_mask",
  },
});

export const item_brown_bear_mask = item("brown_bear_mask", {
  ...maskDefaults,
  name: "棕熊面具",
  texture: "textures/items/brown_bear_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/brown_bear_mask",
  },
});

export const item_brown_mooshroom_mask = item("brown_mooshroom_mask", {
  ...maskDefaults,
  name: "棕色蘑菇牛面具",
  texture: "textures/items/brown_mooshroom_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/brown_mooshroom_mask",
  },
});

export const item_cave_spider_mask = item("cave_spider_mask", {
  ...maskDefaults,
  name: "洞穴蜘蛛面具",
  texture: "textures/items/cave_spider_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/cave_spider_mask",
  },
});

export const item_chicken_mask = item("chicken_mask", {
  ...maskDefaults,
  name: "小鸡面具",
  texture: "textures/items/chicken_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/chicken_mask",
  },
});

export const item_cow_mask = item("cow_mask", {
  ...maskDefaults,
  name: "牛面具",
  texture: "textures/items/cow_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/cow_mask",
  },
});

export const item_creeper_mask = item("creeper_mask", {
  ...maskDefaults,
  name: "苦力怕面具",
  texture: "textures/items/creeper_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/creeper_mask",
  },
});

export const item_crimson_slime_mask = item("crimson_slime_mask", {
  ...maskDefaults,
  name: "猩红史莱姆面具",
  texture: "textures/items/crimson_slime_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/crimson_slime_mask",
  },
});

export const item_dark_snow_man_mask = item("dark_snow_man_mask", {
  ...maskDefaults,
  name: "暗黑雪人面具",
  texture: "textures/items/dark_snow_man_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/dark_snow_man_mask",
  },
});

export const item_dark_werewolf_mask = item("dark_werewolf_mask", {
  ...maskDefaults,
  name: "暗狼人面具",
  texture: "textures/items/dark_werewolf_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/dark_werewolf_mask",
  },
});

export const item_dark_zombie_mask = item("dark_zombie_mask", {
  ...maskDefaults,
  name: "暗黑僵尸面具",
  texture: "textures/items/dark_zombie_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/dark_zombie_mask",
  },
});

export const item_dolphin_mask = item("dolphin_mask", {
  ...maskDefaults,
  name: "海豚面具",
  texture: "textures/items/dolphin_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/dolphin_mask",
  },
});

export const item_drowned_mask = item("drowned_mask", {
  ...maskDefaults,
  name: "溺尸面具",
  texture: "textures/items/drowned_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/drowned_mask",
  },
});

export const item_elf_of_ash_mask = item("elf_of_ash_mask", {
  ...maskDefaults,
  name: "灰烬精灵面具",
  texture: "textures/items/elf_of_ash_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/elf_of_ash_mask",
  },
});

export const item_elf_of_chaos_mask = item("elf_of_chaos_mask", {
  ...maskDefaults,
  name: "混乱精灵面具面具",
  texture: "textures/items/elf_of_chaos_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/elf_of_chaos_mask",
  },
});

export const item_elf_of_deep_mask = item("elf_of_deep_mask", {
  ...maskDefaults,
  name: "深渊精灵面具",
  texture: "textures/items/elf_of_deep_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/elf_of_deep_mask",
  },
});

export const item_elf_of_leaves_mask = item("elf_of_leaves_mask", {
  ...maskDefaults,
  name: "绿叶精灵面具",
  texture: "textures/items/elf_of_leaves_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/elf_of_leaves_mask",
  },
});

export const item_end_stone_golem_mask = item("end_stone_golem_mask", {
  ...maskDefaults,
  name: "末地石傀儡面具",
  texture: "textures/items/end_stone_golem_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/end_stone_golem_mask",
  },
});

export const item_ender_witch_mask = item("ender_witch_mask", {
  ...maskDefaults,
  name: "末影女巫面具",
  texture: "textures/items/ender_witch_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ender_witch_mask",
  },
});

export const item_enderman_mask = item("enderman_mask", {
  ...maskDefaults,
  name: "末影人面具",
  texture: "textures/items/enderman_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/enderman_mask",
  },
});

export const item_entity_soul_mask = item("entity_soul_mask", {
  ...maskDefaults,
  name: "实体灵魂面具",
  texture: "textures/items/entity_soul_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/entity_soul_mask",
  },
});

export const item_everlasting_winter_ghast_mask = item("everlasting_winter_ghast_mask", {
  ...maskDefaults,
  name: "永冬恶魂面具",
  texture: "textures/items/everlasting_winter_ghast_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/everlasting_winter_ghast_mask",
  },
});

export const item_evil_snow_man_mask = item("evil_snow_man_mask", {
  ...maskDefaults,
  name: "邪恶雪人面具",
  texture: "textures/items/evil_snow_man_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/evil_snow_man_mask",
  },
});

export const item_fox_mask = item("fox_mask", {
  ...maskDefaults,
  name: "狐狸面具",
  texture: "textures/items/fox_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/fox_mask",
  },
});

export const item_frozen_spider_mask = item("frozen_spider_mask", {
  ...maskDefaults,
  name: "冰冻蜘蛛面具",
  texture: "textures/items/frozen_spider_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/frozen_spider_mask",
  },
});

export const item_gargoyle_mask = item("gargoyle_mask", {
  ...maskDefaults,
  name: "石像鬼面具",
  texture: "textures/items/gargoyle_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/gargoyle_mask",
  },
});

export const item_ghast_mask = item("ghast_mask", {
  ...maskDefaults,
  name: "恶魂面具",
  texture: "textures/items/ghast_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ghast_mask",
  },
});

export const item_gingerbread_man_mask = item("gingerbread_man_mask", {
  ...maskDefaults,
  name: "姜饼人面具",
  texture: "textures/items/gingerbread_man_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/gingerbread_man_mask",
  },
});

export const item_goblin_mask = item("goblin_mask", {
  ...maskDefaults,
  name: "哥布林面具",
  texture: "textures/items/goblin_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/goblin_mask",
  },
});

export const item_guardian_elder_mask = item("guardian_elder_mask", {
  ...maskDefaults,
  name: "守卫者面具",
  texture: "textures/items/guardian_elder_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/guardian_elder_mask",
  },
});

export const item_guardian_mask = item("guardian_mask", {
  ...maskDefaults,
  name: "远古守卫者面具",
  texture: "textures/items/guardian_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/guardian_mask",
  },
});

export const item_host_of_deep_mask = item("host_of_deep_mask", {
  ...maskDefaults,
  name: "深渊之主面具",
  texture: "textures/items/host_of_deep_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/host_of_deep_mask",
  },
});

export const item_husk_mask = item("husk_mask", {
  ...maskDefaults,
  name: "剥皮者面具",
  texture: "textures/items/husk_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/husk_mask",
  },
});

export const item_ice_blaze_mask = item("ice_blaze_mask", {
  ...maskDefaults,
  name: "寒霜人面具",
  texture: "textures/items/ice_blaze_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ice_blaze_mask",
  },
});

export const item_ice_zombie_mask = item("ice_zombie_mask", {
  ...maskDefaults,
  name: "寒冰僵尸面具",
  texture: "textures/items/ice_zombie_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/ice_zombie_mask",
  },
});

export const item_illager_mask = item("illager_mask", {
  ...maskDefaults,
  name: "刌民面具",
  texture: "textures/items/illager_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/illager_mask",
  },
});

export const item_iron_golem_mask = item("iron_golem_mask", {
  ...maskDefaults,
  name: "铁傀儡面具",
  texture: "textures/items/iron_golem_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/iron_golem_mask",
  },
});

export const item_leaves_golem_mask = item("leaves_golem_mask", {
  ...maskDefaults,
  name: "绿叶精华面具",
  texture: "textures/items/leaves_golem_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/leaves_golem_mask",
  },
});

export const item_magma_cube_mask = item("magma_cube_mask", {
  ...maskDefaults,
  name: "岩浆怪面具",
  texture: "textures/items/magma_cube_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/magma_cube_mask",
  },
});

export const item_mooshroom_mask = item("mooshroom_mask", {
  ...maskDefaults,
  name: "蘑菇牛面具",
  texture: "textures/items/mooshroom_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/mooshroom_mask",
  },
});

export const item_mummy_mask = item("mummy_mask", {
  ...maskDefaults,
  name: "木乃伊面具",
  texture: "textures/items/mummy_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/mummy_mask",
  },
});

export const item_mummy_skeleton_mask = item("mummy_skeleton_mask", {
  ...maskDefaults,
  name: "干尸面具",
  texture: "textures/items/mummy_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/mummy_skeleton_mask",
  },
});

export const item_mushroom_mask = item("mushroom_mask", {
  ...maskDefaults,
  name: "蘑菇面具",
  texture: "textures/items/mushroom_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/mushroom_mask",
  },
});

export const item_mystical_skeleton_mask = item("mystical_skeleton_mask", {
  ...maskDefaults,
  name: "神秘骷髅面具",
  texture: "textures/items/mystical_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/mystical_skeleton_mask",
  },
});

export const item_nether_creeper_mask = item("nether_creeper_mask", {
  ...maskDefaults,
  name: "地狱苦力怕面具",
  texture: "textures/items/nether_creeper_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/nether_creeper_mask",
  },
});

export const item_nether_golem_mask = item("nether_golem_mask", {
  ...maskDefaults,
  name: "地狱傀儡面具",
  texture: "textures/items/nether_golem_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/nether_golem_mask",
  },
});

export const item_nether_phantom_mask = item("nether_phantom_mask", {
  ...maskDefaults,
  name: "地狱幻翼面具",
  texture: "textures/items/nether_phantom_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/nether_phantom_mask",
  },
});

export const item_nether_skeleton_mask = item("nether_skeleton_mask", {
  ...maskDefaults,
  name: "地狱骷髅面具",
  texture: "textures/items/nether_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/nether_skeleton_mask",
  },
});

export const item_nether_skeleton_wizard_mask = item("nether_skeleton_wizard_mask", {
  ...maskDefaults,
  name: "地狱骷髅法师面具",
  texture: "textures/items/nether_skeleton_wizard_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/nether_skeleton_wizard_mask",
  },
});

export const item_obsidian_golem_mask = item("obsidian_golem_mask", {
  ...maskDefaults,
  name: "黑曜石傀儡面具",
  texture: "textures/items/obsidian_golem_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/obsidian_golem_mask",
  },
});

export const item_old_monster_mask = item("old_monster_mask", {
  ...maskDefaults,
  name: "老怪物面具",
  texture: "textures/items/old_monster_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/old_monster_mask",
  },
});

export const item_phantom_mask = item("phantom_mask", {
  ...maskDefaults,
  name: "幻翼面具面具",
  texture: "textures/items/phantom_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/phantom_mask",
  },
});

export const item_pig_mask = item("pig_mask", {
  ...maskDefaults,
  name: "猪面具",
  texture: "textures/items/pig_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/pig_mask",
  },
});

export const item_pigzombie_mask = item("pigzombie_mask", {
  ...maskDefaults,
  name: "僵尸猪人面具",
  texture: "textures/items/pigzombie_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/pigzombie_mask",
  },
});

export const item_player_ghost_mask = item("player_ghost_mask", {
  ...maskDefaults,
  name: "鬼魂面具",
  texture: "textures/items/player_ghost_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/player_ghost_mask",
  },
});

export const item_polar_wolf_mask = item("polar_wolf_mask", {
  ...maskDefaults,
  name: "北极狼面具",
  texture: "textures/items/polar_wolf_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/polar_wolf_mask",
  },
});

export const item_polarbear_mask = item("polarbear_mask", {
  ...maskDefaults,
  name: "北极熊面具",
  texture: "textures/items/polarbear_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/polarbear_mask",
  },
});

export const item_predators_mask = item("predators_mask", {
  ...maskDefaults,
  name: "扑食者面具",
  texture: "textures/items/predators_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/predators_mask",
  },
});

export const item_prehistoric_monster_mask = item("prehistoric_monster_mask", {
  ...maskDefaults,
  name: "远古怪物面具",
  texture: "textures/items/prehistoric_monster_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/prehistoric_monster_mask",
  },
});

export const item_pufferfish_mask = item("pufferfish_mask", {
  ...maskDefaults,
  name: "河豚面具",
  texture: "textures/items/pufferfish_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/pufferfish_mask",
  },
});

export const item_radiate_creeper_mask = item("radiate_creeper_mask", {
  ...maskDefaults,
  name: "辐射苦力怕面具",
  texture: "textures/items/radiate_creeper_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/radiate_creeper_mask",
  },
});

export const item_radiate_enderman_mask = item("radiate_enderman_mask", {
  ...maskDefaults,
  name: "辐射末影人面具",
  texture: "textures/items/radiate_enderman_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/radiate_enderman_mask",
  },
});

export const item_rumorer_mask = item("rumorer_mask", {
  ...maskDefaults,
  name: "灵异面具",
  texture: "textures/items/rumorer_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/rumorer_mask",
  },
});

export const item_sea_turtle_mask = item("sea_turtle_mask", {
  ...maskDefaults,
  name: "海龟面具",
  texture: "textures/items/sea_turtle_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/sea_turtle_mask",
  },
});

export const item_shadow_creeper_mask = item("shadow_creeper_mask", {
  ...maskDefaults,
  name: "暗影苦力怕面具",
  texture: "textures/items/shadow_creeper_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/shadow_creeper_mask",
  },
});

export const item_shadow_of_sea_mask = item("shadow_of_sea_mask", {
  ...maskDefaults,
  name: "幻翼海妖面具",
  texture: "textures/items/shadow_of_sea_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/shadow_of_sea_mask",
  },
});

export const item_shadow_skeleton_mask = item("shadow_skeleton_mask", {
  ...maskDefaults,
  name: "幻翼骷髅面具",
  texture: "textures/items/shadow_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/shadow_skeleton_mask",
  },
});

export const item_shadow_zombie_mask = item("shadow_zombie_mask", {
  ...maskDefaults,
  name: "幻翼僵尸面具",
  texture: "textures/items/shadow_zombie_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/shadow_zombie_mask",
  },
});

export const item_shulker_mask = item("shulker_mask", {
  ...maskDefaults,
  name: "潜影贝面具",
  texture: "textures/items/shulker_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/shulker_mask",
  },
});

export const item_skeleton_assassin_mask = item("skeleton_assassin_mask", {
  ...maskDefaults,
  name: "骷髅刺客面具",
  texture: "textures/items/skeleton_assassin_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/skeleton_assassin_mask",
  },
});

export const item_skeleton_knight_mask = item("skeleton_knight_mask", {
  ...maskDefaults,
  name: "骷髅骑士面具",
  texture: "textures/items/skeleton_knight_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/skeleton_knight_mask",
  },
});

export const item_skeleton_mask = item("skeleton_mask", {
  ...maskDefaults,
  name: "骷髅面具",
  texture: "textures/items/skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/skeleton_mask",
  },
});

export const item_slime_mask = item("slime_mask", {
  ...maskDefaults,
  name: "史莱姆面具",
  texture: "textures/items/slime_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/slime_mask",
  },
});

export const item_soul_blaze_mask = item("soul_blaze_mask", {
  ...maskDefaults,
  name: "灵魂烈焰人面具",
  texture: "textures/items/soul_blaze_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/soul_blaze_mask",
  },
});

export const item_soul_skeleton_mask = item("soul_skeleton_mask", {
  ...maskDefaults,
  name: "灵魂骷髅面具",
  texture: "textures/items/soul_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/soul_skeleton_mask",
  },
});

export const item_soul_zombie_mask = item("soul_zombie_mask", {
  ...maskDefaults,
  name: "灵魂僵尸面具",
  texture: "textures/items/soul_zombie_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/soul_zombie_mask",
  },
});

export const item_spider_mask = item("spider_mask", {
  ...maskDefaults,
  name: "蜘蛛面具",
  texture: "textures/items/spider_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/spider_mask",
  },
});

export const item_squid_mask = item("squid_mask", {
  ...maskDefaults,
  name: "鱿鱼面具",
  texture: "textures/items/squid_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/squid_mask",
  },
});

export const item_steve_mask = item("steve_mask", {
  ...maskDefaults,
  name: "史蒂夫面具",
  texture: "textures/items/steve_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/steve_mask",
  },
});

export const item_stray_mask = item("stray_mask", {
  ...maskDefaults,
  name: "流浪者面具",
  texture: "textures/items/stray_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/stray_mask",
  },
});

export const item_strider_mask = item("strider_mask", {
  ...maskDefaults,
  name: "炽足兽面具",
  texture: "textures/items/strider_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/strider_mask",
  },
});

export const item_swamp_drowned_mask = item("swamp_drowned_mask", {
  ...maskDefaults,
  name: "淤骸面具",
  texture: "textures/items/swamp_drowned_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/swamp_drowned_mask",
  },
});

export const item_swamp_golem_mask = item("swamp_golem_mask", {
  ...maskDefaults,
  name: "沼泽巨怪面具",
  texture: "textures/items/swamp_golem_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/swamp_golem_mask",
  },
});

export const item_tnt_creeper_mask = item("tnt_creeper_mask", {
  ...maskDefaults,
  name: "TNT苦力怕面具",
  texture: "textures/items/tnt_creeper_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/tnt_creeper_mask",
  },
});

export const item_vengeful_ghost_mask = item("vengeful_ghost_mask", {
  ...maskDefaults,
  name: "怨魂面具",
  texture: "textures/items/vengeful_ghost_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/vengeful_ghost_mask",
  },
});

export const item_vex_mask = item("vex_mask", {
  ...maskDefaults,
  name: "恼鬼面具",
  texture: "textures/items/vex_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/vex_mask",
  },
});

export const item_villager_mask = item("villager_mask", {
  ...maskDefaults,
  name: "村民面具",
  texture: "textures/items/villager_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/villager_mask",
  },
});

export const item_wandering_trader_mask = item("wandering_trader_mask", {
  ...maskDefaults,
  name: "流浪商人面具",
  texture: "textures/items/wandering_trader_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/wandering_trader_mask",
  },
});

export const item_warped_skeleton_mask = item("warped_skeleton_mask", {
  ...maskDefaults,
  name: "扭曲骷髅面具",
  texture: "textures/items/warped_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/warped_skeleton_mask",
  },
});

export const item_werewolf_mask = item("werewolf_mask", {
  ...maskDefaults,
  name: "狼人面具",
  texture: "textures/items/werewolf_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/werewolf_mask",
  },
});

export const item_witch_mask = item("witch_mask", {
  ...maskDefaults,
  name: "女巫面具",
  texture: "textures/items/witch_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/witch_mask",
  },
});

export const item_wither_invulnerable_mask = item("wither_invulnerable_mask", {
  ...maskDefaults,
  name: "坚固凋灵面具面具",
  texture: "textures/items/wither_invulnerable_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/wither_invulnerable_mask",
  },
});

export const item_wither_mask = item("wither_mask", {
  ...maskDefaults,
  name: "凋零面具",
  texture: "textures/items/wither_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/wither_mask",
  },
});

export const item_wither_skeleton_mask = item("wither_skeleton_mask", {
  ...maskDefaults,
  name: "凋灵骷髅面具",
  texture: "textures/items/wither_skeleton_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/wither_skeleton_mask",
  },
});

export const item_wolf_mask = item("wolf_mask", {
  ...maskDefaults,
  name: "狼面具",
  texture: "textures/items/wolf_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/wolf_mask",
  },
});

export const item_zombie_mask = item("zombie_mask", {
  ...maskDefaults,
  name: "僵尸面具",
  texture: "textures/items/zombie_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/zombie_mask",
  },
});

export const item_zombie_summoner_mask = item("zombie_summoner_mask", {
  ...maskDefaults,
  name: "僵尸召唤师面具",
  texture: "textures/items/zombie_summoner_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/zombie_summoner_mask",
  },
});

export const item_zombie_villager_mask = item("zombie_villager_mask", {
  ...maskDefaults,
  name: "僵尸村民面具",
  texture: "textures/items/zombie_villager_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/zombie_villager_mask",
  },
});

export const item_zombie_warrior_mask = item("zombie_warrior_mask", {
  ...maskDefaults,
  name: "僵尸战士面具",
  texture: "textures/items/zombie_warrior_mask",
  equipment: {
    ...maskEquipment,
    texture: "textures/models/armor/zombie_warrior_mask",
  },
});
