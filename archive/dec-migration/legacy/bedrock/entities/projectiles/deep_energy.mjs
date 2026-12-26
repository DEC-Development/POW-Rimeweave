/** dec:deep_energy 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:deep_energy",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.8,"height":0.8},
    explode: {"fuseLength":3,"fuseLit":true,"power":0,"causesFire":false,"destroy_affected_by_griefing":false},
    projectile: {
      on_hit: {
        definition_event: {"event_trigger":{"event":"hit"}},
        impact_damage: {"damage":10,"knockback":false,"catchFire":false,"semirandomdiffdamage":false},
        spawn_aoe_cloud: {
          radius: 4,
          radius_on_use: 0,
          potion: 18,
          particle: "dragonbreath",
          color: [130,31,31],
          duration: 2,
          affect_owner: false,
          reapplication_delay: 10
        }
      },
      power: 1.9,
      gravity: 0,
      inertia: 1.1,
      anchor: 2,
      offset: [0,0,0],
      semi_random_diff_damage: true,
      uncertainty_base: 10,
      reflect_on_hurt: true,
      hit_sound: "explode"
    },
    physics: {},
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  events: {"hit":{"queue_command":{"command":["particle dec:deep_energy_hit_particle ~~~"]}}}
};
