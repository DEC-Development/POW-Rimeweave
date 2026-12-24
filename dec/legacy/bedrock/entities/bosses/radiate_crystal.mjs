/** dec:radiate_crystal 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:radiate_crystal",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    health: {"value":100000,"max":100000},
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false,"has_collision":false},
    collision_box: {"width":0,"height":0},
    type_family: {"family":["boss"]},
    boss: {"should_darken_sky":false,"name":"event.dec:radiate_crystal.name","hud_range":64}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:wait": {"timer":{"looping":false,"time":5,"time_down_event":{"event":"minecraft:first"}}},
    "minecraft:first_spawn": {
      timer: {"looping":false,"time":20,"time_down_event":{"event":"minecraft:second"}},
      spawn_entity: {
        entities: [
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_spider",
            spawn_event: "minecraft:become_hostile",
            single_use: true,
            num_to_spawn: 3
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_skeleton",
            spawn_event: "minecraft:entity_spawned",
            single_use: true,
            num_to_spawn: 3
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "minecraft:zombie",
            spawn_event: "minecraft:entity_spawned",
            single_use: true,
            num_to_spawn: 5
          }
        ]
      }
    },
    "minecraft:second_spawn": {
      timer: {"looping":false,"time":20,"time_down_event":{"event":"minecraft:third"}},
      spawn_entity: {
        entities: [
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_spider",
            spawn_event: "minecraft:become_hostile",
            single_use: true,
            num_to_spawn: 3
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_skeleton",
            spawn_event: "minecraft:entity_spawned",
            single_use: true,
            num_to_spawn: 4
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "minecraft:zombie",
            spawn_event: "minecraft:entity_spawned",
            single_use: true,
            num_to_spawn: 4
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_enderman",
            spawn_event: "minecraft:become_angry",
            single_use: true,
            num_to_spawn: 1
          },
          {"min_wait_time":0,"max_wait_time":0,"spawn_entity":"dec:radiate_creeper","single_use":true,"num_to_spawn":2}
        ]
      }
    },
    "minecraft:third_spawn": {
      timer: {"looping":false,"time":20,"time_down_event":{"event":"minecraft:fourth"}},
      spawn_entity: {
        entities: [
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_spider",
            spawn_event: "minecraft:become_hostile",
            single_use: true,
            num_to_spawn: 3
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_skeleton",
            spawn_event: "minecraft:entity_spawned",
            single_use: true,
            num_to_spawn: 5
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "minecraft:zombie",
            spawn_event: "minecraft:entity_spawned",
            single_use: true,
            num_to_spawn: 4
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_enderman",
            spawn_event: "minecraft:become_angry",
            single_use: true,
            num_to_spawn: 3
          },
          {"min_wait_time":0,"max_wait_time":0,"spawn_entity":"dec:radiate_creeper","single_use":true,"num_to_spawn":2}
        ]
      }
    },
    "minecraft:fourth_spawn": {
      timer: {"looping":false,"time":20,"time_down_event":{"event":"minecraft:fifth"}},
      spawn_entity: {
        entities: [
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_spider",
            spawn_event: "minecraft:become_hostile",
            single_use: true,
            num_to_spawn: 3
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_skeleton",
            spawn_event: "minecraft:entity_spawned",
            single_use: true,
            num_to_spawn: 5
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "minecraft:zombie",
            spawn_event: "minecraft:entity_spawned",
            single_use: true,
            num_to_spawn: 2
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_enderman",
            spawn_event: "minecraft:become_angry",
            single_use: true,
            num_to_spawn: 2
          },
          {"min_wait_time":0,"max_wait_time":0,"spawn_entity":"dec:radiate_creeper","single_use":true,"num_to_spawn":2}
        ]
      }
    },
    "minecraft:fifth_spawn": {
      timer: {"looping":false,"time":20,"time_down_event":{"event":"minecraft:kill"}},
      spawn_entity: {
        entities: [
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_spider",
            spawn_event: "minecraft:become_hostile",
            single_use: true,
            num_to_spawn: 3
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_skeleton",
            spawn_event: "minecraft:entity_spawned",
            single_use: true,
            num_to_spawn: 6
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "minecraft:zombie",
            spawn_event: "minecraft:entity_spawned",
            single_use: true,
            num_to_spawn: 3
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:radiate_enderman",
            spawn_event: "minecraft:become_angry",
            single_use: true,
            num_to_spawn: 4
          },
          {"min_wait_time":0,"max_wait_time":0,"spawn_entity":"dec:radiate_creeper","single_use":true,"num_to_spawn":1},
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:werewolf",
            spawn_event: "minecraft:entity_spawned",
            single_use: true,
            num_to_spawn: 3
          },
          {
            min_wait_time: 0,
            max_wait_time: 0,
            spawn_entity: "dec:dark_werewolf",
            spawn_event: "minecraft:entity_spawned",
            single_use: true,
            num_to_spawn: 1
          }
        ]
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:wait"]}},
    "minecraft:first": {"add":{"component_groups":["minecraft:first_spawn"]},"remove":{"component_groups":["minecraft:wait"]}},
    "minecraft:second": {
      add: {"component_groups":["minecraft:second_spawn"]},
      remove: {"component_groups":["minecraft:first_spawn"]},
      queue_command: {"command":["damage @s 20000 magic"]}
    },
    "minecraft:third": {
      add: {"component_groups":["minecraft:third_spawn"]},
      remove: {"component_groups":["minecraft:second_spawn"]},
      queue_command: {"command":["damage @s 20000 magic"]}
    },
    "minecraft:fourth": {
      add: {"component_groups":["minecraft:fourth_spawn"]},
      remove: {"component_groups":["minecraft:third_spawn"]},
      queue_command: {"command":["damage @s 20000 magic"]}
    },
    "minecraft:fifth": {
      add: {"component_groups":["minecraft:fifth_spawn"]},
      remove: {"component_groups":["minecraft:fourth_spawn"]},
      queue_command: {"command":["damage @s 20000 magic"]}
    },
    "minecraft:kill": {
      remove: {"component_groups":["minecraft:fifth_spawn"]},
      queue_command: {
        command: ["tellraw @a { \"rawtext\" : [ { \"translate\" : \"text.dec:radiate_crystal_defeated.name\" } ] }","kill @s"]
      }
    }
  }
};
