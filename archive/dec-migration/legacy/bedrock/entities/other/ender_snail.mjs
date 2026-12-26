/** dec:ender_snail 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ender_snail",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    is_hidden_when_invisible: {},
    nameable: {},
    type_family: {"family":["ender_snail","snail","mob"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    collision_box: {"width":0.8,"height":0.8},
    health: {"value":30,"max":30},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    movement: {"value":0.2},
    "navigation.walk": {"can_path_over_water":true,"avoid_damage_blocks":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    attack: {"damage":5},
    healable: {"items":[{"item":"dec:ender_powder","heal_amount":20}]},
    despawn: {"despawn_from_distance":{}},
    "behavior.float": {"priority":0},
    "behavior.mount_pathing": {"priority":1,"speed_multiplier":1.25,"target_dist":0,"track_target":true},
    "behavior.stay_while_sitting": {"priority":3},
    teleport: {
      random_teleports: true,
      max_random_teleport_time: 60,
      random_teleport_cube: [16,16,16],
      target_distance: 16,
      target_teleport_chance: 0.05,
      light_teleport_chance: 0.05
    },
    "behavior.melee_attack": {"priority":5},
    "behavior.random_stroll": {"priority":8,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"target_distance":6,"probability":0.02},
    "behavior.hurt_by_target": {"priority":3},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    conditional_bandwidth_optimization: {}
  },
  groups: {
    "minecraft:wild": {
      tameable: {"probability":0.1,"tame_items":"dec:ender_powder","tame_event":{"event":"minecraft:on_tame","target":"self"}}
    },
    "minecraft:tame": {
      is_tamed: {},
      health: {"value":30,"max":30},
      "behavior.follow_owner": {"priority":6,"speed_multiplier":1,"start_distance":5,"stop_distance":2},
      attack: {"damage":5},
      "behavior.breed": {"priority":2,"speed_multiplier":1},
      "behavior.owner_hurt_by_target": {"priority":1},
      "behavior.owner_hurt_target": {"priority":2},
      sittable: {},
      leashable: {
        soft_distance: 4,
        hard_distance: 6,
        max_distance: 10,
        on_leash: {"event":"minecraft:on_leash","target":"self"},
        on_unleash: {"event":"minecraft:on_unleash","target":"self"}
      }
    }
  },
  events: {
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:wild"]}},
    "minecraft:entity_born": {"remove":{},"add":{"component_groups":["minecraft:tame"]}},
    "minecraft:on_tame": {"remove":{"component_groups":["minecraft:wild"]},"add":{"component_groups":["minecraft:tame"]}}
  }
};
