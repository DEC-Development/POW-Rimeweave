/** minecraft:tnt 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "minecraft:tnt",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    projectile: {
      on_hit: {"stick_in_ground":{"shake_time":0.02},"impact_damage":{"damage":3,"knockback":true}},
      power: 0.7,
      gravity: 0.03,
      angle_offset: -30
    },
    type_family: {"family":["tnt","inanimate"]},
    collision_box: {"width":0.98,"height":0.98},
    explode: {"fuse_length":4,"fuse_lit":true,"power":4,"causes_fire":false},
    physics: {},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {
    from_explosion: {"explode":{"fuse_length":{"range_min":0.5,"range_max":2},"fuse_lit":true,"power":4,"causes_fire":false}}
  },
  events: {"from_explosion":{"add":{"component_groups":["from_explosion"]}}}
};
