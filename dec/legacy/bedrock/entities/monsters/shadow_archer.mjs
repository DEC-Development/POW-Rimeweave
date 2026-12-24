/** dec:shadow_archer 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:shadow_archer",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:skeleton"},
  base: {
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesWater":true},
    collision_box: {"width":0.6,"height":1.8},
    nameable: {},
    health: {"value":23,"max":23},
    loot: {"table":"loot_tables/empty.json"},
    movement: {"value":0.3},
    "navigation.walk": {"is_amphibious":true,"avoid_sun":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    equipment: {
      table: "loot_tables/entities/shadow_archer_gear.json",
      slot_drop_chance: [{"slot":"slot.weapon.mainhand","drop_chance":0}]
    },
    shooter: {"type":"Arrow","def":"minecraft:arrow"},
    environment_sensor: {
      on_environment: {"filters":{"test":"is_underwater","subject":"self","operator":"==","value":true},"event":"minecraft:melee_mode"}
    },
    "behavior.ranged_attack": {"attack_interval_min":0.1,"attack_interval_max":4,"attack_radius":64},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      reselect_targets: true,
      entity_types: [
        {"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":16},
        {"filters":{"test":"is_family","subject":"other","value":"villager"},"max_dist":16},
        {"filters":{"test":"is_family","subject":"other","value":"wandering_trader"},"max_dist":16},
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
    "behavior.look_at_player": {"priority":6,"look_distance":64},
    "behavior.random_look_around": {"priority":6},
    type_family: {"family":["monster","undead","shadow_archer","mob"]},
    despawn: {"despawn_from_distance":{}},
    physics: {}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    },
    "minecraft:teleport": {
      timer: {"looping":false,"time":3,"time_down_event":{"event":"minecraft:unteleport"}},
      teleport: {
        randomTeleports: true,
        maxRandomTeleportTime: 20,
        randomTeleportCube: [8,8,8],
        targetDistance: 8,
        target_teleport_chance: 0.05,
        lightTeleportChance: 0.05
      }
    },
    "minecraft:normal": {"timer":{"looping":false,"time":4,"time_down_event":{"event":"minecraft:teleport"}}},
    "minecraft:ranged_attack": {
      "behavior.ranged_attack": {"attack_interval_min":2,"attack_interval_max":4,"attack_radius":64},
      shooter: {"type":"Arrow","def":"minecraft:arrow"},
      environment_sensor: {
        on_environment: {"filters":{"test":"is_underwater","subject":"self","operator":"==","value":true},"event":"minecraft:melee_mode"}
      }
    },
    "minecraft:melee_attack": {
      "behavior.melee_attack": {"priority":4,"target_dist":1.2,"speed_multiplier":1.25,"track_target":true},
      attack: {"damage":6,"effect_name":"blindness","effect_duration":3},
      follow_range: {"value":128,"max":128},
      environment_sensor: {
        on_environment: {"filters":{"test":"in_water","subject":"self","operator":"==","value":false},"event":"minecraft:ranged_mode"}
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:ranged_attack","minecraft:teleport"]}},
    "minecraft:unteleport": {"remove":{"component_groups":["minecraft:teleport"]},"add":{"component_groups":["minecraft:normal"]}},
    "minecraft:teleport": {"remove":{"component_groups":["minecraft:normal"]},"add":{"component_groups":["minecraft:teleport"]}},
    "minecraft:melee_mode": {"remove":{"component_groups":["minecraft:ranged_attack"]},"add":{"component_groups":["minecraft:melee_attack"]}},
    "minecraft:ranged_mode": {"remove":{"component_groups":["minecraft:melee_attack"]},"add":{"component_groups":["minecraft:ranged_attack"]}}
  }
};
