/** dec:friendly_little_soul 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:friendly_little_soul",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"scripts":{"animate":["disappear"]},"animations":{"disappear":"animation.disappear.10s"}},
  base: {
    tameable: {"probability":1,"tame_items":["diamond"],"tame_event":{"event":"minecraft:on_tame","target":"self"}},
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {
          on_damage: {"filters":{"test":"is_family","subject":"other","operator":"==","value":"bullet_by_ghost_flintlock"}},
          deals_damage: false
        },
        {
          on_damage: {"filters":{"all_of":[{"test":"has_damage","value":"fatal"}]},"event":"minecraft:disappear"},
          deals_damage: false
        }
      ]
    },
    follow_range: {"value":64,"max":64},
    nameable: {},
    type_family: {"family":["friendly_little_soul","villager","mob","player"]},
    collision_box: {"width":0.6,"height":1.5},
    "movement.basic": {},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_walk":true,"can_break_doors":true},
    "jump.static": {},
    can_climb: {},
    health: {"value":8,"max":8},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":true,"breathes_water":true},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1.1,"track_target":true},
    attack: {"damage":4},
    "behavior.leap_at_target": {"priority":4,"target_dist":0.3},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":7},
    movement: {"value":0.2},
    "behavior.nearest_attackable_target": {
      priority: 2,
      entity_types: [{"filters":{"any_of":[{"test":"is_family","subject":"other","value":"monster"}]},"max_dist":16}],
      attack_interval: 5,
      must_see: true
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
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:entity_spawned": {"queue_command":{"command":["effect @s resistance 5 5","effect @s invisibility 7 0"]}}
  }
};
