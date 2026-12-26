/** dec:lava_dart 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:lava_dart",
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
        impact_damage: {"damage":8,"knockback":true,"catchFire":true}
      },
      power: 2.1,
      gravity: 0.03,
      inertia: 1.1,
      offset: [0,0,0],
      uncertaintyBase: 6,
      angleoffset: 0
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:explode": {
      randomize: [
        {"weight":3,"add":{"component_groups":["minecraft:despawn"]}},
        {
          weight: 3,
          queue_command: {
            command: [
              "damage @e[r=3,type=!item] 12 entity_explosion",
              "particle dec:lava_spurt_particle ~~~",
              "playsound random.explode @a ~~~"
            ]
          },
          add: {"component_groups":["minecraft:despawn"]}
        }
      ]
    }
  }
};
