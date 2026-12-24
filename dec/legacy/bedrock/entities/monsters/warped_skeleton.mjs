/** dec:warped_skeleton 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:warped_skeleton",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:skeleton"},
  base: {
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(1,6)) : 0"},
    nameable: {},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_water":true},
    health: {"value":{"range_min":18,"range_max":30}},
    collision_box: {"width":0.63,"height":1.98},
    attack: {"damage":2,"effect_name":"wither","effect_duration":6},
    loot: {"table":"loot_tables/entities/warped_skeleton.json"},
    equipment: {"table":"loot_tables/entities/warped_skeleton_gear.json"},
    movement: {"value":0.28},
    "navigation.walk": {"is_amphibious":true,"avoid_sun":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    scale: {"value":0.9875},
    fire_immune: true,
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      reselect_targets: true,
      entity_types: [
        {"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":32},
        {"filters":{"test":"is_family","subject":"other","value":"irongolem"},"max_dist":32},
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"baby_turtle"},
              {"test":"in_water","subject":"other","operator":"!=","value":true}
            ]
          },
          max_dist: 32
        }
      ],
      must_see: true
    },
    "behavior.melee_attack": {"priority":4,"target_dist":1.2,"speed_multiplier":1.25,"track_target":true},
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6},
    type_family: {"family":["warped_skeleton","monster","undead","skeleton","warp","nether"]},
    physics: {},
    despawn: {"despawn_from_distance":{}},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:entity_spawned": {}
  }
};
