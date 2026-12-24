/** dec:snow_energy 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:snow_energy",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    timer: {"looping":true,"time":0.2,"time_down_event":{"event":"minecraft:particle"}},
    collision_box: {"width":0.2,"height":0.2},
    projectile: {
      onHit: {
        particle_on_hit: {"particle_type":"snowballpoof","num_particles":3,"on_entity_hit":true,"on_other_hit":true},
        mob_effect: {"effect":"slowness","durationeasy":200,"durationnormal":200,"durationhard":200,"amplifier":1},
        impact_damage: {"damage":4,"knockback":false,"catchFire":false,"semirandomdiffdamage":false}
      },
      power: 0,
      gravity: 0.03,
      inertia: 1.01,
      liquid_inertia: 1.01,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 2,
      uncertaintyMultiplier: 0,
      reflectOnHurt: false
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  events: {"minecraft:particle":{"queue_command":{"command":["particle dec:everlasting_winter_wake_particle ~~~"]}}}
};
