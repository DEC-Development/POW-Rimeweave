/** dec:ice_bat 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ice_bat",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:bat"},
  base: {
    on_death: {"event":"minecraft:die","target":"self"},
    type_family: {"family":["bat","monster","ice_bat","frozen"]},
    experience_reward: {"on_death":"query.last_hit_by_player ? 10 : 0"},
    loot: {"table":"loot_tables/entities/ice_bat.json"},
    nameable: {},
    health: {"value":10,"max":10},
    physics: {"has_gravity":false},
    attack: {"damage":2,"effect_name":"slowness","effect_duration":12},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":false},
    despawn: {"despawn_from_distance":{}},
    collision_box: {"width":0.5,"height":0.9},
    movement: {"value":2.7},
    "movement.glide": {"start_speed":0.1,"speed_when_turning":0.2},
    follow_range: {"value":32,"max":32},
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
      within_radius: 32,
      reselect_targets: true,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":32}],
      must_see: false,
      must_see_forget_duration: 0.5,
      scan_interval: 5,
      target_search_height: 80
    },
    "behavior.swoop_attack": {"priority":2,"delay_range":[3,3]},
    "behavior.circle_around_anchor": {
      priority: 3,
      radius_range: [30,30],
      radius_change_chance: 100,
      height_above_target_range: [10,20],
      height_offset_range: [-4,5],
      height_change_chance: 350,
      goal_radius: 1
    }
  },
  groups: {},
  events: {
    "minecraft:die": {"queue_command":{"command":["fill ~-1.5~-1.5~-1.5~1.5~1.5~1.5 dec:ghost_ice [] replace air []"]}}
  }
};
