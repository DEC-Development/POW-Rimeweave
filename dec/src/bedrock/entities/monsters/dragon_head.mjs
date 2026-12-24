/** dec:dragon_head 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:dragon_head",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    explode: {"fuseLength":20,"fuseLit":true,"power":0,"causesFire":false},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"shadow"},"max_dist":64}
    },
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"shadow"}},"deals_damage":false}
      ]
    },
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false},
    experience_reward: {"on_death":"query.last_hit_by_player ? 10 + (query.equipment_count * Math.Random(1,3)) : 0"},
    collision_box: {"width":0.6,"height":0.6},
    type_family: {"family":["baby_ender_dragon_head","monster","mob","shadow"]},
    despawn: {"despawn_from_distance":{}},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_water":true},
    health: {"value":48,"max":48},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    "navigation.walk": {"is_amphibious":true,"avoid_sun":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    nameable: {},
    shooter: {"def":"dec:ender_breath"},
    "behavior.ranged_attack": {
      priority: 4,
      burst_shots: 2,
      burst_interval: 0.1,
      charge_charged_trigger: 0,
      charge_shoot_trigger: 1,
      attack_interval_min: 1,
      attack_interval_max: 1,
      attack_radius: 64
    },
    follow_range: {"value":64,"max":64},
    "behavior.nearest_attackable_target": {
      priority: 0,
      within_radius: 64,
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
          max_dist: 64
        },
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 64,
          must_see: false
        }
      ],
      must_see: true
    },
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6}
  },
  groups: {},
  events: {}
};
