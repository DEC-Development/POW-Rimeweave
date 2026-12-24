/** dec:abyssal_shadow 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:abyssal_shadow",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"abyssal"},"max_dist":64}
    },
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"abyssal"}},"deals_damage":false}
      ]
    },
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false},
    collision_box: {"width":1,"height":1},
    type_family: {"family":["abyssal","abyssal_shadow","monster","mob"]},
    despawn: {"despawn_from_distance":{}},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_water":true},
    health: {"value":10,"max":10},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    "navigation.walk": {"is_amphibious":true,"avoid_sun":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    nameable: {},
    shooter: {"def":"dec:wave_energy"},
    "behavior.ranged_attack": {"attack_interval_min":1,"attack_interval_max":1,"attack_radius":64},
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
    timer: {"looping":false,"time":10,"time_down_event":{"event":"minecraft:explode"}},
    "behavior.random_look_around": {"priority":6}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:explode": {
      queue_command: {"command":["particle dec:abyssal_shadow_disappear_particle ~~~"]},
      add: {"component_groups":["minecraft:despawn"]}
    }
  }
};
