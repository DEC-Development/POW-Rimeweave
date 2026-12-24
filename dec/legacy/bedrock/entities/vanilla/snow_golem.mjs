/** minecraft:snow_golem 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "minecraft:snow_golem",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    type_family: {"family":["snow_man","snowgolem","mob","frozen"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    collision_box: {"width":0.4,"height":1.8},
    loot: {"table":"loot_tables/entities/snowman.json"},
    health: {"value":10,"max":10},
    movement: {"value":0.2},
    "navigation.walk": {"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    attack: {"damage":2},
    damage_sensor: {"triggers":{"cause":"fall","deals_damage":false}},
    hurt_on_condition: {
      damage_conditions: [
        {"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4},
        {"filters":{"test":"is_temperature_value","operator":">","value":1},"cause":"temperature","damage_per_tick":1},
        {"filters":{"test":"in_water_or_rain","operator":"==","value":true},"cause":"drowning","damage_per_tick":1}
      ]
    },
    interact: {
      interactions: [
        {
          cooldown: 2.5,
          use_item: false,
          hurt_item: 1,
          play_sounds: "shear",
          interact_text: "action.interact.shear",
          on_interact: {
            filters: {
              all_of: [
                {"test":"has_equipment","subject":"other","domain":"hand","value":"shears"},
                {"test":"is_family","subject":"other","value":"player"},
                {"test":"has_component","operator":"!=","value":"minecraft:is_sheared"}
              ]
            },
            event: "minecraft:on_sheared",
            target: "self"
          }
        }
      ]
    },
    leashable: {"soft_distance":4,"hard_distance":6,"max_distance":10},
    balloonable: {},
    "behavior.ranged_attack": {"priority":1,"speed_multiplier":1.25,"attack_interval":1,"attack_radius":10},
    shooter: {"def":"minecraft:snowball"},
    trail: {"block_type":"minecraft:snow_layer","spawn_filter":{"test":"is_temperature_value","operator":"<","value":0.81}},
    "behavior.random_stroll": {"priority":2,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":3,"look_distance":6},
    "behavior.random_look_around": {"priority":4},
    "behavior.nearest_attackable_target": {
      priority: 1,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"monster"},"within_default":6}],
      must_reach: true
    },
    persistent: {},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:snowman_sheared":{"is_sheared":{}}},
  events: {"minecraft:on_sheared":{"remove":{},"add":{"component_groups":["minecraft:snowman_sheared"]}}}
};
