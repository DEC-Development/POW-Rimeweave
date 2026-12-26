/** dec:thunder_ball 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:thunder_ball",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.9,"height":0.9},
    explode: {
      fuseLength: 3,
      fuseLit: true,
      power: 1,
      causesFire: true,
      destroy_affected_by_griefing: true,
      fire_affected_by_griefing: true
    },
    projectile: {
      onHit: {
        definition_event: {"affect_projectile":true,"event_trigger":{"event":"minecraft:explode","target":"self"}},
        impact_damage: {"damage":12,"knockback":false,"catchFire":true,"semirandomdiffdamage":false}
      },
      power: 1.2,
      gravity: 0,
      inertia: 0.8,
      liquid_inertia: 0.5,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 2,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true,
      shoot_target: false
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:explode": {
      randomize: [
        {"weight":1,"queue_command":{"command":["summon lightning_bolt ~~~","event entity @s minecraft:despawn"]}},
        {"weight":3,"queue_command":{"command":["event entity @s minecraft:despawn"]}}
      ]
    }
  }
};
