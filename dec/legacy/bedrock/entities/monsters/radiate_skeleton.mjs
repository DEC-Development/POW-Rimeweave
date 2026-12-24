/** dec:radiate_skeleton 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:radiate_skeleton",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    equipment: {
      table: "loot_tables/entities/zombie_gear.json",
      slot_drop_chance: [
        {"slot":"slot.weapon.mainhand","drop_chance":0.0005},
        {"slot":"slot.armor.head","drop_chance":0.0005},
        {"slot":"slot.armor.chestplate","drop_chance":0.0005},
        {"slot":"slot.armor.leggings","drop_chance":0.0005},
        {"slot":"slot.armor.boots","drop_chance":0.0005}
      ]
    },
    nameable: {},
    fire_immune: true,
    type_family: {"family":["skeleton","undead","monster","mob","radiate_skeleton","radiate"]},
    collision_box: {"width":0.6,"height":1.8},
    "movement.basic": {},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_walk":true,"can_break_doors":true},
    "annotation.break_door": {},
    "jump.static": {},
    can_climb: {},
    health: {"value":{"range_min":28,"range_max":35}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":0}]
    },
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":true,"breathes_water":true},
    attack: {"damage":2,"effect_name":"poison","effect_duration":5},
    loot: {"table":"loot_tables/entities/radiate_skeleton.json"},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
    "behavior.move_towards_restriction": {"priority":5,"speed_multiplier":1},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":7},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      within_radius: 25,
      reselect_targets: true,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"snowgolem"},
              {"test":"is_family","subject":"other","value":"irongolem"}
            ]
          },
          max_dist: 35
        },
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 35,
          must_see: false
        }
      ],
      must_see: true,
      must_see_forget_duration: 17
    },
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
    "minecraft:radiate_skeleton_baby": {
      health: {"value":{"range_min":20,"range_max":25}},
      experience_reward: {"on_death":"query.last_hit_by_player ? 15 + (query.equipment_count * Math.Random(1,3)) : 0"},
      is_baby: {},
      scale_by_age: {"start_scale":0.5,"end_scale":1},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:grow_up","target":"self"}},
      movement: {"value":0.23}
    },
    "minecraft:radiate_skeleton_adult": {
      health: {"value":{"range_min":28,"range_max":35}},
      experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(1,3)) : 0"},
      movement: {"value":0.2},
      rideable: {"seat_count":1,"family_types":["skeleton"],"seats":{"position":[0,1.1,-0.35],"lock_rider_rotation":0}},
      "behavior.mount_pathing": {"priority":2,"speed_multiplier":1.25,"target_dist":0,"track_target":true}
    },
    "minecraft:zombie_jockey": {"behavior.find_mount":{"priority":1,"within_radius":16,"start_delay":15,"max_failed_attempts":20}}
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":70,"remove":{},"add":{"component_groups":["minecraft:radiate_skeleton_adult"]}},
        {"weight":25,"remove":{},"add":{"component_groups":["minecraft:radiate_skeleton_baby"]}},
        {
          weight: 5,
          remove: {},
          add: {"component_groups":["minecraft:radiate_skeleton_baby","minecraft:radiate_skeleton_jockey"]}
        }
      ]
    },
    "minecraft:grow_up": {
      remove: {"component_groups":["minecraft:radiate_skeleton_baby"]},
      add: {"component_groups":["minecraft:radiate_skeleton_adult"]}
    }
  }
};
