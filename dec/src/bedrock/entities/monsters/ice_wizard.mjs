/** dec:ice_wizard 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ice_wizard",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    experience_reward: {"on_death":"10"},
    type_family: {"family":["ice_wizard","frozen","monster","illager","mob"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    loot: {"table":"loot_tables/entities/ice_wizard.json"},
    health: {"value":120,"max":120},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    collision_box: {"width":0.6,"height":1.9},
    movement: {"value":0.5},
    "navigation.walk": {"can_path_over_water":true,"can_pass_doors":true,"can_open_doors":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.float": {"priority":0},
    "behavior.random_stroll": {"priority":8,"speed_multiplier":0.6},
    "behavior.nearest_attackable_target": {
      priority: 2,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"snowgolem"},
              {"test":"is_family","subject":"other","value":"irongolem"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 24
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"has_component","subject":"other","operator":"!=","value":"minecraft:is_baby"}
            ]
          },
          max_dist: 24
        }
      ],
      must_see: true
    },
    target_nearby_sensor: {
      inside_range: 4,
      outside_range: 5,
      on_inside_range: {"event":"defend","target":"self"},
      on_outside_range: {"event":"range_attack","target":"self"}
    },
    "behavior.look_at_player": {"priority":9,"look_distance":3,"probability":1},
    "behavior.look_at_entity": {"priority":10,"look_distance":8,"filters":{"test":"is_family","subject":"other","value":"mob"}},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"frozen"},"max_dist":64}
    },
    damage_sensor: {
      triggers: [{"on_damage":{"filters":{"test":"is_family","subject":"other","value":"frozen"}},"deals_damage":false}]
    },
    persistent: {},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    follow_range: {"value":64}
  },
  groups: {
    shoot: {
      "behavior.ranged_attack": {"charge_shoot_trigger":0.75,"charge_charged_trigger":0,"attack_radius":24},
      shooter: {"def":"dec:ice_block"},
      "behavior.avoid_mob_type": {
        priority: 1,
        entity_types: [
          {
            filters: {"test":"is_family","subject":"other","value":"player"},
            max_dist: 8,
            walk_speed_multiplier: 0.6,
            sprint_speed_multiplier: 1
          }
        ]
      },
      timer: {"looping":false,"randomInterval":true,"time":[10,10],"time_down_event":{"event":"range_attack"}}
    },
    summon: {
      "behavior.summon_entity": {
        priority: 2,
        summon_choices: [
          {
            min_activation_range: 0,
            max_activation_range: 16,
            weight: 1,
            cooldown_time: 1,
            cast_duration: 0.75,
            particle_color: "#87AFFFFF",
            sequence: [
              {
                shape: "line",
                target: "self",
                base_delay: 0.02,
                delay_per_summon: 0.1,
                num_entities_spawned: 16,
                entity_type: "dec:ice_thorn<dec:attack>",
                size: 12,
                entity_lifespan: 2.1,
                sound_event: "prepare.summon"
              }
            ]
          },
          {
            min_activation_range: 0,
            max_activation_range: 16,
            weight: 1,
            cooldown_time: 1,
            cast_duration: 0.75,
            particle_color: "#87AFFFFF",
            sequence: [
              {
                shape: "circle",
                target: "target",
                base_delay: 0.02,
                delay_per_summon: 0.1,
                num_entities_spawned: 8,
                entity_type: "dec:ice_thorn<dec:attack>",
                size: 4,
                entity_lifespan: 2.1,
                sound_event: "prepare.summon"
              }
            ]
          },
          {
            min_activation_range: 0,
            max_activation_range: 16,
            weight: 1,
            cooldown_time: 0.5,
            cast_duration: 0.75,
            particle_color: "#87AFFFFF",
            sequence: [
              {
                shape: "circle",
                target: "self",
                base_delay: 0.02,
                delay_per_summon: 0.1,
                num_entities_spawned: 16,
                entity_type: "dec:ice_thorn<dec:attack>",
                size: 8,
                entity_lifespan: 2.1,
                sound_event: "prepare.summon"
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.02,
                delay_per_summon: 0.1,
                num_entities_spawned: 4,
                entity_type: "dec:ice_spirit",
                size: 4,
                entity_lifespan: 30,
                sound_event: "prepare.summon"
              }
            ]
          },
          {
            min_activation_range: 0,
            max_activation_range: 16,
            weight: 1,
            cooldown_time: 30,
            cast_duration: 0.75,
            particle_color: "#87AFFFFF",
            sequence: [
              {
                shape: "circle",
                target: "self",
                base_delay: 0.02,
                delay_per_summon: 0.1,
                num_entities_spawned: 1,
                entity_type: "dec:ice_monster",
                size: 5,
                entity_lifespan: 60,
                sound_event: "prepare.summon"
              }
            ]
          },
          {
            min_activation_range: 0,
            max_activation_range: 16,
            cooldown_time: 5,
            weight: 1,
            cast_duration: 0.75,
            particle_color: "#87AFFFFF",
            sequence: [
              {
                shape: "circle",
                target: "target",
                base_delay: 0,
                delay_per_summon: 0,
                num_entities_spawned: 1,
                sound_event: "prepare.summon",
                entity_type: "dec:ice_fallblock<dec:tp>",
                size: 0
              }
            ]
          }
        ]
      },
      "behavior.avoid_mob_type": {
        priority: 1,
        entity_types: [
          {
            filters: {"test":"is_family","subject":"other","value":"player"},
            max_dist: 8,
            walk_speed_multiplier: 0.6,
            sprint_speed_multiplier: 1
          }
        ]
      },
      timer: {"looping":false,"randomInterval":true,"time":[10,10],"time_down_event":{"event":"range_attack"}}
    },
    defend: {"timer":{"looping":false,"randomInterval":true,"time":[10,10],"time_down_event":{"event":"range_attack"}}}
  },
  events: {
    range_attack: {
      sequence: [
        {
          randomize: [
            {
              weight: 1,
              sequence: [
                {
                  randomize: [
                    {"weight":1,"remove":{"component_groups":["summon"]},"add":{"component_groups":["shoot"]}},
                    {"weight":1,"remove":{"component_groups":["shoot"]},"add":{"component_groups":["summon"]}}
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    shoot: {"add":{"component_groups":["shoot"]},"remove":{"component_groups":["summon"]}},
    summon: {"add":{"component_groups":["summon"]},"remove":{"component_groups":["shoot"]}}
  }
};
