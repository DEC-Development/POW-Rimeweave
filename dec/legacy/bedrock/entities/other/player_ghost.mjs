/** dec:player_ghost 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:player_ghost",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    movement: {"value":0.27},
    "behavior.mount_pathing": {"priority":2,"speed_multiplier":1.25,"target_dist":0,"track_target":true},
    nameable: {"always_show":true},
    type_family: {"family":["player_ghost"]},
    collision_box: {"width":0.6,"height":1.9},
    "movement.basic": {},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_walk":true,"can_break_doors":true},
    "annotation.break_door": {},
    "jump.static": {},
    can_climb: {},
    health: {"value":{"range_min":20,"range_max":30}},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":true,"breathes_water":true},
    attack: {"damage":4,"effect_name":"blindness","effect_duration":3},
    "behavior.melee_attack": {"priority":3},
    "behavior.look_at_player": {"priority":8,"look_distance":6,"probability":0.02},
    "behavior.nearest_attackable_target": {
      priority: 2,
      must_see: true,
      reselect_targets: true,
      within_radius: 16,
      must_see_forget_duration: 17,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":16}]
    },
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_player": {
      type_family: {"family":["player_ghost","ghost_from_player"]},
      timer: {"looping":false,"time":300,"time_down_event":{"event":"minecraft:despawn"}}
    },
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_player": {"add":{"component_groups":["minecraft:from_player"]}},
    "minecraft:from_night_event": {"add":{"component_groups":["minecraft:from_night_event"]}}
  }
};
