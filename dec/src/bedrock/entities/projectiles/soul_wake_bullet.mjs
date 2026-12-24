/** dec:soul_wake_bullet 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:soul_wake_bullet",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    projectile: {
      onHit: {
        mob_effect: {"effect":"blindness","durationeasy":40,"durationnormal":40,"durationhard":40,"amplifier":0},
        impact_damage: {"damage":0,"knockback":false,"catchFire":false,"semirandomdiffdamage":false}
      },
      power: 0,
      gravity: 0,
      inertia: 1.1,
      liquid_inertia: 1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 2,
      uncertaintyMultiplier: 0,
      reflectOnHurt: false
    },
    type_family: {"family":["soul_wake_bullet","remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":false},
    collision_box: {"width":0.2,"height":0.2},
    explode: {"fuseLength":5,"fuseLit":true,"power":0,"causesFire":false},
    physics: {"has_gravity":false}
  }
};
