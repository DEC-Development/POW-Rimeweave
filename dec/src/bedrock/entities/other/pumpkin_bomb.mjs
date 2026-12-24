/** dec:pumpkin_bomb 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:pumpkin_bomb",
  version: "1.16.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    "behavior.swell": {"start_distance":20,"stop_distance":20,"priority":2},
    explode: {
      fuse_length: 3,
      fuse_lit: true,
      power: 2,
      causes_fire: true,
      destroy_affected_by_griefing: true,
      fire_affected_by_griefing: true
    },
    movement: {"value":0},
    knockback_resistance: {"value":1},
    type_family: {"family":["mob"]},
    collision_box: {"width":0.5,"height":0.5},
    health: {"value":1},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    damage_sensor: {
      triggers: [{"on_damage":{"filters":{"test":"has_damage","value":"fatal"},"event":"minecraft:despawn"},"deals_damage":false}]
    },
    despawn: {"despawn_from_distance":{}},
    "behavior.float": {"priority":0},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:explode": {
      explode: {
        fuse_length: 0,
        fuse_lit: true,
        power: 0.5,
        causes_fire: true,
        destroy_affected_by_griefing: true,
        fire_affected_by_griefing: true
      }
    }
  },
  events: {
    "minecraft:explode": {"add":{"component_groups":["minecraft:exploding"]}},
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}}
  }
};
