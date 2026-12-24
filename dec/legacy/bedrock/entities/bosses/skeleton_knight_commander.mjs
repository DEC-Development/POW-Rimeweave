/** dec:skeleton_knight_commander 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:skeleton_knight_commander",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    equipment: {
      table: "loot_tables/entities/skeleton_knight_commander_gear.json",
      slot_drop_chance: [
        {"slot":"slot.weapon.mainhand","drop_chance":0},
        {"slot":"slot.armor.head","drop_chance":0.01},
        {"slot":"slot.armor.chestplate","drop_chance":0.01},
        {"slot":"slot.armor.leggings","drop_chance":0.01},
        {"slot":"slot.armor.boots","drop_chance":0.01}
      ]
    },
    boss: {"should_darken_sky":false,"name":"mini_boss.dec:skeleton_knight_commander.name","hud_range":16},
    "behavior.find_mount": {"priority":1,"within_radius":16},
    experience_reward: {"on_death":"query.last_hit_by_player ? 10 : 0"},
    type_family: {"family":["mini_boss","skeleton_knight","zombie","skeleton","monster","mob","jockey"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    despawn: {"despawn_from_distance":{}},
    nameable: {},
    collision_box: {"width":0.6,"height":1.9},
    movement: {"value":0.3},
    "navigation.walk": {"is_amphibious":true,"avoid_sun":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    loot: {"table":"loot_tables/entities/skeleton_knight_commander.json"},
    health: {"value":{"range_min":100,"range_max":150}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    target_nearby_sensor: {
      inside_range: 4,
      outside_range: 8,
      must_see: true,
      on_inside_range: {"event":"minecraft:melee_attack","target":"self"},
      on_outside_range: {"event":"minecraft:ranged_attack","target":"self"},
      on_vision_lost_inside_range: {"event":"minecraft:ranged_attack","target":"self"}
    },
    "behavior.float": {"priority":0},
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6},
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
          max_dist: 32
        }
      ],
      must_see: true
    },
    "behavior.hurt_by_target": {"priority":2},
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
    "minecraft:melee_attack": {
      equipment: {
        table: "loot_tables/entities/skeleton_knight_commander_melee_gear.json",
        slot_drop_chance: [
          {"slot":"slot.weapon.mainhand","drop_chance":0.01},
          {"slot":"slot.armor.head","drop_chance":0.01},
          {"slot":"slot.armor.chestplate","drop_chance":0.01},
          {"slot":"slot.armor.leggings","drop_chance":0.01},
          {"slot":"slot.armor.boots","drop_chance":0.01}
        ]
      },
      "behavior.melee_attack": {"priority":4,"target_dist":1.2,"speed_multiplier":1.25,"track_target":true},
      attack: {"damage":5}
    },
    "minecraft:jockey": {"behavior.find_mount":{"priority":1,"within_radius":16,"start_delay":15,"max_failed_attempts":20}},
    "minecraft:ranged_attack": {
      equipment: {
        table: "loot_tables/entities/skeleton_knight_commander_ranged_gear.json",
        slot_drop_chance: [
          {"slot":"slot.weapon.mainhand","drop_chance":0},
          {"slot":"slot.armor.head","drop_chance":0.01},
          {"slot":"slot.armor.chestplate","drop_chance":0.01},
          {"slot":"slot.armor.leggings","drop_chance":0.01},
          {"slot":"slot.armor.boots","drop_chance":0.01}
        ]
      },
      "behavior.ranged_attack": {"attack_interval_min":1,"attack_interval_max":3,"attack_radius":32},
      shooter: {"type":"Arrow","def":"minecraft:arrow"}
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:melee_attack": {"remove":{"component_groups":["minecraft:ranged_attack"]},"add":{"component_groups":["minecraft:melee_attack"]}},
    "minecraft:ranged_attack": {"add":{"component_groups":["minecraft:ranged_attack"]},"remove":{"component_groups":["minecraft:melee_attack"]}}
  }
};
