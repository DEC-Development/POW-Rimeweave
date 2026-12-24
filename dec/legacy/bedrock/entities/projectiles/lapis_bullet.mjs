/** dec:lapis_bullet 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:lapis_bullet",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    type_family: {"family":["lapis_bomb"]},
    collision_box: {"width":0.31,"height":0.31},
    explode: {"fuseLength":3,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {
        impact_damage: {"damage":5,"knockback":true,"catchFire":false,"semirandomdiffdamage":false},
        definition_event: {"affect_projectile":true,"event_trigger":{"event":"minecraft:explode","target":"self"}}
      },
      power: 0.3,
      gravity: 0,
      inertia: 1.1,
      liquid_inertia: 1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 1.3,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {
    "minecraft:explode": {
      queue_command: {"command":["damage @e[type=!item,r=2] 4 magic","particle dec:lapis_bullet_boom_particle ~~~","kill @s"]}
    }
  }
};
