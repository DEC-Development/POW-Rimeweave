/** minecraft:piglin_brute 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "minecraft:piglin_brute",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    boss: {"should_darken_sky":false,"name":"mini_boss.dec:piglin_brute.name","hud_range":16},
    collision_box: {"width":0.6,"height":1.9},
    type_family: {"family":["mini_boss","piglin","adult_piglin","piglin_brute","monster"]},
    home: {},
    conditional_bandwidth_optimization: {},
    experience_reward: {"on_death":"query.last_hit_by_player ? 20 : 0"},
    on_target_acquired: {"event":"become_angry_event","target":"self"},
    breathable: {"total_supply":15,"suffocate_time":0},
    health: {"value":50,"max":50},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    loot: {"table":"loot_tables/entities/piglin_brute.json"},
    movement: {"value":0.35},
    "navigation.walk": {"can_path_over_water":true,"can_open_doors":true},
    "annotation.open_door": {},
    "movement.basic": {},
    "jump.static": {},
    nameable: {},
    despawn: {
      filters: {
        any_of: [
          {
            all_of: [{"test":"is_persistent","value":false},{"test":"distance_to_nearest_player","operator":">","value":54}]
          },
          {
            all_of: [
              {"test":"is_persistent","value":false},
              {"test":"inactivity_timer","subject":"self","value":30},
              {"test":"random_chance","value":800},
              {"test":"distance_to_nearest_player","operator":">","value":32}
            ]
          }
        ]
      }
    },
    "behavior.hurt_by_target": {"priority":1},
    "behavior.random_stroll": {"priority":7,"speed_multiplier":0.6},
    "behavior.look_at_player": {"priority":8,"look_distance":8},
    "behavior.random_look_around": {"priority":9},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    follow_range: {"value":64}
  },
  groups: {
    zombification_sensor: {
      environment_sensor: {
        triggers: {
          filters: {"test":"in_nether","subject":"self","operator":"==","value":false},
          event: "start_zombification_event"
        }
      }
    },
    start_zombification: {
      is_shaking: {},
      environment_sensor: {
        triggers: {"filters":{"test":"in_nether","subject":"self","operator":"==","value":true},"event":"stop_zombification_event"}
      },
      timer: {"looping":false,"time":15,"time_down_event":{"event":"become_zombie_event"}}
    },
    become_zombie: {
      transformation: {
        into: "minecraft:zombie_pigman",
        transformation_sound: "converted_to_zombified",
        keep_level: true,
        preserve_equipment: true
      }
    },
    melee_unit: {
      "behavior.melee_attack": {"priority":4,"speed_multiplier":1,"track_target":true},
      attack: {"damage":7},
      equipment: {"table":"loot_tables/entities/piglin_brute_gear.json"},
      variant: {"value":1}
    },
    angry: {
      angry: {
        duration: 30,
        broadcast_anger: false,
        broadcast_anger_on_attack: false,
        broadcast_anger_on_being_attacked: true,
        broadcast_range: 16,
        broadcast_targets: ["piglin"],
        calm_event: {"event":"become_calm_event","target":"self"},
        filters: {"all_of":[{"test":"is_family","subject":"other","operator":"!=","value":"piglin"}]},
        angry_sound: "angry",
        sound_interval: {"range_min":2,"range_max":5}
      }
    },
    alert_for_attack_targets: {
      "behavior.nearest_prioritized_attackable_target": {
        priority: 3,
        within_radius: 12,
        persist_time: 2,
        must_see: true,
        entity_types: [
          {"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":12,"priority":0},
          {"filters":{"test":"is_family","subject":"other","value":"wither"},"max_dist":12,"priority":1}
        ]
      }
    },
    take_target_as_response_to_block_break: {
      "behavior.nearest_attackable_target": {"priority":3,"entity_types":[{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":16}]}
    },
    go_back_to_spawn: {
      "behavior.go_home": {
        priority: 6,
        interval: 200,
        speed_multiplier: 0.6,
        goal_radius: 4,
        on_failed: {"event":"go_back_to_spawn_failed","target":"self"}
      }
    }
  },
  events: {
    "minecraft:entity_spawned": {"add":{"component_groups":["zombification_sensor","alert_for_attack_targets","melee_unit","go_back_to_spawn"]}},
    stop_zombification_event: {"add":{"component_groups":["zombification_sensor"]},"remove":{"component_groups":["start_zombification"]}},
    start_zombification_event: {"add":{"component_groups":["start_zombification"]},"remove":{"component_groups":["zombification_sensor"]}},
    become_angry_event: {"add":{"component_groups":["angry"]}},
    become_calm_event: {"remove":{"component_groups":["angry"]},"add":{"component_groups":["alert_for_attack_targets"]}},
    become_zombie_event: {"add":{"component_groups":["become_zombie"]}},
    important_block_destroyed_event: {
      remove: {"component_groups":["alert_for_attack_targets"]},
      add: {"component_groups":["take_target_as_response_to_block_break"]}
    },
    go_back_to_spawn_failed: {"remove":{"component_groups":["go_back_to_spawn"]}}
  }
};
