/** dec:abyssal_controller 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:abyssal_controller",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {
    scripts: {"animate":["ticking","summon","teleport"]},
    animations: {
      ticking: "controller.animation.abyssal_controller",
      summon: "animation.abyssal_controller.summon",
      teleport: "animation.abyssal_controller.teleport"
    }
  },
  base: {
    despawn: {"despawn_from_distance":{"min_distance":40,"max_distance":40}},
    fire_immune: true,
    experience_reward: {"on_death":"query.last_hit_by_player ? 200 : 0"},
    type_family: {"family":["monster","abyssal_controller","abyssal","mob","boss"]},
    loot: {"table":"loot_tables/entities/abyssal_controller.json"},
    breathable: {"totalSupply":15,"suffocateTime":0},
    health: {"value":150,"max":150},
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false,"has_collision":true},
    can_fly: {"value":true},
    "behavior.float_wander": {"xz_dist":10,"y_dist":7,"y_offset":-2,"random_reselect":true,"float_duration":[0.1,0.07]},
    movement: {"value":0.005},
    collision_box: {"width":0.6,"height":1.8},
    "navigation.walk": {"can_float":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.float": {"priority":0},
    "behavior.hurt_by_target": {"priority":1},
    boss: {"should_darken_sky":false,"name":"boss.dec:abyssal_controller.name","hud_range":64},
    follow_range: {"value":256,"max":256},
    "behavior.nearest_attackable_target": {
      priority: 1,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"snowgolem"},
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"is_family","subject":"other","value":"wandering_trader"},
              {"test":"is_family","subject":"other","value":"irongolem"}
            ]
          },
          max_dist: 35
        }
      ],
      must_see: false
    },
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:accurate_shoot": {
      timer: {"looping":false,"time":7,"time_down_event":{"event":"minecraft:scattering"}},
      shooter: {"type":"wave_energy","def":"dec:wave_energy"},
      "behavior.ranged_attack": {"attack_interval_min":1,"attack_interval_max":1,"attack_radius":64}
    },
    "minecraft:scattering_shoot": {
      timer: {"looping":false,"time":7,"time_down_event":{"event":"minecraft:accurate"}},
      shooter: {"type":"wave_energy","def":"dec:wave_energy_inaccurated"},
      "behavior.ranged_attack": {
        priority: 4,
        burst_shots: 10,
        burst_interval: 0.01,
        charge_charged_trigger: 0,
        charge_shoot_trigger: 1,
        attack_interval_min: 1,
        attack_interval_max: 1,
        attack_radius: 64
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:entity_spawned": {
      add: {"component_groups":["minecraft:scattering_shoot"]},
      queue_command: {
        command: [
          "effect @s resistance 6 5",
          "particle dec:abyssal_controller_spawn_particle ~~~",
          "particle dec:abyssal_controller_spawn_particle ~~~",
          "particle dec:abyssal_controller_spawn_particle ~~~"
        ]
      }
    },
    "minecraft:scattering": {
      add: {"component_groups":["minecraft:scattering_shoot"]},
      remove: {"component_groups":["minecraft:accurate_shoot"]}
    },
    "minecraft:accurate": {
      add: {"component_groups":["minecraft:accurate_shoot"]},
      remove: {"component_groups":["minecraft:scattering_shoot"]}
    }
  }
};
