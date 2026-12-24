/** dec:ash_pufferfish 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ash_pufferfish",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:cod"},
  base: {
    "behavior.tempt": {"priority":5,"speed_multiplier":1.2,"items":["crab_leg"]},
    experience_reward: {"on_death":"query.last_hit_by_player ? Math.Random(1,3) : 0"},
    type_family: {"family":["ash_pufferfish","pufferfish","fish"]},
    collision_box: {"width":0.8,"height":0.8},
    scale: {"value":1.2},
    health: {"value":6,"max":6},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":false,"breathes_water":true},
    movement: {"value":0.13},
    underwater_movement: {"value":0.13},
    "navigation.generic": {
      is_amphibious: false,
      can_path_over_water: false,
      can_swim: true,
      can_walk: false,
      can_breach: false,
      can_sink: false
    },
    "movement.sway": {"sway_amplitude":0},
    despawn: {"despawn_from_distance":{"min_distance":32,"max_distance":40}},
    "behavior.random_swim": {"priority":3,"speed_multiplier":1,"xz_dist":16,"y_dist":4,"interval":0},
    "behavior.swim_wander": {"priority":5,"interval":1,"look_ahead":2,"speed_multiplier":1,"wander_time":5},
    flocking: {
      in_water: true,
      match_variants: false,
      use_center_of_mass: true,
      low_flock_limit: 4,
      high_flock_limit: 8,
      goal_weight: 2,
      loner_chance: 0.1,
      influence_radius: 3,
      breach_influence: 7,
      separation_weight: 1.75,
      separation_threshold: 0.95,
      cohesion_weight: 2,
      cohesion_threshold: 1.95,
      innner_cohesion_threshold: 1.25,
      min_height: 1.5,
      max_height: 6,
      block_distance: 2,
      block_weight: 0.85
    },
    nameable: {},
    physics: {"has_gravity":false},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:normal_puff": {
      variant: {"value":0},
      entity_sensor: {
        sensor_range: 2.5,
        relative_range: false,
        minimum_count: 1,
        event_filters: {
          any_of: [
            {"test":"is_family","subject":"other","value":"mob"},
            {
              all_of: [
                {"test":"is_family","subject":"other","value":"player"},
                {"none_of":{"test":"has_ability","subject":"other","value":"instabuild"}}
              ]
            }
          ]
        },
        event: "minecraft:start_half_puff"
      }
    },
    "minecraft:half_puff_primary": {
      variant: {"value":1},
      timer: {"looping":false,"time":2,"randomInterval":false,"time_down_event":{"event":"minecraft:on_half_puff"}}
    },
    "minecraft:half_puff_secondary": {
      variant: {"value":1},
      entity_sensor: {
        sensor_range: 2.5,
        relative_range: false,
        minimum_count: 1,
        event_filters: {
          any_of: [
            {"test":"is_family","subject":"other","value":"mob"},
            {
              all_of: [
                {"test":"is_family","subject":"other","value":"player"},
                {"none_of":{"test":"has_ability","subject":"other","value":"instabuild"}}
              ]
            }
          ]
        },
        event: "minecraft:start_full_puff"
      },
      timer: {"looping":false,"time":2,"randomInterval":false,"time_down_event":{"event":"minecraft:on_normal_puff"}}
    },
    "minecraft:full_puff": {
      variant: {"value":2},
      explode: {
        fuse_length: 1.5,
        fuse_lit: true,
        power: 3,
        causes_fire: false,
        destroy_affected_by_griefing: true,
        fire_affected_by_griefing: true
      },
      loot: {"table":"loot_tables/entities/ash_pufferfish.json"}
    },
    "minecraft:deflate_sensor_buffer": {
      timer: {"looping":false,"time":0.01,"randomInterval":false,"time_down_event":{"event":"minecraft:on_full_puff"}}
    },
    "minecraft:deflate_sensor": {
      entity_sensor: {
        sensor_range: 2.9,
        relative_range: false,
        require_all: true,
        event_filters: {
          none_of: [
            {"test":"is_family","subject":"other","value":"mob"},
            {
              all_of: [
                {"test":"is_family","subject":"other","value":"player"},
                {"none_of":{"test":"has_ability","subject":"other","value":"instabuild"}}
              ]
            }
          ],
          test: "distance_to_nearest_player",
          operator: ">",
          value: 2.9
        },
        event: "minecraft:from_full_puff"
      }
    },
    "minecraft:start_deflate": {"timer":{"looping":false,"time":3,"randomInterval":false,"time_down_event":{"event":"minecraft:on_deflate"}}}
  },
  events: {
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:normal_puff"]}},
    "minecraft:to_full_puff": {
      add: {"component_groups":["minecraft:full_puff","minecraft:deflate_sensor_buffer"]},
      remove: {"component_groups":["minecraft:normal_puff"]}
    },
    "minecraft:start_half_puff": {
      add: {"component_groups":["minecraft:half_puff_primary"]},
      remove: {"component_groups":["minecraft:normal_puff"]}
    },
    "minecraft:on_half_puff": {
      add: {"component_groups":["minecraft:half_puff_secondary"]},
      remove: {"component_groups":["minecraft:half_puff_primary"]}
    },
    "minecraft:start_full_puff": {
      add: {"component_groups":["minecraft:full_puff","minecraft:deflate_sensor_buffer"]},
      remove: {"component_groups":["minecraft:half_puff_secondary"]}
    },
    "minecraft:on_full_puff": {
      add: {"component_groups":["minecraft:deflate_sensor"]},
      remove: {"component_groups":["minecraft:deflate_sensor_buffer"]}
    },
    "minecraft:from_full_puff": {
      add: {"component_groups":["minecraft:start_deflate"]},
      remove: {"component_groups":["minecraft:deflate_sensor"]}
    },
    "minecraft:on_deflate": {
      add: {"component_groups":["minecraft:half_puff_secondary"]},
      remove: {"component_groups":["minecraft:full_puff","minecraft:start_deflate"]}
    },
    "minecraft:on_normal_puff": {
      add: {"component_groups":["minecraft:normal_puff"]},
      remove: {"component_groups":["minecraft:half_puff_secondary"]}
    }
  }
};
