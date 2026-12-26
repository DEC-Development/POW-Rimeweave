/** dec:illusioner_blindness 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:illusioner_blindness",
  version: "1.8.0",
  egg: false,
  summon: false,
  experimental: false,
  settings: {"scripts":{"animate":["walk"]},"animations":{"walk":"controller.animation.illusioner_blindness"}},
  base: {
    collision_box: {"width":0.6,"height":1.9},
    damage_sensor: [{"deals_damage":false}],
    scale: {"value":1},
    despawn: {},
    health: {"value":1,"max":1},
    physics: {}
  },
  events: {}
};
