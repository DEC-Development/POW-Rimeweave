/** dec:sticky_ash 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:sticky_ash",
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
        mob_effect: {"effect":"wither","durationeasy":200,"durationnormal":200,"durationhard":200,"amplifier":1},
        impact_damage: {"damage":6,"catchFire":true,"knockback":true}
      },
      hit_sound: "lava.pop",
      power: 1.5,
      gravity: 0.03,
      inertia: 1.1,
      offset: [0,0,0],
      uncertaintyBase: 3,
      angleoffset: 0
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:explode": {
      queue_command: {
        command: [
          "fill ~-2~-2~-2~2~2~2 dec:ash replace lava [\"liquid_depth\"=0]",
          "particle dec:sticky_ash_particle ~~~",
          "event entity @s minecraft:despawn"
        ],
        target: "self"
      }
    },
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}}
  }
};
