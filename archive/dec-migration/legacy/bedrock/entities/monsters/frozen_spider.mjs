/** dec:frozen_spider 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:frozen_spider",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 : 0"},
    nameable: {},
    type_family: {"family":["frozen","frozen_spider","spider","monster","mob","arthropod"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    loot: {"table":"loot_tables/entities/frozen_spider.json"},
    collision_box: {"width":1.4,"height":0.9},
    health: {"value":{"range_min":20,"range_max":30}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    movement: {"value":0.3},
    "navigation.climb": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    attack: {"damage":3,"effect_name":"slowness","effect_duration":7},
    "behavior.float": {"priority":1},
    "behavior.mount_pathing": {"priority":5,"speed_multiplier":1.25,"target_dist":0,"track_target":true},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":0.8},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":7},
    "behavior.hurt_by_target": {"priority":1},
    rideable: {"seat_count":1,"family_types":["zombie"],"seats":{"position":[0,0.54,-0.1]}},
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
    "minecraft:spider_jockey": {
      addrider: {"entity_type":"minecraft:skeleton"},
      rideable: {"seat_count":1,"family_types":["skeleton","zombie","jockey"],"seats":{"position":[0,0.54,0]}}
    },
    "minecraft:spider_stray_jockey": {
      addrider: {"entity_type":"minecraft:skeleton.stray"},
      rideable: {"seat_count":1,"family_types":["skeleton","zombie","jockey"],"seats":{"position":[0,0.54,0]}}
    },
    "minecraft:spider_wither_jockey": {
      addrider: {"entity_type":"minecraft:skeleton.wither"},
      rideable: {"seat_count":1,"family_types":["skeleton","zombie","jockey"],"seats":{"position":[0,0.54,0]}}
    },
    "minecraft:spider_neutral": {
      environment_sensor: {"triggers":{"filters":{"test":"is_brightness","operator":"<","value":0.49},"event":"minecraft:become_hostile"}},
      on_target_acquired: {"event":"minecraft:become_angry"}
    },
    "minecraft:spider_hostile": {
      environment_sensor: {"triggers":{"filters":{"test":"is_brightness","operator":">","value":0.49},"event":"minecraft:become_neutral"}},
      on_target_acquired: {"event":"minecraft:become_angry"},
      "behavior.nearest_attackable_target": {
        priority: 2,
        entity_types: [
          {
            filters: {
              any_of: [
                {"test":"is_family","subject":"other","value":"player"},
                {"test":"is_family","subject":"other","value":"villager"},
                {"test":"is_family","subject":"other","value":"snowgolem"},
                {"test":"is_family","subject":"other","value":"irongolem"}
              ]
            },
            max_dist: 16
          }
        ],
        attack_interval: 5,
        must_see: true
      }
    },
    "minecraft:spider_angry": {
      angry: {"duration":10,"duration_delta":3,"calm_event":{"event":"minecraft:become_calm","target":"self"}},
      "behavior.leap_at_target": {"priority":4,"yd":0.4,"must_be_on_ground":false},
      "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":true,"reach_multiplier":0.8}
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:entity_spawned": {
      randomize: [
        {
          weight: 1,
          randomize: [
            {
              weight: 80,
              filters: {
                all_of: [
                  {"test":"is_daytime","value":false},
                  {"test":"is_snow_covered","value":true},
                  {"test":"is_underground","value":false}
                ]
              },
              remove: {},
              add: {"component_groups":["minecraft:spider_stray_jockey","minecraft:spider_neutral"]}
            },
            {
              weight: 80,
              filters: {"test":"is_biome","value":"the_nether"},
              remove: {},
              add: {"component_groups":["minecraft:spider_wither_jockey","minecraft:spider_neutral"]}
            },
            {
              weight: 20,
              filters: {"any_of":[{"test":"is_daytime","value":false},{"test":"is_underground","value":true}]},
              remove: {},
              add: {"component_groups":["minecraft:spider_jockey","minecraft:spider_neutral"]}
            }
          ]
        },
        {"weight":99,"remove":{},"add":{"component_groups":["minecraft:spider_neutral"]}}
      ]
    },
    "minecraft:become_hostile": {
      remove: {"component_groups":["minecraft:spider_neutral"]},
      add: {"component_groups":["minecraft:spider_hostile"]}
    },
    "minecraft:become_neutral": {
      remove: {"component_groups":["minecraft:spider_hostile"]},
      add: {"component_groups":["minecraft:spider_neutral"]}
    },
    "minecraft:become_angry": {"add":{"component_groups":["minecraft:spider_angry"]}},
    "minecraft:become_calm": {"remove":{"component_groups":["minecraft:spider_angry"]}}
  }
};
