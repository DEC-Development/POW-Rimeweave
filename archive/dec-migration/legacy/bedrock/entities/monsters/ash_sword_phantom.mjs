/** dec:ash_sword_phantom 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ash_sword_phantom",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    scripts: {"animate":["ash_sword_phantom"]},
    animations: {"ash_sword_phantom":"controller.animation.ash_sword_phantom"}
  },
  base: {
    explode: {"fuseLength":30,"fuseLit":true,"power":0,"causesFire":false},
    type_family: {"family":["ash","monster","ash_sword_phantom","undead"]},
    nameable: {},
    health: {"value":8,"max":8},
    physics: {"has_gravity":false},
    knockback_resistance: {"value":1},
    attack: {"damage":10},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":false},
    collision_box: {"width":1,"height":1},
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
      scan_interval: 20,
      target_search_height: 80
    }
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {"minecraft:despawn":{"add":{"component_groups":["minecraft:despawn"]}}}
};
