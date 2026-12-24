/** minecraft:iron_golem 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "minecraft:iron_golem",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    interact: {
      interactions: [
        {
          on_interact: {
            filters: {
              all_of: [
                {"test":"is_family","subject":"other","value":"player"},
                {"test":"has_equipment","domain":"hand","subject":"other","value":"iron_ingot"},
                {"test":"is_missing_health"}
              ]
            }
          },
          use_item: true,
          health_amount: 25,
          play_sounds: "irongolem.repair",
          interact_text: "action.interact.repair"
        }
      ]
    },
    type_family: {"family":["irongolem","villager","mob"]},
    nameable: {},
    collision_box: {"width":1.4,"height":2.9},
    loot: {"table":"loot_tables/entities/iron_golem.json"},
    health: {"value":100,"max":100},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    movement: {"value":0.25},
    "navigation.walk": {"can_path_over_water":false,"avoid_water":true,"avoid_damage_blocks":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    attack: {"damage":{"range_min":7,"range_max":21}},
    damage_sensor: {"triggers":{"cause":"fall","deals_damage":false}},
    knockback_resistance: {"value":1},
    leashable: {"soft_distance":4,"hard_distance":6,"max_distance":10},
    balloonable: {},
    preferred_path: {
      max_fall_blocks: 1,
      jump_cost: 5,
      default_block_cost: 1.5,
      preferred_path_blocks: [
        {"cost":0,"blocks":["grass_path"]},
        {
          cost: 1,
          blocks: [
            "cobblestone",
            "stone",
            "stonebrick",
            "sandstone",
            "mossy_cobblestone",
            "stone_slab",
            "stone_slab2",
            "stone_slab3",
            "stone_slab4",
            "double_stone_slab",
            "double_stone_slab2",
            "double_stone_slab3",
            "double_stone_slab4",
            "wooden_slab",
            "double_wooden_slab",
            "planks",
            "brick_block",
            "nether_brick",
            "red_nether_brick",
            "end_bricks",
            "red_sandstone",
            "stained_glass",
            "glass",
            "glowstone",
            "prismarine",
            "emerald_block",
            "diamond_block",
            "lapis_block",
            "gold_block",
            "redstone_block",
            "purple_glazed_terracotta",
            "white_glazed_terracotta",
            "orange_glazed_terracotta",
            "magenta_glazed_terracotta",
            "light_blue_glazed_terracotta",
            "yellow_glazed_terracotta",
            "lime_glazed_terracotta",
            "pink_glazed_terracotta",
            "gray_glazed_terracotta",
            "silver_glazed_terracotta",
            "cyan_glazed_terracotta",
            "blue_glazed_terracotta",
            "brown_glazed_terracotta",
            "green_glazed_terracotta",
            "red_glazed_terracotta",
            "black_glazed_terracotta"
          ]
        },
        {
          cost: 50,
          blocks: [
            "bed",
            "lectern",
            "composter",
            "grindstone",
            "blast_furnace",
            "smoker",
            "fletching_table",
            "cartography_table",
            "brewing_stand",
            "smithing_table",
            "cauldron",
            "barrel",
            "loom",
            "stonecutter"
          ]
        }
      ]
    },
    "behavior.target_when_pushed": {
      priority: 1,
      percent_chance: 5,
      entity_types: [
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"monster"},
              {"test":"is_family","subject":"other","operator":"!=","value":"creeper"}
            ]
          }
        }
      ]
    },
    "behavior.melee_attack": {"priority":1,"target_dist":1,"track_target":true},
    "behavior.move_towards_target": {"priority":2,"speed_multiplier":0.9,"within_radius":32},
    "behavior.move_through_village": {"priority":3,"speed_multiplier":0.6,"only_at_night":true},
    "behavior.move_towards_restriction": {"priority":4,"speed_multiplier":1},
    "behavior.offer_flower": {"priority":5},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1,"xz_dist":16},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":8},
    "behavior.nearest_attackable_target": {
      priority: 3,
      entity_types: [
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"monster"},
              {"test":"is_family","subject":"other","operator":"!=","value":"creeper"}
            ]
          },
          within_default: 10
        }
      ],
      must_see: true,
      must_reach: true
    },
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"villager"}}
    },
    persistent: {},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    follow_range: {"value":64}
  },
  groups: {
    "minecraft:player_created": {
      "behavior.hurt_by_target": {
        priority: 2,
        entity_types: {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","operator":"!=","value":"player"},
              {"test":"is_family","subject":"other","operator":"!=","value":"creeper"}
            ]
          }
        }
      }
    },
    "minecraft:village_created": {
      "behavior.defend_village_target": {
        priority: 1,
        entity_types: {"filters":{"any_of":[{"test":"is_family","subject":"other","operator":"!=","value":"villager"}]}}
      },
      dweller: {
        dwelling_type: "village",
        dweller_role: "defender",
        update_interval_base: 60,
        update_interval_variant: 40,
        can_find_poi: false,
        can_migrate: true,
        first_founding_reward: 0
      },
      spawn_entity: [
        {"min_wait_time":0,"max_wait_time":0,"spawn_entity":"dec:soldier","single_use":true,"num_to_spawn":10},
        {"min_wait_time":0,"max_wait_time":0,"spawn_entity":"dec:archer","single_use":true,"num_to_spawn":6},
        {"min_wait_time":0,"max_wait_time":0,"spawn_entity":"dec:doctor","single_use":true,"num_to_spawn":3}
      ]
    }
  },
  events: {
    "minecraft:from_player": {"add":{"component_groups":["minecraft:player_created"]}},
    "minecraft:from_village": {"add":{"component_groups":["minecraft:village_created"]}}
  }
};
