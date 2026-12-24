/** dec:gas_bomb 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:gas_bomb",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:snowball"},
  base: {
    collision_box: {"width":0.25,"height":0.25},
    projectile: {
      onHit: {
        definition_event: {"affect_projectile":true,"event_trigger":{"event":"minecraft:explode","target":"self"}},
        impact_damage: {"damage":6,"knockback":true}
      },
      power: 1.1,
      gravity: 0.05,
      inertia: 1.1,
      offset: [0,0,0],
      uncertaintyBase: 5,
      angleoffset: 0
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:explode": {
      queue_command: {
        command: [
          "playsound random.explode @a ~~~",
          "particle dec:gas_bomb_particle ~~0.5~",
          "effect @e[r=4,type=!item,type=!painting] poison 10 0",
          "effect @e[r=4,type=!item,type=!painting] nausea 10 0",
          "camerashake add @a[r=6,tag=gaming] 0.1 15 rotational",
          "camerashake add @a[r=4,tag=gaming] 1 1 rotational"
        ]
      }
    }
  }
};
