/** dec:jellyfish_by_jellyfish_staff 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:jellyfish_by_jellyfish_staff",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.31,"height":0.31},
    explode: {"fuseLength":3,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {"impact_damage":{"damage":12,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}},
      power: 0.6,
      gravity: 0,
      inertia: 1,
      liquid_inertia: 1.1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 20,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
