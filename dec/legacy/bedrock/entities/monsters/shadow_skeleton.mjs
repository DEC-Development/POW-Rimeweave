/** dec:shadow_skeleton 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:shadow_skeleton",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:skeleton"},
  base: {
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"shadow"},"max_dist":64}
    },
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"shadow"}},"deals_damage":false}
      ]
    },
    on_target_acquired: {"event":"minecraft:has_target","target":"self"},
    on_target_escape: {"event":"minecraft:lost_target","target":"self"},
    experience_reward: {"on_death":"query.last_hit_by_player ? 10 + (query.equipment_count * Math.Random(4,9)) : 0"},
    type_family: {"family":["shadow","skeleton","undead","monster","mob"]},
    despawn: {"despawn_from_distance":{}},
    loot: {"table":"loot_tables/entities/shadow_skeleton.json"},
    nameable: {},
    health: {"value":{"range_min":22,"range_max":30}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    physics: {"has_gravity":false},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":true,"breathes_water":false},
    collision_box: {"width":0.6,"height":1.9},
    movement: {"value":1.8},
    "movement.glide": {"start_speed":0.1,"speed_when_turning":0.2},
    follow_range: {"value":64,"max":64},
    "behavior.look_at_player": {"priority":0,"look_distance":64},
    "behavior.random_look_around": {"priority":6},
    "behavior.nearest_attackable_target": {
      priority: 0,
      within_radius: 64,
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
          max_dist: 64
        },
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 64,
          must_see: false
        }
      ],
      must_see: true
    },
    "behavior.circle_around_anchor": {
      radius_range: [10,15],
      radius_change_chance: 250,
      height_above_target_range: [1,2],
      height_offset_range: [-4,5],
      height_change_chance: 350,
      goal_radius: 1
    }
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    },
    "minecraft:summon": {"timer":{"looping":true,"time":7,"time_down_event":{"event":"minecraft:summon_start"}}}
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:summon_start": {"queue_command":{"command":["summon dec:shadow_skeleton_puppet ~~~ 0 0 minecraft:timer"]}},
    "minecraft:has_target": {"add":{"component_groups":["minecraft:summon"]}},
    "minecraft:lost_target": {"remove":{"component_groups":["minecraft:summon"]}}
  }
};
