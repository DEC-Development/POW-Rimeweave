/** dec:bullet_by_flintlock 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:bullet_by_flintlock",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    runtime_identifier: "minecraft:snowball",
    scripts: {"animate":["spawn"]},
    animations: {"spawn":"animation.playsound_random_explode"}
  },
  base: {
    collision_box: {"width":0.2,"height":0.2},
    projectile: {
      onHit: {
        impact_damage: {"damage":13,"knockback":true,"catchFire":false,"semirandomdiffdamage":false},
        stick_in_ground: true
      },
      power: 2.5,
      should_bounce: false,
      multiple_targets: false,
      gravity: 0.02,
      inertia: 1.1,
      liquid_inertia: 0.95,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 3,
      uncertaintyMultiplier: 0
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {}
};
