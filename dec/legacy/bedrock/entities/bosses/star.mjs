/** dec:star 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:star",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:blaze"},
  base: {
    boss: {"should_darken_sky":false,"name":"mini_boss.dec:star.name","hud_range":16},
    experience_reward: {"on_death":"query.last_hit_by_player ? 15 : 0"},
    type_family: {"family":["star","monster","basalt","mob","mini_boss"]},
    loot: {"table":"loot_tables/entities/star.json"},
    health: {"value":{"range_min":45,"range_max":55}},
    knockback_resistance: {"value":1},
    despawn: {"despawn_from_distance":{}},
    physics: {"has_gravity":false,"has_collision":true},
    can_fly: {},
    "behavior.float_wander": {"xz_dist":7,"y_dist":10,"y_offset":-2,"random_reselect":true,"float_duration":[0.1,0.07]},
    shooter: {"type":"spots","def":"dec:spots"},
    "behavior.flee_sun": {"priority":0,"speed_multiplier":1},
    "behavior.ranged_attack": {
      priority: 1,
      attack_radius: 64,
      charge_shoot_trigger: 2,
      charge_charged_trigger: 1,
      attack_interval_min: 3,
      attack_interval_max: 3,
      burst_shots: 30,
      burst_interval: 0.3
    },
    movement: {"value":0.005},
    collision_box: {"width":1,"height":1},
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
