/** dec:nightmare_ray 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:nightmare_ray",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    explode: {"fuseLength":3,"fuseLit":true,"power":0,"causesFire":false},
    collision_box: {"width":0.31,"height":0.31},
    projectile: {
      onHit: {
        definition_event: {"affect_projectile":true,"event_trigger":{"event":"minecraft:explode","target":"self"}},
        impact_damage: {"damage":15,"knockback":true,"catchFire":true,"semirandomdiffdamage":false}
      },
      hit_sound: "bullet.hit",
      power: 0.7,
      gravity: 0,
      inertia: 1,
      liquid_inertia: 1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 1.3,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true,
      shoot_target: false
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {
    "minecraft:explode": {
      queue_command: {
        command: [
          "fill ~-0.7~-0.7~-0.7~0.7~0.7~0.7 dec:nightmare_block [] replace air []",
          "particle dec:nightmare_block_spawn_particle ~~~",
          "kill @s"
        ]
      }
    }
  }
};
