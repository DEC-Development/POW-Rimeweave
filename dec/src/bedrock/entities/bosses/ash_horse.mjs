/** dec:ash_horse 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ash_horse",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    scripts: {"animate":[{"sprint":"query.has_target"},"protect_knight"]},
    animations: {"sprint":"animation.ash_horse.sprint","protect_knight":"animation.ash_horse.protect_knight"}
  },
  base: {
    knockback_resistance: {"value":1},
    on_death: {"event":"minecraft:next","target":"self"},
    rideable: {"seat_count":1,"crouching_skip_interact":true,"family_types":["ash_knight"],"seats":{"position":[0,1.1,-0.2]}},
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    fire_immune: true,
    experience_reward: {"on_death":"query.last_hit_by_player ? 50 : 0"},
    type_family: {"family":["monster","ash_horse","undead","ash","boss"]},
    nameable: {},
    health: {"value":300,"max":300},
    physics: {},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":false},
    collision_box: {"width":1.4,"height":1.6},
    movement: {"value":0.25},
    follow_range: {"value":256,"max":256},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    boss: {"should_darken_sky":false,"name":"boss.dec:ash_horse.name","hud_range":32},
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
    "minecraft:next": {"transformation":{"into":"dec:ash_horse_head"}},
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
      movement: {"value":0.01},
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"empty_family"}},
            deals_damage: true
          }
        ]
      },
      timer: {"looping":false,"time":2,"time_down_event":{"event":"minecraft:change_attack"}},
      "behavior.summon_entity": {
        priority: 2,
        summon_choices: [
          {
            weight: 1,
            cooldown_time: 0,
            cast_duration: 1.8,
            sequence: [
              {
                shape: "circle",
                target: "self",
                base_delay: 0,
                num_entities_spawned: 2,
                entity_type: "dec:ash_bomb",
                summon_cap: 8,
                summon_cap_radius: 16,
                size: 10,
                sound_event: "prepare.summon",
                entity_lifespan: 60
              }
            ]
          }
        ]
      }
    },
    "minecraft:attack_mode": {
      movement: {"value":0.25},
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"empty_family"}},
            deals_damage: true
          }
        ]
      },
      "behavior.melee_attack": {"priority":4,"target_dist":1.2,"speed_multiplier":1,"track_target":true},
      attack: {"damage":15},
      timer: {"looping":false,"time":12,"time_down_event":{"event":"minecraft:change_attack"}}
    }
  },
  events: {
    "minecraft:next": {"add":{"component_groups":["minecraft:next"]}},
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
