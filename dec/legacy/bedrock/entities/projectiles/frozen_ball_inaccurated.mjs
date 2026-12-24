/** dec:frozen_ball_inaccurated 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:frozen_ball_inaccurated",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    timer: {"looping":true,"time":0.3,"time_down_event":{"event":"minecraft:particle"}},
    collision_box: {"width":0.31,"height":0.31},
    explode: {"fuseLength":3,"fuseLit":true,"power":0,"causesFire":false,"destroy_affected_by_griefing":false},
    projectile: {
      onHit: {
        impact_damage: {"damage":5,"knockback":false,"catchFire":false,"semirandomdiffdamage":false},
        particle_on_hit: {"particle_type":"snowballpoof","num_particles":6,"on_entity_hit":true,"on_other_hit":true}
      },
      power: 1.8,
      gravity: 0,
      inertia: 1,
      liquid_inertia: 1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 40,
      uncertaintyMultiplier: 0,
      reflectOnHurt: false,
      shoot_target: false
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {"minecraft:particle":{"queue_command":{"command":["particle dec:everlasting_winter_wake_particle ~~~"]}}}
};
