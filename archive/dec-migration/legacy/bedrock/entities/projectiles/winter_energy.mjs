/** dec:winter_energy 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:winter_energy",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.8,"height":0.8},
    projectile: {
      onHit: {
        definition_event: {"affect_projectile":true,"event_trigger":{"event":"minecraft:explode","target":"self"}},
        impact_damage: {"damage":12,"knockback":false,"catchFire":false,"semirandomdiffdamage":false},
        particle_on_hit: {"particle_type":"snowballpoof","num_particles":6,"on_entity_hit":true,"on_other_hit":true}
      },
      hit_sound: "bullet.hit",
      power: 1.6,
      gravity: 0.03,
      inertia: 1.01,
      liquid_inertia: 1,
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
        {
          weight: 2,
          queue_command: {
            command: [
              "function entity/snow_energy_spawn/1",
              "particle dec:winter_energy_hit_particle ~~~",
              "event entity @s minecraft:despawn"
            ]
          }
        },
        {
          weight: 2,
          queue_command: {
            command: [
              "function entity/snow_energy_spawn/2",
              "particle dec:winter_energy_hit_particle ~~~",
              "event entity @s minecraft:despawn"
            ]
          }
        },
        {
          weight: 1,
          queue_command: {
            command: [
              "function entity/snow_energy_spawn/3",
              "particle dec:winter_energy_hit_particle ~~~",
              "event entity @s minecraft:despawn"
            ]
          }
        },
        {
          weight: 2,
          queue_command: {
            command: [
              "function entity/snow_energy_spawn/4",
              "particle dec:winter_energy_hit_particle ~~~",
              "event entity @s minecraft:despawn"
            ]
          }
        },
        {
          weight: 1,
          queue_command: {
            command: [
              "function entity/snow_energy_spawn/5",
              "particle dec:winter_energy_hit_particle ~~~",
              "event entity @s minecraft:despawn"
            ]
          }
        },
        {
          weight: 1,
          queue_command: {
            command: [
              "function entity/snow_energy_spawn/6",
              "particle dec:winter_energy_hit_particle ~~~",
              "event entity @s minecraft:despawn"
            ]
          }
        }
      ]
    }
  }
};
