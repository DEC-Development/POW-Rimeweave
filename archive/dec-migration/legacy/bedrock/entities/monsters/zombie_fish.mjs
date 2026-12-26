/** dec:zombie_fish 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:zombie_fish",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    experience_reward: {"on_death":"query.last_hit_by_player ? Math.Random(1,3) : 0"},
    type_family: {"family":["zombie_fish","zombie","monster","fish"]},
    collision_box: {"width":0.5,"height":0.5},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":false,"breathes_water":true},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    movement: {"value":0.12},
    underwater_movement: {"value":0.12},
    "navigation.generic": {
      is_amphibious: false,
      can_path_over_water: false,
      can_swim: true,
      can_walk: false,
      can_breach: false,
      can_sink: false
    },
    "movement.sway": {"sway_amplitude":0},
    physics: {"has_gravity":true},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    "behavior.avoid_mob_type": {
      priority: 1,
      entity_types: [
        {
          filters: {"test":"is_family","subject":"other","value":"player"},
          max_dist: 3,
          max_flee: 10,
          walk_speed_multiplier: 1.5,
          sprint_speed_multiplier: 2
        }
      ]
    },
    "behavior.swim_idle": {"priority":5},
    "behavior.random_swim": {"speed_multiplier":1,"priority":3,"xz_dist":16,"y_dist":4,"interval":0},
    "behavior.swim_wander": {"priority":4,"speed_multiplier":0.014,"interval":60},
    flocking: {
      in_water: true,
      match_variants: false,
      use_center_of_mass: false,
      low_flock_limit: 4,
      high_flock_limit: 8,
      goal_weight: 2,
      loner_chance: 0.1,
      influence_radius: 3,
      breach_influence: 7,
      separation_weight: 0.65,
      separation_threshold: 0.15,
      cohesion_weight: 2.25,
      cohesion_threshold: 1.5,
      innner_cohesion_threshold: 1.5,
      min_height: 4,
      max_height: 4,
      block_distance: 1,
      block_weight: 0.75
    },
    nameable: {}
  },
  groups: {
    alive: {
      damage_sensor: {
        triggers: [{"on_damage":{"filters":{"test":"has_damage","value":"fatal"},"event":"minecraft:die"},"deals_damage":false}]
      }
    },
    die: {
      timer: {"looping":false,"time":0.3,"time_down_event":{"event":"minecraft:loot"}},
      mob_effect: {
        effect_range: 3,
        mob_effect: "poison",
        effect_time: 10,
        entity_filter: {
          any_of: [{"test":"is_family","subject":"other","value":"player"},{"test":"is_family","subject":"other","value":"monster"}]
        }
      }
    },
    scale_small: {
      scale: {"value":0.5},
      health: {"value":6,"max":6},
      loot: {"table":"loot_tables/entities/zombie_fish_normal.json"}
    },
    scale_normal: {"scale":{"value":1},"health":{"value":6,"max":6},"loot":{"table":"loot_tables/entities/zombie_fish_normal.json"}},
    scale_large: {
      scale: {"value":1.5},
      health: {"value":6,"max":6},
      loot: {"table":"loot_tables/entities/zombie_fish_large.json"}
    }
  },
  events: {
    "minecraft:loot": {"queue_command":{"command":["kill @s"]}},
    "minecraft:die": {
      remove: {"component_groups":["alive"]},
      add: {"component_groups":["die"]},
      queue_command: {"command":["particle dec:zombie_fish_cloud_particle ~~~"]}
    },
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":30,"add":{"component_groups":["alive","adult","scale_small"]}},
        {"weight":50,"add":{"component_groups":["alive","adult","scale_normal"]}},
        {"weight":15,"add":{"component_groups":["alive","adult","scale_large"]}}
      ]
    }
  }
};
