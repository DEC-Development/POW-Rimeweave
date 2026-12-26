/** dec:soul_zombie 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:soul_zombie",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    teleport: {
      random_teleports: true,
      max_random_teleport_time: 20,
      min_random_teleport_time: 10,
      random_teleport_cube: [32,32,32],
      target_distance: 32,
      target_teleport_chance: 0.05,
      light_teleport_chance: 0.05
    },
    loot: {"table":"loot_tables/soul_zombie.json"},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"soul"},"max_dist":64}
    },
    damage_sensor: {
      triggers: [
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"soul"}},"deals_damage":false},
        {"on_damage":{"filters":{"test":"has_damage","value":"fatal"},"event":"become_soul"}}
      ]
    },
    collision_box: {"width":0.6,"height":1.8},
    attack: {"damage":5,"effect_name":"blindness","effect_duration":2},
    knockback_resistance: {"value":0},
    movement: {"value":0.25},
    "navigation.walk": {"can_path_over_water":true,"can_pass_doors":true,"can_open_doors":true,"avoid_water":true},
    "annotation.open_door": {},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    health: {"value":{"range_min":18,"range_max":30}},
    follow_range: {"value":64,"max":64},
    nameable: {},
    "behavior.float": {"priority":0},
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
    type_family: {"family":["soul","monster","undead","soul_zombie","zombie","mob"]},
    physics: {},
    despawn: {"despawn_from_distance":{}},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    },
    become_soul: {"transformation":{"into":"dec:soul<minecraft:from_summoner>"}}
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    become_soul: {"add":{"component_groups":["become_soul"]}}
  }
};
