/** dec:pirate 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:pirate",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {
    scripts: {"animate":[{"run_away":"query.health <= 9"},{"join_fight":"query.health >= 10"}]},
    animations: {"run_away":"animation.pirate.run_away","join_fight":"animation.pirate.join_fight"}
  },
  base: {
    target_nearby_sensor: {
      inside_range: 3,
      outside_range: 4,
      must_see: true,
      on_inside_range: {"event":"minecraft:melee_mode","target":"self"},
      on_outside_range: {"event":"minecraft:ranged_mode","target":"self"}
    },
    is_hidden_when_invisible: {},
    experience_reward: {
      on_death: "query.last_hit_by_player ? (query.is_baby ? 12 : 5) + (Math.die_roll(query.equipment_count,1,3)) : 0"
    },
    equip_item: {},
    collision_box: {"width":0.6,"height":1.9},
    type_family: {"family":["pirate","monster","illager","mob"]},
    variant: {"value":0},
    breathable: {"total_supply":15,"suffocate_time":0},
    health: {"value":28,"max":28},
    conditional_bandwidth_optimization: {},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    loot: {"table":"loot_tables/entities/pirate.json"},
    movement: {"value":0.37},
    "navigation.walk": {"can_path_over_water":true,"can_pass_doors":true,"can_open_doors":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    nameable: {},
    despawn: {"despawn_from_distance":{}},
    "behavior.float": {"priority":0},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"illager"},"max_dist":32}
    },
    "behavior.nearest_attackable_target": {
      priority: 2,
      must_see: true,
      reselect_targets: true,
      within_radius: 32,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"irongolem"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 32
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"has_component","subject":"other","operator":"!=","value":"minecraft:is_baby"}
            ]
          },
          max_dist: 32
        }
      ]
    },
    "behavior.equip_item": {"priority":3},
    "behavior.pickup_items": {"priority":7,"max_dist":3,"goal_radius":2,"speed_multiplier":1},
    "behavior.random_stroll": {"priority":8,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":9,"look_distance":32},
    "behavior.random_look_around": {"priority":10},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    follow_range: {"value":32}
  },
  groups: {
    "minecraft:join_fight": {},
    "minecraft:run_away": {
      "behavior.avoid_mob_type": {
        priority: 3,
        entity_types: [
          {
            filters: {
              any_of: [
                {"test":"is_family","subject":"other","value":"player"},
                {"test":"is_family","subject":"other","value":"villager"}
              ]
            },
            max_dist: 22,
            sprint_speed_multiplier: 1.2
          }
        ]
      }
    },
    "minecraft:ranged_attack": {
      equipment: {"table":"loot_tables/entities/pirate_ranged_gear.json"},
      "behavior.ranged_attack": {"priority":0,"attack_interval_min":1,"attack_interval_max":3,"attack_radius":32},
      shooter: {"def":"dec:bullet_by_short_flintlock"}
    },
    "minecraft:melee_attack": {
      "behavior.melee_attack": {"priority":4,"track_target":true},
      equipment: {"table":"loot_tables/entities/pirate_melee_gear.json"},
      attack: {"damage":3}
    }
  },
  events: {
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:ranged_attack","minecraft:join_fight"]}},
    "minecraft:melee_mode": {"remove":{"component_groups":["minecraft:ranged_attack"]},"add":{"component_groups":["minecraft:melee_attack"]}},
    "minecraft:ranged_mode": {"remove":{"component_groups":["minecraft:melee_attack"]},"add":{"component_groups":["minecraft:ranged_attack"]}},
    "minecraft:run_away": {"remove":{"component_groups":["minecraft:join_fight"]},"add":{"component_groups":["minecraft:run_away"]}},
    "minecraft:join_fight": {"remove":{"component_groups":["minecraft:run_away"]},"add":{"component_groups":["minecraft:join_fight"]}}
  }
};
