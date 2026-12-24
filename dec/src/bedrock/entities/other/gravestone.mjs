/** dec:gravestone 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:gravestone",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    type_family: {"family":["gravestone"]},
    explode: {"fuse_length":300,"fuse_lit":false,"power":0},
    collision_box: {"width":0.6875,"height":1},
    fire_immune: true,
    damage_sensor: {"triggers":[{"cause":"fall","deals_damage":false}]},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":0}]
    },
    nameable: {"always_show":true},
    physics: {"has_collision":false,"has_gravity":false},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true},
    knockback_resistance: {"value":1},
    "navigation.walk": {},
    "movement.basic": {},
    persistent: {}
  },
  groups: {
    "minecraft:timer": {
      health: {"value":2,"max":2},
      timer: {"looping":false,"time":10,"time_down_event":{"event":"minecraft:can_be_destroyed"}}
    },
    "minecraft:can_be_destroyed": {"health":{"value":2,"max":2}}
  },
  events: {
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:timer"]}},
    "minecraft:can_be_destroyed": {"add":{"component_groups":["minecraft:can_be_destroyed"]},"remove":{"component_groups":["minecraft:timer"]}}
  }
};
