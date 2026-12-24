/** dec:carnager 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:carnager",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"scripts":{"animate":["ticking"]},"animations":{"ticking":"controller.animation.carnager_rushing"}},
  base: {
    despawn: {"despawn_from_distance":{}},
    type_family: {"family":["carnager","monster","illager","mob"]},
    variant: {"value":0},
    breathable: {"total_supply":15,"suffocate_time":0},
    collision_box: {"width":0.6,"height":1.9},
    health: {"value":{"range_min":25,"range_max":35}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    attack: {"damage":2},
    movement: {"value":0.29},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    follow_range: {"value":64},
    equipment: {"table":"loot_tables/entities/carnager_gear.json"},
    loot: {"table":"loot_tables/entities/carnager.json"},
    "behavior.float": {"priority":0},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
    "behavior.random_stroll": {"priority":9,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":10,"look_distance":8,"probability":0.02},
    "behavior.hurt_by_target": {"priority":1},
    on_target_acquired: {"event":"minecraft:become_aggro","target":"self"},
    on_target_escape: {"event":"minecraft:stop_aggro","target":"self"},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:vindicator_aggro": {"angry":{"duration":-1,"broadcast_anger":false,"calm_event":{"event":"minecraft:stop_aggro","target":"self"}}},
    "minecraft:default_targeting": {
      "behavior.nearest_attackable_target": {
        priority: 0,
        reselect_targets: true,
        entity_types: [
          {"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64},
          {"filters":{"test":"is_family","subject":"other","value":"irongolem"},"max_dist":64},
          {
            filters: {
              all_of: [
                {"test":"is_family","subject":"other","value":"villager"},
                {"test":"in_water","subject":"other","operator":"!=","value":true}
              ]
            },
            max_dist: 64
          }
        ],
        must_see: true
      }
    }
  },
  events: {
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:default_targeting"]}},
    "minecraft:become_aggro": {"add":{"component_groups":["minecraft:vindicator_aggro"]}},
    "minecraft:stop_aggro": {"remove":{"component_groups":["minecraft:vindicator_aggro"]}}
  }
};
