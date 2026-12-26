/** dec:ice_hook_rope 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ice_hook_rope",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:snowball"},
  base: {
    timer: {"looping":true,"time":0.04,"time_down_event":{"event":"minecraft:place"}},
    collision_box: {"width":0.25,"height":0.25},
    projectile: {
      onHit: {
        mob_effect: {"effect":"slowness","durationeasy":200,"durationnormal":200,"durationhard":200,"amplifier":1},
        impact_damage: {"damage":8,"knockback":true}
      },
      power: 1.8,
      gravity: 0.035,
      inertia: 1,
      offset: [0,0,0],
      uncertaintyBase: 1,
      angleoffset: 0
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  events: {"minecraft:place":{"queue_command":{"command":["fill ~-1 ~-2 ~-1 ~1 ~-2 ~1 dec:ice_rope_block keep"]}}}
};
