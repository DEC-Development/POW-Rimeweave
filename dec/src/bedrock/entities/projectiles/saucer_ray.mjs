/** dec:saucer_ray 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:saucer_ray",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.1,"height":0.1},
    explode: {"fuseLength":8,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {"impact_damage":{"damage":16,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}},
      power: 0.1,
      liquid_inertia: 1,
      gravity: 0,
      inertia: 1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 6,
      reflectOnHurt: true
    },
    type_family: {"family":["remove_on_hit_ground"]},
    physics: {}
  }
};
