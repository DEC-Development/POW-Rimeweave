/** dec:nuke 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:nuke",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    runtime_identifier: "minecraft:tnt",
    scripts: {"animate":["ticking"]},
    animations: {"ticking":"controller.animation.nuke"}
  },
  base: {
    type_family: {"family":["nuke","tnt","inanimate"]},
    collision_box: {"width":0.98,"height":0.98},
    explode: {
      fuse_length: 15,
      fuse_lit: true,
      power: 1,
      causes_fire: true,
      destroy_affected_by_griefing: true,
      fire_affected_by_griefing: true
    },
    physics: {},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {}
};
