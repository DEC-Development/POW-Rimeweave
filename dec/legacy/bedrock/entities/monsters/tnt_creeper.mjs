/** dec:tnt_creeper 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:tnt_creeper",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    "behavior.ranged_attack": {"attack_interval_min":2,"attack_interval_max":3,"attack_radius":15},
    shooter: {"type":"Tnt","def":"minecraft:tnt"},
    experience_reward: {"on_death":"10"},
    fire_immune: true,
    type_family: {"family":["tnt_creeper","monster","creeper","mob","nether"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    loot: {"table":"loot_tables/entities/tnt_creeper.json"},
    health: {"value":{"range_min":28,"range_max":35}},
    collision_box: {"width":0.6,"height":1.8},
    despawn: {"despawn_from_distance":{}},
    movement: {"value":0.5},
    "navigation.walk": {"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.float": {"priority":0},
    "behavior.avoid_mob_type": {
      priority: 5,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"snowgolem"},
              {"test":"is_family","subject":"other","value":"ocelot"},
              {"test":"is_family","subject":"other","value":"cat"},
              {"test":"is_family","subject":"other","value":"irongolem"}
            ]
          },
          max_dist: 8,
          walk_speed_multiplier: 0.6,
          sprint_speed_multiplier: 1
        }
      ]
    },
    "behavior.random_stroll": {"priority":8,"speed_multiplier":0.6},
    "behavior.nearest_attackable_target": {
      priority: 2,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"snowgolem"},
              {"test":"is_family","subject":"other","value":"irongolem"}
            ]
          },
          max_dist: 20
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"has_component","subject":"other","operator":"!=","value":"minecraft:is_baby"}
            ]
          },
          max_dist: 20
        }
      ],
      must_see: true
    },
    "behavior.look_at_player": {"priority":9,"look_distance":3,"probability":1},
    "behavior.look_at_entity": {"priority":10,"look_distance":8,"filters":{"test":"is_family","subject":"other","value":"mob"}},
    "behavior.hurt_by_target": {"priority":1},
    persistent: {},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    follow_range: {"value":64}
  },
  groups: {},
  events: {}
};
