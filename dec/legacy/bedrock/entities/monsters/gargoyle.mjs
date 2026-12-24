/** dec:gargoyle 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:gargoyle",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:bat"},
  base: {
    despawn: {"despawn_from_distance":{}},
    type_family: {"family":["gargoyle","monster","illager","mob"]},
    experience_reward: {"on_death":"query.last_hit_by_player ? 10 : 0"},
    loot: {"table":"loot_tables/entities/gargoyle.json"},
    nameable: {},
    health: {"value":23,"max":23},
    physics: {"has_gravity":false},
    attack: {"damage":2,"effect_name":"mining_fatigue","effect_duration":300},
    mob_effect: {
      effect_range: 1.8,
      mob_effect: "mining_fatigue",
      effect_time: 300,
      entity_filter: {"any_of":[{"test":"is_family","subject":"other","value":"player"}]}
    },
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":false},
    collision_box: {"width":1,"height":1.8},
    movement: {"value":2},
    "movement.glide": {"start_speed":0.05,"speed_when_turning":0.02},
    follow_range: {"value":64,"max":64},
    "behavior.nearest_attackable_target": {
      priority: 1,
      within_radius: 64,
      reselect_targets: true,
      entity_types: [
        {"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64},
        {"filters":{"test":"is_family","subject":"other","value":"villager"},"max_dist":64}
      ],
      must_see: false,
      must_see_forget_duration: 0.5,
      scan_interval: 10,
      target_search_height: 20
    },
    "behavior.swoop_attack": {"priority":2,"delay_range":[2,2]},
    "behavior.circle_around_anchor": {
      priority: 3,
      radius_range: [5,5],
      radius_change_chance: 100,
      height_above_target_range: [3,7],
      height_offset_range: [-4,5],
      height_change_chance: 350,
      goal_radius: 1
    }
  },
  groups: {}
};
