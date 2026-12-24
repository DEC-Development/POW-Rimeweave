/** dec:baby_ender_dragon 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:baby_ender_dragon",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:skeleton"},
  base: {
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    fire_immune: true,
    experience_reward: {"on_death":"query.last_hit_by_player ? 200 : 0"},
    type_family: {"family":["baby_ender_dragon","monster","mini_boss","mob","shadow"]},
    loot: {"table":"loot_tables/entities/baby_ender_dragon.json"},
    nameable: {},
    health: {"value":300,"max":300},
    physics: {"has_gravity":false},
    attack: {"damage":12},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":false},
    collision_box: {"width":3,"height":1.5},
    movement: {"value":0.8},
    follow_range: {"value":256,"max":256},
    boss: {"should_darken_sky":false,"name":"mini_boss.dec:baby_ender_dragon.name","hud_range":64},
    knockback_resistance: {"value":1},
    "behavior.nearest_attackable_target": {
      priority: 0,
      within_radius: 256,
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
          max_dist: 256
        },
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 256,
          must_see: false
        }
      ],
      must_see: true
    }
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:fly": {
      "behavior.circle_around_anchor": {
        priority: 3,
        radius_range: [10,17],
        radius_change_chance: 150,
        height_above_target_range: [1,3],
        height_offset_range: [-4,5],
        height_change_chance: 250,
        goal_radius: 1
      },
      "movement.glide": {"start_speed":0.8,"speed_when_turning":0.6},
      timer: {"looping":false,"time":5,"time_down_event":{"event":"minecraft:ranged_attack"}}
    },
    "minecraft:ranged_attack": {"timer":{"looping":false,"time":3,"time_down_event":{"event":"minecraft:melee_attack"}}},
    "minecraft:melee_attack": {
      "movement.glide": {"start_speed":0.8,"speed_when_turning":0.6},
      "behavior.swoop_attack": {"priority":2,"delay_range":[0,5]},
      "behavior.circle_around_anchor": {
        priority: 3,
        radius_range: [4,7],
        radius_change_chance: 150,
        height_above_target_range: [1,3],
        height_offset_range: [-4,5],
        height_change_chance: 250,
        goal_radius: 1
      },
      timer: {"looping":false,"time":15,"time_down_event":{"event":"minecraft:fly"}}
    }
  },
  events: {
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:fly"]}},
    "minecraft:ranged_attack": {"remove":{"component_groups":["minecraft:fly"]},"add":{"component_groups":["minecraft:ranged_attack"]}},
    "minecraft:melee_attack": {
      queue_command: {
        command: [
          "summon dec:dragon_head ^^2^",
          "summon dec:dragon_head ^^-2^",
          "summon dec:dragon_head ^2^^",
          "summon dec:dragon_head ^-2^^"
        ]
      },
      remove: {"component_groups":["minecraft:ranged_attack"]},
      add: {"component_groups":["minecraft:melee_attack"]}
    },
    "minecraft:fly": {"remove":{"component_groups":["minecraft:melee_attack"]},"add":{"component_groups":["minecraft:fly"]}},
    "minecraft:start_attack": {"remove":{"component_groups":["minecraft:spawn"]},"add":{"component_groups":["minecraft:fly"]}}
  }
};
