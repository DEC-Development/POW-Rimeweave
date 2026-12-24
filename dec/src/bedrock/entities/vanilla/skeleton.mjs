/** minecraft:skeleton 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "minecraft:skeleton",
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
    burns_in_daylight: {},
    health: {"value":{"range_min":22,"range_max":30}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    loot: {"table":"loot_tables/entities/skeleton.json"},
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
        {"filters":{"test":"is_family","subject":"other","value":"villager"},"max_dist":16},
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
    "minecraft:skeleton_baby": {
      health: {"value":{"range_min":15,"range_max":22}},
      experience_reward: {"on_death":"query.last_hit_by_player ? 12 + (query.equipment_count * Math.Random(1,3)) : 0"},
      is_baby: {},
      scale_by_age: {"start_scale":0.5,"end_scale":1},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:grow_up","target":"self"}},
      movement: {"value":0.35}
    },
    "minecraft:skeleton_adult": {
      health: {"value":{"range_min":22,"range_max":30}},
      experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(1,3)) : 0"},
      movement: {"value":0.25},
      rideable: {"seat_count":1,"family_types":["skeleton"],"seats":{"position":[0,1.6,-0.35],"lock_rider_rotation":0}},
      "behavior.mount_pathing": {"priority":2,"speed_multiplier":1.25,"target_dist":0,"track_target":true}
    },
    "minecraft:skeleton_jockey": {"behavior.find_mount":{"priority":1,"within_radius":16,"start_delay":15,"max_failed_attempts":20}},
    "minecraft:lightning_immune": {"damage_sensor":{"triggers":{"on_damage":{"filters":{"other_with_families":"lightning"}},"deals_damage":false}}},
    "minecraft:ranged_attack": {
      "behavior.ranged_attack": {"attack_interval_min":1,"attack_interval_max":3,"attack_radius":15},
      shooter: {"type":"Arrow","def":"minecraft:arrow"},
      environment_sensor: {
        triggers: {"filters":{"test":"is_underwater","subject":"self","operator":"==","value":true},"event":"minecraft:melee_mode"}
      }
    },
    "minecraft:melee_attack": {
      "behavior.melee_attack": {"priority":4,"target_dist":1.2,"speed_multiplier":1.25,"track_target":true},
      attack: {"damage":3},
      environment_sensor: {
        triggers: {"filters":{"test":"in_water","subject":"self","operator":"==","value":false},"event":"minecraft:ranged_mode"}
      }
    }
  },
  events: {
    "minecraft:entity_spawned": {
      add: {"component_groups":["minecraft:ranged_attack"]},
      randomize: [
        {"weight":70,"remove":{},"add":{"component_groups":["minecraft:skeleton_adult"]}},
        {"weight":25,"remove":{},"add":{"component_groups":["minecraft:skeleton_baby"]}},
        {"weight":5,"remove":{},"add":{"component_groups":["minecraft:skeleton_baby","minecraft:skeleton_jockey"]}}
      ]
    },
    "minecraft:grow_up": {
      remove: {"component_groups":["minecraft:skeleton_baby"]},
      add: {"component_groups":["minecraft:skeleton_adult"]}
    },
    "minecraft:spring_trap": {"add":{"component_groups":["minecraft:lightning_immune"]}},
    "minecraft:melee_mode": {"remove":{"component_groups":["minecraft:ranged_attack"]},"add":{"component_groups":["minecraft:melee_attack"]}},
    "minecraft:ranged_mode": {"remove":{"component_groups":["minecraft:melee_attack"]},"add":{"component_groups":["minecraft:ranged_attack"]}}
  }
};
