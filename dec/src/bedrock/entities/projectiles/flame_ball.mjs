/** dec:flame_ball 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:flame_ball",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.31,"height":0.31},
    projectile: {
      onHit: {
        impact_damage: {"damage":3,"knockback":false,"catchFire":true,"semirandomdiffdamage":false},
        particle_on_hit: {"particle_type":"lava","num_particles":6,"on_entity_hit":true,"on_other_hit":true}
      },
      power: 1.3,
      gravity: 0.035,
      inertia: 1.01,
      liquid_inertia: 1,
      anchor: 1,
      offset: [0,0.2,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 3,
      uncertaintyMultiplier: 0,
      reflectOnHurt: false,
      shoot_target: false
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {}
};
