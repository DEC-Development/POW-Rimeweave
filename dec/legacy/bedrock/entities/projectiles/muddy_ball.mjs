/** dec:muddy_ball 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:muddy_ball",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:snowball"},
  base: {
    collision_box: {"width":0.25,"height":0.25},
    projectile: {
      onHit: {
        impact_damage: {"damage":2,"knockback":true},
        mob_effect: {"effect":"blindness","durationeasy":150,"durationnormal":150,"durationhard":150,"amplifier":0}
      },
      hit_sound: "block.mud.break",
      hit_ground_sound: "block.mud.break",
      power: 1.6,
      gravity: 0.04,
      angleoffset: 0
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  }
};
