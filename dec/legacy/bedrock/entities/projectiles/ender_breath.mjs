/** dec:ender_breath 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ender_breath",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.8,"height":0.8},
    explode: {"fuseLength":5,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {"impact_damage":{"damage":28,"knockback":false,"catchFire":false,"semirandomdiffdamage":false}},
      power: 0.2,
      gravity: 0,
      inertia: 1,
      liquid_inertia: 1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 0.1,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
