/** dec:ghost_iron_sword 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ghost_iron_sword",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 : 0"},
    type_family: {"family":["ghost_iron_sword","ghost","mob","monster"]},
    nameable: {},
    health: {"value":20,"max":20},
    damage_sensor: {"triggers":{"cause":"fall","deals_damage":false}},
    fire_immune: true,
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    physics: {"has_gravity":false},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    attack: {"damage":6},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":true,"breathes_water":false},
    collision_box: {"width":1,"height":1},
    movement: {"value":1.8},
    "movement.glide": {"start_speed":0.4,"speed_when_turning":0.2},
    follow_range: {"value":64,"max":64},
    "behavior.nearest_attackable_target": {
      priority: 1,
      within_radius: 64,
      reselect_targets: true,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64}],
      must_see: false,
      must_see_forget_duration: 0.5,
      scan_interval: 20,
      target_search_height: 80
    },
    "behavior.swoop_attack": {"priority":2,"delay_range":[0.5,0.5]},
    "behavior.circle_around_anchor": {
      priority: 3,
      radius_range: [15,15],
      radius_change_chance: 20,
      height_above_target_range: [0,1],
      height_offset_range: [-4,5],
      height_change_chance: 1,
      goal_radius: 1
    }
  },
  groups: {}
};
