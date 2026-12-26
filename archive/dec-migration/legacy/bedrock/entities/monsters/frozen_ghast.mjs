/** dec:frozen_ghast 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:frozen_ghast",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {
    runtime_identifier: "minecraft:ghast",
    scripts: {"animate":["ticking"]},
    animations: {"ticking":"animation.frozen_ghast.from_boss"}
  },
  base: {
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(1,3)) : 0"},
    breathable: {"total_supply":15,"suffocate_time":0},
    fire_immune: {},
    nameable: {},
    health: {"value":15,"max":15},
    collision_box: {"width":2,"height":2},
    movement: {"value":0.02},
    "navigation.float": {"can_path_over_water":true},
    "behavior.float_wander": {"priority":2,"must_reach":true},
    can_fly: {},
    type_family: {"family":["frozen_ghast","ghast","monster","mob","frozen"]},
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"frozen"}},"deals_damage":false}
      ]
    },
    "jump.static": {},
    despawn: {"despawn_from_distance":{}},
    "behavior.float": {"priority":0},
    follow_range: {"value":64,"max":64},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"frozen"},"max_dist":64}
    },
    "behavior.nearest_attackable_target": {
      priority: 2,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64}],
      must_see: true
    },
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:waiting_for_despawn": {"timer":{"looping":false,"time":0.2,"time_down_event":{"event":"minecraft:despawn"}}},
    "minecraft:from_boss": {
      explode: {"fuseLength":30,"fuseLit":true,"power":0,"causesFire":false},
      "behavior.follow_mob": {
        priority: 6,
        search_range: 64,
        stop_distance: 1,
        speed_multiplier: 1,
        filters: {"all_of":[{"test":"is_family","subject":"other","value":"everlasting_winter_ghast"}]}
      }
    },
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    },
    "minecraft:repeat": {
      timer: {"looping":false,"time":5,"time_down_event":{"event":"minecraft:single"}},
      shooter: {"def":"dec:frozen_ball_inaccurated"},
      "behavior.ranged_attack": {
        priority: 4,
        burst_shots: 4,
        burst_interval: 0.01,
        charge_charged_trigger: 0,
        charge_shoot_trigger: 4,
        attack_interval_min: 2,
        attack_interval_max: 2,
        attack_radius: 64
      }
    },
    "minecraft:single": {
      timer: {"looping":false,"time":5,"time_down_event":{"event":"minecraft:repeat"}},
      shooter: {"def":"dec:frozen_ball"},
      "behavior.ranged_attack": {"priority":1,"attack_radius":64,"charge_shoot_trigger":1,"charge_charged_trigger":1}
    }
  },
  events: {
    "minecraft:heal_boss": {
      add: {"component_groups":["minecraft:waiting_for_despawn"]},
      queue_command: {"command":["effect @e[r=64,type=dec:everlasting_winter_ghast,c=1] regeneration 2 10"]}
    },
    "minecraft:despawn": {
      add: {"component_groups":["minecraft:despawn"]},
      queue_command: {"command":["particle dec:everlasting_winter_explode_particle ~~1~"]}
    },
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:from_boss": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_boss"]}},
    "minecraft:entity_spawned": {
      sequence: [
        {
          randomize: [
            {"weight":1,"add":{"component_groups":["minecraft:repeat"]}},
            {"weight":1,"add":{"component_groups":["minecraft:single"]}}
          ]
        },
        {"queue_command":{"command":["particle dec:frozen_shield_particle ~~~"]}}
      ]
    },
    "minecraft:single": {"remove":{"component_groups":["minecraft:repeat"]},"add":{"component_groups":["minecraft:single"]}},
    "minecraft:repeat": {"remove":{"component_groups":["minecraft:single"]},"add":{"component_groups":["minecraft:repeat"]}}
  }
};
