/** dec:levitation_cloud 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:levitation_cloud",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.31,"height":0.31},
    explode: {"fuseLength":3,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      on_hit: {
        impact_damage: {"damage":4,"knockback":true,"catch_fire":false,"semi_random_diff_damage":false},
        mob_effect: {"effect":"levitation","durationeasy":100,"durationnormal":100,"durationhard":100,"amplifier":1}
      },
      hit_sound: "bullet.hit",
      power: 0.75,
      gravity: 0,
      inertia: 1,
      liquid_inertia: 1,
      anchor: 2,
      offset: [0,0,0],
      semi_random_diff_damage: true,
      uncertainty_base: 15,
      reflect_on_hurt: true
    },
    physics: {},
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  }
};
