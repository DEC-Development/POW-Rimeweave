/** dec:mummy 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:mummy",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_water":true},
    collision_box: {"width":0.6,"height":1.9},
    nameable: {},
    type_family: {"family":["mummy","zombie","undead","monster","mob","desert"]},
    loot: {"table":"loot_tables/entities/mummy.json"},
    equipment: {
      table: "loot_tables/entities/zombie_equipment.json",
      slot_drop_chance: [
        {"slot":"slot.weapon.mainhand","drop_chance":0.0005},
        {"slot":"slot.armor.head","drop_chance":0.0005},
        {"slot":"slot.armor.chestplate","drop_chance":0.0005},
        {"slot":"slot.armor.leggings","drop_chance":0.0005},
        {"slot":"slot.armor.boots","drop_chance":0.0005}
      ]
    },
    health: {"value":{"range_min":28,"range_max":40}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    attack: {"damage":4,"effect_name":"wither","effect_duration":10},
    variant: {"value":2},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_break_doors":true,"avoid_portals":false},
    "annotation.break_door": {},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    environment_sensor: {
      triggers: [
        {
          filters: {"test":"is_underwater","subject":"self","operator":"==","value":true},
          event: "minecraft:start_transforming"
        }
      ]
    },
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
    "behavior.stomp_turtle_egg": {
      priority: 4,
      speed_multiplier: 1,
      search_range: 10,
      search_height: 3,
      goal_radius: 1.14,
      search_count: 4,
      interval: 20
    },
    "behavior.move_towards_restriction": {"priority":5,"speed_multiplier":1},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":7},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      within_radius: 25,
      reselect_targets: true,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"snowgolem"},
              {"test":"is_family","subject":"other","value":"irongolem"}
            ]
          },
          max_dist: 35
        },
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 35,
          must_see: false
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"baby_turtle"},
              {"test":"in_water","subject":"other","operator":"!=","value":true}
            ]
          },
          max_dist: 35
        }
      ],
      must_see: true
    },
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    },
    "minecraft:look_to_start_zombie_transformation": {
      environment_sensor: {
        triggers: {
          filters: {"test":"is_underwater","subject":"self","operator":"==","value":true},
          event: "minecraft:start_transforming"
        }
      }
    },
    "minecraft:start_zombie_transformation": {
      environment_sensor: {
        triggers: {
          filters: {"test":"is_underwater","subject":"self","operator":"==","value":false},
          event: "minecraft:stop_transforming"
        }
      },
      timer: {"looping":false,"time":30,"time_down_event":{"event":"minecraft:convert_to_zombie"}}
    },
    "minecraft:convert_to_zombie": {
      transformation: {
        into: "minecraft:husk<minecraft:as_adult>",
        transformation_sound: "convert_to_drowned",
        drop_equipment: false,
        delay: {"value":15}
      },
      is_shaking: {}
    },
    "minecraft:convert_to_baby_zombie": {
      transformation: {
        into: "minecraft:husk<minecraft:as_baby>",
        transformation_sound: "convert_to_drowned",
        drop_equipment: false,
        delay: {"value":15}
      },
      is_shaking: {}
    },
    "minecraft:zombie_husk_baby": {
      experience_reward: {"on_death":"query.last_hit_by_player ? 12 + (query.equipment_count * Math.Random(1,3)) : 0"},
      is_baby: {},
      scale: {"value":0.53125},
      movement: {"value":0.16}
    },
    "minecraft:zombie_husk_adult": {
      experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(2,4)) : 0"},
      movement: {"value":0.1},
      rideable: {"seat_count":1,"family_types":["zombie"],"seats":{"position":[0,1.1,-0.35],"lock_rider_rotation":0}},
      "behavior.mount_pathing": {"priority":2,"speed_multiplier":1.25,"target_dist":0,"track_target":true},
      scale: {"value":1.0625}
    },
    "minecraft:zombie_husk_jockey": {"behavior.find_mount":{"priority":1,"within_radius":16}}
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":9500,"remove":{},"add":{"component_groups":["minecraft:zombie_husk_adult"]}},
        {"weight":425,"remove":{},"add":{"component_groups":["minecraft:zombie_husk_baby"]}},
        {"weight":75,"remove":{},"add":{"component_groups":["minecraft:zombie_husk_baby","minecraft:zombie_husk_jockey"]}}
      ]
    },
    "minecraft:start_transforming": {
      add: {"component_groups":["minecraft:start_zombie_transformation"]},
      remove: {"component_groups":["minecraft:look_to_start_zombie_transformation"]}
    },
    "minecraft:stop_transforming": {
      add: {"component_groups":["minecraft:look_to_start_zombie_transformation"]},
      remove: {"component_groups":["minecraft:start_zombie_transformation"]}
    },
    "minecraft:convert_to_zombie": {
      sequence: [
        {
          filters: {"test":"has_component","operator":"!=","value":"minecraft:is_baby"},
          add: {"component_groups":["minecraft:convert_to_zombie"]},
          remove: {"component_groups":["minecraft:start_zombie_transformation"]}
        },
        {
          filters: {"test":"has_component","value":"minecraft:is_baby"},
          add: {"component_groups":["minecraft:convert_to_baby_zombie"]},
          remove: {"component_groups":["minecraft:start_zombie_transformation"]}
        }
      ]
    }
  }
};
