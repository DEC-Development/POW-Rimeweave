/** dec:elf_of_dust 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:elf_of_dust",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"scripts":{"animate":["disappear"]},"animations":{"disappear":"animation.disappear.20s"}},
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
    fire_immune: true,
    type_family: {"family":["elf_of_dust","villager","player","mob"]},
    breathable: {"totalSupply":15,"suffocateTime":0},
    health: {"value":20,"max":20},
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false,"has_collision":true},
    can_fly: {},
    "behavior.float_wander": {"xz_dist":10,"y_dist":7,"y_offset":-2,"random_reselect":true,"float_duration":[0.1,0.35]},
    shooter: {"type":"ashEnergy","def":"dec:ash_energy"},
    "behavior.flee_sun": {"priority":0,"speed_multiplier":1},
    "behavior.ranged_attack": {
      priority: 4,
      burst_shots: 2,
      burst_interval: 1,
      charge_charged_trigger: 0,
      charge_shoot_trigger: 0.5,
      attack_interval_min: 1,
      attack_interval_max: 2,
      attack_radius: 16
    },
    movement: {"value":0.005},
    collision_box: {"width":0.4,"height":0.8},
    "navigation.walk": {"can_float":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.float": {"priority":0},
    "behavior.hurt_by_target": {"priority":1},
    follow_range: {"value":64,"max":64},
    "behavior.nearest_attackable_target": {
      priority: 1,
      entity_types: [{"filters":{"any_of":[{"test":"is_family","subject":"other","value":"monster"}]},"max_dist":35}],
      must_see: false
    },
    despawn: {"despawn_from_distance":{}},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":true},
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6}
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
