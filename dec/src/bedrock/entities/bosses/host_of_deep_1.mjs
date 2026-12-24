/** dec:host_of_deep_1 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:host_of_deep_1",
  version: "1.16.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    scripts: {"animate":["host_of_deep_around","host_of_deep_teleport_1"]},
    animations: {
      host_of_deep_around: "controller.animation.host_of_deep_around",
      host_of_deep_teleport_1: "animation.host_of_deep_teleport_1"
    }
  },
  base: {
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    equipment: {
      table: "loot_tables/entities/host_of_deep_gear.json",
      slot_drop_chance: [{"slot":"slot.weapon.mainhand","drop_chance":0}]
    },
    damage_sensor: {
      triggers: [
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"deep"}},"deals_damage":false},
        {
          on_damage: {"filters":{"all_of":[{"test":"has_damage","value":"fatal"}]},"event":"minecraft:next"},
          deals_damage: false
        }
      ]
    },
    boss: {"should_darken_sky":false,"name":"boss.dec:host_of_deep.name","hud_range":64},
    type_family: {"family":["host_of_deep","monster","deep","boss","mob"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    health: {"value":400,"max":400},
    collision_box: {"width":0.6,"height":1.9},
    movement: {"value":0.4},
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
          max_dist: 64
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"has_component","subject":"other","operator":"!=","value":"minecraft:is_baby"}
            ]
          },
          max_dist: 64
        }
      ],
      must_see: true
    },
    "behavior.look_at_player": {"priority":9,"look_distance":3,"probability":1},
    "behavior.look_at_entity": {"priority":10,"look_distance":8,"filters":{"test":"is_family","subject":"other","value":"mob"}},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"deep"},"max_dist":64}
    },
    persistent: {},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    follow_range: {"value":64}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:next": {"transformation":{"into":"dec:host_of_deep_2<minecraft:entity_spawned>"}},
    "minecraft:ranged_mode": {
      timer: {"looping":false,"time":8,"time_down_event":{"event":"minecraft:summon_mode"}},
      "behavior.ranged_attack": {
        priority: 0,
        burst_shots: 20,
        burst_interval: 0.3,
        charge_charged_trigger: 0,
        charge_shoot_trigger: 4,
        attack_interval_min: 1,
        attack_interval_max: 1,
        attack_radius: 64
      },
      shooter: {"def":"dec:deep_cloud"}
    },
    "minecraft:summon_mode": {
      timer: {"looping":false,"time":6,"time_down_event":{"event":"minecraft:ranged_mode"}},
      "behavior.summon_entity": {
        priority: 2,
        summon_choices: [
          {
            min_activation_range: 0,
            max_activation_range: 10,
            cooldown_time: 1,
            weight: 2,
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
          },
          {
            weight: 1,
            cooldown_time: 1,
            cast_duration: 4,
            particle_color: "#FFB3B3CC",
            sequence: [
              {
                shape: "circle",
                target: "target",
                base_delay: 0,
                num_entities_spawned: 1,
                entity_type: "dec:shadow_of_deep",
                summon_cap: 8,
                summon_cap_radius: 16,
                size: 1,
                sound_event: "prepare.summon",
                entity_lifespan: 60
              }
            ]
          }
        ]
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:next": {"add":{"component_groups":["minecraft:next"]}},
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:summon_mode"]}},
    "minecraft:ranged_mode": {"remove":{"component_groups":["minecraft:summon_mode"]},"add":{"component_groups":["minecraft:ranged_mode"]}},
    "minecraft:summon_mode": {"remove":{"component_groups":["minecraft:ranged_mode"]},"add":{"component_groups":["minecraft:summon_mode"]}}
  }
};
