/** dec:ash_energy 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ash_energy",
  version: "1.16.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:snowball"},
  base: {
    explode: {"fuseLength":10,"fuseLit":true,"power":0,"causesFire":false},
    collision_box: {"width":0.31,"height":0.31},
    projectile: {
      on_hit: {
        definition_event: {"event_trigger":{"event":"hit"}},
        impact_damage: {"damage":[5,8],"knockback":true,"semi_random_diff_damage":false,"destroy_on_hit":true},
        mob_effect: {"effect":"wither","durationeasy":0,"durationnormal":100,"durationhard":100,"amplifier":1},
        particle_on_hit: {"particle_type":"lava","num_particles":10,"on_entity_hit":true,"on_other_hit":true}
      },
      anchor: 1,
      power: 0.02,
      gravity: 0,
      angle_offset: 0,
      offset: [0,-0.1,0],
      inertia: 1.2,
      liquid_inertia: 1.2,
      uncertainty_base: 24,
      uncertainty_multiplier: 1
    },
    type_family: {"family":["remove_on_hit"]},
    physics: {},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  events: {"hit":{"queue_command":{"command":["particle dec:ash_energy_hit_particle ~~~"]}}}
};
