/** dec:king_of_pillager 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:king_of_pillager",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:pillager"},
  base: {
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    fire_immune: true,
    experience_reward: {"on_death":"query.last_hit_by_player ? 110 : 0"},
    type_family: {"family":["illager","monster","mob","king_of_pillager","boss"]},
    loot: {"table":"loot_tables/entities/king_of_pillager.json"},
    nameable: {},
    health: {"value":200,"max":200},
    physics: {},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":false},
    collision_box: {"width":0.6,"height":2},
    movement: {"value":0.37},
    follow_range: {"value":256,"max":256},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    boss: {"should_darken_sky":false,"name":"boss.dec:king_of_pillager.name","hud_range":64},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    "behavior.float": {"priority":0},
    equipment: {
      table: "loot_tables/entities/king_of_pillager_gear.json",
      slot_drop_chance: [{"slot":"slot.weapon.mainhand","drop_chance":0}]
    },
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"illager"},"max_dist":64}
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
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 16
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"has_component","subject":"other","operator":"!=","value":"minecraft:is_baby"}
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
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:spawn": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"empty_family"}},
            deals_damage: false
          }
        ]
      },
      timer: {"looping":false,"time":5,"time_down_event":{"event":"minecraft:change_attack"}},
      spell_effects: {
        add_effects: [
          {"effect":"slowness","amplifier":50,"visible":0,"ambient":0,"duration":5,"display_on_screen_animation":true},
          {"effect":"resistance","amplifier":5,"visible":0,"ambient":0,"duration":5,"display_on_screen_animation":true}
        ]
      }
    },
    "minecraft:summon_mode": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"empty_family"}},
            deals_damage: true
          }
        ]
      },
      timer: {"looping":false,"time":5,"time_down_event":{"event":"minecraft:change_attack"}},
      "behavior.summon_entity": {
        priority: 2,
        summon_choices: [
          {
            min_activation_range: 0,
            max_activation_range: 3,
            cooldown_time: 0,
            weight: 4,
            cast_duration: 2,
            particle_color: "#FF664D59",
            start_sound_event: "cast.spell",
            sequence: [
              {
                shape: "circle",
                target: "self",
                base_delay: 1,
                delay_per_summon: 0,
                num_entities_spawned: 5,
                entity_type: "minecraft:evocation_fang",
                size: 1,
                entity_lifespan: 1.1,
                sound_event: "prepare.attack"
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.15,
                delay_per_summon: 0,
                num_entities_spawned: 7,
                entity_type: "minecraft:evocation_fang",
                size: 2,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.15,
                delay_per_summon: 0,
                num_entities_spawned: 9,
                entity_type: "minecraft:evocation_fang",
                size: 3,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.15,
                delay_per_summon: 0,
                num_entities_spawned: 11,
                entity_type: "minecraft:evocation_fang",
                size: 4,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.15,
                delay_per_summon: 0,
                num_entities_spawned: 13,
                entity_type: "minecraft:evocation_fang",
                size: 5,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.15,
                delay_per_summon: 0,
                num_entities_spawned: 15,
                entity_type: "minecraft:evocation_fang",
                size: 6,
                entity_lifespan: 1.1
              },
              {
                shape: "circle",
                target: "self",
                base_delay: 0.15,
                delay_per_summon: 0,
                num_entities_spawned: 17,
                entity_type: "minecraft:evocation_fang",
                size: 7,
                entity_lifespan: 1.1
              }
            ]
          },
          {
            min_activation_range: 3,
            weight: 5,
            cooldown_time: 0,
            cast_duration: 2,
            particle_color: "#FF664D59",
            start_sound_event: "cast.spell",
            sequence: [
              {
                shape: "line",
                target: "self",
                base_delay: 1,
                delay_per_summon: 0.03,
                num_entities_spawned: 40,
                entity_type: "minecraft:evocation_fang",
                size: 40,
                entity_lifespan: 1.1
              }
            ]
          },
          {
            weight: 2,
            cooldown_time: 10,
            cast_duration: 2,
            particle_color: "#FFB3B3CC",
            sequence: [
              {
                shape: "circle",
                target: "self",
                base_delay: 2,
                num_entities_spawned: 3,
                entity_type: "dec:pillager_by_boss",
                summon_cap: 8,
                summon_cap_radius: 16,
                size: 10,
                sound_event: "prepare.summon",
                entity_lifespan: 20
              }
            ]
          },
          {
            weight: 2,
            cooldown_time: 10,
            cast_duration: 2,
            particle_color: "#FFB3B3CC",
            sequence: [
              {
                shape: "circle",
                target: "self",
                base_delay: 2,
                num_entities_spawned: 2,
                entity_type: "dec:vindicator_by_boss",
                summon_cap: 8,
                summon_cap_radius: 16,
                size: 10,
                sound_event: "prepare.summon",
                entity_lifespan: 20
              }
            ]
          }
        ]
      }
    },
    "minecraft:attack_mode": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"empty_family"}},
            deals_damage: true
          }
        ]
      },
      "behavior.melee_attack": {"priority":4,"target_dist":1.2,"speed_multiplier":1,"track_target":true},
      attack: {"damage":4},
      timer: {"looping":false,"time":15,"time_down_event":{"event":"minecraft:change_attack"}}
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:spawn"]}},
    "minecraft:change_attack": {
      randomize: [
        {
          weight: 5,
          remove: {"component_groups":["minecraft:summon_mode","minecraft:attack_mode"]},
          add: {"component_groups":["minecraft:summon_mode"]}
        },
        {
          weight: 3,
          remove: {"component_groups":["minecraft:summon_mode","minecraft:attack_mode"]},
          add: {"component_groups":["minecraft:attack_mode"]}
        }
      ]
    }
  }
};
