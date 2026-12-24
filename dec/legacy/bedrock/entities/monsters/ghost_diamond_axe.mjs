/** dec:ghost_diamond_axe 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ghost_diamond_axe",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    balloonable: {},
    experience_reward: {"on_death":"query.last_hit_by_player ? 10 : 0"},
    type_family: {"family":["ghost_diamond_axe","ghost","mob","monster"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    collision_box: {"width":0.4,"height":1.8},
    movement: {"value":0.2},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    health: {"value":{"range_min":30,"range_max":40}},
    attack: {"damage":6,"effect_name":"slowness","effect_duration":15},
    "behavior.float": {"priority":0},
    "behavior.swell": {"start_distance":1.5,"priority":2},
    "behavior.melee_attack": {"priority":4,"speed_multiplier":1.25,"track_target":true,"reach_multiplier":0},
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6},
    "behavior.nearest_attackable_target": {
      priority: 1,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          }
        }
      ],
      must_see: false
    },
    "behavior.hurt_by_target": {"priority":2},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  }
};
