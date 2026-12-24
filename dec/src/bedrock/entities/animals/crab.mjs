/** dec:crab 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:crab",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    type_family: {"family":["crab","fish","mob","animal"]},
    "navigation.walk": {"is_amphibious":true,"can_path_over_water":false},
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 : 0"},
    collision_box: {"width":0.2,"height":0.1},
    movement: {"value":0.15},
    underwater_movement: {"value":0.15},
    "movement.basic": {},
    loot: {"table":"loot_tables/empty.json"},
    breathable: {"totalSupply":60,"suffocateTime":0,"breathesAir":false,"breathesWater":true},
    nameable: {},
    "behavior.melee_attack": {"priority":2,"speed_multiplier":1,"track_target":false},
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
        {"filters":{"all_of":[{"test":"is_family","subject":"other","value":"monster"}]},"max_dist":35}
      ],
      must_see: true
    },
    physics: {"has_gravity":true},
    despawn: {"despawn_from_distance":{}}
  },
  groups: {
    "minecraft:small": {
      health: {"value":10,"max":10},
      scale_by_age: {"start_scale":1,"end_scale":2},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:grow_up_1","target":"self"}},
      attack: {"damage":1}
    },
    "minecraft:middle": {
      health: {"value":20,"max":20},
      scale_by_age: {"start_scale":2,"end_scale":3},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:grow_up_2","target":"self"}},
      attack: {"damage":3}
    },
    "minecraft:large": {
      scale_by_age: {"start_scale":3,"end_scale":5},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:grow_up_3","target":"self"}},
      health: {"value":30,"max":30},
      scale: {"value":3},
      attack: {"damage":7}
    },
    "minecraft:very_large": {"health":{"value":50,"max":50},"scale":{"value":5},"attack":{"damage":11}}
  },
  events: {
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":90,"add":{"component_groups":["minecraft:small"]}},
        {"weight":50,"add":{"component_groups":["minecraft:middle"]}},
        {"weight":10,"add":{"component_groups":["minecraft:large"]}},
        {"weight":1,"add":{"component_groups":["minecraft:very_large"]}}
      ]
    },
    "minecraft:grow_up_1": {"remove":{"component_groups":["minecraft:small"]},"add":{"component_groups":["minecraft:middle"]}},
    "minecraft:grow_up_2": {"remove":{"component_groups":["minecraft:middle"]},"add":{"component_groups":["minecraft:large"]}},
    "minecraft:grow_up_3": {"remove":{"component_groups":["minecraft:large"]},"add":{"component_groups":["minecraft:very_large"]}}
  }
};
