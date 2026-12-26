/** dec:dark_werewolf 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:dark_werewolf",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {
    scripts: {"animate":["werewolf","dark_werewolf"]},
    animations: {"werewolf":"controller.animation.werewolf","dark_werewolf":"controller.animation.dark_werewolf"}
  },
  base: {
    despawn: {"despawn_from_distance":{}},
    experience_reward: {"on_death":"query.last_hit_by_player ? 50 : 0"},
    boss: {"should_darken_sky":false,"name":"mini_boss.dec:dark_werewolf.name","hud_range":16},
    nameable: {},
    type_family: {"family":["mini_boss","undead","monster","werewolf","radiate"]},
    collision_box: {"width":0.6,"height":1.9},
    "movement.basic": {},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_walk":true,"can_break_doors":true},
    "annotation.break_door": {},
    "jump.static": {},
    can_climb: {},
    knockback_resistance: {"value":1},
    health: {"value":80,"max":100},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":true,"breathes_water":true},
    attack: {"damage":7},
    scale: {"value":1.4},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
    "behavior.stay_while_sitting": {"priority":3},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"all_of":[{"test":"is_family","subject":"other","operator":"!=","value":"x"}]}}
    },
    "behavior.stomp_turtle_egg": {
      priority: 4,
      speed_multiplier: 1,
      search_range: 10,
      search_height: 3,
      goal_radius: 1.14,
      search_count: 4,
      interval: 20
    },
    "behavior.move_towards_restriction": {"priority":5,"speed_multiplier":1},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":7},
    "behavior.nearest_attackable_target": {
      priority: 2,
      within_radius: 25,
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
          max_dist: 10
        },
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 10,
          must_see: false
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"baby_turtle"},
              {"test":"in_water","subject":"other","operator":"!=","value":true}
            ]
          },
          max_dist: 10
        }
      ],
      must_see: true,
      must_see_forget_duration: 17
    },
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    },
    "minecraft:zombie_baby": {"is_baby":{},"scale":{"value":0.8},"movement":{"value":0.35}},
    "minecraft:zombie_adult": {
      scale: {"value":1.2},
      movement: {"value":0.23},
      rideable: {"seat_count":1,"family_types":["werewolf"],"seats":{"position":[0,1.1,-0.35],"lock_rider_rotation":0}},
      "behavior.mount_pathing": {"priority":2,"speed_multiplier":1.25,"target_dist":0,"track_target":true}
    },
    "minecraft:zombie_jockey": {"behavior.find_mount":{"priority":1,"within_radius":16}}
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":380,"remove":{},"add":{"component_groups":["minecraft:zombie_adult"]}},
        {"weight":17,"remove":{},"add":{"component_groups":["minecraft:zombie_baby"]}},
        {"weight":3,"remove":{},"add":{"component_groups":["minecraft:zombie_baby","minecraft:zombie_jockey"]}}
      ]
    },
    "minecraft:as_adult": {"add":{"component_groups":["minecraft:zombie_adult"]}},
    "minecraft:as_baby": {"add":{"component_groups":["minecraft:zombie_baby"]}}
  }
};
