/** dec:radiate_fog 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:radiate_fog",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.3,"height":0.3},
    explode: {"fuseLength":1,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {
        mob_effect: {"effect":"poison","durationeasy":100,"durationnormal":100,"durationhard":100,"amplifier":2},
        impact_damage: {"damage":1,"knockback":false,"catchFire":false,"semirandomdiffdamage":false}
      },
      power: 0.4,
      gravity: 0,
      inertia: 1.1,
      liquid_inertia: 1.1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 15,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    type_family: {"family":["remove_on_hit_ground"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
