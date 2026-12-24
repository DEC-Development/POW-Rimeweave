/** dec:crimson_slime 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:crimson_slime",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:slime"},
  base: {
    experience_reward: {"on_death":"query.last_hit_by_player ? query.variant : 0"},
    type_family: {"family":["slime","monster","mob","crimson_slime"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    "navigation.walk": {"can_path_over_water":true,"avoid_water":true},
    "jump.static": {},
    can_climb: {},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":1}]
    },
    "movement.jump": {"jump_delay":[0.5,1.5]},
    on_target_acquired: {"event":"minecraft:become_aggressive","target":"self"},
    on_target_escape: {"event":"minecraft:become_calm","target":"self"},
    nameable: {},
    despawn: {"despawn_from_distance":{}},
    "behavior.slime_float": {"priority":1,"jump_chance_percentage":0.8,"speed_multiplier":1.2},
    "behavior.slime_attack": {"priority":3},
    "behavior.slime_random_direction": {"priority":4,"add_random_time_range":3,"turn_range":360,"min_change_direction_time":2},
    "behavior.slime_keep_on_jumping": {"priority":5,"speed_multiplier":1},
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
          max_dist: 16
        }
      ],
      must_see: true
    },
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:slime_large": {
      collision_box: {"width":2.08,"height":2.08},
      health: {"value":16,"max":16},
      movement: {"value":0.6},
      attack: {"damage":6}
    },
    "minecraft:slime_medium": {
      collision_box: {"width":1.04,"height":1.04},
      health: {"value":4,"max":4},
      movement: {"value":0.4},
      attack: {"damage":4}
    },
    "minecraft:slime_small": {
      collision_box: {"width":0.52,"height":0.52},
      health: {"value":1,"max":1},
      movement: {"value":0.3},
      attack: {"damage":2},
      loot: {"table":"loot_tables/entities/magma_cube.json"}
    },
    "minecraft:slime_calm": {"movement.jump":{"jump_delay":[0.5,1.5]}},
    "minecraft:slime_aggressive": {"movement.jump":{"jump_delay":[0.16,0.5]}}
  },
  events: {
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:slime_calm"]}},
    "minecraft:become_calm": {"add":{"component_groups":["minecraft:slime_calm"]}},
    "minecraft:become_aggressive": {"add":{"component_groups":["minecraft:slime_aggressive"]}}
  }
};
