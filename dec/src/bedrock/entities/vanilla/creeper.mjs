/** minecraft:creeper 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "minecraft:creeper",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    type_family: {"family":["creeper","monster","mob"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    collision_box: {"width":0.6,"height":1.8},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    loot: {"table":"loot_tables/entities/creeper.json"},
    health: {"value":{"range_min":20,"range_max":30}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    attack: {"damage":3},
    damage_sensor: {
      triggers: {
        on_damage: {"filters":{"test":"is_family","subject":"other","value":"lightning"},"event":"minecraft:become_charged"},
        deals_damage: false
      }
    },
    target_nearby_sensor: {
      inside_range: 2.5,
      outside_range: 6,
      must_see: true,
      on_inside_range: {"event":"minecraft:start_exploding","target":"self"},
      on_outside_range: {"event":"minecraft:stop_exploding","target":"self"},
      on_vision_lost_inside_range: {"event":"minecraft:stop_exploding","target":"self"}
    },
    interact: {
      interactions: {
        on_interact: {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"has_equipment","domain":"hand","subject":"other","value":"flint_and_steel"},
              {"test":"has_component","operator":"!=","value":"minecraft:explode"}
            ]
          },
          event: "minecraft:start_exploding_forced",
          target: "self"
        },
        hurt_item: 1,
        swing: true,
        play_sounds: "ignite",
        interact_text: "action.interact.creeper"
      }
    },
    despawn: {"despawn_from_distance":{}},
    "behavior.float": {"priority":0},
    "behavior.swell": {"start_distance":2.5,"stop_distance":6,"priority":2},
    "behavior.melee_attack": {"priority":4,"speed_multiplier":1.25,"track_target":false,"reach_multiplier":0},
    "behavior.avoid_mob_type": {
      priority: 3,
      entity_types: [
        {
          filters: {
            any_of: [{"test":"is_family","subject":"other","value":"ocelot"},{"test":"is_family","subject":"other","value":"cat"}]
          },
          max_dist: 6,
          sprint_speed_multiplier: 1.2
        }
      ]
    },
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6},
    "behavior.nearest_attackable_target": {
      priority: 1,
      must_see: true,
      must_see_forget_duration: 3,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":16}]
    },
    "behavior.hurt_by_target": {"priority":2},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    on_target_escape: {"event":"minecraft:stop_exploding","target":"self"}
  },
  groups: {
    "minecraft:creeper_baby": {
      health: {"value":{"range_min":2,"range_max":5}},
      experience_reward: {"on_death":"query.last_hit_by_player ? 12 + (query.equipment_count * Math.Random(1,3)) : 0"},
      is_baby: {},
      scale_by_age: {"start_scale":0.5,"end_scale":1},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:grow_up","target":"self"}},
      movement: {"value":0.22}
    },
    "minecraft:creeper_adult": {
      experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(1,3)) : 0"},
      movement: {"value":0.2},
      rideable: {"seat_count":1,"family_types":["creeper"],"seats":{"position":[0,1.6,-0.35],"lock_rider_rotation":0}},
      "behavior.mount_pathing": {"priority":2,"speed_multiplier":1.25,"target_dist":0,"track_target":true}
    },
    "minecraft:creeper_jockey": {"behavior.find_mount":{"priority":1,"within_radius":16,"start_delay":15,"max_failed_attempts":20}},
    "minecraft:exploding": {
      explode: {
        fuse_length: 1.5,
        fuse_lit: true,
        power: 3,
        causes_fire: false,
        destroy_affected_by_griefing: true,
        fire_affected_by_griefing: true
      }
    },
    "minecraft:charged_creeper": {"is_charged":{}},
    "minecraft:charged_exploding": {
      explode: {
        fuse_length: 1.5,
        fuse_lit: true,
        power: 6,
        causes_fire: false,
        destroy_affected_by_griefing: true,
        fire_affected_by_griefing: true
      }
    },
    "minecraft:forced_exploding": {
      target_nearby_sensor: {},
      explode: {
        fuse_length: 1.5,
        fuse_lit: true,
        power: 3,
        causes_fire: false,
        destroy_affected_by_griefing: true,
        fire_affected_by_griefing: true
      },
      on_target_escape: {}
    },
    "minecraft:forced_charged_exploding": {
      target_nearby_sensor: {},
      explode: {
        fuse_length: 1.5,
        fuse_lit: true,
        power: 6,
        causes_fire: false,
        destroy_affected_by_griefing: true,
        fire_affected_by_griefing: true
      },
      on_target_escape: {}
    }
  },
  events: {
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":70,"remove":{},"add":{"component_groups":["minecraft:creeper_adult"]}},
        {"weight":25,"remove":{},"add":{"component_groups":["minecraft:creeper_baby"]}},
        {"weight":5,"remove":{},"add":{"component_groups":["minecraft:creeper_baby","minecraft:creeper_jockey"]}}
      ]
    },
    "minecraft:grow_up": {"remove":{"component_groups":["minecraft:creeper_baby"]},"add":{"component_groups":["minecraft:creeper_adult"]}},
    "minecraft:start_exploding_forced": {
      sequence: [
        {
          filters: {"test":"has_component","operator":"!=","value":"minecraft:is_charged"},
          add: {"component_groups":["minecraft:forced_exploding"]}
        },
        {
          filters: {"test":"has_component","value":"minecraft:is_charged"},
          add: {"component_groups":["minecraft:forced_charged_exploding"]}
        }
      ]
    },
    "minecraft:start_exploding": {
      sequence: [
        {
          filters: {"test":"has_component","operator":"!=","value":"minecraft:is_charged"},
          add: {"component_groups":["minecraft:exploding"]}
        },
        {
          filters: {"test":"has_component","value":"minecraft:is_charged"},
          add: {"component_groups":["minecraft:charged_exploding"]}
        }
      ]
    },
    "minecraft:stop_exploding": {"remove":{"component_groups":["minecraft:exploding"]}},
    "minecraft:become_charged": {"remove":{"component_groups":["minecraft:exploding"]},"add":{"component_groups":["minecraft:charged_creeper"]}}
  }
};
