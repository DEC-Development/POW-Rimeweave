/** dec:soul_blaze 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:soul_blaze",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:blaze"},
  base: {
    collision_box: {"width":0.5,"height":1.8},
    attack: {"damage":8},
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"soul"}},"deals_damage":false},
        {"on_damage":{"filters":{"test":"has_damage","value":"fatal"},"event":"become_soul"}}
      ]
    },
    movement: {"value":0.25},
    "navigation.walk": {"can_path_over_water":true,"avoid_water":true,"avoid_damage_blocks":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    health: {"value":{"range_min":18,"range_max":30}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_water_or_rain","operator":"==","value":true},"cause":"drowning","damage_per_tick":1}]
    },
    follow_range: {"value":64,"max":64},
    fire_immune: {},
    nameable: {},
    despawn: {"despawn_from_distance":{}},
    "behavior.float": {"priority":0},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      must_see: true,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64}]
    },
    "behavior.melee_attack": {"priority":3,"track_target":true,"random_stop_interval":2},
    shooter: {"def":"dec:soul_fireball"},
    "behavior.ranged_attack": {
      priority: 4,
      burst_shots: 2,
      burst_interval: 0.1,
      charge_charged_trigger: 0,
      charge_shoot_trigger: 4,
      attack_interval_min: 2,
      attack_interval_max: 3,
      attack_radius: 16
    },
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.random_look_around": {"priority":6},
    type_family: {"family":["blaze","monster","mob","soul_blaze","soul"]},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {"become_soul":{"transformation":{"into":"dec:soul<minecraft:from_soul_blaze>"}}},
  events: {"become_soul":{"add":{"component_groups":["become_soul"]}}}
};
