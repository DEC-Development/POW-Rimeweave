/** dec:radiate_enderman 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:radiate_enderman",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:enderman"},
  base: {
    despawn: {"despawn_from_distance":{}},
    experience_reward: {"on_death":"query.last_hit_by_player ? 7 : 0"},
    type_family: {"family":["radiate","enderman","monster","mob","ender","radiate_ender_man"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    loot: {"table":"loot_tables/entities/radiate_enderman.json"},
    health: {"value":{"range_min":40,"range_max":50}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    attack: {"damage":7,"effect_name":"nausea","effect_duration":20},
    follow_range: {"value":64,"max":64},
    collision_box: {"width":0.6,"height":2.9},
    teleport: {
      random_teleports: true,
      max_random_teleport_time: 30,
      random_teleport_cube: [32,32,32],
      target_distance: 16,
      target_teleport_chance: 0.05,
      light_teleport_chance: 0.05
    },
    lookat: {
      search_radius: 64,
      set_target: true,
      look_cooldown: 5,
      filters: {"all_of":[{"subject":"other","test":"is_family","value":"player"}]}
    },
    "behavior.nearest_attackable_target": {
      priority: 5,
      attack_interval: 10,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"endermite"},"max_dist":64}],
      must_see: true
    },
    "navigation.walk": {"can_path_over_water":false,"avoid_water":false},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.float": {"priority":0},
    "behavior.random_stroll": {"priority":7,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":8,"look_distance":8,"probability":8},
    "behavior.random_look_around": {"priority":8},
    "behavior.hurt_by_target": {"priority":3},
    "behavior.enderman_leave_block": {"priority":10},
    "behavior.enderman_take_block": {"priority":11},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:enderman_calm": {"on_target_acquired":{"event":"minecraft:become_angry","target":"self"},"movement":{"value":0.32}},
    "minecraft:enderman_angry": {
      angry: {"duration":45,"calm_event":{"event":"minecraft:on_calm","target":"self"}},
      movement: {"value":0.47},
      "behavior.melee_attack": {"priority":2,"speed_multiplier":1,"track_target":true}
    }
  },
  events: {
    "minecraft:entity_spawned": {"remove":{},"add":{"component_groups":["minecraft:enderman_calm"]}},
    "minecraft:become_angry": {
      remove: {"component_groups":["minecraft:enderman_calm"]},
      add: {"component_groups":["minecraft:enderman_angry"]}
    },
    "minecraft:on_calm": {
      remove: {"component_groups":["minecraft:enderman_angry"]},
      add: {"component_groups":["minecraft:enderman_calm"]}
    }
  }
};
