/** dec:poison_spit 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:poison_spit",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.2,"height":0.2},
    projectile: {
      onHit: {
        mob_effect: {"effect":"poison","durationeasy":100,"durationnormal":100,"durationhard":100,"amplifier":0},
        impact_damage: {"damage":3,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}
      },
      power: 0.8,
      gravity: 0.06,
      inertia: 1.1,
      liquid_inertia: 1.1,
      uncertainty_base: 10,
      uncertainty_multiplier: 4,
      anchor: 1,
      offset: [0,0,0],
      reflect_on_hurt: true
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
