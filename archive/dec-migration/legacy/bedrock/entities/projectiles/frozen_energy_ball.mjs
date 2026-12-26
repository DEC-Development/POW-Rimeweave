/** dec:frozen_energy_ball 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:frozen_energy_ball",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.6,"height":0.6},
    projectile: {
      onHit: {
        mob_effect: {"effect":"slowness","durationeasy":200,"durationnormal":200,"durationhard":200,"amplifier":1},
        impact_damage: {"damage":3,"knockback":true,"catchFire":false,"semirandomdiffdamage":false},
        particle_on_hit: {"particle_type":"snowballpoof","num_particles":6,"on_entity_hit":true,"on_other_hit":true}
      },
      hit_sound: "bullet.hit",
      power: 0.8,
      gravity: 0.04,
      inertia: 1.3,
      liquid_inertia: 1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 6,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
