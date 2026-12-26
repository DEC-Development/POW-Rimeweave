/** dec:sea_urchin 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:sea_urchin",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    type_family: {"family":["sea_urchin","fish","animal","mob"]},
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 : 0"},
    "navigation.walk": {
      is_amphibious: false,
      can_path_over_water: false,
      can_swim: false,
      can_walk: false,
      can_breach: false,
      can_sink: false
    },
    collision_box: {"width":0.8,"height":0.8},
    movement: {"value":0.01},
    underwater_movement: {"value":0.01},
    attack: {"damage":4,"effect_name":"poison","effect_duration":10},
    loot: {"table":"loot_tables/entities/sea_urchin.json"},
    scale: {"value":1.2},
    health: {"value":6,"max":6},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":false,"breathesWater":true},
    "movement.sway": {"sway_amplitude":0},
    "behavior.random_swim": {"priority":3,"speed_multiplier":1,"xz_dist":16,"y_dist":4,"interval":0},
    "behavior.swim_wander": {"priority":5,"speed_multiplier":1,"interval":0.00001,"look_ahead":2},
    nameable: {},
    "behavior.melee_attack": {"priority":2,"speed_multiplier":1,"track_target":false},
    despawn: {"despawn_from_distance":{}},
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
              {"test":"is_family","subject":"other","value":"monster"},
              {"test":"in_water","subject":"other","operator":"!=","value":true}
            ]
          },
          max_dist: 35
        }
      ],
      must_see: true
    },
    physics: {"has_gravity":true}
  },
  groups: {}
};
