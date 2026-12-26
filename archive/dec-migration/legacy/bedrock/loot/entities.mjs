/** 各池独立抽取。choices 按权重选择，when 为前置条件，apply 按顺序修改结果。 */
export default {
  "entities/abyssal_controller": {
    pools: [
      {
        rolls: {"min":2,"max":3},
        choices: [
          {
            item: "minecraft:prismarine_shard",
            weight: 4,
            apply: [["set_count",{"count":{"min":2,"max":5}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {"item":"minecraft:sponge","weight":3,"apply":[["set_data",{"data":1}]]},
          {"item":"dec:scale_block","weight":1,"apply":[["set_data",{"data":1}]]},
          {"item":"minecraft:prismarine_crystals","weight":6,"apply":[["looting_enchant",{"count":{"min":1,"max":3}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"dec:wave_magic_book","weight":1},
          {"item":"dec:sword_of_guard","weight":3},
          {"item":"dec:storm_battleaxe","weight":1},
          {"item":"dec:storm_staff","weight":1},
          {"item":"dec:storm_giant_sword","weight":1},
          {"item":"dec:storm_flintlock","weight":1},
          {"item":"dec:decrepit_atlantis","weight":2,"apply":[["set_data",{"data":1}]]}
        ]
      },
      {
        rolls: 2,
        choices: [
          {"loot_table":"loot_tables/gameplay/fishing/ocean_fish.json","weight":1},
          {"loot_table":"loot_tables/gameplay/fishing/ocean_treasure.json","weight":1}
        ]
      }
    ]
  },
  "entities/archer_gear": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:crossbow",
            weight: 1,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":1}]]
          }
        ]
      },
      {
        when: [
          {"condition":"random_difficulty_chance","default_chance":1,"peaceful":9,"easy":8},
          {"condition":"random_regional_difficulty_chance","max_chance":0.15}
        ],
        choices: [{"loot_table":"loot_tables/entities/armor_set_iron.json"}],
        tiers: {"initial_range":2,"bonus_rolls":3,"bonus_chance":1}
      }
    ]
  },
  "entities/armor_christmas": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:christmas_cap","weight":1,"apply":[["enchant_random_gear",{"chance":0.25}]]}]}
    ]
  },
  "entities/armor_set_chain": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:chainmail_helmet",
            weight: 1,
            apply: [["enchant_random_gear",{"chance":0.5}]],
            pools: [
              {
                conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "minecraft:chainmail_chestplate",
                    weight: 1,
                    functions: [{"function":"enchant_random_gear","chance":0.5}],
                    pools: [
                      {
                        conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                        rolls: 1,
                        entries: [
                          {
                            type: "item",
                            name: "minecraft:chainmail_leggings",
                            weight: 1,
                            functions: [{"function":"enchant_random_gear","chance":0.5}],
                            pools: [
                              {
                                conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                                rolls: 1,
                                entries: [
                                  {
                                    type: "item",
                                    name: "minecraft:chainmail_boots",
                                    weight: 1,
                                    functions: [{"function":"enchant_random_gear","chance":0.5}]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/armor_set_diamond": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:diamond_helmet",
            weight: 1,
            apply: [["enchant_random_gear",{"chance":0.5}]],
            pools: [
              {
                conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "minecraft:diamond_chestplate",
                    weight: 1,
                    functions: [{"function":"enchant_random_gear","chance":0.5}],
                    pools: [
                      {
                        conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                        rolls: 1,
                        entries: [
                          {
                            type: "item",
                            name: "minecraft:diamond_leggings",
                            weight: 1,
                            functions: [{"function":"enchant_random_gear","chance":0.5}],
                            pools: [
                              {
                                conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                                rolls: 1,
                                entries: [
                                  {
                                    type: "item",
                                    name: "minecraft:diamond_boots",
                                    weight: 1,
                                    functions: [{"function":"enchant_random_gear","chance":0.5}]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/armor_set_es": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:es_clothes",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "dec:es_pants",
                    weight: 1,
                    pools: [{"rolls":1,"entries":[{"type":"item","name":"dec:es_shoes","weight":1}]}]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/armor_set_formal_style": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:formal_style_clothes",
            weight: 1,
            pools: [{"rolls":1,"entries":[{"type":"item","name":"dec:formal_style_pants","weight":1}]}]
          }
        ]
      }
    ]
  },
  "entities/armor_set_frank": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:black_shoes",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "dec:camouflage_pants",
                    weight: 1,
                    pools: [
                      {
                        rolls: 1,
                        entries: [
                          {
                            type: "item",
                            name: "dec:dark_blue_jacket",
                            weight: 1,
                            pools: [{"rolls":1,"entries":[{"type":"item","name":"dec:frank_mask","weight":1}]}]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/armor_set_glamor": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:glamor_clothes",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "dec:glamor_pants",
                    weight: 1,
                    pools: [
                      {
                        rolls: 1,
                        entries: [
                          {
                            type: "item",
                            name: "dec:glamor_shoes",
                            weight: 1,
                            pools: [{"rolls":1,"entries":[{"type":"item","name":"dec:blue_cat_ears","weight":1}]}]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/armor_set_gold": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:golden_helmet",
            weight: 1,
            apply: [["enchant_random_gear",{"chance":0.5}]],
            pools: [
              {
                conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "minecraft:golden_chestplate",
                    weight: 1,
                    functions: [{"function":"enchant_random_gear","chance":0.5}],
                    pools: [
                      {
                        conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                        rolls: 1,
                        entries: [
                          {
                            type: "item",
                            name: "minecraft:golden_leggings",
                            weight: 1,
                            functions: [{"function":"enchant_random_gear","chance":0.5}],
                            pools: [
                              {
                                conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                                rolls: 1,
                                entries: [
                                  {
                                    type: "item",
                                    name: "minecraft:golden_boots",
                                    weight: 1,
                                    functions: [{"function":"enchant_random_gear","chance":0.5}]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/armor_set_hanyi": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:hanyi_clothes",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "dec:hanyi_hair_accessories",
                    weight: 1,
                    pools: [
                      {
                        rolls: 1,
                        entries: [
                          {
                            type: "item",
                            name: "dec:hanyi_pants",
                            weight: 1,
                            pools: [{"rolls":1,"entries":[{"type":"item","name":"dec:hanyi_shoes","weight":1}]}]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/armor_set_iron": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:iron_helmet",
            weight: 1,
            apply: [["enchant_random_gear",{"chance":0.5}]],
            pools: [
              {
                conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "minecraft:iron_chestplate",
                    weight: 1,
                    functions: [{"function":"enchant_random_gear","chance":0.5}],
                    pools: [
                      {
                        conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                        rolls: 1,
                        entries: [
                          {
                            type: "item",
                            name: "minecraft:iron_leggings",
                            weight: 1,
                            functions: [{"function":"enchant_random_gear","chance":0.5}],
                            pools: [
                              {
                                conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                                rolls: 1,
                                entries: [
                                  {
                                    type: "item",
                                    name: "minecraft:iron_boots",
                                    weight: 1,
                                    functions: [{"function":"enchant_random_gear","chance":0.5}]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/armor_set_jiuzhi": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:jiuzhi_jacket",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "dec:jiuzhi_pants",
                    weight: 1,
                    pools: [{"rolls":1,"entries":[{"type":"item","name":"dec:jiuzhi_shoes","weight":1}]}]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/armor_set_knight": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:knight_helmet",
            weight: 1,
            apply: [["enchant_random_gear",{"chance":0.5}]],
            pools: [
              {
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "minecraft:iron_chestplate",
                    weight: 1,
                    functions: [{"function":"enchant_random_gear","chance":0.5}],
                    pools: [
                      {
                        rolls: 1,
                        entries: [
                          {
                            type: "item",
                            name: "minecraft:iron_leggings",
                            weight: 1,
                            functions: [{"function":"enchant_random_gear","chance":0.5}],
                            pools: [
                              {
                                rolls: 1,
                                entries: [
                                  {
                                    type: "item",
                                    name: "minecraft:iron_boots",
                                    weight: 1,
                                    functions: [{"function":"enchant_random_gear","chance":0.5}]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/armor_set_leather": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:leather_helmet",
            weight: 1,
            apply: [["enchant_random_gear",{"chance":0.5}]],
            pools: [
              {
                conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "minecraft:leather_chestplate",
                    weight: 1,
                    functions: [{"function":"enchant_random_gear","chance":0.5}],
                    pools: [
                      {
                        conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                        rolls: 1,
                        entries: [
                          {
                            type: "item",
                            name: "minecraft:leather_leggings",
                            weight: 1,
                            functions: [{"function":"enchant_random_gear","chance":0.5}],
                            pools: [
                              {
                                conditions: [{"condition":"random_difficulty_chance","default_chance":0.5,"peaceful":0,"hard":0.6}],
                                rolls: 1,
                                entries: [
                                  {
                                    type: "item",
                                    name: "minecraft:leather_boots",
                                    weight: 1,
                                    functions: [{"function":"enchant_random_gear","chance":0.5}]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/armor_set_lester": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:lester_clothes",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "dec:lester_pants",
                    weight: 1,
                    pools: [{"rolls":1,"entries":[{"type":"item","name":"dec:lester_shoes","weight":1}]}]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/armor_set_luz": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:black_shorts",
            weight: 1,
            pools: [{"rolls":1,"entries":[{"type":"item","name":"dec:white_t_shirt","weight":1}]}]
          }
        ]
      }
    ]
  },
  "entities/armor_set_uniform": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:uniform_clothes",
            weight: 1,
            pools: [
              {
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "dec:uniform_pants",
                    weight: 1,
                    pools: [{"rolls":1,"entries":[{"type":"item","name":"dec:white_shoes","weight":1}]}]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/ash_blaze": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:iron_nugget",
            weight: 1,
            apply: [["looting_enchant",{"count":{"min":0,"max":5}}],["set_count",{"count":{"min":1,"max":3}}]]
          },
          {
            item: "minecraft:gold_nugget",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":5}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {"rolls":1,"choices":[{"item":"dec:ash","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}]},
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.025,"looting_multiplier":0.01}
        ],
        choices: [
          {"item":"dec:lava_nugget","weight":1},
          {"item":"minecraft:netherrack","weight":1},
          {"item":"minecraft:gold_ingot","weight":1}
        ]
      }
    ]
  },
  "entities/ash_horse_head": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:dust_ring","weight":1}]},
      {
        rolls: {"min":2,"max":3},
        choices: [
          {"item":"dec:ash","weight":5,"apply":[["set_count",{"count":{"min":7,"max":15}}]]},
          {"item":"minecraft:netherrack","weight":4,"apply":[["set_count",{"count":{"min":5,"max":8}}]]},
          {"item":"dec:lava_ore","weight":3,"apply":[["set_count",{"count":{"min":5,"max":8}}]]}
        ]
      }
    ]
  },
  "entities/ash_knight": {
    pools: [
      {
        rolls: {"min":1,"max":2},
        choices: [
          {"item":"dec:dust_destroyer","weight":1},
          {"item":"dec:dust_staff","weight":3},
          {"item":"dec:dust_ring","weight":1},
          {"item":"dec:chaos_staff","weight":1}
        ]
      },
      {
        rolls: {"min":2,"max":3},
        choices: [
          {"item":"dec:red_spider_lily","weight":1},
          {"item":"dec:lava_flower_seeds","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:ash","weight":5,"apply":[["set_count",{"count":{"min":7,"max":15}}]]},
          {"item":"minecraft:netherstar","weight":5,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:blaze_rod","weight":4,"apply":[["set_count",{"count":{"min":5,"max":8}}]]},
          {"item":"dec:lava_ore","weight":3,"apply":[["set_count",{"count":{"min":5,"max":8}}]]}
        ]
      }
    ]
  },
  "entities/ash_knight_gear": {
    pools: [{"rolls":1,"choices":[{"item":"dec:dust_destroyer","weight":1,"apply":[["enchant_random_gear",{"chance":1}]]}]}]
  },
  "entities/ash_knight_head": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:dust_staff","weight":3},{"item":"dec:chaos_staff","weight":1}]},
      {
        rolls: {"min":2,"max":3},
        choices: [
          {"item":"dec:ash","weight":5,"apply":[["set_count",{"count":{"min":7,"max":15}}]]},
          {"item":"minecraft:netherstar","weight":5,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:blaze_rod","weight":4,"apply":[["set_count",{"count":{"min":5,"max":8}}]]},
          {"item":"dec:lava_ore","weight":3,"apply":[["set_count",{"count":{"min":5,"max":8}}]]}
        ]
      }
    ]
  },
  "entities/ash_pufferfish": {"pools":[{"rolls":1,"choices":[{"item":"dec:ash_pufferfish","weight":1}]}]},
  "entities/ash_sword": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:dust_destroyer","weight":1}]},
      {
        rolls: {"min":1,"max":2},
        choices: [
          {"item":"dec:ash","weight":5,"apply":[["set_count",{"count":{"min":7,"max":15}}]]},
          {"item":"minecraft:blaze_rod","weight":4,"apply":[["set_count",{"count":{"min":5,"max":8}}]]}
        ]
      }
    ]
  },
  "entities/bat": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:bat_wing",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/blood_zombie": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:zombie_brain","weight":5,"apply":[["looting_enchant",{"count":{"min":1,"max":1}}]]},
          {
            item: "minecraft:rotten_flesh",
            weight: 7,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:torch","weight":1},
          {"item":"dec:soybean","weight":1},
          {"item":"dec:blood_worm","weight":1},
          {"item":"dec:intestine","weight":1},
          {"item":"dec:health_nugget","weight":1}
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.025,"looting_multiplier":0.01}
        ],
        choices: [
          {"item":"minecraft:iron_ingot","weight":3},
          {"item":"minecraft:carrot","weight":3},
          {"item":"minecraft:potato","weight":3},
          {"item":"dec:apple_juice","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:pine_cone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "entities/bomber": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:magma",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:netherrack",
            weight: 99,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {"item":"dec:lava_nugget","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      }
    ]
  },
  "entities/brown_bear": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:fish",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:sweet_berries",
            weight: 2,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:salmon",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/brown_bear_saddled": {
    pools: [
      {"rolls":1,"choices":[{"item":"minecraft:saddle"}]},
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:fish",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:sweet_berries",
            weight: 2,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:salmon",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/carnager": {
    pools: [
      {
        rolls: 1,
        when: [{"condition":"killed_by_player"}],
        choices: [
          {
            item: "minecraft:emerald",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":4}}]]
          }
        ]
      }
    ]
  },
  "entities/carnager_gear": {"pools":[{"rolls":1,"choices":[{"item":"minecraft:iron_sword","weight":1}]}]},
  "entities/chest_monster": {
    pools: [
      {"rolls":1,"choices":[{"item":"minecraft:chest","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]},
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:diamond","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:gold_ingot","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:iron_ingot","weight":3,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:coal","weight":3,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"dec:stream_stone","weight":2,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:copper_ingot","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:flintlock","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:short_flintlock","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:steel_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"dec:christmas_gift","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:red_bag","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:following_particle","weight":1},
          {"loot_table":"loot_tables/entities/armor_set_hanyi.json"},
          {"loot_table":"loot_tables/entities/armor_set_glamor.json"},
          {"loot_table":"loot_tables/entities/armor_set_lester.json"},
          {"loot_table":"loot_tables/entities/armor_set_uniform.json"},
          {"loot_table":"loot_tables/entities/armor_set_uniform.json"},
          {"loot_table":"loot_tables/entities/armor_set_formal_style.json"},
          {"loot_table":"loot_tables/entities/armor_set_luz.json"},
          {"loot_table":"loot_tables/entities/armor_set_jiuzhi.json"}
        ]
      }
    ]
  },
  "entities/chest_monster_trade": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:diamond","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:gold_ingot","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:iron_ingot","weight":3,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:coal","weight":3,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"dec:stream_stone","weight":2,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:copper_ingot","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:flintlock","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:short_flintlock","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:steel_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:christmas_gift","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:red_bag","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:following_particle","weight":1},
          {"loot_table":"loot_tables/entities/armor_set_hanyi.json","weight":1},
          {"loot_table":"loot_tables/entities/armor_set_glamor.json","weight":1},
          {"loot_table":"loot_tables/entities/armor_set_lester.json","weight":1},
          {"loot_table":"loot_tables/entities/armor_set_uniform.json","weight":1},
          {"loot_table":"loot_tables/entities/armor_set_uniform.json","weight":1},
          {"loot_table":"loot_tables/entities/armor_set_formal_style.json","weight":1},
          {"loot_table":"loot_tables/entities/armor_set_luz.json","weight":1},
          {"loot_table":"loot_tables/entities/armor_set_jiuzhi.json","weight":1}
        ]
      }
    ]
  },
  "entities/clam": {
    pools: [{"rolls":1,"choices":[{"item":"dec:shell","weight":1,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}]}]
  },
  "entities/dark_snow_man": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:snowball","weight":1,"apply":[["set_count",{"count":{"min":0,"max":3}}]]}]
      }
    ]
  },
  "entities/drowned": {
    pools: [
      {
        rolls: {"min":1,"max":2},
        choices: [
          {
            item: "minecraft:rotten_flesh",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "dec:zombie_brain",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.22,"looting_multiplier":0.02}
        ],
        choices: [
          {"item":"minecraft:gold_ingot","weight":5},
          {"item":"dec:pollution_algae","weight":5},
          {"item":"dec:rice","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]}
        ]
      }
    ]
  },
  "entities/elder_guardian": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:prismarine_shard",
            weight: 4,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:fish","weight":8,"apply":[["looting_enchant",{"count":{"min":0,"max":1}}]]},
          {"item":"minecraft:prismarine_crystals","weight":6,"apply":[["looting_enchant",{"count":{"min":0,"max":1}}]]},
          {"empty":true,"weight":10}
        ]
      },
      {
        rolls: 1,
        when: [{"condition":"killed_by_player"}],
        choices: [
          {"item":"minecraft:sponge","weight":3,"apply":[["set_data",{"data":1}]]},
          {"item":"dec:scale_block","weight":1,"apply":[["set_data",{"data":1}]]}
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.025,"looting_multiplier":0.01}
        ],
        choices: [{"loot_table":"loot_tables/gameplay/fishing/fish.json","weight":1}]
      }
    ]
  },
  "entities/elf_of_deep": {"pools":[{"rolls":1,"choices":[{"item":"dec:mind_controller","weight":1}]}]},
  "entities/elf_of_deep_melee_gear": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:corrupted_sword","weight":1,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]}]
      }
    ]
  },
  "entities/elf_of_deep_ranged_gear": {"pools":[{"rolls":1,"choices":[{"item":"dec:mind_controller","weight":1}]}]},
  "entities/enchant_armor_gear": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:iron_helmet",
            weight: 1,
            apply: [["enchant_random_gear",{"chance":0.9}]],
            pools: [
              {
                conditions: [{"condition":"random_difficulty_chance","default_chance":5,"peaceful":0,"hard":6}],
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "minecraft:iron_chestplate",
                    weight: 1,
                    functions: [{"function":"enchant_random_gear","chance":0.9}],
                    pools: [
                      {
                        conditions: [{"condition":"random_difficulty_chance","default_chance":5,"peaceful":0,"hard":6}],
                        rolls: 1,
                        entries: [
                          {
                            type: "item",
                            name: "minecraft:iron_leggings",
                            weight: 1,
                            functions: [{"function":"enchant_random_gear","chance":0.9}],
                            pools: [
                              {
                                conditions: [{"condition":"random_difficulty_chance","default_chance":5,"peaceful":0,"hard":6}],
                                rolls: 1,
                                entries: [
                                  {
                                    type: "item",
                                    name: "minecraft:iron_boots",
                                    weight: 1,
                                    functions: [{"function":"enchant_random_gear","chance":0.9}]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/enchant_diamond_armor_gear": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:diamond_helmet",
            weight: 1,
            apply: [["enchant_random_gear",{"chance":0.9}]],
            pools: [
              {
                conditions: [{"condition":"random_difficulty_chance","default_chance":5,"peaceful":0,"hard":6}],
                rolls: 1,
                entries: [
                  {
                    type: "item",
                    name: "minecraft:diamond_chestplate",
                    weight: 1,
                    functions: [{"function":"enchant_random_gear","chance":0.9}],
                    pools: [
                      {
                        conditions: [{"condition":"random_difficulty_chance","default_chance":5,"peaceful":0,"hard":6}],
                        rolls: 1,
                        entries: [
                          {
                            type: "item",
                            name: "minecraft:diamond_leggings",
                            weight: 1,
                            functions: [{"function":"enchant_random_gear","chance":0.9}],
                            pools: [
                              {
                                conditions: [{"condition":"random_difficulty_chance","default_chance":5,"peaceful":0,"hard":6}],
                                rolls: 1,
                                entries: [
                                  {
                                    type: "item",
                                    name: "minecraft:diamond_boots",
                                    weight: 1,
                                    functions: [{"function":"enchant_random_gear","chance":0.9}]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "entities/enchant_illager": {
    pools: [
      {
        rolls: {"min":2,"max":3},
        choices: [
          {"item":"dec:wooden_enchant_book","weight":1},
          {"item":"minecraft:iron_sword","weight":1,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:iron_axe","weight":1,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:iron_pickaxe","weight":1,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:iron_hoe","weight":1,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:iron_shovel","weight":1,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:bow","weight":1,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:crossbow","weight":1,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"dec:lapis_sword","weight":1,"apply":[["enchant_with_levels",{"levels":50,"treasure":true}]]},
          {"item":"dec:lapis_dagger","weight":1,"apply":[["enchant_with_levels",{"levels":50,"treasure":true}]]},
          {"item":"dec:lapis_magic_book","weight":2}
        ]
      },
      {
        rolls: {"min":1,"max":2},
        choices: [
          {"item":"minecraft:iron_helmet","weight":1,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:iron_chestplate","weight":1,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:iron_leggings","weight":1,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:iron_boots","weight":1,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:enchanted_book","weight":2,"apply":[["enchant_with_levels",{"levels":50,"treasure":true}]]},
          {"item":"dec:magic_chest_debris","weight":1}
        ]
      }
    ]
  },
  "entities/enchant_illager_gear": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:diamond_sword","weight":1,"apply":[["enchant_with_levels",{"levels":50,"treasure":true}]]}]
      }
    ]
  },
  "entities/end_stone_golem": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:end_stone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]}]
      },
      {
        rolls: {"min":3,"max":5},
        choices: [
          {"item":"dec:coal_nugget","weight":12,"apply":[["set_count",{"count":{"min":3,"max":6}}]]},
          {"item":"minecraft:iron_nugget","weight":8,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:gold_nugget","weight":4,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:diamond_nugget","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:coal_ore","weight":11,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:iron_ore","weight":7,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:gold_ore","weight":3,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:diamond_ore","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:red_flower","weight":2}
        ]
      }
    ]
  },
  "entities/ender_pearl": {"pools":[{"rolls":1,"choices":[{"item":"minecraft:ender_pearl"}]}]},
  "entities/ender_snail": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:ender_core","weight":1},
          {
            item: "dec:ender_powder",
            weight: 1,
            apply: [["set_count",{"count":{"min":1,"max":3}}],["looting_enchant",{"count":{"min":1,"max":2}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "dec:ender_substance",
            weight: 1,
            apply: [["set_count",{"count":{"min":1,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/ender_snake": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:ender_bone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}]},
      {
        rolls: {"min":1,"max":2},
        choices: [
          {"item":"dec:ender_core","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:ender_powder","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"dec:ender_substance","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "entities/escaped_soul": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:ghost_dagger","weight":1},
          {"item":"dec:ghost_sickle","weight":1},
          {"item":"dec:ghost_summoner","weight":1},
          {"item":"dec:ghost_sword","weight":1}
        ]
      },
      {
        rolls: 1,
        choices: [{"item":"dec:ghost_essence","weight":1,"apply":[["set_count",{"count":{"min":2,"max":3}}]]}]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:netherstar","weight":3,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:ghost_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:ice_heart","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      }
    ]
  },
  "entities/everlasting_winter_ghast": {
    pools: [
      {
        rolls: {"min":2,"max":3},
        choices: [
          {"item":"dec:ice_hook_rope","weight":1,"apply":[["set_count",{"count":{"min":10,"max":20}}]]},
          {"item":"dec:snowball_magic_book","weight":2,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:frozen_ball","weight":2,"apply":[["set_count",{"count":{"min":43,"max":124}}]]},
          {"item":"dec:grapeshot_frozen_ball","weight":1,"apply":[["set_count",{"count":{"min":43,"max":124}}]]}
        ]
      },
      {
        rolls: {"min":3,"max":4},
        choices: [
          {"item":"minecraft:snow","weight":5,"apply":[["set_count",{"count":{"min":21,"max":46}}]]},
          {"item":"dec:ice_rod","weight":4,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:ice_heart","weight":3,"apply":[["set_count",{"count":{"min":2,"max":4}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [{"item":"dec:everlasting_winter_ingot","weight":1,"apply":[["set_count",{"count":{"min":6,"max":12}}]]}]
      },
      {"rolls":1,"choices":[{"item":"dec:frozen_power","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}]}
    ]
  },
  "entities/everlasting_winter_ghast_blizzard_staff_gear": {"pools":[{"rolls":1,"choices":[{"item":"dec:blizzard_staff","weight":1}]}]},
  "entities/everlasting_winter_ghast_staff_gear": {"pools":[{"rolls":1,"choices":[{"item":"dec:everlasting_winter_staff","weight":1}]}]},
  "entities/everlasting_winter_ghast_sword_gear": {"pools":[{"rolls":1,"choices":[{"item":"dec:everlasting_winter_sword","weight":1}]}]},
  "entities/evil_snow_man": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:snowball","weight":1,"apply":[["set_count",{"count":{"min":0,"max":3}}]]}]
      }
    ]
  },
  "entities/frank_equipment": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:iron_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]}]},
      {"rolls":1,"choices":[{"loot_table":"loot_tables/entities/armor_set_frank.json"}]}
    ]
  },
  "entities/frozen_heart": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:frozen_power_debris"}]},
      {"rolls":1,"choices":[{"item":"dec:ice_heart"}]},
      {
        rolls: 1,
        choices: [{"item":"minecraft:snowball","weight":1,"apply":[["set_count",{"count":{"min":1,"max":36}}]]}]
      },
      {
        rolls: 2,
        choices: [
          {"item":"dec:ice_cream","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:ice_rod","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:ice_nugget","weight":4,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:ice_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:snowball_magic_book","weight":1}
        ]
      }
    ]
  },
  "entities/frozen_spider": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:string",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:snowball",
            weight: 49,
            apply: [["set_count",{"count":{"min":0,"max":3}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {"item":"dec:ice_cream","weight":1}
        ]
      },
      {
        rolls: 1,
        when: [{"condition":"killed_by_player"}],
        choices: [
          {
            item: "minecraft:spider_eye",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/gargoyle": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:coal_nugget",
            weight: 9,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "dec:mysterious_key_debris",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/gingerbread_man": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:gingerbread_sword","weight":1}]},
      {
        choices: [{"loot_table":"loot_tables/entities/armor_christmas.json"}],
        tiers: {"initial_range":1,"bonus_rolls":1,"bonus_chance":0.7}
      }
    ]
  },
  "entities/goblin": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:leather",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"dec:gold_ring","weight":1},
          {"item":"dec:coal_nugget","weight":12,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:iron_nugget","weight":8,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:gold_nugget","weight":4,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:diamond_nugget","weight":2,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"minecraft:coal_ore","weight":11,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"minecraft:iron_ore","weight":7,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"minecraft:gold_ore","weight":3,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}
        ]
      }
    ]
  },
  "entities/goblin_gear": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:cudgel","weight":90,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:fang_mace","weight":40,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"minecraft:wooden_sword","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"minecraft:stone_sword","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"minecraft:iron_sword","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"minecraft:golden_sword","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"minecraft:diamond_sword","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:amethyst_sword","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:steel_sword","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:emerald_sword","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:lapis_sword","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"minecraft:copper_sword","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:long_bread","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:amethyst_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:copper_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:diamond_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:emerald_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:golden_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:iron_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:long_bread","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:stone_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:lapis_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:steel_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:wooden_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:copper_sickle","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:diamond_sickle","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:gold_sickle","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]},
          {"item":"dec:steel_sickle","weight":1,"apply":[["enchant_random_gear",{"chance":0.5}]]}
        ]
      }
    ]
  },
  "entities/goblin_sniper": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:leather",
            weight: 4,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {"item":"dec:hunter_bullet_bag","weight":1}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"dec:coal_nugget","weight":12,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:iron_nugget","weight":8,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:gold_nugget","weight":4,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:diamond_nugget","weight":2,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"minecraft:coal_ore","weight":11,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"minecraft:iron_ore","weight":7,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"minecraft:gold_ore","weight":3,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}
        ]
      }
    ]
  },
  "entities/goblin_sniper_gear": {"pools":[{"rolls":1,"choices":[{"item":"dec:flintlock_pro","weight":1}]}]},
  "entities/goblin_wizard": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:leather",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"dec:alchemic_stone","weight":3},
          {"item":"dec:coal_nugget","weight":12,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:iron_nugget","weight":8,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:gold_nugget","weight":4,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:diamond_nugget","weight":2,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"minecraft:coal_ore","weight":11,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"minecraft:iron_ore","weight":7,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"minecraft:gold_ore","weight":3,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}
        ]
      }
    ]
  },
  "entities/goblin_wizard_gear": {"pools":[{"rolls":1,"choices":[{"item":"dec:golden_staff","weight":1}]}]},
  "entities/host_of_deep": {
    pools: [
      {
        rolls: 2,
        choices: [
          {"item":"dec:echo_of_deep","weight":1},
          {"item":"dec:sword_of_deep","weight":1},
          {"item":"dec:deep_staff","weight":1},
          {"item":"dec:void_whispering_dagger","weight":1}
        ]
      },
      {
        rolls: 2,
        choices: [
          {"item":"minecraft:netherite_scrap","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:crimson_fungus","weight":1,"apply":[["set_count",{"count":{"min":5,"max":9}}]]},
          {"item":"minecraft:crimson_stem","weight":1,"apply":[["set_count",{"count":{"min":12,"max":32}}]]},
          {"item":"minecraft:nether_wart_block","weight":1,"apply":[["set_count",{"count":{"min":5,"max":13}}]]},
          {"item":"dec:deep_dandelion_crop","weight":1}
        ]
      }
    ]
  },
  "entities/host_of_deep_gear": {"pools":[{"rolls":1,"choices":[{"item":"dec:sword_of_deep","weight":1}]}]},
  "entities/ice_blaze": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:snowball",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [{"condition":"killed_by_player"}],
        choices: [
          {"item":"dec:magic_ice_cream","weight":1},
          {"item":"dec:ice_cream","weight":3},
          {"item":"dec:ice_heart","weight":10},
          {"item":"dec:ice_rod","weight":30},
          {"item":"dec:ice_nugget","weight":15},
          {"item":"dec:ice_ingot","weight":10},
          {"item":"dec:snowball_magic_book","weight":2}
        ]
      }
    ]
  },
  "entities/ice_monster": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:snowball","weight":1,"apply":[["set_count",{"count":{"min":3,"max":10}}]]}]
      },
      {
        rolls: 2,
        choices: [
          {"item":"minecraft:ice","weight":30},
          {"item":"dec:magic_ice_cream","weight":1},
          {"item":"dec:ice_cream","weight":3},
          {"item":"dec:ice_heart","weight":5},
          {"item":"dec:ice_nugget","weight":5},
          {"item":"dec:ice_ingot","weight":2}
        ]
      }
    ]
  },
  "entities/ice_spirit": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:snowball","weight":1,"apply":[["set_count",{"count":{"min":0,"max":2}}]]}]
      },
      {
        rolls: 1,
        choices: [
          {"item":"dec:magic_ice_cream","weight":1},
          {"item":"minecraft:ice","weight":30},
          {"item":"dec:ice_cream","weight":3}
        ]
      }
    ]
  },
  "entities/ice_wizard": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:snowball","weight":1,"apply":[["set_count",{"count":{"min":3,"max":7}}]]}]
      },
      {
        rolls: 2,
        choices: [
          {"item":"dec:magic_ice_cream","weight":1},
          {"item":"dec:ice_cream","weight":3},
          {"item":"dec:ice_heart","weight":10},
          {"item":"minecraft:ice","weight":20},
          {"item":"dec:ice_nugget","weight":15},
          {"item":"dec:ice_ingot","weight":10},
          {"item":"dec:frozen_staff","weight":1}
        ]
      }
    ]
  },
  "entities/ice_zombie": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:rotten_flesh","weight":3,"apply":[["set_count",{"count":{"min":0,"max":2}}]]},
          {"item":"dec:zombie_brain","weight":1,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:snowball","weight":19,"apply":[["set_count",{"count":{"min":0,"max":2}}]]},
          {"item":"dec:ice_heart","weight":2,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.025,"looting_multiplier":0.01}
        ],
        choices: [
          {"item":"dec:magic_ice_cream","weight":1},
          {"item":"dec:ice_cream","weight":3},
          {"item":"minecraft:iron_ingot","weight":10},
          {"item":"dec:ice_nugget","weight":10}
        ]
      }
    ]
  },
  "entities/illusioner_gear": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:bow",
            weight: 1,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.25}]]
          }
        ]
      }
    ]
  },
  "entities/jungle_spider": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:string",
            weight: 10,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "dec:poison_gland",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [{"condition":"killed_by_player"}],
        choices: [
          {
            item: "minecraft:spider_eye",
            weight: 10,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/king_of_pillager": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:iron_ingot",
            weight: 2,
            apply: [["set_count",{"count":{"min":3,"max":6}}],["looting_enchant",{"count":{"min":1,"max":2}}]]
          },
          {
            item: "minecraft:amethyst_shard",
            weight: 2,
            apply: [["set_count",{"count":{"min":3,"max":9}}],["looting_enchant",{"count":{"min":1,"max":2}}]]
          },
          {
            item: "dec:stream_stone",
            weight: 2,
            apply: [["set_count",{"count":{"min":1,"max":2}}],["looting_enchant",{"count":{"min":3,"max":7}}]]
          },
          {
            item: "minecraft:copper_ingot",
            weight: 3,
            apply: [["set_count",{"count":{"min":2,"max":7}}],["looting_enchant",{"count":{"min":1,"max":4}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:gold_ingot",
            weight: 3,
            apply: [["set_count",{"count":{"min":1,"max":3}}],["looting_enchant",{"count":{"min":1,"max":2}}]]
          },
          {"item":"minecraft:diamond","weight":1,"apply":[["looting_enchant",{"count":{"min":1,"max":1}}]]},
          {
            item: "minecraft:emerald",
            weight: 2,
            apply: [["set_count",{"count":{"min":1,"max":1}}],["looting_enchant",{"count":{"min":1,"max":2}}]]
          }
        ]
      },
      {
        rolls: 2,
        choices: [
          {"item":"dec:alchemic_stone","weight":1},
          {"item":"dec:illager_sword","weight":1},
          {"item":"dec:scimitar","weight":3},
          {"item":"dec:rapier","weight":3},
          {"item":"dec:village_guardian","weight":1}
        ]
      }
    ]
  },
  "entities/king_of_pillager_gear": {"pools":[{"rolls":1,"choices":[{"item":"dec:illager_sword","weight":1}]}]},
  "entities/lava_lizard": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:fire_heart","weight":5,"apply":[["set_count",{"count":{"min":0,"max":2}}]]},
          {"item":"minecraft:netherrack","weight":39,"apply":[["set_count",{"count":{"min":0,"max":2}}]]},
          {"item":"dec:lava_nugget","weight":1,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}
        ]
      }
    ]
  },
  "entities/leaves_golem": {
    pools: [
      {
        rolls: 2,
        choices: [
          {"item":"dec:eye_of_nature","weight":5,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:log","weight":5,"apply":[["set_count",{"count":{"min":5,"max":20}}]]},
          {"item":"minecraft:emerald","weight":4,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:emerald_nugget","weight":5,"apply":[["set_count",{"count":{"min":4,"max":12}}]]},
          {"item":"minecraft:leaves","weight":5,"apply":[["set_count",{"count":{"min":4,"max":12}}]]}
        ]
      },
      {
        rolls: 2,
        choices: [
          {"item":"dec:natural_ring","weight":1},
          {"item":"dec:herb_bag","weight":1},
          {"item":"dec:wood_helmet","weight":1},
          {"item":"dec:wood_chestplate","weight":1},
          {"item":"dec:wood_leggings","weight":1},
          {"item":"dec:wood_boots","weight":1},
          {"item":"dec:natural_spear","weight":1},
          {"item":"dec:leaves_knife","weight":3,"apply":[["set_count",{"count":{"min":11,"max":23}}]]},
          {"item":"dec:leaves_dagger","weight":2},
          {"item":"dec:poison_dart","weight":4,"apply":[["set_count",{"count":{"min":11,"max":23}}]]}
        ]
      }
    ]
  },
  "entities/life_insect": {"pools":[{"rolls":1,"choices":[{"item":"dec:health_nugget","weight":1}]}]},
  "entities/lurk_zombie": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:zombie_brain","weight":5,"apply":[["looting_enchant",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:bizarre_chilli_seeds","weight":1},
          {
            item: "minecraft:rotten_flesh",
            weight: 7,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.025,"looting_multiplier":0.01}
        ],
        choices: [
          {"item":"minecraft:iron_ingot","weight":3},
          {"item":"minecraft:carrot","weight":3},
          {"item":"minecraft:potato","weight":3},
          {"item":"dec:apple_juice","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:pine_cone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:lurk_grass","weight":1},
          {"item":"dec:lurk_bud_crop","weight":1},
          {"item":"dec:lurk_fruit_crop","weight":1},
          {"item":"dec:lurk_orchid_crop","weight":1},
          {"item":"dec:lurk_mushroom","weight":1},
          {"item":"dec:lurk_spring","weight":1},
          {"item":"dec:lurk_end_stone","weight":1},
          {"item":"dec:monitor","weight":1}
        ]
      }
    ]
  },
  "entities/mummy": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:zombie_brain","weight":1,"apply":[["looting_enchant",{"count":{"min":1,"max":1}}]]},
          {
            item: "minecraft:rotten_flesh",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:string",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.025,"looting_multiplier":0.01}
        ],
        choices: [
          {"item":"minecraft:iron_ingot","weight":1},
          {"item":"minecraft:carrot","weight":1},
          {"item":"minecraft:potato","weight":1}
        ]
      }
    ]
  },
  "entities/mummy_skeleton": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:arrow",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:bone",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [{"condition":"killed_by_player"}],
        choices: [
          {
            item: "minecraft:arrow",
            weight: 1,
            apply: [
              ["set_count",{"count":{"min":0,"max":1}}],
              ["looting_enchant",{"count":{"min":0,"max":1},"limit":1}],
              ["minecraft:set_data",{"data":27}]
            ],
            auxVal: 37
          }
        ]
      }
    ]
  },
  "entities/murloc": {"pools":[{"rolls":1,"choices":[{"loot_table":"loot_tables/gameplay/fishing/ocean_fish.json","weight":1}]}]},
  "entities/mystical_skeleton": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:arrow",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:bone",
            weight: 2,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:vine",
            weight: 1,
            apply: [["set_count",{"count":{"min":1,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [{"condition":"killed_by_player"}],
        choices: [
          {
            item: "minecraft:arrow",
            weight: 1,
            apply: [
              ["set_count",{"count":{"min":0,"max":1}}],
              ["looting_enchant",{"count":{"min":0,"max":1},"limit":1}],
              ["minecraft:set_data",{"data":26}]
            ],
            auxVal: 26
          }
        ]
      }
    ]
  },
  "entities/nautilus": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:nautilus_alive","weight":1,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}]
      }
    ]
  },
  "entities/nether_creeper": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:gunpowder","weight":1,"apply":[["looting_enchant",{"count":{"min":0,"max":4}}]]}]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.25,"looting_multiplier":0.1}
        ],
        choices: [{"item":"minecraft:netherrack","weight":1}]
      }
    ]
  },
  "entities/nether_golem": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:netherrack","weight":1,"apply":[["set_count",{"count":{"min":10,"max":20}}]]}]
      },
      {
        rolls: 2,
        when: [{"condition":"killed_by_player"},{"condition":"random_chance_with_looting","chance":1,"looting_multiplier":1}],
        choices: [
          {"item":"minecraft:quartz","weight":1,"apply":[["set_count",{"count":{"min":10,"max":20}}]]},
          {"item":"minecraft:quartz_ore","weight":1,"apply":[["set_count",{"count":{"min":10,"max":20}}]]},
          {"item":"dec:lava_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      }
    ]
  },
  "entities/nether_phantom": {
    pools: [
      {
        rolls: 2,
        when: [{"condition":"killed_by_player"}],
        choices: [
          {
            item: "minecraft:phantom_membrane",
            weight: 10,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:netherrack",
            weight: 40,
            apply: [["set_count",{"count":{"min":2,"max":4}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {"item":"dec:health_nugget","weight":10},
          {"item":"dec:lava_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      }
    ]
  },
  "entities/nether_skeleton": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:coal",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:netherrack",
            weight: 99,
            apply: [["set_count",{"count":{"min":0,"max":5}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {"item":"dec:lava_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      },
      {"rolls":1,"choices":[{"item":"minecraft:bone","weight":1,"apply":[["set_count",{"count":{"min":0,"max":2}}]]}]}
    ]
  },
  "entities/nether_skeleton_gear": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:lava_sword","weight":1,"apply":[["looting_enchant",{"count":{"min":0,"max":0}}]]}]
      },
      {
        when: [
          {"condition":"random_difficulty_chance","default_chance":1,"peaceful":0.5,"easy":0.5},
          {"condition":"random_regional_difficulty_chance","max_chance":0.7}
        ],
        choices: [{"loot_table":"loot_tables/entities/armor_set_gold.json"}],
        tiers: {"initial_range":2,"bonus_rolls":3,"bonus_chance":0.095}
      }
    ]
  },
  "entities/nether_skeleton_wizard": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:coal",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:netherrack",
            weight: 99,
            apply: [["set_count",{"count":{"min":0,"max":5}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {"item":"dec:lava_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:bone",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/nether_skeleton_wizard_gear": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:god_of_sun","weight":1}]},
      {
        when: [
          {"condition":"random_difficulty_chance","default_chance":1,"peaceful":9,"easy":8},
          {"condition":"random_regional_difficulty_chance","max_chance":0.7}
        ],
        choices: [
          {"loot_table":"loot_tables/entities/armor_set_leather.json"},
          {"loot_table":"loot_tables/entities/armor_set_gold.json"},
          {"loot_table":"loot_tables/entities/armor_set_chain.json"},
          {"loot_table":"loot_tables/entities/armor_set_iron.json"},
          {"loot_table":"loot_tables/entities/armor_set_diamond.json"}
        ],
        tiers: {"initial_range":1,"bonus_rolls":3,"bonus_chance":0.7}
      }
    ]
  },
  "entities/obsidian_golem": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:obsidian","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}]
      },
      {
        rolls: {"min":3,"max":5},
        choices: [
          {"item":"dec:coal_nugget","weight":12,"apply":[["set_count",{"count":{"min":3,"max":6}}]]},
          {"item":"minecraft:iron_nugget","weight":8,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:gold_nugget","weight":4,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:diamond_nugget","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:coal_ore","weight":11,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:iron_ore","weight":7,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:gold_ore","weight":3,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:diamond_ore","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:red_flower","weight":2}
        ]
      }
    ]
  },
  "entities/piglin_barter": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:netherite_hoe","weight":5,"apply":[["set_damage",{"damage":{"min":0.1,"max":1}}]]},
          {"item":"minecraft:netherite_axe","weight":1,"apply":[["set_damage",{"damage":{"min":0.1,"max":1}}]]},
          {"item":"minecraft:netherite_sword","weight":1,"apply":[["set_damage",{"damage":{"min":0.1,"max":1}}]]},
          {"item":"minecraft:netherite_pickaxe","weight":1,"apply":[["set_damage",{"damage":{"min":0.1,"max":1}}]]},
          {"item":"minecraft:netherite_shovel","weight":1,"apply":[["set_damage",{"damage":{"min":0.1,"max":1}}]]},
          {"item":"minecraft:book","weight":1,"apply":[["enchant_with_levels",{"levels":50,"treasure":true}]]},
          {"item":"minecraft:book","weight":2,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:book","weight":3,"apply":[["enchant_with_levels",{"levels":20,"treasure":true}]]},
          {"item":"minecraft:book","weight":4,"apply":[["enchant_with_levels",{"levels":10,"treasure":true}]]},
          {
            item: "minecraft:book",
            weight: 5,
            apply: [["specific_enchants",{"enchants":[{"id":"soul_speed","level":[1,3]}]}]]
          },
          {
            item: "minecraft:iron_boots",
            weight: 40,
            apply: [["specific_enchants",{"enchants":[{"id":"soul_speed","level":[1,3]}]}]]
          },
          {"item":"minecraft:potion","weight":100,"apply":[["set_data",{"data":12}]]},
          {"item":"minecraft:splash_potion","weight":100,"apply":[["set_data",{"data":12}]]},
          {"item":"minecraft:iron_nugget","weight":100,"apply":[["set_count",{"count":{"min":9,"max":36}}]]},
          {"item":"minecraft:quartz","weight":200,"apply":[["set_count",{"count":{"min":8,"max":16}}]]},
          {"item":"minecraft:glowstone_dust","weight":200,"apply":[["set_count",{"count":{"min":5,"max":12}}]]},
          {"item":"minecraft:magma_cream","weight":200,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:ender_pearl","weight":200,"apply":[["set_count",{"count":{"min":4,"max":8}}]]},
          {"item":"minecraft:string","weight":200,"apply":[["set_count",{"count":{"min":8,"max":24}}]]},
          {"item":"minecraft:fireball","weight":400,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:gravel","weight":400,"apply":[["set_count",{"count":{"min":8,"max":16}}]]},
          {"item":"minecraft:leather","weight":400,"apply":[["set_count",{"count":{"min":4,"max":10}}]]},
          {"item":"minecraft:nether_brick","weight":400,"apply":[["set_count",{"count":{"min":4,"max":16}}]]},
          {"item":"minecraft:obsidian","weight":400},
          {"item":"minecraft:crying_obsidian","weight":400,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:soul_sand","weight":400,"apply":[["set_count",{"count":{"min":4,"max":16}}]]}
        ]
      }
    ]
  },
  "entities/piglin_brute": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:porkchop",
            weight: 45,
            apply: [
              ["set_count",{"count":{"min":1,"max":3}}],
              ["furnace_smelt",{"conditions":[{"condition":"entity_properties","entity":"this","properties":{"on_fire":true}}]}],
              ["looting_enchant",{"count":{"min":0,"max":1}}]
            ]
          },
          {"item":"dec:piglin_chestplate","weight":1},
          {"item":"dec:piglin_leggings","weight":1},
          {"item":"dec:gold_ring","weight":1},
          {
            item: "minecraft:book",
            weight: 3,
            apply: [["specific_enchants",{"enchants":[{"id":"soul_speed","level":[1,3]}]}]]
          }
        ]
      }
    ]
  },
  "entities/pirate": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:emerald",
            weight: 17,
            apply: [["set_count",{"count":{"min":0,"max":3}}],["looting_enchant",{"count":{"min":1,"max":4}}]]
          },
          {"item":"dec:pirate_bullet_bag","weight":1}
        ]
      }
    ]
  },
  "entities/pirate_melee_gear": {"pools":[{"rolls":1,"choices":[{"item":"dec:scimitar"}]}]},
  "entities/pirate_ranged_gear": {"pools":[{"rolls":1,"choices":[{"item":"dec:short_flintlock"}]}]},
  "entities/predators": {
    pools: [
      {
        rolls: {"min":2,"max":3},
        choices: [
          {"item":"minecraft:rotten_flesh","weight":1,"apply":[["set_count",{"count":{"min":4,"max":7}}]]},
          {"item":"minecraft:bone","weight":1,"apply":[["set_count",{"count":{"min":4,"max":7}}]]},
          {"item":"minecraft:mutton","weight":1,"apply":[["set_count",{"count":{"min":3,"max":4}}]]},
          {"item":"minecraft:beef","weight":1,"apply":[["set_count",{"count":{"min":3,"max":4}}]]}
        ]
      },
      {
        rolls: {"min":1,"max":2},
        choices: [
          {"item":"dec:bat_staff","weight":4},
          {"item":"dec:dead_wood_dagger","weight":2},
          {"item":"dec:dead_wood_rapier","weight":2},
          {"item":"dec:giant_bat_wings","weight":1}
        ]
      }
    ]
  },
  "entities/radiate_creeper": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:gunpowder",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.025,"looting_multiplier":0.01}
        ],
        choices: [{"item":"dec:uranium","weight":100},{"item":"dec:high_concentration_uranium","weight":20}]
      },
      {
        rolls: 1,
        when: [{"condition":"killed_by_entity","entity_type":"minecraft:skeleton"}],
        choices: [
          {"item":"minecraft:record_13"},
          {"item":"minecraft:record_cat"},
          {"item":"minecraft:record_blocks"},
          {"item":"minecraft:record_chirp"},
          {"item":"minecraft:record_far"},
          {"item":"minecraft:record_mall"},
          {"item":"minecraft:record_mellohi"},
          {"item":"minecraft:record_stal"},
          {"item":"minecraft:record_strad"},
          {"item":"minecraft:record_ward"},
          {"item":"minecraft:record_11"},
          {"item":"minecraft:record_wait"}
        ]
      },
      {
        rolls: 1,
        when: [{"condition":"killed_by_entity","entity_type":"minecraft:stray"}],
        choices: [
          {"item":"minecraft:record_13"},
          {"item":"minecraft:record_cat"},
          {"item":"minecraft:record_blocks"},
          {"item":"minecraft:record_chirp"},
          {"item":"minecraft:record_far"},
          {"item":"minecraft:record_mall"},
          {"item":"minecraft:record_mellohi"},
          {"item":"minecraft:record_stal"},
          {"item":"minecraft:record_strad"},
          {"item":"minecraft:record_ward"},
          {"item":"minecraft:record_11"},
          {"item":"minecraft:record_wait"}
        ]
      }
    ]
  },
  "entities/radiate_enderman": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:ender_pearl",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/radiate_skeleton": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:bone",
            weight: 1,
            apply: [["set_count",{"count":{"min":1,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.025,"looting_multiplier":0.01}
        ],
        choices: [{"item":"dec:uranium","weight":100},{"item":"dec:high_concentration_uranium","weight":20}]
      }
    ]
  },
  "entities/radiate_spider": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:string",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:spider_eye",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.025,"looting_multiplier":0.01}
        ],
        choices: [{"item":"dec:uranium","weight":100},{"item":"dec:high_concentration_uranium","weight":20}]
      }
    ]
  },
  "entities/ruined_muddy_brushable_block": {
    pools: [
      {
        rolls: {"min":1,"max":1},
        choices: [
          {"item":"minecraft:snort_pottery_sherd","weight":1},
          {"item":"minecraft:angler_pottery_sherd","weight":1},
          {"item":"minecraft:shelter_pottery_sherd","weight":1},
          {"item":"minecraft:stone_axe","weight":1},
          {"item":"minecraft:emerald","weight":2},
          {"item":"dec:soybean","weight":2},
          {"item":"minecraft:wooden_hoe","weight":2},
          {"item":"minecraft:coal","weight":2},
          {"item":"minecraft:gold_nugget","weight":2},
          {"item":"minecraft:sniffer_egg","weight":1},
          {"item":"dec:decrepit_atlantis","weight":1},
          {"item":"dec:alchemic_stone","weight":1},
          {"item":"dec:stones_bag","weight":1}
        ]
      }
    ]
  },
  "entities/rumorer": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:small_stone","weight":2,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:leather","weight":4,"apply":[["set_count",{"count":{"min":0,"max":2}}]]},
          {"item":"minecraft:coal","weight":1,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}
        ]
      }
    ]
  },
  "entities/sardine": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:sardine","weight":1}]},
      {
        rolls: 1,
        when: [{"condition":"random_chance_with_looting","chance":0.25,"looting_multiplier":0.01}],
        choices: [{"item":"minecraft:bone","weight":1,"apply":[["looting_enchant",{"count":{"min":1,"max":2}}]]}]
      }
    ]
  },
  "entities/saucer": {
    pools: [
      {
        rolls: 2,
        choices: [
          {
            item: "minecraft:iron_nugget",
            weight: 4,
            apply: [["set_count",{"count":{"min":2,"max":5}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:iron_ingot",
            weight: 3,
            apply: [["set_count",{"count":{"min":1,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {"item":"minecraft:glass","weight":4,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}
        ]
      }
    ]
  },
  "entities/sea_urchin": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:sea_urchin","weight":3,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"dec:pollution_algae","weight":1,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}
        ]
      }
    ]
  },
  "entities/shadow_archer_gear": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:bow","weight":1,"apply":[["enchant_with_levels",{"levels":50,"treasure":true}]]}]
      }
    ]
  },
  "entities/shadow_crystal_fail": {"pools":[{"rolls":1,"choices":[{"item":"dec:shadow_crystal","weight":1}]}]},
  "entities/shadow_of_deep": {"pools":[{"rolls":1,"choices":[{"item":"dec:mind_controller","weight":1}]}]},
  "entities/shadow_skeleton": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:arrow",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]],
            auxVal: 37
          },
          {
            item: "minecraft:arrow",
            weight: 2,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "dec:ender_bone",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/shadow_zombie": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:rotten_flesh",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/shulker": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:shulker_shell",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "dec:ender_substance",
            weight: 1,
            apply: [["set_count",{"count":{"min":1,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/simple_car": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:steel_ingot","weight":1,"apply":[["looting_enchant",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:flint_and_steel","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:iron_ingot","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]},
          {"item":"minecraft:minecart","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      }
    ]
  },
  "entities/simple_glider": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:steel_ingot","weight":1,"apply":[["looting_enchant",{"count":{"min":3,"max":4}}]]},
          {"item":"minecraft:flint_and_steel","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:iron_ingot","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]},
          {"item":"minecraft:minecart","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      }
    ]
  },
  "entities/skeleton_assassin_iron_dart_": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:iron_dart",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:bone",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/skeleton_assassin_iron_dart_gear": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:iron_dart","weight":1}]},
      {
        when: [
          {"condition":"random_difficulty_chance","default_chance":1,"peaceful":9,"easy":8},
          {"condition":"random_regional_difficulty_chance","max_chance":0.9}
        ],
        choices: [
          {"loot_table":"loot_tables/entities/armor_set_chain.json"},
          {"loot_table":"loot_tables/entities/armor_set_iron.json"},
          {"loot_table":"loot_tables/entities/armor_set_diamond.json"}
        ],
        tiers: {"initial_range":1,"bonus_rolls":3,"bonus_chance":0.8}
      }
    ]
  },
  "entities/skeleton_assassin_poison_dart": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:poison_dart",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:bone",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/skeleton_assassin_poison_dart_gear": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:poison_dart","weight":1}]},
      {
        when: [
          {"condition":"random_difficulty_chance","default_chance":1,"peaceful":9,"easy":8},
          {"condition":"random_regional_difficulty_chance","max_chance":0.9}
        ],
        choices: [
          {"loot_table":"loot_tables/entities/armor_set_chain.json"},
          {"loot_table":"loot_tables/entities/armor_set_iron.json"},
          {"loot_table":"loot_tables/entities/armor_set_diamond.json"}
        ],
        tiers: {"initial_range":1,"bonus_rolls":3,"bonus_chance":0.8}
      }
    ]
  },
  "entities/skeleton_gear": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:bow","weight":2,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:bow","weight":1}
        ]
      },
      {
        when: [
          {"condition":"random_difficulty_chance","default_chance":1,"peaceful":9,"easy":8},
          {"condition":"random_regional_difficulty_chance","max_chance":0.7}
        ],
        choices: [
          {"loot_table":"loot_tables/entities/armor_set_leather.json"},
          {"loot_table":"loot_tables/entities/armor_set_gold.json"},
          {"loot_table":"loot_tables/entities/armor_set_chain.json"},
          {"loot_table":"loot_tables/entities/armor_set_iron.json"},
          {"loot_table":"loot_tables/entities/armor_set_diamond.json"}
        ],
        tiers: {"initial_range":1,"bonus_rolls":3,"bonus_chance":0.8}
      }
    ]
  },
  "entities/skeleton_knight_commander_gear": {"pools":[{"rolls":1,"choices":[{"loot_table":"loot_tables/entities/armor_set_knight.json"}]}]},
  "entities/skeleton_knight_commander_melee_gear": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:scimitar","weight":2,"apply":[["enchant_with_levels",{"levels":10,"treasure":true}]]}]
      }
    ]
  },
  "entities/skeleton_knight_commander_ranged_gear": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:bow","weight":2,"apply":[["enchant_with_levels",{"levels":50,"treasure":true}]]}]
      }
    ]
  },
  "entities/skeleton_warrior_gear": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:bone_sword","weight":2,"apply":[["enchant_with_levels",{"levels":10,"treasure":false}]]},
          {"item":"dec:bone_sword","weight":1}
        ]
      },
      {
        when: [
          {"condition":"random_difficulty_chance","default_chance":1,"peaceful":9,"easy":8},
          {"condition":"random_regional_difficulty_chance","max_chance":0.7}
        ],
        choices: [
          {"loot_table":"loot_tables/entities/armor_set_leather.json"},
          {"loot_table":"loot_tables/entities/armor_set_gold.json"},
          {"loot_table":"loot_tables/entities/armor_set_chain.json"},
          {"loot_table":"loot_tables/entities/armor_set_iron.json"},
          {"loot_table":"loot_tables/entities/armor_set_diamond.json"}
        ],
        tiers: {"initial_range":1,"bonus_rolls":3,"bonus_chance":0.7}
      }
    ]
  },
  "entities/skeleton_wizard": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:copper_ingot",
            weight: 1,
            apply: [["set_count",{"count":{"min":1,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:bone",
            weight: 99,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:copper_nugget",
            weight: 4,
            apply: [["set_count",{"count":{"min":1,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/skeleton_wizard_gear": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:wooden_staff","weight":1}]},
      {
        when: [
          {"condition":"random_difficulty_chance","default_chance":1,"peaceful":9,"easy":8},
          {"condition":"random_regional_difficulty_chance","max_chance":0.7}
        ],
        choices: [
          {"loot_table":"loot_tables/entities/armor_set_leather.json"},
          {"loot_table":"loot_tables/entities/armor_set_gold.json"},
          {"loot_table":"loot_tables/entities/armor_set_chain.json"},
          {"loot_table":"loot_tables/entities/armor_set_iron.json"},
          {"loot_table":"loot_tables/entities/armor_set_diamond.json"}
        ],
        tiers: {"initial_range":1,"bonus_rolls":3,"bonus_chance":0.7}
      }
    ]
  },
  "entities/small_stone": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:small_stone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "entities/soldier_gear": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:iron_sword",
            weight: 1,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.1}]]
          }
        ]
      },
      {
        when: [
          {"condition":"random_difficulty_chance","default_chance":1,"peaceful":9,"easy":8},
          {"condition":"random_regional_difficulty_chance","max_chance":0.15}
        ],
        choices: [{"loot_table":"loot_tables/entities/armor_set_iron.json"}],
        tiers: {"initial_range":2,"bonus_rolls":3,"bonus_chance":1}
      }
    ]
  },
  "entities/soul_blaze": {
    pools: [
      {
        rolls: 1,
        when: [{"condition":"killed_by_player_or_pets"}],
        choices: [
          {
            item: "dec:soul_blaze_rod",
            weight: 2,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "dec:soul_fireball",
            weight: 1,
            apply: [["set_count",{"count":{"min":2,"max":4}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/soul_insect": {
    pools: [{"rolls":1,"choices":[{"item":"dec:soul","weight":1,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}]}]
  },
  "entities/soul_skeleton_gear": {"pools":[{"rolls":1,"choices":[{"item":"dec:soul_staff","weight":1}]}]},
  "entities/soul_soldier": {
    pools: [{"rolls":1,"choices":[{"item":"dec:soul","weight":1,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}]}]
  },
  "entities/soul_soldier_dagger_equipment": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:ghost_dagger","weight":1,"apply":[["enchant_with_levels",{"levels":10,"treasure":true}]]}]
      }
    ]
  },
  "entities/soul_soldier_sickle_or_sword_equipment": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:ghost_sword","weight":1,"apply":[["enchant_with_levels",{"levels":10,"treasure":true}]]},
          {"item":"dec:ghost_sickle","weight":1,"apply":[["enchant_with_levels",{"levels":10,"treasure":true}]]}
        ]
      }
    ]
  },
  "entities/soul_soldier_staff_equipment": {"pools":[{"rolls":1,"choices":[{"item":"dec:soul_staff","weight":1}]}]},
  "entities/soul_soldier_summon_equipment": {"pools":[{"rolls":1,"choices":[{"item":"dec:ghost_summoner","weight":1}]}]},
  "entities/star": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:star_debris","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]},
      {"rolls":1,"choices":[{"item":"dec:ash","weight":1,"apply":[["set_count",{"count":{"min":3,"max":6}}]]}]}
    ]
  },
  "entities/stone_golem": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:cobblestone","weight":1,"apply":[["set_count",{"count":{"min":10,"max":20}}]]}]
      },
      {
        rolls: {"min":1,"max":3},
        choices: [
          {"item":"dec:coal_nugget","weight":12,"apply":[["set_count",{"count":{"min":3,"max":6}}]]},
          {"item":"minecraft:iron_nugget","weight":8,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:gold_nugget","weight":4,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:diamond_nugget","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:coal_ore","weight":11,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:iron_ore","weight":7,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:gold_ore","weight":3,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:diamond_ore","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:red_flower","weight":2}
        ]
      }
    ]
  },
  "entities/stray": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:arrow",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:bone",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [{"condition":"killed_by_player"}],
        choices: [
          {
            item: "minecraft:arrow",
            weight: 200,
            apply: [
              ["set_count",{"count":{"min":0,"max":1}}],
              ["looting_enchant",{"count":{"min":0,"max":1},"limit":1}],
              ["minecraft:set_data",{"data":19}]
            ],
            auxVal: 19
          },
          {"item":"dec:stray_helmet","weight":1},
          {"item":"dec:stray_chestplate","weight":1},
          {"item":"dec:stray_leggings","weight":1}
        ]
      }
    ]
  },
  "entities/supply_package": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/template/armor.json","weight":1},
          {"loot_table":"loot_tables/template/weapon.json","weight":8},
          {"loot_table":"loot_tables/template/magic_recover.json","weight":1}
        ]
      }
    ]
  },
  "entities/swamp_drowned": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:rotten_flesh","weight":1,"apply":[["set_count",{"count":{"min":0,"max":2}}]]},
          {"item":"dec:zombie_brain","weight":1,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.25,"looting_multiplier":0.02}
        ],
        choices: [
          {"item":"dec:poison_bag","weight":3},
          {"item":"dec:pollution_algae","weight":7},
          {"item":"minecraft:vine","weight":3},
          {"item":"minecraft:waterlily","weight":3},
          {"item":"dec:rice","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]}
        ]
      }
    ]
  },
  "entities/swamp_golem": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:rotten_flesh","weight":1,"apply":[["set_count",{"count":{"min":2,"max":5}}]]}]
      },
      {
        rolls: 2,
        choices: [
          {"item":"dec:poison_bag","weight":10,"apply":[["set_count",{"count":{"min":7,"max":15}}]]},
          {"item":"dec:pollution_algae","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:vine","weight":2,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:waterlily","weight":2,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:rice","weight":2,"apply":[["set_count",{"count":{"min":3,"max":7}}]]}
        ]
      }
    ]
  },
  "entities/tnt_creeper": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:gunpowder","weight":1,"apply":[["looting_enchant",{"count":{"min":0,"max":3}}]]}]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.25,"looting_multiplier":0.1}
        ],
        choices: [{"item":"minecraft:tnt","weight":1}]
      }
    ]
  },
  "entities/tnt_snow_man": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:snowball","weight":19,"apply":[["set_count",{"count":{"min":0,"max":3}}]]},
          {"item":"minecraft:tnt","weight":1}
        ]
      }
    ]
  },
  "entities/tropicalfish": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:tropical_fish","weight":1}]},
      {
        rolls: 1,
        when: [{"condition":"random_chance_with_looting","chance":0.25,"looting_multiplier":0.01}],
        choices: [{"item":"minecraft:bone","weight":1,"apply":[["looting_enchant",{"count":{"min":1,"max":2}}]]}]
      }
    ]
  },
  "entities/vampire_bat": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "dec:bat_wing",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      }
    ]
  },
  "entities/vindication_illager": {
    pools: [
      {
        rolls: 1,
        when: [{"condition":"killed_by_player"}],
        choices: [
          {
            item: "minecraft:emerald",
            weight: 47,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {"item":"dec:gray_shoes","weight":1},
          {"item":"dec:jacket","weight":1},
          {"item":"dec:striped_pants","weight":1}
        ]
      }
    ]
  },
  "entities/vindicator_gear": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:iron_axe",
            weight: 30,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.25}]]
          },
          {
            item: "minecraft:stone_axe",
            weight: 4,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.25}]]
          },
          {
            item: "minecraft:golden_axe",
            weight: 3,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:diamond_axe",
            weight: 1,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.25}]]
          },
          {
            item: "minecraft:wooden_axe",
            weight: 5,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.25}]]
          }
        ]
      }
    ]
  },
  "entities/warden": {
    pools: [
      {"rolls":2,"choices":[{"item":"minecraft:sculk_catalyst"}]},
      {
        rolls: 2,
        choices: [
          {"item":"minecraft:echo_shard","weight":6,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:disc_fragment_5","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:warden_sword","weight":1},
          {"item":"dec:time_compass","weight":1},
          {
            item: "minecraft:book",
            weight: 2,
            apply: [["specific_enchants",{"enchants":[{"id":"swift_sneak","level":[1,3]}]}]]
          }
        ]
      }
    ]
  },
  "entities/warped_skeleton": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:coal","weight":36,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {
            item: "dec:wither_substance",
            weight: 2,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:twisting_vines",
            weight: 20,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:bone",
            weight: 36,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.025,"looting_multiplier":0.02}
        ],
        choices: [{"item":"minecraft:skull","weight":1,"apply":[["set_data",{"data":1}]]}]
      }
    ]
  },
  "entities/warped_skeleton_gear": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:stone_axe","weight":2,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:stone_axe","weight":1}
        ]
      }
    ]
  },
  "entities/watcher_attack_equipment": {
    pools: [
      {
        rolls: 1,
        when: [{"condition":"random_regional_difficulty_chance","max_chance":1}],
        choices: [
          {"item":"minecraft:iron_sword","weight":1,"apply":[["enchant_random_gear",{"chance":0.9}]]},
          {"item":"minecraft:iron_axe","weight":1,"apply":[["enchant_random_gear",{"chance":0.9}]]},
          {"item":"dec:iron_sickle","weight":1,"apply":[["enchant_random_gear",{"chance":0.9}]]},
          {"item":"dec:iron_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.9}]]},
          {"item":"minecraft:diamond_sword","weight":1,"apply":[["enchant_random_gear",{"chance":0.9}]]},
          {"item":"dec:diamond_sickle","weight":1,"apply":[["enchant_random_gear",{"chance":0.9}]]},
          {"item":"dec:diamond_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.9}]]},
          {"item":"minecraft:diamond_axe","weight":5,"apply":[["enchant_random_gear",{"chance":0.9}]]},
          {"item":"dec:steel_sword","weight":1,"apply":[["enchant_random_gear",{"chance":0.9}]]},
          {"item":"dec:steel_dagger","weight":1,"apply":[["enchant_random_gear",{"chance":0.9}]]},
          {"item":"dec:steel_sickle","weight":1,"apply":[["enchant_random_gear",{"chance":0.9}]]},
          {"item":"dec:steel_battleaxe","weight":1,"apply":[["enchant_random_gear",{"chance":0.9}]]}
        ]
      },
      {
        when: [
          {"condition":"random_difficulty_chance","default_chance":1,"peaceful":9,"easy":8},
          {"condition":"random_regional_difficulty_chance","max_chance":0.9}
        ],
        choices: [
          {"loot_table":"loot_tables/entities/armor_set_chain.json"},
          {"loot_table":"loot_tables/entities/armor_set_iron.json"},
          {"loot_table":"loot_tables/entities/armor_set_diamond.json"}
        ],
        tiers: {"initial_range":1,"bonus_rolls":3,"bonus_chance":0.8}
      }
    ]
  },
  "entities/watcher_shield_equipment": {
    pools: [
      {"rolls":1,"choices":[{"item":"minecraft:shield","weight":1,"apply":[["enchant_random_gear",{"chance":0.9}]]}]},
      {
        when: [
          {"condition":"random_difficulty_chance","default_chance":1,"peaceful":9,"easy":8},
          {"condition":"random_regional_difficulty_chance","max_chance":0.9}
        ],
        choices: [
          {"loot_table":"loot_tables/entities/armor_set_chain.json"},
          {"loot_table":"loot_tables/entities/armor_set_iron.json"},
          {"loot_table":"loot_tables/entities/armor_set_diamond.json"}
        ],
        tiers: {"initial_range":1,"bonus_rolls":3,"bonus_chance":0.8}
      }
    ]
  },
  "entities/witch": {
    pools: [
      {
        rolls: {"min":1,"max":3},
        choices: [
          {
            item: "minecraft:glowstone_dust",
            weight: 10,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:sugar",
            weight: 10,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:redstone",
            weight: 10,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:spider_eye",
            weight: 10,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:glass_bottle",
            weight: 10,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:gunpowder",
            weight: 10,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {
            item: "minecraft:stick",
            weight: 20,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {"item":"dec:witch_hat","weight":1}
        ]
      }
    ]
  },
  "entities/wither_skeleton": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:coal",
            weight: 36,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "dec:wither_substance",
            weight: 2,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:bone",
            weight: 36,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.025,"looting_multiplier":0.02}
        ],
        choices: [{"item":"minecraft:skull","weight":1,"apply":[["set_data",{"data":1}]]}]
      }
    ]
  },
  "entities/wither_skeleton_gear": {
    pools: [
      {
        rolls: 1,
        when: [{"condition":"random_regional_difficulty_chance","max_chance":1}],
        choices: [
          {
            item: "minecraft:iron_sword",
            weight: 10,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.25}]]
          },
          {
            item: "minecraft:stone_sword",
            weight: 20,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.25}]]
          },
          {
            item: "minecraft:wooden_sword",
            weight: 20,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.25}]]
          },
          {
            item: "minecraft:golden_sword",
            weight: 15,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:diamond_sword",
            weight: 1,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.25}]]
          }
        ]
      }
    ]
  },
  "entities/zombie": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:zombie_brain","weight":5,"apply":[["looting_enchant",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:soybean","weight":1},
          {
            item: "minecraft:rotten_flesh",
            weight: 7,
            apply: [["set_count",{"count":{"min":0,"max":2}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.025,"looting_multiplier":0.01}
        ],
        choices: [
          {"item":"minecraft:iron_ingot","weight":3},
          {"item":"minecraft:carrot","weight":3},
          {"item":"minecraft:potato","weight":3},
          {"item":"dec:apple_juice","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:pine_cone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "entities/zombie_equipment": {
    pools: [
      {
        rolls: 1,
        when: [{"condition":"random_regional_difficulty_chance","max_chance":0.8}],
        choices: [
          {
            item: "minecraft:wooden_sword",
            weight: 100,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:wooden_pickaxe",
            weight: 100,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:wooden_shovel",
            weight: 100,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:wooden_hoe",
            weight: 100,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:wooden_axe",
            weight: 100,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:stone_sword",
            weight: 70,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:stone_pickaxe",
            weight: 70,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:stone_axe",
            weight: 70,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:stone_hoe",
            weight: 70,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:stone_shovel",
            weight: 70,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:iron_sword",
            weight: 50,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:iron_shovel",
            weight: 50,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:iron_pickaxe",
            weight: 50,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:iron_axe",
            weight: 50,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:iron_hoe",
            weight: 50,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:golden_sword",
            weight: 20,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:golden_shovel",
            weight: 20,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:golden_pickaxe",
            weight: 20,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:golden_axe",
            weight: 20,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:golden_hoe",
            weight: 20,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:diamond_sword",
            weight: 5,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:diamond_shovel",
            weight: 5,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:diamond_pickaxe",
            weight: 5,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:diamond_axe",
            weight: 5,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:diamond_hoe",
            weight: 5,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          }
        ]
      },
      {
        when: [
          {"condition":"random_difficulty_chance","default_chance":1,"peaceful":9,"easy":8},
          {"condition":"random_regional_difficulty_chance","max_chance":0.7}
        ],
        choices: [
          {"loot_table":"loot_tables/entities/armor_set_leather.json"},
          {"loot_table":"loot_tables/entities/armor_set_gold.json"},
          {"loot_table":"loot_tables/entities/armor_set_chain.json"},
          {"loot_table":"loot_tables/entities/armor_set_iron.json"},
          {"loot_table":"loot_tables/entities/armor_set_diamond.json"}
        ],
        tiers: {"initial_range":1,"bonus_rolls":3,"bonus_chance":0.8}
      }
    ]
  },
  "entities/zombie_fish_large": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:zombie_fish","weight":1}]},
      {
        rolls: 1,
        when: [{"condition":"random_chance_with_looting","chance":0.25,"looting_multiplier":0.01}],
        choices: [
          {
            item: "minecraft:bone",
            weight: 2,
            apply: [["set_count",{"count":{"min":1,"max":2}}],["looting_enchant",{"count":{"min":1,"max":2}}]]
          }
        ]
      }
    ]
  },
  "entities/zombie_fish_normal": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:zombie_fish","weight":1}]},
      {
        rolls: 1,
        when: [{"condition":"random_chance_with_looting","chance":0.25,"looting_multiplier":0.01}],
        choices: [{"item":"minecraft:bone","weight":1,"apply":[["looting_enchant",{"count":{"min":1,"max":2}}]]}]
      }
    ]
  },
  "entities/zombie_pigman": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:zombie_brain","weight":1,"apply":[["looting_enchant",{"count":{"min":1,"max":1}}]]},
          {
            item: "minecraft:rotten_flesh",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:gold_nugget",
            weight: 1,
            apply: [["set_count",{"count":{"min":0,"max":1}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          }
        ]
      },
      {
        rolls: 1,
        when: [
          {"condition":"killed_by_player"},
          {"condition":"random_chance_with_looting","chance":0.025,"looting_multiplier":0.01}
        ],
        choices: [{"item":"minecraft:gold_ingot","weight":1}]
      }
    ]
  },
  "entities/zombie_pigman_gear": {
    pools: [
      {
        rolls: 1,
        when: [{"condition":"random_regional_difficulty_chance","max_chance":1}],
        choices: [
          {
            item: "minecraft:iron_sword",
            weight: 10,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.25}]]
          },
          {
            item: "minecraft:stone_sword",
            weight: 20,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.25}]]
          },
          {
            item: "minecraft:wooden_sword",
            weight: 20,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.25}]]
          },
          {
            item: "minecraft:golden_sword",
            weight: 30,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.5}]]
          },
          {
            item: "minecraft:diamond_sword",
            weight: 1,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.25}]]
          }
        ]
      }
    ]
  },
  "entities/zombie_warrior_gear": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:wooden_axe",
            weight: 10,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.1}]]
          },
          {
            item: "minecraft:iron_axe",
            weight: 8,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.1}]]
          },
          {
            item: "minecraft:golden_axe",
            weight: 2,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.9}]]
          },
          {
            item: "minecraft:stone_axe",
            weight: 15,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.1}]]
          },
          {
            item: "minecraft:diamond_axe",
            weight: 2,
            apply: [["looting_enchant",{"count":{"min":0,"max":1}}],["enchant_random_gear",{"chance":0.1}]]
          }
        ]
      },
      {
        when: [
          {"condition":"random_difficulty_chance","default_chance":1,"peaceful":8,"easy":9},
          {"condition":"random_regional_difficulty_chance","max_chance":0.8}
        ],
        choices: [
          {"loot_table":"loot_tables/entities/armor_set_leather.json"},
          {"loot_table":"loot_tables/entities/armor_set_gold.json"},
          {"loot_table":"loot_tables/entities/armor_set_chain.json"},
          {"loot_table":"loot_tables/entities/armor_set_iron.json"},
          {"loot_table":"loot_tables/entities/armor_set_diamond.json"}
        ],
        tiers: {"initial_range":2,"bonus_rolls":3,"bonus_chance":0.7}
      }
    ]
  }
};
