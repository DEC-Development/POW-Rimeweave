/** dec:bullet_by_short_flintlock 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:bullet_by_short_flintlock",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    runtime_identifier: "minecraft:egg",
    scripts: {"animate":["spawn"]},
    animations: {"spawn":"animation.playsound_random_explode"}
  },
  base: {
    collision_box: {"width":0.2,"height":0.2},
    projectile: {
      onHit: {"impact_damage":{"damage":9,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}},
      power: 2.4,
      gravity: 0.018,
      inertia: 1.08,
      liquid_inertia: 0.95,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 3.3,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
