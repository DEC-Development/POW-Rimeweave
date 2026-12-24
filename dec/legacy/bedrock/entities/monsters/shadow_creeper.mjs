/** dec:shadow_creeper 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:shadow_creeper",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:creeper"},
  base: {
    movement: {"value":0.3},
    knockback_resistance: {"value":1},
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(1,3)) : 0"},
    type_family: {"family":["creeper","shadow_creeper","shadow","monster","mob"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    collision_box: {"width":0.6,"height":1.8},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    loot: {"table":"loot_tables/entities/creeper.json"},
    health: {"value":{"range_min":30,"range_max":40}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    attack: {"damage":12},
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"has_damage","value":"fatal"},"event":"minecraft:explode"},"deals_damage":false}
      ]
    },
    despawn: {"despawn_from_distance":{}},
    "behavior.float": {"priority":0},
    "behavior.melee_attack": {"priority":4,"speed_multiplier":1.25,"track_target":false,"reach_multiplier":0},
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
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
    "behavior.hurt_by_target": {"priority":2},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    },
    "minecraft:exploding": {
      "behavior.swell": {"start_distance":20,"stop_distance":20,"priority":2},
      explode: {
        fuse_length: 0.8,
        fuse_lit: true,
        power: 2.5,
        causes_fire: false,
        destroy_affected_by_griefing: true,
        fire_affected_by_griefing: true
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:explode": {"add":{"component_groups":["minecraft:exploding"]},"queue_command":{"command":["tp ~~5~"]}}
  }
};
