/** dec:zombie_warrior 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:zombie_warrior",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:zombie"},
  base: {
    environment_sensor: {
      triggers: {"filters":{"test":"is_underwater","operator":"==","value":true},"event":"minecraft:start_transforming"}
    },
    despawn: {"despawn_from_distance":{}},
    burns_in_daylight: {},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesWater":true},
    collision_box: {"width":0.6,"height":1.8},
    nameable: {},
    type_family: {"family":["undead","monster","zombie_warrior","zombie","mob"]},
    loot: {"table":"loot_tables/entities/zombie.json"},
    equipment: {
      table: "loot_tables/entities/zombie_warrior_gear.json",
      slot_drop_chance: [
        {"slot":"slot.weapon.mainhand","drop_chance":0.02},
        {"slot":"slot.armor.head","drop_chance":0.0005},
        {"slot":"slot.armor.chestplate","drop_chance":0.0005},
        {"slot":"slot.armor.leggings","drop_chance":0.0005},
        {"slot":"slot.armor.boots","drop_chance":0.0005}
      ]
    },
    health: {"value":{"range_min":18,"range_max":30}},
    attack: {"damage":3},
    variant: {"value":2},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_break_doors":true,"avoid_portals":false},
    "annotation.break_door": {},
    "movement.basic": {},
    movement: {"value":0.23},
    "jump.static": {},
    can_climb: {},
    "behavior.melee_attack": {"priority":5,"target_dist":1.2,"track_target":true,"reach_multiplier":1},
    "behavior.stomp_turtle_egg": {
      priority: 4,
      speed_multiplier: 1,
      search_range: 10,
      search_height: 3,
      goal_radius: 1.14,
      search_count: 4,
      interval: 20
    },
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
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"baby_turtle"},
              {"test":"in_water","subject":"other","operator":"!=","value":true}
            ]
          },
          max_dist: 35
        }
      ],
      must_see: true
    },
    physics: {}
  },
  groups: {
    "minecraft:look_to_start_drowned_transformation": {
      environment_sensor: {
        triggers: {
          filters: {"test":"is_underwater","subject":"self","operator":"==","value":true},
          event: "minecraft:start_transforming"
        }
      }
    },
    "minecraft:start_drowned_transformation": {
      environment_sensor: {
        triggers: {
          filters: {"test":"is_underwater","subject":"self","operator":"==","value":false},
          event: "minecraft:stop_transforming"
        }
      },
      timer: {"looping":false,"time":30,"time_down_event":{"event":"minecraft:convert_to_drowned"}}
    },
    "minecraft:convert_to_drowned": {
      transformation: {
        into: "minecraft:drowned<minecraft:as_adult>",
        transformation_sound: "convert_to_drowned",
        drop_equipment: false,
        delay: {"value":15}
      },
      is_shaking: {}
    },
    "minecraft:jump": {"behavior.leap_at_target":{"priority":4,"yd":0,"must_be_on_ground":false,"target_dist":2}},
    "minecraft:sprint": {"behavior.leap_at_target":{"priority":4,"yd":0.5,"must_be_on_ground":false,"target_dist":0.6}}
  },
  events: {
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":1,"add":{"component_groups":["minecraft:sprint"]}},
        {"weight":1,"add":{"component_groups":["minecraft:jump"]}}
      ]
    },
    "minecraft:start_transforming": {
      add: {"component_groups":["minecraft:start_drowned_transformation"]},
      remove: {"component_groups":["minecraft:look_to_start_drowned_transformation"]}
    },
    "minecraft:stop_transforming": {
      add: {"component_groups":["minecraft:look_to_start_drowned_transformation"]},
      remove: {"component_groups":["minecraft:start_drowned_transformation"]}
    },
    "minecraft:convert_to_drowned": {
      add: {"component_groups":["minecraft:convert_to_drowned"]},
      remove: {"component_groups":["minecraft:start_drowned_transformation"]}
    }
  }
};
