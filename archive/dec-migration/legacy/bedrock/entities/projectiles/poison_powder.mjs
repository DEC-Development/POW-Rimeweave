/** dec:poison_powder 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:poison_powder",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.1,"height":0.1},
    projectile: {
      onHit: {
        mob_effect: {"effect":"poison","durationeasy":100,"durationnormal":100,"durationhard":100,"amplifier":0},
        impact_damage: {"damage":3,"knockback":true}
      },
      power: 0.9,
      gravity: 0.1,
      inertia: 1.01,
      offset: [0,0,0],
      uncertaintyBase: 20,
      uncertaintyMultiplier: 0,
      angleoffset: 0
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
