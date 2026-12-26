/** dec:nether_golem 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:nether_golem",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:iron_golem"},
  base: {
    despawn: {"despawn_from_distance":{}},
    boss: {"should_darken_sky":false,"name":"mini_boss.dec:nether_golem.name","hud_range":16},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_water_or_rain","operator":"==","value":true},"cause":"drowning","damage_per_tick":1}]
    },
    type_family: {"family":["mini_boss","nether_golem","mob","monster","golem","nether"]},
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"ash"}},"deals_damage":false}
      ]
    },
    knockback_resistance: {"value":1},
    fire_immune: true,
    experience_reward: {"on_death":"query.last_hit_by_player ? 50 : 0"},
    nameable: {},
    health: {"value":50,"max":50},
    physics: {},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":false},
    collision_box: {"width":0.6,"height":2},
    movement: {"value":0.25},
    follow_range: {"value":64,"max":64},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    "behavior.float": {"priority":0},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      within_radius: 16,
      reselect_targets: true,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"irongolem"},
              {"test":"is_family","subject":"other","value":"wandering_trader"},
              {"test":"is_family","subject":"other","value":"villager"}
            ]
          },
          max_dist: 16
        }
      ],
      must_see: true
    },
    "behavior.random_stroll": {"priority":7,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":8,"look_distance":8},
    "behavior.random_look_around": {"priority":8}
  },
  groups: {
    "minecraft:ranged_mode": {
      timer: {"looping":false,"time":5,"time_down_event":{"event":"minecraft:change_attack"}},
      shooter: {"type":"SunEnergy","def":"dec:sun_energy"},
      "behavior.ranged_attack": {"attack_interval_min":1,"attack_interval_max":2,"attack_radius":8}
    },
    "minecraft:attack_mode": {
      "behavior.melee_attack": {"priority":4,"target_dist":1.2,"speed_multiplier":1,"track_target":true},
      attack: {"damage":{"range_min":5,"range_max":9}},
      timer: {"looping":false,"time":15,"time_down_event":{"event":"minecraft:change_attack"}}
    }
  },
  events: {
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":1,"add":{"component_groups":["minecraft:ranged_mode"]}},
        {"weight":1,"add":{"component_groups":["minecraft:attack_mode"]}}
      ]
    },
    "minecraft:change_attack": {
      sequence: [
        {
          randomize: [
            {
              weight: 1,
              sequence: [
                {
                  randomize: [
                    {
                      weight: 1,
                      remove: {"component_groups":["minecraft:ranged_mode","minecraft:attack_mode"]},
                      add: {"component_groups":["minecraft:ranged_mode"]}
                    },
                    {
                      weight: 2,
                      remove: {"component_groups":["minecraft:ranged_mode","minecraft:attack_mode"]},
                      add: {"component_groups":["minecraft:attack_mode"]}
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  }
};
