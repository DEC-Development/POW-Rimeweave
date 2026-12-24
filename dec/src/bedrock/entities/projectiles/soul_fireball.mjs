/** dec:soul_fireball 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:soul_fireball",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.31,"height":0.31},
    explode: {
      fuseLength: 3,
      fuseLit: true,
      power: 2,
      causesFire: false,
      destroy_affected_by_griefing: true,
      fire_affected_by_griefing: true
    },
    projectile: {
      on_hit: {
        impact_damage: {"damage":6,"knockback":false,"catch_fire":true,"semi_random_diff_damage":false},
        catch_fire: {"fire_affected_by_griefing":true}
      },
      power: 1.3,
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
    type_family: {"family":["remove_on_hit_ground"]},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  }
};
