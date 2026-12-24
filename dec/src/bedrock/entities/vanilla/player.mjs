/** minecraft:player 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "minecraft:player",
  version: "1.11.0",
  egg: false,
  summon: false,
  experimental: false,
  settings: {},
  base: {
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    is_stackable: {},
    type_family: {"family":["player","real_player"]},
    is_hidden_when_invisible: {},
    loot: {"table":"loot_tables/empty.json"},
    health: {"value":10,"max":10},
    collision_box: {"width":0.6,"height":1.8},
    can_climb: {},
    movement: {"value":0.1},
    attack: {"damage":1},
    "player.saturation": {"value":20},
    "player.exhaustion": {"value":0,"max":4},
    "player.level": {"value":0,"max":24791},
    "player.experience": {"value":0,"max":1},
    breathable: {"totalSupply":10,"suffocateTime":-1,"inhaleTime":5,"generatesBubbles":true},
    nameable: {"alwaysShow":false,"allowNameTagRenaming":false},
    physics: {},
    insomnia: {"days_until_insomnia":3},
    rideable: {
      seat_count: 2,
      family_types: ["parrot_tame"],
      pull_in_entities: true,
      seats: [
        {"position":[0.4,-0.15,0.04],"min_rider_count":0,"max_rider_count":0,"lock_rider_rotation":0},
        {"position":[-0.4,-0.15,0.04],"min_rider_count":1,"max_rider_count":2,"lock_rider_rotation":0}
      ]
    },
    scaffolding_climber: {},
    environment_sensor: [
      {
        on_environment: {
          filters: {"all_of":[{"test":"is_family","subject":"self","operator":"!=","value":"none"}]},
          event: "minecraft:become_normal"
        }
      },
      {
        filters: {
          all_of: [
            {"test":"has_mob_effect","subject":"self","value":"bad_omen"},
            {"test":"is_in_village","subject":"self","value":true}
          ]
        },
        event: "minecraft:trigger_raid"
      },
      {
        on_environment: {"filters":{"all_of":[{"test":"has_tag","subject":"self","value":"hpl1"}]},"event":"minecraft:become_hpl1"}
      },
      {
        on_environment: {"filters":{"all_of":[{"test":"has_tag","subject":"self","value":"hpl2"}]},"event":"minecraft:become_hpl2"}
      },
      {
        on_environment: {"filters":{"all_of":[{"test":"has_tag","subject":"self","value":"hpl3"}]},"event":"minecraft:become_hpl3"}
      },
      {
        on_environment: {"filters":{"all_of":[{"test":"has_tag","subject":"self","value":"hpl4"}]},"event":"minecraft:become_hpl4"}
      },
      {
        on_environment: {"filters":{"all_of":[{"test":"has_tag","subject":"self","value":"hpl5"}]},"event":"minecraft:become_hpl5"}
      },
      {
        on_environment: {"filters":{"all_of":[{"test":"has_tag","subject":"self","value":"hpl6"}]},"event":"minecraft:become_hpl6"}
      },
      {
        on_environment: {"filters":{"all_of":[{"test":"has_tag","subject":"self","value":"hpl7"}]},"event":"minecraft:become_hpl7"}
      },
      {
        on_environment: {"filters":{"all_of":[{"test":"has_tag","subject":"self","value":"hpl8"}]},"event":"minecraft:become_hpl8"}
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:lapis_dagger"}]},
          event: "minecraft:become_lapis_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:lapis_sword"}]},
          event: "minecraft:become_lapis_sword"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:emerald_dagger"}]},
          event: "minecraft:become_emerald_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:emerald_sword"}]},
          event: "minecraft:become_emerald_sword"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:steel_battleaxe"}]},
          event: "minecraft:become_steel_battleaxe"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:storm_battleaxe"}]},
          event: "minecraft:become_storm_battleaxe"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:leaves_dagger"}]},
          event: "minecraft:become_leaves_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:wooden_dagger"}]},
          event: "minecraft:become_wooden_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:stone_dagger"}]},
          event: "minecraft:become_stone_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:iron_dagger"}]},
          event: "minecraft:become_iron_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:golden_dagger"}]},
          event: "minecraft:become_golden_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:diamond_dagger"}]},
          event: "minecraft:become_diamond_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:everlasting_winter_dagger"}]},
          event: "minecraft:become_everlasting_winter_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:netherite_dagger"}]},
          event: "minecraft:become_netherite_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:ice_sword"}]},
          event: "minecraft:become_ice_sword"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:absolute_zero"}]},
          event: "minecraft:become_absolute_zero"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:steel_dagger"}]},
          event: "minecraft:become_steel_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:steel_sickle"}]},
          event: "minecraft:become_steel_sickle"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:netherite_sickle"}]},
          event: "minecraft:become_netherite_sickle"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:ghost_dagger"}]},
          event: "minecraft:become_ghost_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:wind_dagger"}]},
          event: "minecraft:become_wind_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:amethyst_dagger"}]},
          event: "minecraft:become_amethyst_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:ghost_sickle"}]},
          event: "minecraft:become_ghost_sickle"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:iron_sickle"}]},
          event: "minecraft:become_iron_sickle"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:gold_sickle"}]},
          event: "minecraft:become_gold_sickle"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:diamond_sickle"}]},
          event: "minecraft:become_diamond_sickle"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:everlasting_winter_sickle"}]},
          event: "minecraft:become_everlasting_winter_sickle"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:sharp_coral"}]},
          event: "minecraft:become_sharp_coral"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:coral_sword"}]},
          event: "minecraft:become_coral_sword"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:blizzard_sword"}]},
          event: "minecraft:become_blizzard_sword"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:night_sword"}]},
          event: "minecraft:become_night_sword"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:copper_dagger"}]},
          event: "minecraft:become_copper_dagger"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:copper_sickle"}]},
          event: "minecraft:become_copper_sickle"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:copper_battleaxe"}]},
          event: "minecraft:become_copper_battleaxe"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:fire_totem"}]},
          event: "minecraft:become_fire_totem"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:ocean_totem"}]},
          event: "minecraft:become_ocean_totem"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:illager_sword"}]},
          event: "minecraft:become_illager_sword"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:vortex"}]},
          event: "minecraft:become_vortex"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:scale_sword"}]},
          event: "minecraft:become_scale_sword"
        }
      },
      {
        on_environment: {
          filters: {
            all_of: [
              {
                any_of: [
                  {"test":"has_equipment","subject":"self","domain":"hand","value":"dec:flintlock_pro"},
                  {"test":"has_equipment","subject":"self","domain":"hand","value":"dec:everlasting_winter_flintlock"},
                  {"test":"has_equipment","subject":"self","domain":"hand","value":"dec:ghost_flintlock"},
                  {"test":"has_equipment","subject":"self","domain":"hand","value":"dec:lava_flintlock"},
                  {"test":"has_equipment","subject":"self","domain":"hand","value":"dec:star_flintlock"},
                  {"test":"has_equipment","subject":"self","domain":"hand","value":"dec:storm_flintlock"}
                ]
              },
              {"test":"is_sneaking","subject":"self","operator":"equals","value":true}
            ]
          },
          event: "minecraft:become_flintlock_pro_spyglass"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:short_flintlock"}]},
          event: "minecraft:become_short_flintlock_speedup"
        }
      },
      {
        on_environment: {
          filters: {"all_of":[{"test":"has_equipment","subject":"self","domain":"hand","value":"dec:blood_sickle"}]},
          event: "minecraft:become_blood_sickle"
        }
      }
    ]
  },
  groups: {
    "minecraft:team_red_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_red"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_blue_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_blue"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_0_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_0"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_1_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_1"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_2_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_2"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_3_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_3"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_4_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_4"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_5_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_5"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_6_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_6"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_7_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_7"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_8_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_8"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_9_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_9"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_10_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_10"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_11_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_11"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_12_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_12"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_13_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_13"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_14_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_14"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:team_15_no_friendly_fire": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"has_tag","subject":"other","operator":"==","value":"team_15"}},
            deals_damage: false
          }
        ]
      }
    },
    "minecraft:hpl1": {"health":{"max":10}},
    "minecraft:hpl2": {"health":{"max":12}},
    "minecraft:hpl3": {"health":{"max":14}},
    "minecraft:hpl4": {"health":{"max":16}},
    "minecraft:hpl5": {"health":{"max":18}},
    "minecraft:hpl6": {"health":{"max":20}},
    "minecraft:hpl7": {"health":{"max":22}},
    "minecraft:hpl8": {"health":{"max":24}},
    "minecraft:normal_player": {"attack":{"damage":1},"movement":{"value":0.08},"underwater_movement":{"value":0.03}},
    "minecraft:short_flintlock_speedup_player": {"movement":{"value":0.09}},
    "minecraft:blood_sickle_player": {"movement":{"value":0.075}},
    "minecraft:night_sword_player": {"movement":{"value":0.09}},
    "minecraft:flintlock_pro_spyglass_player": {"movement":{"value":0.02}},
    "minecraft:fire_totem_player": {
      hurt_on_condition: {
        damage_conditions: [{"filters":{"test":"in_water_or_rain","operator":"==","value":true},"cause":"drowning","damage_per_tick":2}]
      }
    },
    "minecraft:ocean_totem_player": {
      hurt_on_condition: {
        damage_conditions: [
          {"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4},
          {"filters":{"test":"is_temperature_value","operator":">","value":1},"cause":"temperature","damage_per_tick":1}
        ]
      }
    },
    "minecraft:illager_sword_player": {"movement":{"value":0.095}},
    "minecraft:copper_dagger_player": {"movement":{"value":0.09}},
    "minecraft:copper_sickle_player": {"movement":{"value":0.07}},
    "minecraft:copper_battleaxe_player": {"movement":{"value":0.065}},
    "minecraft:vortex_player": {"underwater_movement":{"value":0.06}},
    "minecraft:scale_sword_player": {"underwater_movement":{"value":0.07}},
    "minecraft:sharp_coral_player": {"underwater_movement":{"value":0.04}},
    "minecraft:coral_sword_player": {"underwater_movement":{"value":0.05}},
    "minecraft:ice_sword_player": {"movement":{"value":0.09}},
    "minecraft:amethyst_dagger_player": {"movement":{"value":0.093}},
    "minecraft:wind_dagger_player": {"movement":{"value":0.095}},
    "minecraft:lapis_sword_player": {"movement":{"value":0.085}},
    "minecraft:lapis_dagger_player": {"movement":{"value":0.099}},
    "minecraft:emerald_sword_player": {"movement":{"value":0.085}},
    "minecraft:emerald_dagger_player": {"movement":{"value":0.095}},
    "minecraft:steel_battleaxe_player": {"movement":{"value":0.065}},
    "minecraft:storm_battleaxe_player": {"movement":{"value":0.07}},
    "minecraft:leaves_dagger_player": {"movement":{"value":0.09}},
    "minecraft:wooden_dagger_player": {"movement":{"value":0.09}},
    "minecraft:stone_dagger_player": {"movement":{"value":0.09}},
    "minecraft:iron_dagger_player": {"movement":{"value":0.09}},
    "minecraft:steel_dagger_player": {"movement":{"value":0.09}},
    "minecraft:golden_dagger_player": {"movement":{"value":0.097}},
    "minecraft:everlasting_winter_dagger_player": {"movement":{"value":0.09}},
    "minecraft:diamond_dagger_player": {"movement":{"value":0.09}},
    "minecraft:netherite_dagger_player": {"movement":{"value":0.09}},
    "minecraft:ghost_dagger_player": {"movement":{"value":0.09}},
    "minecraft:ghost_sickle_player": {"movement":{"value":0.07}},
    "minecraft:iron_sickle_player": {"movement":{"value":0.07}},
    "minecraft:gold_sickle_player": {"movement":{"value":0.07}},
    "minecraft:everlasting_winter_sickle_player": {"movement":{"value":0.07}},
    "minecraft:diamond_sickle_player": {"movement":{"value":0.07}},
    "minecraft:blizzard_sword_player": {"movement":{"value":0.1}},
    "minecraft:absolute_zero_player": {"movement":{"value":0.11}},
    "minecraft:steel_sickle_player": {"movement":{"value":0.075}},
    "minecraft:netherite_sickle_player": {"movement":{"value":0.075}},
    "minecraft:add_bad_omen": {
      spell_effects: {"add_effects":[{"effect":"bad_omen","duration":6000,"display_on_screen_animation":true}]},
      timer: {"time":[0,0],"looping":false,"time_down_event":{"event":"minecraft:clear_add_bad_omen","target":"self"}}
    },
    "minecraft:clear_bad_omen_spell_effect": {"spell_effects":{}},
    "minecraft:raid_trigger": {
      raid_trigger: {"triggered_event":{"event":"minecraft:remove_raid_trigger","target":"self"}},
      spell_effects: {"remove_effects":"bad_omen"}
    }
  },
  events: {
    "minecraft:become_no_team_friendly_fire": {
      remove: {
        component_groups: [
          "minecraft:team_0_no_friendly_fire",
          "minecraft:team_1_no_friendly_fire",
          "minecraft:team_2_no_friendly_fire",
          "minecraft:team_3_no_friendly_fire",
          "minecraft:team_4_no_friendly_fire",
          "minecraft:team_5_no_friendly_fire",
          "minecraft:team_6_no_friendly_fire",
          "minecraft:team_7_no_friendly_fire",
          "minecraft:team_8_no_friendly_fire",
          "minecraft:team_9_no_friendly_fire",
          "minecraft:team_10_no_friendly_fire",
          "minecraft:team_11_no_friendly_fire",
          "minecraft:team_12_no_friendly_fire",
          "minecraft:team_13_no_friendly_fire",
          "minecraft:team_14_no_friendly_fire",
          "minecraft:team_15_no_friendly_fire",
          "minecraft:team_red_no_friendly_fire",
          "minecraft:team_blue_no_friendly_fire"
        ]
      }
    },
    "minecraft:become_team_0_no_friendly_fire": {"add":{"component_groups":["minecraft:team_0_no_friendly_fire"]}},
    "minecraft:become_team_1_no_friendly_fire": {"add":{"component_groups":["minecraft:team_1_no_friendly_fire"]}},
    "minecraft:become_team_2_no_friendly_fire": {"add":{"component_groups":["minecraft:team_2_no_friendly_fire"]}},
    "minecraft:become_team_3_no_friendly_fire": {"add":{"component_groups":["minecraft:team_3_no_friendly_fire"]}},
    "minecraft:become_team_4_no_friendly_fire": {"add":{"component_groups":["minecraft:team_4_no_friendly_fire"]}},
    "minecraft:become_team_5_no_friendly_fire": {"add":{"component_groups":["minecraft:team_5_no_friendly_fire"]}},
    "minecraft:become_team_6_no_friendly_fire": {"add":{"component_groups":["minecraft:team_6_no_friendly_fire"]}},
    "minecraft:become_team_7_no_friendly_fire": {"add":{"component_groups":["minecraft:team_7_no_friendly_fire"]}},
    "minecraft:become_team_8_no_friendly_fire": {"add":{"component_groups":["minecraft:team_8_no_friendly_fire"]}},
    "minecraft:become_team_9_no_friendly_fire": {"add":{"component_groups":["minecraft:team_9_no_friendly_fire"]}},
    "minecraft:become_team_10_no_friendly_fire": {"add":{"component_groups":["minecraft:team_10_no_friendly_fire"]}},
    "minecraft:become_team_11_no_friendly_fire": {"add":{"component_groups":["minecraft:team_11_no_friendly_fire"]}},
    "minecraft:become_team_12_no_friendly_fire": {"add":{"component_groups":["minecraft:team_12_no_friendly_fire"]}},
    "minecraft:become_team_13_no_friendly_fire": {"add":{"component_groups":["minecraft:team_13_no_friendly_fire"]}},
    "minecraft:become_team_14_no_friendly_fire": {"add":{"component_groups":["minecraft:team_14_no_friendly_fire"]}},
    "minecraft:become_team_15_no_friendly_fire": {"add":{"component_groups":["minecraft:team_15_no_friendly_fire"]}},
    "minecraft:become_team_red_no_friendly_fire": {"add":{"component_groups":["minecraft:team_red_no_friendly_fire"]}},
    "minecraft:become_team_blue_no_friendly_fire": {"add":{"component_groups":["minecraft:team_blue_no_friendly_fire"]}},
    "minecraft:become_hpl1": {
      remove: {
        component_groups: [
          "minecraft:hpl2",
          "minecraft:hpl3",
          "minecraft:hpl4",
          "minecraft:hpl5",
          "minecraft:hpl6",
          "minecraft:hpl7",
          "minecraft:hpl8"
        ]
      },
      add: {"component_groups":["minecraft:hpl1"]}
    },
    "minecraft:become_hpl2": {
      remove: {
        component_groups: [
          "minecraft:hpl1",
          "minecraft:hpl3",
          "minecraft:hpl4",
          "minecraft:hpl5",
          "minecraft:hpl6",
          "minecraft:hpl7",
          "minecraft:hpl8"
        ]
      },
      add: {"component_groups":["minecraft:hpl2"]}
    },
    "minecraft:become_hpl3": {
      remove: {
        component_groups: [
          "minecraft:hpl2",
          "minecraft:hpl1",
          "minecraft:hpl4",
          "minecraft:hpl5",
          "minecraft:hpl6",
          "minecraft:hpl7",
          "minecraft:hpl8"
        ]
      },
      add: {"component_groups":["minecraft:hpl3"]}
    },
    "minecraft:become_hpl4": {
      remove: {
        component_groups: [
          "minecraft:hpl2",
          "minecraft:hpl3",
          "minecraft:hpl1",
          "minecraft:hpl5",
          "minecraft:hpl6",
          "minecraft:hpl7",
          "minecraft:hpl8"
        ]
      },
      add: {"component_groups":["minecraft:hpl4"]}
    },
    "minecraft:become_hpl5": {
      remove: {
        component_groups: [
          "minecraft:hpl2",
          "minecraft:hpl3",
          "minecraft:hpl4",
          "minecraft:hpl1",
          "minecraft:hpl6",
          "minecraft:hpl7",
          "minecraft:hpl8"
        ]
      },
      add: {"component_groups":["minecraft:hpl5"]}
    },
    "minecraft:become_hpl6": {
      remove: {
        component_groups: [
          "minecraft:hpl2",
          "minecraft:hpl3",
          "minecraft:hpl4",
          "minecraft:hpl5",
          "minecraft:hpl1",
          "minecraft:hpl7",
          "minecraft:hpl8"
        ]
      },
      add: {"component_groups":["minecraft:hpl6"]}
    },
    "minecraft:become_hpl7": {
      remove: {
        component_groups: [
          "minecraft:hpl2",
          "minecraft:hpl3",
          "minecraft:hpl4",
          "minecraft:hpl5",
          "minecraft:hpl6",
          "minecraft:hpl1",
          "minecraft:hpl8"
        ]
      },
      add: {"component_groups":["minecraft:hpl7"]}
    },
    "minecraft:become_hpl8": {
      remove: {
        component_groups: [
          "minecraft:hpl2",
          "minecraft:hpl3",
          "minecraft:hpl4",
          "minecraft:hpl5",
          "minecraft:hpl6",
          "minecraft:hpl7",
          "minecraft:hpl1"
        ]
      },
      add: {"component_groups":["minecraft:hpl8"]}
    },
    "minecraft:become_normal": {
      add: {"component_groups":["minecraft:normal_player"]},
      remove: {
        component_groups: [
          "minecraft:ice_sword_player",
          "minecraft:blizzard_sword_player",
          "minecraft:absolute_zero_player",
          "minecraft:ghost_dagger_player",
          "minecraft:ghost_sickle_player",
          "minecraft:sharp_coral_player",
          "minecraft:coral_sword_player",
          "minecraft:night_sword_player",
          "minecraft:iron_sickle_player",
          "minecraft:gold_sickle_player",
          "minecraft:diamond_sickle_player",
          "minecraft:vortex_player",
          "minecraft:fire_totem_player",
          "minecraft:ocean_totem_player",
          "minecraft:copper_sickle_player",
          "minecraft:copper_battleaxe_player",
          "minecraft:scale_sword_player",
          "minecraft:wind_dagger_player",
          "minecraft:flintlock_pro_spyglass_player",
          "minecraft:illager_sword_player",
          "minecraft:chaoos_staff_player",
          "minecraft:leaves_dagger_player",
          "minecraft:wooden_dagger_player",
          "minecraft:stone_dagger_player",
          "minecraft:iron_dagger_player",
          "minecraft:golden_dagger_player",
          "minecraft:diamond_dagger_player",
          "minecraft:netherite_dagger_player",
          "minecraft:emerald_sword_player",
          "minecraft:emerald_dagger_player",
          "minecraft:lapis_sword_player",
          "minecraft:lapis_dagger_player",
          "minecraft:copper_dagger_player",
          "minecraft:amethyst_dagger_player",
          "minecraft:steel_dagger_player",
          "minecraft:steel_sickle_player",
          "minecraft:netherite_sickle_player",
          "minecraft:short_flintlock_speedup_player",
          "minecraft:blood_sickle_player",
          "minecraft:steel_battleaxe_player",
          "minecraft:everlasting_winter_dagger_player",
          "minecraft:everlasting_winter_sickle_player",
          "minecraft:storm_battleaxe_player"
        ]
      }
    },
    "minecraft:gain_bad_omen": {"add":{"component_groups":["minecraft:add_bad_omen"]}},
    "minecraft:clear_add_bad_omen": {
      remove: {"component_groups":["minecraft:add_bad_omen"]},
      add: {"component_groups":["minecraft:clear_bad_omen_spell_effect"]}
    },
    "minecraft:trigger_raid": {"add":{"component_groups":["minecraft:raid_trigger"]}},
    "minecraft:remove_raid_trigger": {"remove":{"component_groups":["minecraft:raid_trigger"]}},
    "minecraft:become_ice_sword": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:ice_sword_player"]}
    },
    "minecraft:become_short_flintlock_speedup": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:short_flintlock_speedup_player"]}
    },
    "minecraft:become_blood_sickle": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:blood_sickle_player"]}
    },
    "minecraft:become_flintlock_pro_spyglass": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:flintlock_pro_spyglass_player"]}
    },
    "minecraft:become_night_sword": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:night_sword_player"]}
    },
    "minecraft:become_copper_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:copper_dagger_player"]}
    },
    "minecraft:become_copper_sickle": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:copper_sickle_player"]}
    },
    "minecraft:become_copper_battleaxe": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:copper_battleaxe_player"]}
    },
    "minecraft:become_fire_totem": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:fire_totem_player"]}
    },
    "minecraft:become_ocean_totem": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:ocean_totem_player"]}
    },
    "minecraft:become_illager_sword": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:illager_sword_player"]}
    },
    "minecraft:become_vortex": {"remove":{"component_groups":["minecraft:normal_player"]},"add":{"component_groups":["minecraft:vortex_player"]}},
    "minecraft:become_scale_sword": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:scale_sword_player"]}
    },
    "minecraft:become_coral_sword": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:coral_sword_player"]}
    },
    "minecraft:become_lapis_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:lapis_dagger_player"]}
    },
    "minecraft:become_lapis_sword": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:lapis_sword_player"]}
    },
    "minecraft:become_emerald_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:emerald_dagger_player"]}
    },
    "minecraft:become_emerald_sword": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:emerald_sword_player"]}
    },
    "minecraft:become_steel_battleaxe": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:steel_battleaxe_player"]}
    },
    "minecraft:become_storm_battleaxe": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:storm_battleaxe_player"]}
    },
    "minecraft:become_leaves_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:leaves_dagger_player"]}
    },
    "minecraft:become_wooden_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:wooden_dagger_player"]}
    },
    "minecraft:become_stone_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:stone_dagger_player"]}
    },
    "minecraft:become_iron_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:iron_dagger_player"]}
    },
    "minecraft:become_golden_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:golden_dagger_player"]}
    },
    "minecraft:become_diamond_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:diamond_dagger_player"]}
    },
    "minecraft:become_everlasting_winter_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:everlasting_winter_dagger_player"]}
    },
    "minecraft:become_everlasting_winter_sickle": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:everlasting_winter_sickle_player"]}
    },
    "minecraft:become_netherite_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:netherite_dagger_player"]}
    },
    "minecraft:become_ghost_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:ghost_dagger_player"]}
    },
    "minecraft:become_steel_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:steel_dagger_player"]}
    },
    "minecraft:become_steel_sickle": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:steel_sickle_player"]}
    },
    "minecraft:become_netherite_sickle": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:netherite_sickle_player"]}
    },
    "minecraft:become_wind_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:wind_dagger_player"]}
    },
    "minecraft:become_amethyst_dagger": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:amethyst_dagger_player"]}
    },
    "minecraft:become_sharp_coral": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:sharp_coral_player"]}
    },
    "minecraft:become_ghost_sickle": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:ghost_sickle_player"]}
    },
    "minecraft:become_iron_sickle": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:iron_sickle_player"]}
    },
    "minecraft:become_gold_sickle": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:gold_sickle_player"]}
    },
    "minecraft:become_diamond_sickle": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:diamond_sickle_player"]}
    },
    "minecraft:become_absolute_zero": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:absolute_zero_player"]}
    },
    "minecraft:become_blizzard_sword": {
      remove: {"component_groups":["minecraft:normal_player"]},
      add: {"component_groups":["minecraft:blizzard_sword_player"]}
    }
  }
};
