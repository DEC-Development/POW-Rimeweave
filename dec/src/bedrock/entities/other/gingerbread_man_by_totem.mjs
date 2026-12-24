/** dec:gingerbread_man_by_totem 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:gingerbread_man_by_totem",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    equipment: {
      table: "loot_tables/entities/gingerbread_man.json",
      slot_drop_chance: [{"slot":"slot.armor.head","drop_chance":0},{"slot":"slot.weapon.hand","drop_chance":0}]
    },
    type_family: {"family":["gingerbread_man_by_totem","mob","villager","player"]},
    explode: {"fuse_length":7,"fuse_lit":true,"power":0,"causes_fire":true,"destroy_affected_by_griefing":true},
    collision_box: {"width":0.18,"height":0.54},
    health: {"value":3,"max":3},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    movement: {"value":0.25},
    "navigation.walk": {"can_path_over_water":false,"avoid_water":true,"avoid_damage_blocks":false},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    attack: {"damage":1},
    "behavior.melee_attack": {"priority":1,"target_dist":1,"track_target":true},
    "behavior.move_towards_target": {"priority":2,"speed_multiplier":0.9,"within_radius":32},
    "behavior.move_towards_restriction": {"priority":4,"speed_multiplier":1},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1,"xz_dist":16},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":8},
    "behavior.nearest_attackable_target": {
      priority: 3,
      entity_types: [{"filters":{"all_of":[{"test":"is_family","subject":"other","value":"monster"}]},"within_default":10}],
      must_see: true,
      must_reach: true
    },
    persistent: {},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    follow_range: {"value":64}
  },
  groups: {},
  events: {}
};
