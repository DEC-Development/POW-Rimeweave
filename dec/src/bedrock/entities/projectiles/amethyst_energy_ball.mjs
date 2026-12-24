/** dec:amethyst_energy_ball 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:amethyst_energy_ball",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.8,"height":0.8},
    explode: {"fuseLength":3,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {
        definition_event: {"event_trigger":{"event":"hit"}},
        impact_damage: {"damage":7,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}
      },
      hit_sound: "bullet.hit",
      power: 1.2,
      gravity: 0,
      inertia: 1,
      liquid_inertia: 1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 2,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    type_family: {"family":["remove_on_hit"]},
    physics: {}
  },
  events: {"hit":{"queue_command":{"command":["particle dec:amethyst_energy_ball_hit_particle ~~~"]}}}
};
