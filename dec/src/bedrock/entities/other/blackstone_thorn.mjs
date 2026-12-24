/** dec:blackstone_thorn 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:blackstone_thorn",
  version: "1.8.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    explode: {"fuseLength":5,"fuseLit":true,"power":0,"causesFire":false},
    scale: {"value":1},
    timer: {"looping":true,"randomInterval":true,"time":[2,2],"time_down_event":{"event":"dec:attack"}},
    type_family: {"family":["blackstone_thorn","ash","inanimate"]},
    collision_box: {"width":1,"height":2},
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"ash"}},"deals_damage":false}
      ]
    },
    health: {"value":27,"max":27},
    movement: {"value":0},
    knockback_resistance: {"value":100},
    pushable: {"is_pushable":false,"is_pushable_by_piston":false},
    physics: {}
  },
  groups: {},
  events: {
    "dec:attack": {
      queue_command: {"command":["damage @e[type=!item,family=!ash,x=~-0.5,y=~-0.5,z=~-0.5,dx=1,dy=3,dz=1] 15 thorns"]}
    }
  }
};
