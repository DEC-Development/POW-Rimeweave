/** dec:everlasting_winter_ghast_anchor 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:everlasting_winter_ghast_anchor",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    type_family: {"family":["boss","frozen"]},
    health: {"value":100000,"max":100000},
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false,"has_collision":false},
    collision_box: {"width":0,"height":0}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:die": {
      queue_command: {
        command: [
          "loot spawn ~~1~ loot \"entities/everlasting_winter_ghast\"",
          "particle dec:frozen_shield_particle ~~1~",
          "event entity @s minecraft:despawn"
        ]
      }
    },
    "minecraft:summon_laser": {
      queue_command: {"command":["execute at @a[r=64,c=1,tag=gaming] run summon dec:group ~~~ 0 0 minecraft:select_laser"]}
    },
    "minecraft:summon_ice_thorn": {
      queue_command: {"command":["execute at @a[r=64,c=1,tag=gaming] run summon dec:group ~~~ 0 0 minecraft:select_ice_thorn"]}
    }
  }
};
