/** dec:event_zombie_wave 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:event_zombie_wave",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    timer: {"looping":true,"time":2,"time_down_event":{"event":"minecraft:summon"}},
    health: {"value":100000,"max":100000},
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false,"has_collision":false},
    collision_box: {"width":0,"height":0}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:entity_spawned": {"queue_command":{"command":["spreadplayers ~~ 16 32 @s"],"target":"self"}},
    "minecraft:summon": {
      sequence: [
        {"add":{"component_groups":["minecraft:despawn"]}},
        {
          randomize: [
            {"weight":60,"queue_command":{"command":["summon dec:blood_zombie ~~~"],"target":"self"}},
            {"weight":30,"queue_command":{"command":["summon zombie ~~~ 0 0 minecraft:entity_spawned"],"target":"self"}},
            {"weight":1,"queue_command":{"command":["summon dec:zombie_summoner ~~~"],"target":"self"}},
            {
              weight: 3,
              queue_command: {"command":["summon dec:zombie_warrior ~~~ 0 0 minecraft:entity_spawned"],"target":"self"}
            },
            {
              weight: 1,
              queue_command: {"command":["summon dec:shadow_zombie ~~~ 0 0 minecraft:from_night_event"],"target":"self"}
            },
            {
              weight: 2,
              queue_command: {"command":["summon dec:soul_zombie ~~~ 0 0 minecraft:from_night_event"],"target":"self"}
            },
            {
              weight: 3,
              queue_command: {"command":["summon dec:mushroom_zombie ~~~ 0 0 minecraft:entity_spawned"],"target":"self"}
            },
            {
              weight: 2,
              queue_command: {"command":["summon dec:ice_zombie ~~~ 0 0 minecraft:from_night_event"],"target":"self"}
            },
            {"weight":2,"queue_command":{"command":["summon dec:watcher ~~~ 0 0 minecraft:from_night_event"],"target":"self"}},
            {
              weight: 3,
              queue_command: {"command":["summon dec:swamp_drowned ~~~ 0 0 minecraft:entity_spawned"],"target":"self"}
            },
            {"weight":1,"queue_command":{"command":["summon drowned ~~~ 0 0 minecraft:entity_spawned"],"target":"self"}},
            {"weight":3,"queue_command":{"command":["summon dec:mummy ~~~ 0 0 minecraft:from_night_event"],"target":"self"}},
            {"weight":1,"queue_command":{"command":["summon husk ~~~  0 0 minecraft:entity_spawned"],"target":"self"}}
          ]
        }
      ]
    }
  }
};
