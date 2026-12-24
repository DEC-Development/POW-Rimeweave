/** dec:nether_phantom 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:nether_phantom",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    experience_reward: {"on_death":"query.last_hit_by_player ? 10 : 0"},
    type_family: {"family":["nether_phantom","phantom","undead","monster","mob","nether"]},
    loot: {"table":"loot_tables/entities/nether_phantom.json"},
    nameable: {},
    health: {"value":{"range_min":18,"range_max":25}},
    physics: {"has_gravity":false},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    attack: {"damage":8},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":true,"breathes_water":false},
    collision_box: {"width":1.2,"height":0.75},
    movement: {"value":1.25},
    "movement.glide": {"start_speed":0.7,"speed_when_turning":0.13},
    follow_range: {"value":64,"max":64},
    "behavior.avoid_mob_type": {
      priority: 0,
      max_dist: 16,
      ignore_visibility: true,
      entity_types: [
        {
          filters: {
            any_of: [{"test":"is_family","subject":"other","value":"ocelot"},{"test":"is_family","subject":"other","value":"cat"}]
          },
          max_dist: 16,
          walk_speed_multiplier: 1,
          sprint_speed_multiplier: 1
        }
      ]
    },
    "behavior.nearest_attackable_target": {
      priority: 1,
      within_radius: 64,
      reselect_targets: true,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64}],
      must_see: false,
      must_see_forget_duration: 1,
      scan_interval: 20,
      target_search_height: 80
    },
    "behavior.swoop_attack": {"priority":2,"delay_range":[30,30]},
    "behavior.circle_around_anchor": {
      priority: 3,
      radius_range: [15,30],
      radius_change_chance: 250,
      height_above_target_range: [10,15],
      height_offset_range: [-4,5],
      height_change_chance: 350,
      goal_radius: 1
    }
  },
  groups: {}
};
