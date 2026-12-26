/** dec:mine 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:mine",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    type_family: {"family":["tnt","inanimate"]},
    collision_box: {"width":0,"height":0},
    explode: {"fuse_length":0,"fuse_lit":true,"power":3,"causes_fire":true},
    physics: {},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {}
};
