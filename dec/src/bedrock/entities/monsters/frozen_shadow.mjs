/** dec:frozen_shadow 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:frozen_shadow",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"scripts":{"animate":["frozen_shadow"]},"animations":{"frozen_shadow":"controller.animation.frozen_shadow"}},
  base: {
    explode: {"fuseLength":30,"fuseLit":true,"power":0,"causesFire":false},
    type_family: {"family":["monster","ghast","frozen_shadow","mob","frozen"]},
    nameable: {},
    health: {"value":24,"max":24},
    physics: {"has_gravity":false},
    knockback_resistance: {"value":1},
    attack: {"damage":10,"on_attack":"minecraft:attack"},
    collision_box: {"width":0.6,"height":1.8},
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
      scan_interval: 11,
      target_search_height: 80
    }
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:attack": {"queue_command":{"command":["particle dec:frozen_shield_particle ~~~","event entity @s minecraft:despawn"]}}
  }
};
