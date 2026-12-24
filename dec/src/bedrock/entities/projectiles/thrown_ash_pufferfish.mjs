/** dec:thrown_ash_pufferfish 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:thrown_ash_pufferfish",
  version: "1.8.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.1,"height":0.1},
    projectile: {
      onHit: {
        impact_damage: {"damage":4,"knockback":true,"semirandomdiffdamage":false,"destroyonhit":false},
        definition_event: {"affectProjectile":true,"eventTrigger":{"event":"minecraft:explode","target":"self"}}
      },
      power: 0.9,
      gravity: 0.04,
      anchor: 1,
      inertia: 0.99,
      liquid_inertia: 0.99,
      uncertainty_base: 1,
      catchFire: false
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:exploding": {
      explode: {
        fuseLength: 0,
        fuseLit: true,
        power: 2,
        causesFire: true,
        destroy_affected_by_griefing: true,
        fire_affected_by_griefing: true
      }
    }
  },
  events: {"minecraft:explode":{"add":{"component_groups":["minecraft:exploding"]}}}
};
