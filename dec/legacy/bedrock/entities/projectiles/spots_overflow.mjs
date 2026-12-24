/** dec:spots_overflow 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:spots_overflow",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.2,"height":0.2},
    explode: {"fuseLength":4,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {"impact_damage":{"damage":5,"knockback":false,"catchFire":true,"semirandomdiffdamage":false}},
      power: 0.7,
      gravity: 0,
      inertia: 0.95,
      liquid_inertia: 0.8,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 30,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true,
      shoot_target: false
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {}
};
