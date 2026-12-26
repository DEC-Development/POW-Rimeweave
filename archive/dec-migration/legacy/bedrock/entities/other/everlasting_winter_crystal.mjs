/** dec:everlasting_winter_crystal 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:everlasting_winter_crystal",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    scripts: {"animate":["thorn_surround"]},
    animations: {"thorn_surround":"animation.everlasting_winter_crystal.thorn_surround"}
  },
  base: {
    explode: {"fuseLength":180,"fuseLit":true,"power":0,"causesFire":false},
    timer: {"looping":true,"time":10,"time_down_event":{"event":"minecraft:laser_attack_exe"}},
    damage_sensor: {
      triggers: [
        {
          on_damage: {"filters":{"all_of":[{"test":"has_damage","value":"fatal"}]},"event":"minecraft:waiting_for_despawn"},
          deals_damage: "no"
        }
      ]
    },
    type_family: {"family":["everlasting_winter_crystal","frozen"]},
    health: {"value":100,"max":100},
    knockback_resistance: {"value":1},
    physics: {"has_gravity":true,"has_collision":true},
    collision_box: {"width":1,"height":2}
  },
  groups: {
    "minecraft:waiting_for_despawn": {"timer":{"looping":false,"time":0.06,"time_down_event":{"event":"minecraft:despawn"}}},
    "minecraft:despawn": {"instant_despawn":{}}
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:waiting_for_despawn": {
      queue_command: {"command":["particle dec:everlasting_winter_explode_particle ~~1~"]},
      add: {"component_groups":["minecraft:waiting_for_despawn"]}
    },
    "minecraft:laser_attack_exe": {
      randomize: [
        {"weight":1,"queue_command":{"command":["function entity/frozen_laser_spawn/1"]}},
        {"weight":1,"queue_command":{"command":["function entity/frozen_laser_spawn/2"]}},
        {"weight":1,"queue_command":{"command":["function entity/frozen_laser_spawn/3"]}},
        {"weight":1,"queue_command":{"command":["function entity/frozen_laser_spawn/4"]}},
        {"weight":1,"queue_command":{"command":["function entity/frozen_laser_spawn/5"]}},
        {"weight":1,"queue_command":{"command":["function entity/frozen_laser_spawn/6"]}},
        {"weight":1,"queue_command":{"command":["function entity/frozen_laser_spawn/7"]}},
        {"weight":1,"queue_command":{"command":["function entity/frozen_laser_spawn/8"]}}
      ]
    }
  }
};
