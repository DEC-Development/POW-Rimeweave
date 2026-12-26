/** dec:levitation_dirt_wall 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:levitation_dirt_wall",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.31,"height":0.31},
    explode: {"fuseLength":10,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      on_hit: {"impact_damage":{"damage":4,"knockback":true,"catch_fire":false,"semi_random_diff_damage":false}},
      hit_sound: "bullet.hit",
      power: 0.07,
      gravity: 0,
      inertia: 1,
      liquid_inertia: 1,
      anchor: 2,
      offset: [0,0,0],
      semi_random_diff_damage: true,
      uncertainty_base: 1,
      reflect_on_hurt: true
    },
    physics: {},
    type_family: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  }
};
