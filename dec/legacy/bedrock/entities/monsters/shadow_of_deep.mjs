/** dec:shadow_of_deep 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:shadow_of_deep",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"deep"}},"deals_damage":false}
      ]
    },
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(1,3)) : 0"},
    collision_box: {"width":0.6,"height":1.9},
    type_family: {"family":["host_of_deep","monster","deep","mob"]},
    despawn: {"despawn_from_distance":{}},
    health: {"value":40,"max":40},
    loot: {"table":"loot_tables/entities/shadow_of_deep.json"},
    movement: {"value":0.3},
    "navigation.walk": {"is_amphibious":true,"avoid_sun":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    nameable: {},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"deep"},"max_dist":64}
    },
    "behavior.nearest_attackable_target": {
      priority: 2,
      must_see: true,
      reselect_targets: true,
      entity_types: [
        {"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64},
        {"filters":{"test":"is_family","subject":"other","value":"irongolem"},"max_dist":64}
      ]
    },
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":7,"look_distance":8},
    "behavior.random_look_around": {"priority":8},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:ranged_mode": {
      timer: {"looping":false,"time":6,"time_down_event":{"event":"minecraft:change_attack"}},
      shooter: {"def":"dec:deep_cloud"},
      "behavior.ranged_attack": {
        priority: 0,
        burst_shots: 5,
        burst_interval: 1,
        charge_charged_trigger: 0,
        charge_shoot_trigger: 4,
        attack_interval_min: 1,
        attack_interval_max: 1,
        attack_radius: 64
      }
    },
    "minecraft:melee_mode": {
      timer: {"looping":false,"time":5,"time_down_event":{"event":"minecraft:summon_attack"}},
      "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
      attack: {"damage":7,"effect_name":"blindness","effect_duration":1}
    },
    "minecraft:summon_mode": {
      timer: {"looping":false,"time":6,"time_down_event":{"event":"minecraft:change_attack"}},
      "behavior.summon_entity": {
        priority: 2,
        summon_choices: [
          {
            min_activation_range: 0,
            max_activation_range: 10,
            cooldown_time: 1,
            weight: 1,
            cast_duration: 2,
            particle_color: "#FF664D59",
            start_sound_event: "cast.spell",
            sequence: [
              {
                shape: "line",
                target: "self",
                base_delay: 0.5,
                delay_per_summon: 0.1,
                num_entities_spawned: 15,
                entity_type: "minecraft:evocation_fang",
                size: 15,
                entity_lifespan: 1.1,
                sound_event: "prepare.attack"
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0,
                delay_per_summon: 0,
                num_entities_spawned: 7,
                entity_type: "minecraft:evocation_fang",
                size: 2,
                entity_lifespan: 1.1,
                sound_event: "prepare.attack"
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 11,
                entity_type: "minecraft:evocation_fang",
                size: 3,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 15,
                entity_type: "minecraft:evocation_fang",
                size: 4,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 19,
                entity_type: "minecraft:evocation_fang",
                size: 5,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 23,
                entity_type: "minecraft:evocation_fang",
                size: 6,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 23,
                entity_type: "minecraft:evocation_fang",
                size: 7,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 23,
                entity_type: "minecraft:evocation_fang",
                size: 8,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 23,
                entity_type: "minecraft:evocation_fang",
                size: 9,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 23,
                entity_type: "minecraft:evocation_fang",
                size: 10,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 23,
                entity_type: "minecraft:evocation_fang",
                size: 9,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 23,
                entity_type: "minecraft:evocation_fang",
                size: 8,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 23,
                entity_type: "minecraft:evocation_fang",
                size: 7,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 23,
                entity_type: "minecraft:evocation_fang",
                size: 6,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 19,
                entity_type: "minecraft:evocation_fang",
                size: 5,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 15,
                entity_type: "minecraft:evocation_fang",
                size: 4,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 11,
                entity_type: "minecraft:evocation_fang",
                size: 3,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.2,
                delay_per_summon: 0,
                num_entities_spawned: 7,
                entity_type: "minecraft:evocation_fang",
                size: 2,
                entity_lifespan: 1.1,
                sound_event: "prepare.attack"
              }
            ]
          }
        ]
      }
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
                    {"weight":1,"add":{"component_groups":["minecraft:ranged_mode"]}},
                    {"weight":1,"add":{"component_groups":["minecraft:melee_mode"]}}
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
                    {"weight":1,"add":{"component_groups":["minecraft:ranged_mode"]}},
                    {"weight":1,"add":{"component_groups":["minecraft:melee_mode"]}}
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "minecraft:summon_attack": {"add":{"component_groups":["minecraft:summon_mode"]},"remove":{"component_groups":["minecraft:melee_mode"]}}
  }
};
