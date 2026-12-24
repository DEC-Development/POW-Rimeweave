/** 各池独立抽取。choices 按权重选择，when 为前置条件，apply 按顺序修改结果。 */
export default {
  "template/armor": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/template/armor/amethyst.json","weight":1},
          {"loot_table":"loot_tables/template/armor/copper.json","weight":1},
          {"loot_table":"loot_tables/template/armor/crying.json","weight":1},
          {"loot_table":"loot_tables/template/armor/dirt.json","weight":1},
          {"loot_table":"loot_tables/template/armor/emerald.json","weight":1},
          {"loot_table":"loot_tables/template/armor/everlasting_winter.json","weight":1},
          {"loot_table":"loot_tables/template/armor/frozen.json","weight":1},
          {"loot_table":"loot_tables/template/armor/lava.json","weight":1},
          {"loot_table":"loot_tables/template/armor/rupert.json","weight":1},
          {"loot_table":"loot_tables/template/armor/steel.json","weight":1},
          {"loot_table":"loot_tables/template/armor/stone.json","weight":1},
          {"loot_table":"loot_tables/template/armor/wood.json","weight":1},
          {"loot_table":"loot_tables/template/armor/iron.json","weight":1},
          {"loot_table":"loot_tables/template/armor/diamond.json","weight":1},
          {"loot_table":"loot_tables/template/armor/golden.json","weight":1},
          {"loot_table":"loot_tables/template/armor/chainmail.json","weight":1},
          {"loot_table":"loot_tables/template/armor/netherite.json","weight":1},
          {"loot_table":"loot_tables/template/armor/leather.json","weight":1}
        ]
      }
    ]
  },
  "template/armor/amethyst": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:amethyst_helmet"},
          {"item":"dec:amethyst_chestplate"},
          {"item":"dec:amethyst_leggings"},
          {"item":"dec:amethyst_boots"}
        ]
      }
    ]
  },
  "template/armor/chainmail": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:chainmail_helmet"},
          {"item":"minecraft:chainmail_chestplate"},
          {"item":"minecraft:chainmail_leggings"},
          {"item":"minecraft:chainmail_boots"}
        ]
      }
    ]
  },
  "template/armor/copper": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:copper_helmet"},
          {"item":"minecraft:copper_chestplate"},
          {"item":"minecraft:copper_leggings"},
          {"item":"minecraft:copper_boots"}
        ]
      }
    ]
  },
  "template/armor/crying": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:crying_helmet"},
          {"item":"dec:crying_chestplate"},
          {"item":"dec:crying_leggings"},
          {"item":"dec:crying_boots"}
        ]
      }
    ]
  },
  "template/armor/diamond": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:diamond_helmet"},
          {"item":"minecraft:diamond_chestplate"},
          {"item":"minecraft:diamond_leggings"},
          {"item":"minecraft:diamond_boots"}
        ]
      }
    ]
  },
  "template/armor/dirt": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:dirt_helmet"},{"item":"dec:dirt_chestplate"},{"item":"dec:dirt_leggings"},{"item":"dec:dirt_boots"}]
      }
    ]
  },
  "template/armor/emerald": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:emerald_helmet"},
          {"item":"dec:emerald_chestplate"},
          {"item":"dec:emerald_leggings"},
          {"item":"dec:emerald_boots"}
        ]
      }
    ]
  },
  "template/armor/everlasting_winter": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:everlasting_winter_helmet"},
          {"item":"dec:everlasting_winter_chestplate"},
          {"item":"dec:everlasting_winter_leggings"},
          {"item":"dec:everlasting_winter_boots"}
        ]
      }
    ]
  },
  "template/armor/frozen": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:frozen_helmet"},
          {"item":"dec:frozen_chestplate"},
          {"item":"dec:frozen_leggings"},
          {"item":"dec:frozen_boots"}
        ]
      }
    ]
  },
  "template/armor/golden": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:golden_helmet"},
          {"item":"minecraft:golden_chestplate"},
          {"item":"minecraft:golden_leggings"},
          {"item":"minecraft:golden_boots"}
        ]
      }
    ]
  },
  "template/armor/iron": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:iron_helmet"},
          {"item":"minecraft:iron_chestplate"},
          {"item":"minecraft:iron_leggings"},
          {"item":"minecraft:iron_boots"}
        ]
      }
    ]
  },
  "template/armor/lava": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:lava_helmet"},{"item":"dec:lava_chestplate"},{"item":"dec:lava_leggings"},{"item":"dec:lava_boots"}]
      }
    ]
  },
  "template/armor/leather": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:leather_helmet"},
          {"item":"minecraft:leather_chestplate"},
          {"item":"minecraft:leather_leggings"},
          {"item":"minecraft:leather_boots"}
        ]
      }
    ]
  },
  "template/armor/netherite": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:netherite_helmet"},
          {"item":"minecraft:netherite_chestplate"},
          {"item":"minecraft:netherite_leggings"},
          {"item":"minecraft:netherite_boots"}
        ]
      }
    ]
  },
  "template/armor/rupert": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:rupert_helmet"},
          {"item":"dec:rupert_chestplate"},
          {"item":"dec:rupert_leggings"},
          {"item":"dec:rupert_boots"}
        ]
      }
    ]
  },
  "template/armor/steel": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:steel_helmet"},
          {"item":"dec:steel_chestplate"},
          {"item":"dec:steel_leggings"},
          {"item":"dec:steel_boots"}
        ]
      }
    ]
  },
  "template/armor/stone": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:stone_helmet"},
          {"item":"dec:stone_chestplate"},
          {"item":"dec:stone_leggings"},
          {"item":"dec:stone_boots"}
        ]
      }
    ]
  },
  "template/armor/wood": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:wood_helmet"},{"item":"dec:wood_chestplate"},{"item":"dec:wood_leggings"},{"item":"dec:wood_boots"}]
      }
    ]
  },
  "template/magic_recover": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/template/magic_recover/consume.json","weight":1},
          {"loot_table":"loot_tables/template/magic_recover/sustained.json","weight":1}
        ]
      }
    ]
  },
  "template/magic_recover/consume": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:crystal_nucleus","apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:diamond_crystal_nucleus","apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:ender_crystal_nucleus","apply":[["set_count",{"count":{"min":1,"max":4}}]]}
        ]
      }
    ]
  },
  "template/magic_recover/sustained": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:final_crystal_nucleus"},
          {"item":"dec:infinite_crystal_nucleus_1"},
          {"item":"dec:infinite_crystal_nucleus_2"},
          {"item":"dec:infinite_crystal_nucleus_3"},
          {"item":"dec:lapis_magic_book"}
        ]
      }
    ]
  },
  "template/mask": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:abyssal_controller_mask"},
          {"item":"dec:agent_mask"},
          {"item":"dec:alex_mask"},
          {"item":"dec:allay_mask"},
          {"item":"dec:arctic_fox_mask"},
          {"item":"dec:ash_blaze_mask"},
          {"item":"dec:ash_knight_mask"},
          {"item":"dec:ash_pufferfish_mask"},
          {"item":"dec:axolotl_blue_mask"},
          {"item":"dec:axolotl_cyan_mask"},
          {"item":"dec:axolotl_gold_mask"},
          {"item":"dec:axolotl_lucy_mask"},
          {"item":"dec:axolotl_wild_mask"},
          {"item":"dec:bat_mask"},
          {"item":"dec:bee_mask"},
          {"item":"dec:blaze_mask"},
          {"item":"dec:boomber_mask"},
          {"item":"dec:brown_bear_mask"},
          {"item":"dec:brown_mooshroom_mask"},
          {"item":"dec:cave_spider_mask"},
          {"item":"dec:chicken_mask"},
          {"item":"dec:cow_mask"},
          {"item":"dec:creeper_mask"},
          {"item":"dec:crimson_slime_mask"},
          {"item":"dec:dark_snow_man_mask"},
          {"item":"dec:dark_werewolf_mask"},
          {"item":"dec:dark_zombie_mask"},
          {"item":"dec:dolphin_mask"},
          {"item":"dec:drowned_mask"},
          {"item":"dec:elf_of_ash_mask"},
          {"item":"dec:elf_of_chaos_mask"},
          {"item":"dec:elf_of_deep_mask"},
          {"item":"dec:elf_of_leaves_mask"},
          {"item":"dec:end_stone_golem_mask"},
          {"item":"dec:ender_witch_mask"},
          {"item":"dec:enderman_mask"},
          {"item":"dec:entity_soul_mask"},
          {"item":"dec:everlasting_winter_ghast_mask"},
          {"item":"dec:evil_snow_man_mask"},
          {"item":"dec:fox_mask"},
          {"item":"dec:frozen_spider_mask"},
          {"item":"dec:gargoyle_mask"},
          {"item":"dec:ghast_mask"},
          {"item":"dec:gingerbread_man_mask"},
          {"item":"dec:goblin_mask"},
          {"item":"dec:guardian_elder_mask"},
          {"item":"dec:guardian_mask"},
          {"item":"dec:host_of_deep_mask"},
          {"item":"dec:husk_mask"},
          {"item":"dec:ice_blaze_mask"},
          {"item":"dec:ice_zombie_mask"},
          {"item":"dec:illager_mask"},
          {"item":"dec:iron_golem_mask"},
          {"item":"dec:leaves_golem_mask"},
          {"item":"dec:magma_cube_mask"},
          {"item":"dec:mooshroom_mask"},
          {"item":"dec:mummy_mask"},
          {"item":"dec:mummy_skeleton_mask"},
          {"item":"dec:mushroom_mask"},
          {"item":"dec:mystical_skeleton_mask"},
          {"item":"dec:nether_creeper_mask"},
          {"item":"dec:nether_golem_mask"},
          {"item":"dec:nether_phantom_mask"},
          {"item":"dec:nether_skeleton_mask"},
          {"item":"dec:nether_skeleton_wizard_mask"},
          {"item":"dec:obsidian_golem_mask"},
          {"item":"dec:old_monster_mask"},
          {"item":"dec:phantom_mask"},
          {"item":"dec:pig_mask"},
          {"item":"dec:pigzombie_mask"},
          {"item":"dec:player_ghost_mask"},
          {"item":"dec:polar_wolf_mask"},
          {"item":"dec:polarbear_mask"},
          {"item":"dec:predators_mask"},
          {"item":"dec:prehistoric_monster_mask"},
          {"item":"dec:pufferfish_mask"},
          {"item":"dec:radiate_creeper_mask"},
          {"item":"dec:radiate_enderman_mask"},
          {"item":"dec:rumorer_mask"},
          {"item":"dec:sea_turtle_mask"},
          {"item":"dec:shadow_creeper_mask"},
          {"item":"dec:shadow_of_sea_mask"},
          {"item":"dec:shadow_skeleton_mask"},
          {"item":"dec:shadow_zombie_mask"},
          {"item":"dec:shulker_mask"},
          {"item":"dec:skeleton_assassin_mask"},
          {"item":"dec:skeleton_knight_mask"},
          {"item":"dec:skeleton_mask"},
          {"item":"dec:slime_mask"},
          {"item":"dec:soul_blaze_mask"},
          {"item":"dec:soul_skeleton_mask"},
          {"item":"dec:soul_zombie_mask"},
          {"item":"dec:spider_mask"},
          {"item":"dec:squid_mask"},
          {"item":"dec:steve_mask"},
          {"item":"dec:stray_mask"},
          {"item":"dec:strider_mask"},
          {"item":"dec:swamp_drowned_mask"},
          {"item":"dec:swamp_golem_mask"},
          {"item":"dec:tnt_creeper_mask"},
          {"item":"dec:vengeful_ghost_mask"},
          {"item":"dec:vex_mask"},
          {"item":"dec:villager_mask"},
          {"item":"dec:wandering_trader_mask"},
          {"item":"dec:warped_skeleton_mask"},
          {"item":"dec:werewolf_mask"},
          {"item":"dec:witch_mask"},
          {"item":"dec:wither_invulnerable_mask"},
          {"item":"dec:wither_mask"},
          {"item":"dec:wither_skeleton_mask"},
          {"item":"dec:wolf_mask"},
          {"item":"dec:zombie_mask"},
          {"item":"dec:zombie_summoner_mask"},
          {"item":"dec:zombie_villager_mask"},
          {"item":"dec:zombie_warrior_mask"},
          {"item":"dec:frank_mask"}
        ]
      }
    ]
  },
  "template/potion/benefit/lingering_potion": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":5}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":6}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":7}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":8}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":9}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":10}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":11}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":12}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":13}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":14}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":15}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":16}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":19}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":20}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":21}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":22}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":28}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":29}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":30}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":31}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":32}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":33}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":37}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":38}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":39}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":40}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":41}]]}
        ]
      }
    ]
  },
  "template/potion/benefit/potion": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":5}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":6}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":7}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":8}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":9}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":10}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":11}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":12}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":13}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":14}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":15}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":16}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":19}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":20}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":21}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":22}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":28}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":29}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":30}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":31}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":32}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":33}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":37}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":38}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":39}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":40}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":41}]]}
        ]
      }
    ]
  },
  "template/potion/benefit/splash_potion": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":5}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":6}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":7}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":8}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":9}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":10}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":11}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":12}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":13}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":14}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":15}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":16}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":19}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":20}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":21}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":22}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":28}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":29}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":30}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":31}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":32}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":33}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":37}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":38}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":39}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":40}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":41}]]}
        ]
      }
    ]
  },
  "template/potion/benefit_potion_all": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/template/potion/benefit/lingering_potion.json","weight":1},
          {"loot_table":"loot_tables/template/potion/benefit/potion.json","weight":1},
          {"loot_table":"loot_tables/template/potion/benefit/splash_potion.json","weight":1}
        ]
      }
    ]
  },
  "template/potion/harmful/lingering_potion": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":17}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":18}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":23}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":24}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":25}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":26}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":27}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":34}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":35}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":36}]]},
          {"item":"minecraft:lingering_potion","weight":1,"apply":[["set_data",{"data":42}]]}
        ]
      }
    ]
  },
  "template/potion/harmful/potion": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":17}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":18}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":23}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":24}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":25}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":26}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":27}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":34}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":35}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":36}]]},
          {"item":"minecraft:potion","weight":1,"apply":[["set_data",{"data":42}]]}
        ]
      }
    ]
  },
  "template/potion/harmful/splash_potion": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":17}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":18}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":23}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":24}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":25}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":26}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":27}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":34}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":35}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":36}]]},
          {"item":"minecraft:splash_potion","weight":1,"apply":[["set_data",{"data":42}]]}
        ]
      }
    ]
  },
  "template/potion/harmful_potion_all": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/template/potion/harmful/lingering_potion.json","weight":1},
          {"loot_table":"loot_tables/template/potion/harmful/potion.json","weight":1},
          {"loot_table":"loot_tables/template/potion/harmful/splash_potion.json","weight":1}
        ]
      }
    ]
  },
  "template/potion_all": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/template/potion/benefit_potion_all.json","weight":1},
          {"loot_table":"loot_tables/template/potion/harmful_potion_all.json","weight":1}
        ]
      }
    ]
  },
  "template/weapon": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/template/weapon/magic_weapon.json","weight":1},
          {"loot_table":"loot_tables/template/weapon/melee_weapon.json","weight":1},
          {"loot_table":"loot_tables/template/weapon/range_weapon.json","weight":1},
          {"loot_table":"loot_tables/template/weapon/summon_weapon.json","weight":1},
          {"loot_table":"loot_tables/template/weapon/thrown_weapon.json","weight":1}
        ]
      }
    ]
  },
  "template/weapon/assist_item": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/template/weapon/assist_item/blocking_item.json","weight":1,"quality":1},
          {"loot_table":"loot_tables/template/weapon/assist_item/cover_item.json","weight":1,"quality":1}
        ]
      }
    ]
  },
  "template/weapon/assist_item/assult_item": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:hook_rope","apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:ice_hook_rope","apply":[["set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "template/weapon/assist_item/blocking_item": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:ghost_dirt_wall","apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:wind_charge","apply":[["set_count",{"count":{"min":6,"max":10}}]]}
        ]
      }
    ]
  },
  "template/weapon/assist_item/cover_item": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:smoke_bomb","apply":[["set_count",{"count":{"min":2,"max":3}}]]},
          {"item":"dec:gas_bomb","apply":[["set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "template/weapon/magic_weapon": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/template/weapon/magic_weapon/book.json","weight":1,"quality":1},
          {"loot_table":"loot_tables/template/weapon/magic_weapon/staff.json","weight":1,"quality":1}
        ]
      }
    ]
  },
  "template/weapon/magic_weapon/book": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:flare_magic_book"},{"item":"dec:snowball_magic_book"},{"item":"dec:wave_magic_book"}]
      }
    ]
  },
  "template/weapon/magic_weapon/staff": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:amethyst_ray_staff"},
          {"item":"dec:blizzard_staff"},
          {"item":"dec:deep_staff"},
          {"item":"dec:diamond_staff"},
          {"item":"dec:emerald_staff"},
          {"item":"dec:energy_ray_staff"},
          {"item":"dec:everlasting_winter_staff"},
          {"item":"dec:frozen_ray_staff"},
          {"item":"dec:frozen_staff"},
          {"item":"dec:giant_ivy"},
          {"item":"dec:god_of_sun"},
          {"item":"dec:golden_staff"},
          {"item":"dec:iron_staff"},
          {"item":"dec:jellyfish_staff"},
          {"item":"dec:lapis_staff"},
          {"item":"dec:nightmare"},
          {"item":"dec:radiate_spreader"},
          {"item":"dec:soul_staff"},
          {"item":"dec:storm_staff"},
          {"item":"dec:thunder_staff"},
          {"item":"dec:wooden_staff"},
          {"item":"dec:echo_of_deep"}
        ]
      }
    ]
  },
  "template/weapon/melee_weapon": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/template/weapon/melee_weapon/axe.json","weight":1,"quality":1},
          {"loot_table":"loot_tables/template/weapon/melee_weapon/dagger.json","weight":1,"quality":1},
          {"loot_table":"loot_tables/template/weapon/melee_weapon/katana.json","weight":1,"quality":1},
          {"loot_table":"loot_tables/template/weapon/melee_weapon/sickle.json","weight":1,"quality":1},
          {"loot_table":"loot_tables/template/weapon/melee_weapon/spear.json","weight":1,"quality":1},
          {"loot_table":"loot_tables/template/weapon/melee_weapon/sword.json","weight":1,"quality":1}
        ]
      }
    ]
  },
  "template/weapon/melee_weapon/axe": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:amethyst_axe"},
          {"item":"dec:copper_battleaxe"},
          {"item":"dec:coral_axe"},
          {"item":"dec:emerald_axe"},
          {"item":"dec:glass_axe"},
          {"item":"dec:slime_axe"},
          {"item":"dec:steel_battleaxe"},
          {"item":"dec:storm_battleaxe"}
        ]
      }
    ]
  },
  "template/weapon/melee_weapon/dagger": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:amethyst_dagger"},
          {"item":"dec:copper_dagger"},
          {"item":"dec:diamond_dagger"},
          {"item":"dec:emerald_dagger"},
          {"item":"dec:everlasting_winter_dagger"},
          {"item":"dec:ghost_dagger"},
          {"item":"dec:golden_dagger"},
          {"item":"dec:iron_dagger"},
          {"item":"dec:lapis_dagger"},
          {"item":"dec:leaves_dagger"},
          {"item":"dec:netherite_dagger"},
          {"item":"dec:steel_dagger"},
          {"item":"dec:stone_dagger"},
          {"item":"dec:void_whispering_dagger"},
          {"item":"dec:wind_dagger"},
          {"item":"dec:wooden_dagger"},
          {"item":"dec:dead_wood_dagger"}
        ]
      }
    ]
  },
  "template/weapon/melee_weapon/katana": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:absolute_zero"},
          {"item":"dec:blood_mare"},
          {"item":"dec:illager_sword"},
          {"item":"dec:the_blade"},
          {"item":"dec:bamboo_katana"},
          {"item":"dec:hard_bamboo_katana"}
        ]
      }
    ]
  },
  "template/weapon/melee_weapon/sickle": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:blood_sickle"},
          {"item":"dec:copper_sickle"},
          {"item":"dec:diamond_sickle"},
          {"item":"dec:everlasting_winter_sickle"},
          {"item":"dec:ghost_sickle"},
          {"item":"dec:gold_sickle"},
          {"item":"dec:iron_sickle"},
          {"item":"dec:netherite_sickle"},
          {"item":"dec:steel_sickle"}
        ]
      }
    ]
  },
  "template/weapon/melee_weapon/spear": {"pools":[{"rolls":1,"choices":[{"item":"dec:angel_purification"}]}]},
  "template/weapon/melee_weapon/sword": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:amethyst_sword"},
          {"item":"dec:bamboo_yataghan"},
          {"item":"dec:blizzard_sword"},
          {"item":"dec:blue_of_the_sea"},
          {"item":"dec:bone_sword"},
          {"item":"dec:cactus_sword"},
          {"item":"dec:candy_cane"},
          {"item":"minecraft:copper_sword"},
          {"item":"dec:coral_sword"},
          {"item":"dec:corrupted_sword"},
          {"item":"dec:cudgel"},
          {"item":"dec:decrepit_atlantis"},
          {"item":"dec:emerald_sword"},
          {"item":"dec:dust_destroyer"},
          {"item":"dec:everlasting_winter_sword"},
          {"item":"dec:ghost_sword"},
          {"item":"dec:gingerbread_sword"},
          {"item":"dec:growth"},
          {"item":"dec:hard_lollipop"},
          {"item":"dec:ice_sword"},
          {"item":"dec:lava_sword"},
          {"item":"dec:lapis_sword"},
          {"item":"dec:lollipop"},
          {"item":"dec:long_bread"},
          {"item":"dec:fang_mace"},
          {"item":"dec:night_sword"},
          {"item":"dec:radiate_sword"},
          {"item":"dec:scale_sword"},
          {"item":"dec:scimitar"},
          {"item":"dec:sharp_coral"},
          {"item":"dec:star_sword"},
          {"item":"dec:steel_sword"},
          {"item":"dec:storm_giant_sword"},
          {"item":"dec:sword_fish"},
          {"item":"dec:sword_of_deep"},
          {"item":"dec:sword_of_guard"},
          {"item":"dec:sword_of_halloween"},
          {"item":"dec:the_imperial_sword"},
          {"item":"dec:thunder_rapier"},
          {"item":"dec:turtle_sword"},
          {"item":"dec:village_guardian"},
          {"item":"dec:vortex"},
          {"item":"dec:warden_sword"},
          {"item":"dec:wind_of_shadow"},
          {"item":"dec:rapier"},
          {"item":"dec:dead_wood_rapier"}
        ]
      }
    ]
  },
  "template/weapon/range_weapon": {
    pools: [{"rolls":1,"choices":[{"loot_table":"loot_tables/template/weapon/range_weapon/range_weapon.json","weight":1}]}]
  },
  "template/weapon/range_weapon/range_weapon": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:bomber",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [{"type":"item","name":"dec:bomber_bullet","functions":[{"function":"set_count","count":{"min":16,"max":32}}]}]
              }
            ]
          },
          {
            item: "dec:catapult",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [
                  {"type":"item","name":"dec:small_stone","functions":[{"function":"set_count","count":{"min":16,"max":32}}]},
                  {"type":"item","name":"dec:exploding_pellets","functions":[{"function":"set_count","count":{"min":16,"max":32}}]}
                ]
              }
            ]
          },
          {
            item: "dec:storm_flintlock",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [{"type":"item","name":"dec:flintlock_bullet","functions":[{"function":"set_count","count":{"min":16,"max":32}}]}]
              }
            ]
          },
          {
            item: "dec:ghost_flintlock",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [{"type":"item","name":"dec:flintlock_bullet","functions":[{"function":"set_count","count":{"min":16,"max":32}}]}]
              }
            ]
          },
          {
            item: "dec:star_flintlock",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [{"type":"item","name":"dec:flintlock_bullet","functions":[{"function":"set_count","count":{"min":16,"max":32}}]}]
              }
            ]
          },
          {
            item: "dec:lava_flintlock",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [{"type":"item","name":"dec:flintlock_bullet","functions":[{"function":"set_count","count":{"min":16,"max":32}}]}]
              }
            ]
          },
          {
            item: "dec:everlasting_winter_flintlock",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [{"type":"item","name":"dec:flintlock_bullet","functions":[{"function":"set_count","count":{"min":16,"max":32}}]}]
              }
            ]
          },
          {
            item: "dec:flintlock_pro",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [{"type":"item","name":"dec:flintlock_bullet","functions":[{"function":"set_count","count":{"min":16,"max":32}}]}]
              }
            ]
          },
          {
            item: "dec:flintlock",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [{"type":"item","name":"dec:flintlock_bullet","functions":[{"function":"set_count","count":{"min":16,"max":32}}]}]
              }
            ]
          },
          {
            item: "dec:short_flintlock",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [{"type":"item","name":"dec:flintlock_bullet","functions":[{"function":"set_count","count":{"min":16,"max":32}}]}]
              }
            ]
          }
        ]
      }
    ]
  },
  "template/weapon/summon_weapon": {
    pools: [{"rolls":1,"choices":[{"loot_table":"loot_tables/template/weapon/summon_weapon/summon_weapon.json","weight":1}]}]
  },
  "template/weapon/summon_weapon/summon_weapon": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:bat_staff"},
          {"item":"dec:blaze_staff"},
          {"item":"dec:chaos_staff"},
          {"item":"dec:chicken_staff"},
          {"item":"dec:dust_staff"},
          {"item":"dec:ghost_summoner"},
          {"item":"dec:natural_spear"},
          {"item":"dec:spider_staff"},
          {"item":"dec:wooden_enchant_book"}
        ]
      }
    ]
  },
  "template/weapon/thrown_weapon": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/template/weapon/thrown_weapon/dart.json","weight":1,"quality":1},
          {"loot_table":"loot_tables/template/weapon/thrown_weapon/sundries.json","weight":1,"quality":1}
        ]
      }
    ]
  },
  "template/weapon/thrown_weapon/dart": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:amethyst_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:copper_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:coral_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:diamond_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:emerald_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:everlasting_winter_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:frozen_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:gold_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:iron_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:lava_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:netherite_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:steel_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:stream_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:wood_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:stone_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:poison_dart","apply":[["set_count",{"count":{"min":16,"max":32}}]]}
        ]
      }
    ]
  },
  "template/weapon/thrown_weapon/sundries": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:ash_pufferfish","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:dragon_fireball_by_player","apply":[["set_count",{"count":{"min":4,"max":8}}]]},
          {"item":"dec:frozen_ball","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:grapeshot_frozen_ball","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:leaves_knife","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:levitation_cloud","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:mind_controller","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:poison_bag","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:small_stone_block","apply":[["set_count",{"count":{"min":16,"max":32}}]]},
          {"item":"dec:soul_fireball","apply":[["set_count",{"count":{"min":4,"max":8}}]]},
          {"item":"dec:throwable_bomb","apply":[["set_count",{"count":{"min":16,"max":32}}]]}
        ]
      }
    ]
  }
};
