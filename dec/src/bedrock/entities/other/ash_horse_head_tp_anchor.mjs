/** dec:ash_horse_head_tp_anchor 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ash_horse_head_tp_anchor",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"scripts":{"animate":["particle"]},"animations":{"particle":"animation.ash_horse_head_tp_anchor.particle"}},
  base: {
    type_family: {"family":["boss","ash"]},
    timer: {"looping":false,"randomInterval":true,"time":[3,3],"time_down_event":{"event":"minecraft:tp"}},
    health: {"value":100000,"max":100000},
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false,"has_collision":false},
    collision_box: {"width":0,"height":0}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:tp": {
      queue_command: {
        command: [
          "tp @e[type=dec:ash_horse_head,r=64,c=1] @s",
          "execute if entity @e[type=dec:ash_horse_head,r=64] run damage @e[type=!item,r=7,family=!ash] 7 magic entity @e[c=1,r=64,type=dec:ash_horse_head]",
          "execute if entity @e[type=dec:ash_horse_head,r=64] run effect @e[type=!item,r=7,family=!ash] wither 6 0",
          "execute if entity @e[type=dec:ash_horse_head,r=64] run particle dec:ash_horse_head_tp_success_particle ~~~",
          "event entity @s minecraft:despawn"
        ],
        target: "self"
      }
    },
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}}
  }
};
