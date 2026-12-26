/** dec:everlasting_winter_dart 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:everlasting_winter_dart",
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
        mob_effect: {"effect":"slowness","durationeasy":200,"durationnormal":200,"durationhard":200,"amplifier":1},
        impact_damage: {"damage":7,"knockback":true},
        particle_on_hit: {"particle_type":"snowballpoof","num_particles":6,"on_entity_hit":true,"on_other_hit":true}
      },
      power: 2.1,
      gravity: 0.03,
      inertia: 1.1,
      offset: [0,0,1],
      uncertaintyBase: 6,
      angleoffset: 0
    },
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:explode": {
      randomize: [
        {"weight":3,"add":{"queue_command":{"command":["event entity @s minecraft:despawn"]}}},
        {
          weight: 1,
          queue_command: {"command":["function entity/snow_energy_spawn/1","event entity @s minecraft:despawn"]}
        },
        {
          weight: 1,
          queue_command: {"command":["function entity/snow_energy_spawn/2","event entity @s minecraft:despawn"]}
        },
        {
          weight: 1,
          queue_command: {"command":["function entity/snow_energy_spawn/4","event entity @s minecraft:despawn"]}
        }
      ]
    }
  }
};
