/** dec:rumorer 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:rumorer",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    loot: {"table":"loot_tables/entities/rumorer.json"},
    damage_sensor: {
      triggers: {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"rumorer"}},"deals_damage":false}
    },
    collision_box: {"width":0.7,"height":1.2},
    attack: {"damage":7,"effect_name":"blindness","effect_duration":1},
    knockback_resistance: {"value":0.6},
    movement: {"value":0.31},
    "navigation.walk": {"can_path_over_water":true,"can_pass_doors":true,"can_open_doors":true,"avoid_water":true},
    "annotation.open_door": {},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    health: {"value":{"range_min":28,"range_max":40}},
    follow_range: {"value":64,"max":64},
    nameable: {},
    "behavior.float": {"priority":0},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"rumorer"},"max_dist":64}
    },
    "behavior.nearest_attackable_target": {
      priority: 2,
      entity_types: [
        {"filters":{"test":"is_family","subject":"other","value":"villager"},"max_dist":64},
        {"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64},
        {"filters":{"test":"is_family","subject":"other","value":"irongolem"},"max_dist":64},
        {"filters":{"test":"is_family","subject":"other","value":"snowgolem"},"max_dist":64}
      ],
      must_see: true
    },
    "behavior.melee_attack": {"priority":0,"max_dist":1.2,"speed_multiplier":1.1,"random_stop_interval":0,"track_target":true},
    "behavior.random_stroll": {"priority":4,"speed_multiplier":0.6},
    "behavior.random_look_around": {"priority":4},
    type_family: {"family":["monster","rumorer","undead","swamp","mob"]},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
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
