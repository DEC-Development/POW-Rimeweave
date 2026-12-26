/** dec:nightmare_spore 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:nightmare_spore",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    explode: {"fuseLength":8,"fuseLit":true,"power":0,"causesFire":false},
    collision_box: {"width":0.4,"height":0.4},
    projectile: {
      onHit: {
        definition_event: {"affect_projectile":true,"event_trigger":{"event":"minecraft:explode","target":"self"}},
        impact_damage: {"damage":13,"knockback":true,"catchFire":true,"semirandomdiffdamage":false}
      },
      hit_sound: "bullet.hit",
      power: 4,
      gravity: 0,
      inertia: 0.15,
      liquid_inertia: 0.1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 70,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true,
      shoot_target: false
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:explode": {
      queue_command: {
        command: [
          "fill ~-0.3~-0.3~-0.3~0.3~0.3~0.3 dec:nightmare_block [] replace air []",
          "particle dec:nightmare_block_spawn_particle ~~~",
          "event entity @s minecraft:despawn"
        ]
      }
    },
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}}
  }
};
