/** dec:void_whispering_dagger 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:void_whispering_dagger",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.2,"height":0.2},
    projectile: {
      onHit: {
        definition_event: {"affect_projectile":true,"event_trigger":{"event":"minecraft:explode","target":"self"}},
        impact_damage: {"damage":10,"knockback":false,"catchFire":true,"semirandomdiffdamage":false}
      },
      power: 1.5,
      gravity: 0.035,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 8,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true,
      shoot_target: false
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:exploding": {
      explode: {
        breaks_blocks: false,
        fuse_length: 0,
        fuse_lit: true,
        power: 1,
        causes_fire: false,
        destroy_affected_by_griefing: true,
        fire_affected_by_griefing: true
      }
    }
  },
  events: {"minecraft:explode":{"add":{"component_groups":["minecraft:exploding"]}}}
};
