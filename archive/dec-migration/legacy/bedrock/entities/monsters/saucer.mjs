/** dec:saucer 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:saucer",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    experience_reward: {"on_death":"query.last_hit_by_player ? 3 + (query.equipment_count * Math.Random(1,3)) : 0"},
    breathable: {"total_supply":0,"suffocate_time":0},
    fire_immune: true,
    nameable: {},
    health: {"value":{"range_min":5,"range_max":9}},
    collision_box: {"width":1,"height":1},
    movement: {"value":0.015},
    "navigation.float": {"can_path_over_water":true},
    "behavior.float_wander": {"priority":2,"must_reach":true},
    can_fly: {},
    loot: {"table":"loot_tables/entities/saucer.json"},
    shooter: {"type":"saucerray","def":"dec:saucer_ray"},
    type_family: {"family":["saucer","monster","mob"]},
    damage_sensor: {"triggers":{"cause":"fall","deals_damage":true}},
    "jump.static": {},
    "behavior.float": {"priority":0},
    "behavior.ranged_attack": {"priority":1,"attack_radius":32,"charge_shoot_trigger":2,"charge_charged_trigger":1},
    follow_range: {"value":32,"max":32},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":28}],
      must_see: true
    },
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  }
};
