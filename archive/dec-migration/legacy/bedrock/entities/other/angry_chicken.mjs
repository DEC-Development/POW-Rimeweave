/** dec:angry_chicken 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:angry_chicken",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    runtime_identifier: "minecraft:chicken",
    scripts: {"animate":["disappear"]},
    animations: {"disappear":"animation.disappear.8s"}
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
    type_family: {"family":["mob","villager","angry_chicken","player"]},
    attack: {"damage":2},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":true},
    collision_box: {"width":0.6,"height":0.8},
    health: {"value":4,"max":4},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    movement: {"value":0.4},
    balloonable: {"mass":0.6},
    "navigation.walk": {"can_path_over_water":true,"avoid_damage_blocks":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.float": {"priority":0},
    "behavior.panic": {"priority":1,"speed_multiplier":1.5},
    "behavior.mount_pathing": {"priority":2,"speed_multiplier":1.5,"target_dist":0,"track_target":true},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":8},
    "behavior.nearest_attackable_target": {
      priority: 2,
      within_radius: 20,
      reselect_targets: true,
      entity_types: [
        {"filters":{"any_of":[{"test":"is_family","subject":"other","value":"monster"}]},"max_dist":35},
        {"filters":{"any_of":[{"test":"is_family","subject":"other","value":"monster"}]},"max_dist":35,"must_see":false}
      ]
    },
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
