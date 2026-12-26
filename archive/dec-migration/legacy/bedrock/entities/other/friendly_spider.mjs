/** dec:friendly_spider 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:friendly_spider",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"scripts":{"animate":["disappear"]},"animations":{"disappear":"animation.disappear.8s"}},
  base: {
    tameable: {"probability":1,"tame_items":["diamond"],"tame_event":{"event":"minecraft:on_tame","target":"self"}},
    damage_sensor: {
      triggers: [
        {
          on_damage: {"filters":{"all_of":[{"test":"has_damage","value":"fatal"}]},"event":"minecraft:disappear"},
          deals_damage: false
        }
      ]
    },
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":true,"reach_multiplier":0.8},
    type_family: {"family":["friendly_spider","villager","mob","player"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    collision_box: {"width":0.7,"height":0.45},
    health: {"value":15,"max":15},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    movement: {"value":0.3},
    "behavior.leap_at_target": {"priority":4,"yd":0.4,"must_be_on_ground":false},
    "navigation.climb": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    attack: {"damage":2,"effect_name":"poison","effect_duration":7},
    "behavior.float": {"priority":1},
    "behavior.mount_pathing": {"priority":5,"speed_multiplier":1.25,"target_dist":0,"track_target":true},
    "behavior.nearest_attackable_target": {
      priority: 2,
      entity_types: [{"filters":{"any_of":[{"test":"is_family","subject":"other","value":"monster"}]},"max_dist":16}],
      attack_interval: 5,
      must_see: true
    },
    "behavior.random_stroll": {"priority":6,"speed_multiplier":0.8},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":7},
    "behavior.hurt_by_target": {"priority":1},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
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
