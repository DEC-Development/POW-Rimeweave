/** dec:deep_cloud 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:deep_cloud",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.6,"height":0.6},
    explode: {"fuseLength":5,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {
        mob_effect: {"effect":"blindness","durationeasy":50,"durationnormal":50,"durationhard":50,"amplifier":1},
        impact_damage: {"damage":46,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}
      },
      power: 0.22,
      gravity: 0,
      inertia: 1,
      liquid_inertia: 1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 1,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    type_family: {"family":["remove_on_hit_ground"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
