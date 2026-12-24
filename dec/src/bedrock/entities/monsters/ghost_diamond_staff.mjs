/** dec:ghost_diamond_staff 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ghost_diamond_staff",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    damage_sensor: {"triggers":{"cause":"fall","deals_damage":false}},
    type_family: {"family":["ghost_diamond_staff","ghost","mob","monster"]},
    experience_reward: {"on_death":"query.last_hit_by_player ? 10 : 0"},
    breathable: {"totalSupply":15,"suffocateTime":0},
    health: {"value":40,"max":40},
    physics: {"has_gravity":false,"has_collision":true},
    can_fly: {},
    "behavior.float_wander": {"xz_dist":10,"y_dist":7,"y_offset":-2,"random_reselect":true,"float_duration":[0.1,0.35]},
    shooter: {"type":"streamEnergyBall","def":"dec:stream_energy_ball"},
    "behavior.ranged_attack": {
      priority: 1,
      attack_radius: 64,
      charge_shoot_trigger: 2,
      charge_charged_trigger: 1,
      attack_interval_min: 2,
      attack_interval_max: 2,
      burst_shots: 2,
      burst_interval: 0.2
    },
    "behavior.flee_sun": {"priority":0,"speed_multiplier":1},
    knockback_resistance: {"value":1},
    movement: {"value":0.005},
    collision_box: {"width":0.6,"height":1.8},
    "navigation.walk": {"can_float":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.float": {"priority":0},
    "behavior.hurt_by_target": {"priority":1},
    follow_range: {"value":64,"max":64},
    "behavior.nearest_attackable_target": {
      priority: 1,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"snowgolem"},
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"is_family","subject":"other","value":"wandering_trader"},
              {"test":"is_family","subject":"other","value":"irongolem"}
            ]
          },
          max_dist: 35
        }
      ],
      must_see: false
    },
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":true},
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6}
  },
  events: {}
};
