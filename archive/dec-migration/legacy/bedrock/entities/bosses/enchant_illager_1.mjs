/** dec:enchant_illager_1 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:enchant_illager_1",
  version: "1.16.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:evocation_illager"},
  base: {
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    damage_sensor: {
      triggers: [
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"ghost"}},"deals_damage":false},
        {
          on_damage: {"filters":{"all_of":[{"test":"has_damage","value":"fatal"}]},"event":"minecraft:next"},
          deals_damage: false
        }
      ]
    },
    knockback_resistance: {"value":0.5},
    type_family: {"family":["enchant_illager","monster","illager","mob","boss"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    health: {"value":700,"max":700},
    boss: {"should_darken_sky":false,"name":"boss.dec:enchant_illager.name","hud_range":64},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    collision_box: {"width":0.6,"height":1.9},
    movement: {"value":0.55},
    "navigation.walk": {"can_path_over_water":true,"can_pass_doors":true,"can_open_doors":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.float": {"priority":0},
    "behavior.avoid_mob_type": {
      priority: 5,
      entity_types: [
        {
          filters: {"test":"is_family","subject":"other","value":"player"},
          max_dist: 8,
          walk_speed_multiplier: 0.6,
          sprint_speed_multiplier: 1
        }
      ]
    },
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
          max_dist: 20
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"has_component","subject":"other","operator":"!=","value":"minecraft:is_baby"}
            ]
          },
          max_dist: 20
        }
      ],
      must_see: true
    },
    "behavior.look_at_player": {"priority":9,"look_distance":3,"probability":1},
    "behavior.look_at_entity": {"priority":10,"look_distance":8,"filters":{"test":"is_family","subject":"other","value":"mob"}},
    "behavior.hurt_by_target": {"priority":1},
    persistent: {},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    follow_range: {"value":64}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:next": {"transformation":{"into":"dec:enchant_illager_2<minecraft:entity_spawned>"}},
    "minecraft:roar": {
      "behavior.knockback_roar": {
        priority: 1,
        duration: 2,
        attack_time: 2,
        knockback_damage: 4,
        knockback_strength: 6,
        knockback_range: 6,
        damage_filters: {"test":"is_family","subject":"other","operator":"!=","value":"monster"},
        on_roar_end: {"event":"minecraft:change_attack"},
        cooldown_time: 0.1
      }
    },
    "minecraft:summon": {
      timer: {"looping":false,"time":10,"time_down_event":{"event":"minecraft:change_attack"}},
      "behavior.summon_entity": {
        priority: 2,
        summon_choices: [
          {
            min_activation_range: 3,
            weight: 1,
            cooldown_time: 3,
            cast_duration: 2,
            particle_color: "#FF664D59",
            start_sound_event: "cast.spell",
            sequence: [
              {
                shape: "line",
                target: "self",
                base_delay: 1,
                delay_per_summon: 1,
                num_entities_spawned: 2,
                entity_type: "dec:ghost_diamond_sword",
                size: 2,
                entity_lifespan: 20
              }
            ]
          },
          {
            weight: 2,
            cooldown_time: 3,
            cast_duration: 2,
            particle_color: "#FFB3B3CC",
            sequence: [
              {
                shape: "circle",
                target: "self",
                base_delay: 0,
                num_entities_spawned: 3,
                entity_type: "dec:ghost_diamond_staff",
                summon_cap: 8,
                summon_cap_radius: 16,
                size: 2,
                sound_event: "prepare.summon",
                entity_lifespan: 20
              }
            ]
          },
          {
            weight: 1,
            cooldown_time: 3,
            cast_duration: 2,
            particle_color: "#FFB3B3CC",
            sequence: [
              {
                shape: "circle",
                target: "self",
                base_delay: 0,
                num_entities_spawned: 3,
                entity_type: "dec:enchant_diamond_armor",
                summon_cap: 8,
                summon_cap_radius: 16,
                size: 2,
                sound_event: "prepare.summon",
                entity_lifespan: 40
              }
            ]
          },
          {
            weight: 1,
            cooldown_time: 5,
            cast_duration: 5,
            particle_color: "#FFB3B3CC",
            sequence: [
              {
                shape: "circle",
                target: "self",
                base_delay: 0.3,
                num_entities_spawned: 20,
                entity_type: "dec:ghost_diamond_axe",
                summon_cap: 30,
                summon_cap_radius: 6,
                size: 6,
                sound_event: "prepare.summon",
                entity_lifespan: 20
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0,
                num_entities_spawned: 3,
                entity_type: "dec:ghost_diamond_axe",
                summon_cap: 30,
                summon_cap_radius: 6,
                size: 2,
                sound_event: "prepare.summon",
                entity_lifespan: 30
              }
            ]
          }
        ]
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:entity_spawned": {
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
                      remove: {"component_groups":["minecraft:summon","minecraft:roar"]},
                      add: {"component_groups":["minecraft:summon"]}
                    },
                    {
                      weight: 2,
                      remove: {"component_groups":["minecraft:summon","minecraft:roar"]},
                      add: {"component_groups":["minecraft:roar"]}
                    }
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
                      weight: 1,
                      remove: {"component_groups":["minecraft:summon","minecraft:roar"]},
                      add: {"component_groups":["minecraft:summon"]}
                    },
                    {
                      weight: 2,
                      remove: {"component_groups":["minecraft:summon","minecraft:roar"]},
                      add: {"component_groups":["minecraft:roar"]}
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "minecraft:next": {"add":{"component_groups":["minecraft:next"]}}
  }
};
