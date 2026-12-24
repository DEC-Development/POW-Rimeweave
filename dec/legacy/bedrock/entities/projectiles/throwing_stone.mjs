/** dec:throwing_stone 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:throwing_stone",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:snowball"},
  base: {
    collision_box: {"width":0.25,"height":0.25},
    projectile: {
      onHit: {"impact_damage":{"damage":4,"knockback":true}},
      hit_sound: "dig.stone",
      hit_ground_sound: "dig.stone",
      power: 1.5,
      gravity: 0.035,
      angleoffset: 0
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
