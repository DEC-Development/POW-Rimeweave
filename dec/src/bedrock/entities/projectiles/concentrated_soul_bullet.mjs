/** dec:concentrated_soul_bullet 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:concentrated_soul_bullet",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:egg"},
  base: {
    collision_box: {"width":0.8,"height":0.8},
    explode: {"fuseLength":7,"fuseLit":true,"power":0,"causesFire":false},
    projectile: {
      onHit: {
        mob_effect: {"effect":"blindness","durationeasy":40,"durationnormal":40,"durationhard":40,"amplifier":1},
        impact_damage: {"damage":8,"knockback":true,"catchFire":false,"semirandomdiffdamage":false}
      },
      power: 0.9,
      gravity: 0,
      inertia: 1,
      liquid_inertia: 1,
      anchor: 1,
      offset: [0,0,0],
      semirandomdiffdamage: true,
      uncertaintyBase: 1.3,
      uncertaintyMultiplier: 0,
      reflectOnHurt: true
    },
    type_family: {"family":["remove_on_hit"]},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:off": {"timer":{"looping":false,"time":0.125,"time_down_event":{"event":"minecraft:turn_on"}}},
    "minecraft:on": {
      timer: {"looping":false,"time":0.124,"time_down_event":{"event":"minecraft:turn_off"}},
      spawn_entity: {"min_wait_time":0.9,"max_wait_time":0.9,"num_to_spawn":1,"single_use":true,"spawn_entity":"dec:soul_wake_bullet"}
    }
  },
  events: {
    hit: {"queue_command":{"command":["particle dec:concentrated_soul_bullet_hit_particle ~~~"]}},
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:off"]}},
    "minecraft:turn_on": {"add":{"component_groups":["minecraft:on"]},"remove":{"component_groups":["minecraft:off"]}},
    "minecraft:turn_off": {"remove":{"component_groups":["minecraft:on"]},"add":{"component_groups":["minecraft:off"]}}
  }
};
