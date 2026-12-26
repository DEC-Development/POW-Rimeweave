/** dec:sardine 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:sardine",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:cod"},
  base: {
    attack: {"damage":3},
    experience_reward: {"on_death":"query.last_hit_by_player ? Math.Random(1,3) : 0"},
    type_family: {"family":["sardine","fish"]},
    collision_box: {"width":0.6,"height":0.3},
    health: {"value":6,"max":6},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    loot: {"table":"loot_tables/entities/sardine.json"},
    scale: {"value":1},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":false,"breathes_water":true},
    movement: {"value":0.1},
    underwater_movement: {"value":0.1},
    "navigation.generic": {
      is_amphibious: false,
      can_path_over_water: false,
      can_swim: true,
      can_walk: false,
      can_breach: false,
      can_sink: false
    },
    physics: {"has_gravity":true},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    "movement.sway": {"sway_amplitude":0},
    despawn: {"despawn_from_distance":{"min_distance":32,"max_distance":40}},
    "behavior.swim_idle": {"priority":5,"idle_time":5,"success_rate":0.1},
    "behavior.random_swim": {"priority":3,"speed_multiplier":1,"xz_dist":16,"y_dist":4,"interval":0},
    "behavior.swim_wander": {"priority":4,"interval":0.1,"look_ahead":2,"speed_multiplier":1,"wander_time":5},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
    "behavior.nearest_attackable_target": {
      priority: 2,
      reselect_targets: true,
      must_see: true,
      within_radius: 8,
      must_see_forget_duration: 7,
      persist_time: 0.5,
      entity_types: [
        {
          filters: {
            all_of: [
              {
                any_of: [
                  {"test":"is_family","subject":"other","value":"player"},
                  {"test":"is_family","subject":"other","value":"snowgolem"},
                  {"test":"is_family","subject":"other","value":"irongolem"}
                ]
              },
              {"test":"in_water","subject":"other","value":true}
            ]
          },
          max_dist: 20
        },
        {
          filters: {
            all_of: [
              {
                any_of: [
                  {"test":"is_family","subject":"other","value":"villager"},
                  {"test":"is_family","subject":"other","value":"wandering_trader"}
                ]
              },
              {"test":"in_water","subject":"other","value":true}
            ]
          },
          max_dist: 20,
          must_see: false
        }
      ]
    },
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
    nameable: {}
  }
};
