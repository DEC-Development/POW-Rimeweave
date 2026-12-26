/** dec:skeleton_assassin 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:skeleton_assassin",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    collision_box: {"width":0.6,"height":1.9},
    type_family: {"family":["skeleton","undead","monster","mob"]},
    despawn: {"despawn_from_distance":{}},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_water":true},
    health: {"value":{"range_min":38,"range_max":45}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    "navigation.walk": {"is_amphibious":true,"avoid_sun":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    nameable: {},
    "behavior.ranged_attack": {"attack_interval_min":1,"attack_interval_max":3,"attack_radius":63},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      reselect_targets: true,
      entity_types: [
        {"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64},
        {"filters":{"test":"is_family","subject":"other","value":"villager"},"max_dist":64},
        {"filters":{"test":"is_family","subject":"other","value":"irongolem"},"max_dist":64},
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
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":64},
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
    "minecraft:iron_dart": {
      loot: {"table":"loot_tables/entities/skeleton_assassin_iron_dart_.json"},
      equipment: {
        table: "loot_tables/entities/skeleton_assassin_iron_dart_gear.json",
        slot_drop_chance: [
          {"slot":"slot.weapon.mainhand","drop_chance":0.1},
          {"slot":"slot.armor.head","drop_chance":0.0005},
          {"slot":"slot.armor.chestplate","drop_chance":0.0005},
          {"slot":"slot.armor.leggings","drop_chance":0.0005},
          {"slot":"slot.armor.boots","drop_chance":0.0005}
        ]
      },
      shooter: {"type":"iron_dart","def":"dec:iron_dart"}
    },
    "minecraft:poison_dart": {
      loot: {"table":"loot_tables/entities/skeleton_assassin_poison_dart.json"},
      equipment: {
        table: "loot_tables/entities/skeleton_assassin_poison_dart_gear.json",
        slot_drop_chance: [
          {"slot":"slot.weapon.mainhand","drop_chance":0.1},
          {"slot":"slot.armor.head","drop_chance":0.0005},
          {"slot":"slot.armor.chestplate","drop_chance":0.0005},
          {"slot":"slot.armor.leggings","drop_chance":0.0005},
          {"slot":"slot.armor.boots","drop_chance":0.0005}
        ]
      },
      shooter: {"type":"poisonDart","def":"dec:poison_dart"}
    },
    "minecraft:skeleton_baby": {
      health: {"value":{"range_min":28,"range_max":35}},
      experience_reward: {"on_death":"query.last_hit_by_player ? 12 + (query.equipment_count * Math.Random(1,3)) : 0"},
      is_baby: {},
      scale_by_age: {"start_scale":0.5,"end_scale":1},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:grow_up","target":"self"}},
      movement: {"value":0.4}
    },
    "minecraft:skeleton_adult": {
      health: {"value":{"range_min":38,"range_max":45}},
      experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(1,3)) : 0"},
      movement: {"value":0.35},
      rideable: {"seat_count":1,"family_types":["skeleton"],"seats":{"position":[0,1.6,-0.35],"lock_rider_rotation":0}},
      "behavior.mount_pathing": {"priority":2,"speed_multiplier":1.25,"target_dist":0,"track_target":true}
    },
    "minecraft:skeleton_jockey": {"behavior.find_mount":{"priority":1,"within_radius":16,"start_delay":15,"max_failed_attempts":20}}
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":70,"remove":{},"add":{"component_groups":["minecraft:skeleton_adult","minecraft:iron_dart"]}},
        {"weight":25,"remove":{},"add":{"component_groups":["minecraft:skeleton_baby","minecraft:iron_dart"]}},
        {
          weight: 5,
          remove: {},
          add: {"component_groups":["minecraft:skeleton_baby","minecraft:skeleton_jockey","minecraft:iron_dart"]}
        },
        {"weight":70,"remove":{},"add":{"component_groups":["minecraft:skeleton_adult","minecraft:poison_dart"]}},
        {"weight":25,"remove":{},"add":{"component_groups":["minecraft:skeleton_baby","minecraft:poison_dart"]}},
        {
          weight: 5,
          remove: {},
          add: {"component_groups":["minecraft:skeleton_baby","minecraft:skeleton_jockey","minecraft:poison_dart"]}
        }
      ]
    },
    "minecraft:grow_up": {
      remove: {"component_groups":["minecraft:skeleton_baby"]},
      add: {"component_groups":["minecraft:skeleton_adult"]}
    }
  }
};
