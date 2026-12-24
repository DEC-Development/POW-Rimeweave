/** dec:soul_skeleton 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:soul_skeleton",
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
    damage_sensor: {
      triggers: [
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"soul"}},"deals_damage":false},
        {"on_damage":{"filters":{"test":"has_damage","value":"fatal"},"event":"become_soul"}}
      ]
    },
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(1,3)) : 0"},
    collision_box: {"width":0.6,"height":1.9},
    type_family: {"family":["soul_skeleton","skeleton","undead","monster","mob","soul"]},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_water":true},
    despawn: {"despawn_from_distance":{}},
    health: {"value":{"range_min":22,"range_max":30}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    movement: {"value":0.25},
    "navigation.walk": {"is_amphibious":true,"avoid_sun":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    nameable: {},
    equipment: {
      table: "loot_tables/entities/soul_skeleton_gear.json",
      slot_drop_chance: [{"slot":"slot.weapon.mainhand","drop_chance":0.03}]
    },
    shooter: {"type":"ConcentratedSoulBullet","def":"dec:concentrated_soul_bullet"},
    "behavior.ranged_attack": {"attack_interval_min":2,"attack_interval_max":3,"attack_radius":32},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      reselect_targets: true,
      entity_types: [
        {"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":16},
        {"filters":{"test":"is_family","subject":"other","value":"villager"},"max_dist":16},
        {"filters":{"test":"is_family","subject":"other","value":"irongolem"},"max_dist":16}
      ],
      must_see: true
    },
    "behavior.flee_sun": {"priority":2,"speed_multiplier":1},
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6},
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
    become_soul: {"transformation":{"into":"dec:soul<minecraft:from_summoner>"}}
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    become_soul: {"add":{"component_groups":["become_soul"]}}
  }
};
