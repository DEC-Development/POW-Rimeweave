/** dec:spots 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:spots",
  version: "1.12.0",
  egg: false,
  summon: false,
  experimental: false,
  settings: {
    runtime_identifier: "minecraft:small_fireball",
    scripts: {"animate":["ticking"]},
    animations: {"ticking":"controller.animation.particle_fire_wake"}
  },
  base: {
    collision_box: {"width":0.31,"height":0.31},
    explode: {"fuseLength":3,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {
        impact_damage: {"damage":8,"knockback":false,"catchFire":true,"semirandomdiffdamage":false},
        catch_fire: {"fireAffectedByGriefing":true}
      },
      power: 1.8,
      liquid_inertia: 0.5,
      gravity: 0,
      inertia: 1.05,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 13,
      reflectOnHurt: true
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
