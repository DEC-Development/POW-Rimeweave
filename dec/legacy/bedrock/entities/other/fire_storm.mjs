/** dec:fire_storm 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:fire_storm",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    runtime_identifier: "minecraft:blaze",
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
    collision_box: {"width":0.25,"height":0.9},
    movement: {"value":0.23},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    can_fly: {"value":true},
    health: {"value":20,"max":20},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_water_or_rain","operator":"==","value":true},"cause":"drowning","damage_per_tick":1}]
    },
    follow_range: {"value":64,"max":64},
    fire_immune: true,
    "behavior.float": {"priority":0},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"monster"},"max_dist":64}],
      must_see: true
    },
    "behavior.melee_attack": {"priority":3,"max_dist":3,"speed_multiplier":1,"random_stop_interval":2,"track_target":true},
    shooter: {"type":"smallfireball","def":"minecraft:small_fireball"},
    "behavior.ranged_attack": {
      priority: 4,
      attack_interval_min: 1,
      attack_interval_max: 2,
      charge_charged_trigger: 0,
      charge_shoot_trigger: 4,
      attack_radius: 64,
      burst_shots: 2,
      burst_interval: 0.3
    },
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.random_look_around": {"priority":6},
    type_family: {"family":["villager","mob","fire_storm","player"]},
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
