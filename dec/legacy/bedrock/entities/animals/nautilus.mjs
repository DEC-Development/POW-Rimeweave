/** dec:nautilus 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:nautilus",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    experience_reward: {"on_death":"query.last_hit_by_player ? Math.Random(1,3) : 0"},
    type_family: {"family":["nautilus","fish","mob","animal"]},
    collision_box: {"width":0.3,"height":0.3},
    health: {"value":10,"max":10},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    loot: {"table":"loot_tables/entities/nautilus.json"},
    scale: {"value":1},
    breathable: {"total_supply":30,"suffocate_time":0,"breathes_air":false,"breathes_water":true},
    movement: {"value":0.05},
    underwater_movement: {"value":0.05},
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
    "behavior.avoid_mob_type": {
      priority: 1,
      entity_types: [
        {
          filters: {"test":"is_family","subject":"other","value":"player"},
          max_dist: 6,
          walk_speed_multiplier: 1.5,
          sprint_speed_multiplier: 2
        }
      ]
    },
    nameable: {}
  }
};
