/** dec:mummy_skeleton 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:mummy_skeleton",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(2,4)) : 0"},
    collision_box: {"width":0.6,"height":1.9},
    type_family: {"family":["mummy_skeleton","mummy","skeleton","undead","monster","mob","desert"]},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_water":true},
    health: {"value":{"range_min":18,"range_max":30}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    loot: {"table":"loot_tables/entities/mummy_skeleton.json"},
    movement: {"value":0.23},
    "navigation.walk": {"is_amphibious":true,"avoid_sun":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    nameable: {},
    equipment: {
      table: "loot_tables/entities/skeleton_gear.json",
      slot_drop_chance: [
        {"slot":"slot.weapon.mainhand","drop_chance":0.0005},
        {"slot":"slot.armor.head","drop_chance":0.0005},
        {"slot":"slot.armor.chestplate","drop_chance":0.0005},
        {"slot":"slot.armor.leggings","drop_chance":0.0005},
        {"slot":"slot.armor.boots","drop_chance":0.0005}
      ]
    },
    shooter: {"type":"Arrow","def":"minecraft:arrow"},
    environment_sensor: {
      triggers: {"filters":{"test":"is_underwater","subject":"self","operator":"==","value":true},"event":"minecraft:melee_mode"}
    },
    "behavior.ranged_attack": {"attack_interval_min":1,"attack_interval_max":3,"attack_radius":15},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      reselect_targets: true,
      entity_types: [
        {"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":16},
        {"filters":{"test":"is_family","subject":"other","value":"irongolem"},"max_dist":16},
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"baby_turtle"},
              {"test":"in_water","subject":"other","operator":"!=","value":true}
            ]
          },
          max_dist: 16
        }
      ],
      must_see: true
    },
    "behavior.flee_sun": {"priority":2,"speed_multiplier":1},
    "behavior.avoid_mob_type": {
      priority: 4,
      entity_types: [
        {
          filters: {"test":"is_family","subject":"other","value":"wolf"},
          max_dist: 6,
          walk_speed_multiplier: 1.2,
          sprint_speed_multiplier: 1.2
        }
      ]
    },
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
    "minecraft:ranged_attack": {
      "behavior.ranged_attack": {"attack_interval_min":1,"attack_interval_max":3,"attack_radius":30},
      shooter: {"type":"Arrow","def":"minecraft:arrow","auxVal":37},
      environment_sensor: {
        triggers: {"filters":{"test":"is_underwater","subject":"self","operator":"==","value":true},"event":"minecraft:melee_mode"}
      }
    },
    "minecraft:melee_attack": {
      "behavior.melee_attack": {"priority":4,"target_dist":1.2,"speed_multiplier":1.25,"track_target":true},
      attack: {"damage":4,"effect_name":"wither","effect_duration":10},
      environment_sensor: {
        triggers: {"filters":{"test":"in_water","subject":"self","operator":"==","value":false},"event":"minecraft:ranged_mode"}
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:ranged_attack"]}},
    "minecraft:melee_mode": {"remove":{"component_groups":["minecraft:ranged_attack"]},"add":{"component_groups":["minecraft:melee_attack"]}},
    "minecraft:ranged_mode": {"remove":{"component_groups":["minecraft:melee_attack"]},"add":{"component_groups":["minecraft:ranged_attack"]}}
  }
};
