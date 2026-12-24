/** dec:concentrated_ice 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:concentrated_ice",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    explode: {"fuseLength":10,"fuseLit":true,"power":0,"causesFire":false},
    collision_box: {"width":0.31,"height":0.31},
    projectile: {
      onHit: {
        definition_event: {"affect_projectile":true,"event_trigger":{"event":"minecraft:explode","target":"self"}},
        impact_damage: {"damage":6,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}
      },
      hit_sound: "bullet.hit",
      power: 0.3,
      gravity: 0,
      inertia: 1,
      liquid_inertia: 1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 4,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true,
      shoot_target: false
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {
    "minecraft:explode": {"queue_command":{"command":["fill ~-0.5~-0.5~-0.5~0.5~0.5~0.5 dec:ghost_ice [] replace air []","kill @s"]}}
  }
};
