/** minecraft:snowball 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "minecraft:snowball",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    collision_box: {"width":0.25,"height":0.25},
    projectile: {
      onHit: {
        impact_damage: {"damage":2,"knockback":true},
        particle_on_hit: {"particle_type":"snowballpoof","num_particles":6,"on_entity_hit":true,"on_other_hit":true}
      },
      power: 1.5,
      offset: [0,0,0],
      gravity: 0.03,
      angleoffset: 0
    },
    type_family: {"family":["remove_on_hit"]},
    physics: {}
  }
};
