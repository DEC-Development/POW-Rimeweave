/** dec:snow_energy_fuse 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:snow_energy_fuse",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    timer: {"looping":true,"time":0.05,"time_down_event":{"event":"minecraft:spawn_snow_energy"}},
    collision_box: {"width":0,"height":0},
    pushable: {"is_pushable":false,"is_pushable_by_piston":false}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:spawn_snow_energy": {
      randomize: [
        {"queue_command":{"command":["summon dec:snow_energy ~~3~","event entity @s minecraft:despawn"]},"weight":4},
        {"queue_command":{"command":["summon dec:snow_energy ~~4~","event entity @s minecraft:despawn"]},"weight":5},
        {"queue_command":{"command":["summon dec:snow_energy ~~5~","event entity @s minecraft:despawn"]},"weight":4},
        {"queue_command":{"command":["summon dec:snow_energy ~~6~","event entity @s minecraft:despawn"]},"weight":4},
        {"queue_command":{"command":["summon dec:snow_energy ~~7~","event entity @s minecraft:despawn"]},"weight":2}
      ]
    }
  }
};
