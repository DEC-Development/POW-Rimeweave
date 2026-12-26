/** dec:dragon_fireball_by_player 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:dragon_fireball_by_player",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.31,"height":0.31},
    explode: {"fuseLength":3,"fuseLit":true,"power":0,"causesFire":false,"destroy_affected_by_griefing":false},
    projectile: {
      on_hit: {
        spawn_aoe_cloud: {
          radius: 4,
          radius_on_use: 0,
          potion: 23,
          particle: "dragonbreath",
          duration: 10,
          color: [220,0,239],
          affect_owner: false,
          reapplication_delay: 20
        }
      },
      power: 1.3,
      gravity: 0,
      inertia: 1,
      anchor: 2,
      offset: [0,0,0],
      semi_random_diff_damage: true,
      uncertainty_base: 10,
      reflect_on_hurt: true,
      hit_sound: "explode"
    },
    type_family: {"family":["remove_on_hit"]},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  }
};
