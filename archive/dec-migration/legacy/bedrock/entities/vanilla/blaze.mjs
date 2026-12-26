/** minecraft:blaze 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "minecraft:blaze",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    collision_box: {"width":0.5,"height":1.8},
    attack: {"damage":6},
    damage_sensor: {"triggers":{"cause":"fall","deals_damage":false}},
    "navigation.walk": {"can_path_over_water":true,"avoid_water":true,"avoid_damage_blocks":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    health: {"value":{"range_min":18,"range_max":30}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_water_or_rain","operator":"==","value":true},"cause":"drowning","damage_per_tick":1}]
    },
    follow_range: {"value":48,"max":48},
    fire_immune: {},
    nameable: {},
    despawn: {"despawn_from_distance":{}},
    "behavior.float": {"priority":0},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      must_see: true,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":48}]
    },
    "behavior.melee_attack": {"priority":3,"track_target":true,"random_stop_interval":2},
    shooter: {"def":"minecraft:small_fireball"},
    "behavior.ranged_attack": {
      priority: 4,
      burst_shots: 3,
      burst_interval: 0.3,
      charge_charged_trigger: 0,
      charge_shoot_trigger: 4,
      attack_interval_min: 3,
      attack_interval_max: 5,
      attack_radius: 16
    },
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.random_look_around": {"priority":6},
    type_family: {"family":["blaze","monster","mob"]},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:blaze_baby": {
      health: {"value":{"range_min":10,"range_max":18}},
      experience_reward: {"on_death":"query.last_hit_by_player ? 16 : 0"},
      is_baby: {},
      scale_by_age: {"start_scale":0.5,"end_scale":1},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:grow_up","target":"self"}},
      movement: {"value":0.23}
    },
    "minecraft:blaze_adult": {
      health: {"value":{"range_min":18,"range_max":30}},
      loot: {"table":"loot_tables/entities/blaze.json"},
      experience_reward: {"on_death":"query.last_hit_by_player ? 10 : 0"},
      movement: {"value":0.23}
    }
  },
  events: {
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":70,"remove":{},"add":{"component_groups":["minecraft:blaze_adult"]}},
        {"weight":25,"remove":{},"add":{"component_groups":["minecraft:blaze_baby"]}}
      ]
    },
    "minecraft:grow_up": {"remove":{"component_groups":["minecraft:blaze_baby"]},"add":{"component_groups":["minecraft:blaze_adult"]}}
  }
};
