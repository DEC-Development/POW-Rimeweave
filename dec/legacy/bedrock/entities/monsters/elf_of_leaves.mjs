/** dec:elf_of_leaves 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:elf_of_leaves",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"scripts":{"animate":["ticking"]},"animations":{"ticking":"controller.animation.particle_leaves_essence"}},
  base: {
    despawn: {"despawn_from_distance":{}},
    type_family: {"family":["elf_of_leaves","mob","monster"]},
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 : 0"},
    nameable: {},
    health: {"value":5,"max":5},
    physics: {"has_gravity":false},
    attack: {"damage":4},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":false},
    collision_box: {"width":0.4,"height":0.8},
    movement: {"value":2},
    "movement.glide": {"start_speed":0.1,"speed_when_turning":0.1},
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
      must_see_forget_duration: 0.5,
      scan_interval: 10,
      target_search_height: 80
    },
    "behavior.swoop_attack": {"priority":2,"delay_range":[5,5]},
    "behavior.circle_around_anchor": {
      priority: 3,
      radius_range: [10,10],
      radius_change_chance: 50,
      height_above_target_range: [4,6],
      height_offset_range: [-4,5],
      height_change_chance: 100,
      goal_radius: 1
    }
  },
  groups: {"minecraft:timer":{"explode":{"fuseLength":20,"fuseLit":true,"power":0,"causesFire":false}}},
  events: {"minecraft:timer":{"add":{"component_groups":["minecraft:timer"]}}}
};
