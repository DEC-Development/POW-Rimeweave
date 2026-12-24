/** dec:ender_snake_ball 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ender_snake_ball",
  version: "1.12.0",
  egg: false,
  summon: false,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:snowball"},
  base: {
    collision_box: {"width":0.31,"height":0.31},
    projectile: {
      on_hit: {"definition_event":{"affect_projectile":true,"event_trigger":{"event":"minecraft:explode","target":"self"}}},
      power: 0.5,
      gravity: 0.05,
      inertia: 1,
      liquid_inertia: 1,
      uncertainty_base: 0,
      uncertainty_multiplier: 0,
      anchor: 1,
      offset: [0,-0.1,0],
      reflect_on_hurt: true,
      catch_fire: false
    },
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:exploding": {
      explode: {
        fuse_length: 0,
        fuse_lit: true,
        power: 1,
        causes_fire: false,
        fire_affected_by_griefing: false,
        destroy_affected_by_griefing: false
      }
    }
  },
  events: {"minecraft:explode":{"add":{"component_groups":["minecraft:exploding"]}}}
};
