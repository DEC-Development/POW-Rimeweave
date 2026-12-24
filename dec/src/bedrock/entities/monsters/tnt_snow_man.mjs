/** dec:tnt_snow_man 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:tnt_snow_man",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    leashable: {"soft_distance":4,"hard_distance":6,"max_distance":10},
    balloonable: {},
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 : 0"},
    type_family: {"family":["tnt_snow_man","monster","mob","snow_man","frozen"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    despawn: {"despawn_from_distance":{}},
    collision_box: {"width":0.4,"height":1.8},
    movement: {"value":0.2},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    loot: {"table":"loot_tables/entities/tnt_snow_man.json"},
    health: {"value":{"range_min":8,"range_max":15}},
    hurt_on_condition: {
      damage_conditions: [
        {"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4},
        {"filters":{"test":"is_temperature_value","operator":">","value":1},"cause":"temperature","damage_per_tick":1},
        {"filters":{"test":"in_water_or_rain","operator":"==","value":true},"cause":"drowning","damage_per_tick":1}
      ]
    },
    attack: {"damage":4},
    trail: {"block_type":"minecraft:snow_layer","spawn_filter":{"test":"is_temperature_value","operator":"<","value":0.81}},
    target_nearby_sensor: {
      inside_range: 2.5,
      outside_range: 6,
      must_see: true,
      on_inside_range: {"event":"minecraft:start_exploding","target":"self"}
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
          event: "minecraft:start_exploding",
          target: "self"
        },
        hurt_item: 1,
        swing: true,
        play_sounds: "ignite",
        interact_text: "action.interact.creeper"
      }
    },
    "behavior.float": {"priority":0},
    "behavior.swell": {"start_distance":1.5,"priority":2},
    "behavior.melee_attack": {"priority":4,"speed_multiplier":1.25,"track_target":true,"reach_multiplier":0},
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6},
    "behavior.nearest_attackable_target": {
      priority: 1,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":16}],
      must_see: true,
      must_see_forget_duration: 0
    },
    "behavior.hurt_by_target": {"priority":2},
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
    "minecraft:exploding": {
      explode: {
        fuse_length: 1.5,
        fuse_lit: true,
        power: 3,
        causes_fire: false,
        destroy_affected_by_griefing: true,
        fire_affected_by_griefing: true
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:start_exploding": {"add":{"component_groups":["minecraft:exploding"]}}
  }
};
