/** dec:stream_dart 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:stream_dart",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:snowball"},
  base: {
    collision_box: {"width":0.25,"height":0.25},
    projectile: {
      onHit: {
        mob_effect: {"effect":"invisibility","durationeasy":200,"durationnormal":200,"durationhard":200,"amplifier":0},
        impact_damage: {"damage":10,"knockback":false}
      },
      power: 2.3,
      gravity: 0.03,
      inertia: 1.1,
      offset: [0,0,0],
      uncertaintyBase: 6,
      angleoffset: 0
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
