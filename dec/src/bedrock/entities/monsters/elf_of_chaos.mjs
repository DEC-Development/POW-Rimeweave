/** dec:elf_of_chaos 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:elf_of_chaos",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"ash"}},"deals_damage":false}
      ]
    },
    knockback_resistance: {"value":1},
    fire_immune: true,
    experience_reward: {"on_death":"query.last_hit_by_player ? 10 : 0"},
    type_family: {"family":["elf_of_chaos","monster","undead","ash"]},
    despawn: {"despawn_from_distance":{}},
    nameable: {},
    health: {"value":100,"max":100},
    physics: {},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":false},
    collision_box: {"width":0.6,"height":2},
    movement: {"value":0.25},
    follow_range: {"value":256,"max":256},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    "behavior.float": {"priority":0},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"ash"},"max_dist":64}
    },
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
      shooter: {"type":"ashEnergy","def":"dec:ash_energy"},
      "behavior.ranged_attack": {
        priority: 4,
        burst_shots: 8,
        burst_interval: 0.1,
        charge_charged_trigger: 0,
        charge_shoot_trigger: 4,
        attack_interval_min: 1,
        attack_interval_max: 1,
        attack_radius: 64
      }
    },
    "minecraft:attack_mode": {
      "behavior.melee_attack": {"priority":4,"target_dist":1.2,"speed_multiplier":1,"track_target":true},
      attack: {"damage":9},
      timer: {"looping":false,"time":15,"time_down_event":{"event":"minecraft:change_attack"}}
    }
  },
  events: {
    "minecraft:entity_spawned": {
      sequence: [
        {
          randomize: [
            {
              weight: 1,
              sequence: [
                {
                  randomize: [
                    {"weight":2,"add":{"component_groups":["minecraft:ranged_mode"]}},
                    {"weight":1,"add":{"component_groups":["minecraft:attack_mode"]}}
                  ]
                }
              ]
            }
          ]
        }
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
                      weight: 5,
                      remove: {"component_groups":["minecraft:ranged_mode","minecraft:attack_mode"]},
                      add: {"component_groups":["minecraft:ranged_mode"]}
                    },
                    {
                      weight: 3,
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
