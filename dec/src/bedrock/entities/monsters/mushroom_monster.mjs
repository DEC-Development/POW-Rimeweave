/** dec:mushroom_monster 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:mushroom_monster",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    type_family: {"family":["mushroom_monster","monster","mob"]},
    "navigation.walk": {"can_path_over_water":false},
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 : 0"},
    collision_box: {"width":0.2,"height":0.2},
    movement: {"value":0.25},
    underwater_movement: {"value":0.15},
    "movement.basic": {},
    breathable: {"totalSupply":5,"suffocateTime":0,"breathesAir":true,"breathesWater":false},
    "navigation.generic": {"is_amphibious":true},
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
        }
      ],
      must_see: true
    },
    physics: {"has_gravity":true}
  },
  groups: {
    "minecraft:small": {
      health: {"value":2,"max":2},
      scale_by_age: {"start_scale":1,"end_scale":1.5},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:grow_up_1","target":"self"}},
      attack: {"damage":1}
    },
    "minecraft:middle": {
      health: {"value":5,"max":5},
      scale_by_age: {"start_scale":1.5,"end_scale":2},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:grow_up_2","target":"self"}},
      attack: {"damage":3}
    },
    "minecraft:large": {
      scale_by_age: {"start_scale":2,"end_scale":2.5},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:grow_up_3","target":"self"}},
      health: {"value":7,"max":7},
      attack: {"damage":4}
    },
    "minecraft:very_large": {"health":{"value":10,"max":10},"scale":{"value":2.5},"attack":{"damage":7}}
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
