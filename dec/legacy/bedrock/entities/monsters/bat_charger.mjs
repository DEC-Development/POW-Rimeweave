/** dec:bat_charger 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:bat_charger",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"scripts":{"animate":["bat_charger"]},"animations":{"bat_charger":"controller.animation.bat_charger"}},
  base: {
    explode: {"fuseLength":30,"fuseLit":true,"power":0,"causesFire":false},
    type_family: {"family":["bat","monster","bat_charger"]},
    nameable: {},
    health: {"value":20,"max":20},
    physics: {"has_gravity":false},
    knockback_resistance: {"value":1},
    attack: {"damage":10},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":false},
    collision_box: {"width":0.8,"height":1.44},
    despawn: {"despawn_from_distance":{}},
    movement: {"value":4},
    follow_range: {"value":64,"max":64},
    "behavior.nearest_attackable_target": {
      priority: 1,
      within_radius: 64,
      reselect_targets: true,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64}],
      must_see: false,
      must_see_forget_duration: 0.5,
      scan_interval: 5,
      target_search_height: 80
    },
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
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {"minecraft:despawn":{"add":{"component_groups":["minecraft:despawn"]}}}
};
