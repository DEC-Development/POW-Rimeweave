/** dec:chest_monster 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:chest_monster",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    "behavior.nearest_attackable_target": {
      priority: 2,
      reselect_targets: true,
      entity_types: [
        {"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64},
        {"filters":{"test":"is_family","subject":"other","value":"villager"},"max_dist":64},
        {"filters":{"test":"is_family","subject":"other","value":"irongolem"},"max_dist":64}
      ],
      must_see: true
    },
    knockback_resistance: {"value":1},
    nameable: {},
    type_family: {"family":["chest_monster","monster","undead"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    collision_box: {"width":1,"height":1},
    health: {"value":{"range_min":30,"range_max":50}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    movement: {"value":0.4},
    "navigation.walk": {"can_path_over_water":false,"avoid_damage_blocks":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.float": {"priority":0},
    "behavior.mount_pathing": {"priority":1,"speed_multiplier":1.25,"target_dist":64,"track_target":true},
    "behavior.stay_while_sitting": {"priority":3},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:escape_successfully": {"timer":{"looping":true,"time":1.7,"time_down_event":{"event":"minecraft:despawn"}}},
    "minecraft:escape": {
      target_nearby_sensor: {
        outside_range: 11,
        must_see: true,
        on_outside_range: {"event":"minecraft:escape_successfully","target":"self"},
        on_vision_lost_inside_range: {"event":"minecraft:escape_successfully","target":"self"}
      },
      loot: {"table":"loot_tables/entities/chest_monster.json"},
      "behavior.avoid_mob_type": {
        priority: 5,
        entity_types: [
          {
            filters: {"test":"is_family","subject":"other","value":"player"},
            must_see: false,
            max_dist: 64,
            walk_speed_multiplier: 1,
            sprint_speed_multiplier: 1.4
          }
        ]
      }
    },
    "minecraft:before_trade": {"timer":{"looping":false,"time":3,"time_down_event":{"event":"minecraft:trade"}}},
    "minecraft:can_trade": {
      interact: {
        interactions: [
          {
            on_interact: {
              filters: {
                all_of: [
                  {
                    any_of: [
                      {"test":"has_equipment","subject":"other","domain":"hand","value":"minecraft:gold_block"},
                      {"test":"has_equipment","subject":"other","domain":"hand","value":"minecraft:raw_gold_block"},
                      {"test":"has_equipment","subject":"other","domain":"hand","value":"minecraft:iron_block"},
                      {"test":"has_equipment","subject":"other","domain":"hand","value":"minecraft:raw_iron_block"},
                      {"test":"has_equipment","subject":"other","domain":"hand","value":"minecraft:lapis_block"},
                      {"test":"has_equipment","subject":"other","domain":"hand","value":"minecraft:coal_block"},
                      {"test":"has_equipment","subject":"other","domain":"hand","value":"minecraft:redstone_block"},
                      {"test":"has_equipment","subject":"other","domain":"hand","value":"minecraft:diamond_block"},
                      {"test":"has_equipment","subject":"other","domain":"hand","value":"minecraft:copper_block"},
                      {"test":"has_equipment","subject":"other","domain":"hand","value":"minecraft:raw_copper_block"},
                      {"test":"has_equipment","subject":"other","domain":"hand","value":"minecraft:emerald_block"},
                      {"test":"has_equipment","subject":"other","domain":"hand","value":"minecraft:netherite_block"}
                    ]
                  },
                  {"test":"is_family","subject":"other","value":"player"},
                  {"test":"has_component","subject":"self","operator":"!=","value":"minecraft:is_baby"}
                ]
              },
              event: "minecraft:trade_before"
            },
            barter: true,
            use_item: true,
            cooldown_after_being_attacked: 20,
            interact_text: "action.interact.barter"
          }
        ]
      }
    },
    "minecraft:calm": {
      damage_sensor: {"triggers":[{"on_damage":{"event":"minecraft:become_angry"}}]},
      target_nearby_sensor: {"inside_range":0.4,"must_see":true,"on_inside_range":{"event":"minecraft:become_angry","target":"self"}}
    },
    "minecraft:angry": {
      target_nearby_sensor: {
        outside_range: 13,
        must_see: true,
        on_outside_range: {"event":"minecraft:become_calm","target":"self"},
        on_vision_lost_inside_range: {"event":"minecraft:become_calm","target":"self"}
      },
      loot: {"table":"loot_tables/entities/chest_monster.json"},
      "behavior.melee_attack": {"priority":4,"speed_multiplier":1,"track_target":true},
      attack: {"damage":7}
    }
  },
  events: {
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:calm","minecraft:can_trade"]}},
    "minecraft:become_calm": {
      remove: {"component_groups":["minecraft:angry"]},
      add: {"component_groups":["minecraft:calm","minecraft:can_trade"]}
    },
    "minecraft:become_angry": {
      add: {"component_groups":["minecraft:angry"]},
      remove: {"component_groups":["minecraft:calm","minecraft:can_trade"]},
      queue_command: {"command":["particle minecraft:villager_angry ~~1~"],"target":"self"}
    },
    "minecraft:trade_before": {"add":{"component_groups":["minecraft:before_trade"]},"remove":{"component_groups":["minecraft:can_trade"]}},
    "minecraft:trade": {
      randomize: [
        {
          weight: 1,
          add: {"component_groups":["minecraft:angry"]},
          remove: {"component_groups":["minecraft:can_trade","minecraft:before_trade"]},
          queue_command: {"command":["particle minecraft:villager_angry ~~1~"],"target":"self"}
        },
        {
          weight: 3,
          add: {"component_groups":["minecraft:escape"]},
          remove: {"component_groups":["minecraft:can_trade","minecraft:before_trade"]}
        },
        {
          weight: 4,
          add: {"component_groups":["minecraft:can_trade"]},
          queue_command: {
            command: [
              "loot spawn ~~1~ loot \"entities/chest_monster_trade\"",
              "playanimation @s animation.chest_monster.trade_successfully"
            ],
            target: "self"
          },
          remove: {"component_groups":["minecraft:before_trade"]}
        }
      ]
    },
    "minecraft:escape_successfully": {
      add: {"component_groups":["minecraft:escape_successfully"]},
      remove: {"component_groups":["minecraft:escape"]},
      queue_command: {"command":["playanimation @s animation.chest_monster.escape_successfully"],"target":"self"}
    },
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}}
  }
};
