/** dec:ice_blaze 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ice_blaze",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    damage_sensor: {"triggers":{"cause":"fall","deals_damage":false}},
    type_family: {"family":["monster","ice_blaze","mob","frozen","blaze"]},
    loot: {"table":"loot_tables/entities/ice_blaze.json"},
    experience_reward: {"on_death":"query.last_hit_by_player ? 10 : 0"},
    breathable: {"totalSupply":15,"suffocateTime":0},
    health: {"value":{"range_min":28,"range_max":35}},
    physics: {"has_gravity":false,"has_collision":true},
    can_fly: {},
    "behavior.float_wander": {"xz_dist":10,"y_dist":7,"y_offset":-2,"random_reselect":true,"float_duration":[0.1,0.35]},
    shooter: {"type":"concentratedIce","def":"dec:concentrated_ice"},
    "behavior.flee_sun": {"priority":0,"speed_multiplier":1},
    knockback_resistance: {"value":1},
    "behavior.ranged_attack": {
      priority: 1,
      attack_radius: 64,
      charge_shoot_trigger: 2,
      charge_charged_trigger: 1,
      attack_interval_min: 1,
      attack_interval_max: 4,
      burst_shots: 3,
      burst_interval: 0.5
    },
    movement: {"value":0.005},
    collision_box: {"width":0.6,"height":1.8},
    "navigation.walk": {"can_float":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.float": {"priority":0},
    "behavior.hurt_by_target": {"priority":1},
    follow_range: {"value":64,"max":64},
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
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":true},
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"add":{"component_groups":["minecraft:from_night_event"]}}
  }
};
