/** dec:emerald_dart 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:emerald_dart",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:snowball"},
  base: {
    collision_box: {"width":0.25,"height":0.25},
    projectile: {
      onHit: {"impact_damage":{"damage":6.5,"knockback":true}},
      power: 2.51,
      gravity: 0.021,
      inertia: 1.24,
      offset: [0,0,0],
      uncertaintyBase: 1,
      angleoffset: 0
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
