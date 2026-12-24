/** dec:murloc_wizard 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:murloc_wizard",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    can_climb: {},
    "movement.generic": {},
    collision_box: {"width":0.6,"height":1.9},
    breathable: {"total_supply":2,"suffocate_time":0,"breathes_air":false,"breathes_water":true},
    "navigation.generic": {
      is_amphibious: true,
      can_path_over_water: false,
      can_break_doors: true,
      can_swim: false,
      can_walk: true,
      avoid_sun: true
    },
    nameable: {},
    health: {"value":{"range_min":8,"range_max":11}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    attack: {"damage":5},
    follow_range: {"value":16,"max":16},
    "jump.static": {},
    loot: {"table":"loot_tables/entities/murloc.json"},
    despawn: {"despawn_from_distance":{}},
    "behavior.nearest_attackable_target": {
      priority: 1,
      entity_types: [
        {
          filters: {
            any_of: [{"test":"is_family","subject":"other","value":"player"},{"test":"is_family","subject":"other","value":"squid"}]
          },
          max_dist: 16
        }
      ],
      attack_interval_min: 1,
      must_see: true
    },
    shooter: {"def":"dec:wave_energy"},
    "behavior.ranged_attack": {"priority":3,"attack_interval_min":4,"attack_interval_max":4,"attack_radius":4},
    "behavior.random_swim": {"priority":7,"speed_multiplier":1,"interval":80,"avoid_surface":false},
    "behavior.look_at_player": {"priority":8,"look_distance":12,"probability":0.01},
    "behavior.random_look_around": {"priority":9},
    type_family: {"family":["guardian","monster","mob"]},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:guardian_baby": {
      scale: {"value":0.5},
      experience_reward: {"on_death":"query.last_hit_by_player ? 16 : 0"},
      is_baby: {},
      movement: {"value":0.18},
      underwater_movement: {"value":0.18}
    },
    "minecraft:guardian_adult": {
      experience_reward: {"on_death":"query.last_hit_by_player ? 10 : 0"},
      movement: {"value":0.12},
      underwater_movement: {"value":0.12}
    }
  },
  events: {
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":70,"remove":{},"add":{"component_groups":["minecraft:guardian_adult"]}},
        {"weight":25,"remove":{},"add":{"component_groups":["minecraft:guardian_baby"]}}
      ]
    }
  }
};
