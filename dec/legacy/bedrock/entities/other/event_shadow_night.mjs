/** dec:event_shadow_night 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:event_shadow_night",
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
            {
              weight: 1,
              queue_command: {"command":["summon dec:shadow_archer ~~~ 0 0 minecraft:from_night_event"],"target":"self"}
            },
            {
              weight: 1,
              queue_command: {"command":["summon dec:shadow_creeper ~~~ 0 0 minecraft:from_night_event"],"target":"self"}
            },
            {
              weight: 1,
              queue_command: {"command":["summon dec:shadow_skeleton ~~~ 0 0 minecraft:from_night_event"],"target":"self"}
            },
            {
              weight: 1,
              queue_command: {"command":["summon dec:shadow_zombie ~~~ 0 0 minecraft:from_night_event"],"target":"self"}
            }
          ]
        }
      ]
    }
  }
};
