/** dec:storm_fuse 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:storm_fuse",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.1,"height":0.1},
    explode: {"fuseLength":0.5,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {
        impact_damage: {"damage":12,"knockback":false,"catchFire":false,"semirandomdiffdamage":false},
        definition_event: {"affect_projectile":true,"event_trigger":{"event":"minecraft:explode","target":"self"}}
      },
      power: 3,
      gravity: 0,
      inertia: 0.9,
      liquid_inertia: 1.4,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 0,
      uncertaintyMultiplier: 0
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {
    "minecraft:explode": {
      queue_command: {
        command: [
          "damage @e[type=!item,x=~-2,y=~-1.5,z=~-2,dx=4,dy=4,dz=4] 6 magic",
          "particle dec:bubble_spurt_particle ~~~",
          "particle dec:bubble_spurt_particle ~~-0.5~",
          "kill @s"
        ]
      }
    }
  }
};
