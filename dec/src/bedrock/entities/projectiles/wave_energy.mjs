/** dec:wave_energy 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:wave_energy",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":1,"height":1},
    explode: {"fuseLength":5,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {
        impact_damage: {"damage":14,"knockback":false,"catchFire":false,"semirandomdiffdamage":false},
        stick_in_ground: true
      },
      power: 0.6,
      gravity: 0,
      inertia: 1,
      liquid_inertia: 1.2,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 2,
      uncertaintyMultiplier: 0,
      reflectOnHurt: false
    },
    type_family: {"family":["remove_on_hit_ground"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
