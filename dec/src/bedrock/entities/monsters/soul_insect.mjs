/** dec:soul_insect 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:soul_insect",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:sliverfish"},
  base: {
    experience_reward: {"on_death":"query.last_hit_by_player ? 7 : 0"},
    type_family: {"family":["silverfish","monster","arthropod","soul_insect","soul","mob"]},
    breathable: {"totalSupply":15,"suffocateTime":0},
    nameable: {},
    despawn: {"despawn_from_distance":{}},
    loot: {"table":"loot_tables/entities/soul_insect.json"},
    health: {"value":{"range_min":38,"range_max":45}},
    movement: {"value":0.4},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    fire_immune: true,
    attack: {"damage":9},
    collision_box: {"width":0.8,"height":0.6},
    "behavior.float": {"priority":1},
    "behavior.silverfish_merge_with_stone": {"priority":5},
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
          max_dist: 8,
          attack_interval: 10
        }
      ]
    },
    "behavior.hurt_by_target": {"priority":1,"alert_same_type":true},
    physics: {}
  },
  groups: {
    "minecraft:silverfish_calm": {"on_target_acquired":{"event":"minecraft:become_angry","target":"self"}},
    "minecraft:silverfish_angry": {
      angry: {
        duration: -1,
        broadcastAnger: true,
        broadcastRange: 20,
        calm_event: {"event":"minecraft:on_calm","target":"self"}
      },
      "behavior.melee_attack": {"priority":4,"speed_multiplier":1,"track_target":true},
      "behavior.silverfish_wake_up_friends": {"priority":1}
    }
  },
  events: {
    "minecraft:entity_spawned": {"remove":{},"add":{"component_groups":["minecraft:silverfish_calm"]}},
    "minecraft:become_angry": {"remove":{"minecraft:silverfish_calm":{}},"add":{"component_groups":["minecraft:silverfish_angry"]}},
    "minecraft:on_calm": {"remove":{"minecraft:silverfish_angry":{}},"add":{"component_groups":["minecraft:silverfish_calm"]}}
  }
};
