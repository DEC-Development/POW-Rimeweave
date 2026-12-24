/** dec:son_of_nature 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:son_of_nature",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    runtime_identifier: "minecraft:iron_golem",
    scripts: {"animate":["disappear"]},
    animations: {"disappear":"animation.disappear.10s"}
  },
  base: {
    tameable: {"probability":1,"tame_items":["diamond"],"tame_event":{"event":"minecraft:on_tame","target":"self"}},
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {
          on_damage: {"filters":{"all_of":[{"test":"has_damage","value":"fatal"}]},"event":"minecraft:disappear"},
          deals_damage: false
        }
      ]
    },
    type_family: {"family":["son_of_nature","mob","villager","player"]},
    collision_box: {"width":0.7,"height":1.45},
    health: {"value":20,"max":20},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    movement: {"value":0.2},
    "navigation.walk": {"can_path_over_water":false,"avoid_water":true,"avoid_damage_blocks":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    attack: {"damage":{"range_min":1,"range_max":5}},
    knockback_resistance: {"value":1},
    balloonable: {},
    "behavior.target_when_pushed": {
      priority: 1,
      percent_chance: 5,
      entity_types: [{"filters":{"all_of":[{"test":"is_family","subject":"other","value":"monster"}]}}]
    },
    despawn: {"despawn_from_distance":{}},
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
  groups: {
    "minecraft:tame": {
      "behavior.owner_hurt_by_target": {"priority":1},
      "behavior.owner_hurt_target": {"priority":2},
      is_tamed: {},
      "behavior.follow_owner": {"priority":2,"speed_multiplier":1,"start_distance":5,"stop_distance":1}
    },
    "minecraft:despawn": {"instant_despawn":{}}
  },
  events: {
    "minecraft:disappear": {
      queue_command: {"command":["particle dec:summon_staff_spawn_disappear ~~~","event entity @s minecraft:despawn"]}
    },
    "minecraft:on_tame": {"add":{"component_groups":["minecraft:tame"]}},
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}}
  }
};
