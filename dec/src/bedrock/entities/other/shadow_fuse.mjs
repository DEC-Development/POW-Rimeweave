/** dec:shadow_fuse 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:shadow_fuse",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"scripts":{"animate":["shadow_fuse"]},"animations":{"shadow_fuse":"animation.shadow_fuse"}},
  base: {
    health: {"value":100000,"max":100000},
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false,"has_collision":false},
    collision_box: {"width":0,"height":0}
  },
  groups: {"minecraft:spawn_dragon":{"timer":{"looping":true,"time":2,"time_down_event":{"event":"minecraft:set_dragon"}}}},
  events: {
    "minecraft:spawn_dragon": {"add":{"component_groups":["minecraft:spawn_dragon"]}},
    "minecraft:set_dragon": {"queue_command":{"command":["scoreboard players set @s random -1"]}}
  }
};
