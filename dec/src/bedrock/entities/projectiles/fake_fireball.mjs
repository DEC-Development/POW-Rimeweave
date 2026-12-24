/** dec:fake_fireball 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:fake_fireball",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.31,"height":0.31},
    projectile: {
      on_hit: {"definition_event":{"affect_projectile":true,"event_trigger":{"event":"minecraft:explode","target":"self"}}},
      power: 1.6,
      gravity: 0,
      inertia: 1,
      liquid_inertia: 1,
      uncertainty_base: 0,
      uncertainty_multiplier: 0,
      anchor: 1,
      offset: [0,0,0],
      reflect_on_hurt: true,
      catch_fire: true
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
        causes_fire: true,
        fire_affected_by_griefing: true,
        destroy_affected_by_griefing: true
      }
    }
  },
  events: {"minecraft:explode":{"add":{"component_groups":["minecraft:exploding"]}}}
};
