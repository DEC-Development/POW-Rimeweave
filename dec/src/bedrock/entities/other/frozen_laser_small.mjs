/** dec:frozen_laser_small 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:frozen_laser_small",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    timer: {"looping":false,"time":0.2,"time_down_event":{"event":"minecraft:despawn"}},
    health: {"value":100000,"max":100000},
    damage_sensor: {
      triggers: [
        {
          on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"empty_family"}},
          deals_damage: false
        }
      ]
    },
    variant: {"value":0},
    collision_box: {"width":0,"height":0},
    type_family: {"family":["frozen"]}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:entity_spawned": {
      sequence: [
        {"queue_command":{"command":["particle dec:frozen_laser_small_particle ~~~"]}},
        {
          randomize: [
            {
              queue_command: {
                command: [
                  "summon dec:blizzard_by_laser ~0.1~14~",
                  "summon dec:blizzard_by_laser ~~10~0.1",
                  "summon dec:blizzard_by_laser ~~6~"
                ]
              },
              weight: 2
            },
            {
              queue_command: {
                command: [
                  "summon dec:blizzard_by_laser ~0.1~14~",
                  "summon dec:blizzard_by_laser ~-0.1~12~",
                  "summon dec:blizzard_by_laser ~-0.1~8~"
                ]
              },
              weight: 2
            },
            {
              queue_command: {"command":["summon dec:blizzard_by_laser ~0.1~14~","summon dec:blizzard_by_laser ~~10~0.1"]},
              weight: 3
            },
            {
              queue_command: {"command":["summon dec:blizzard_by_laser ~0.1~16~","summon dec:blizzard_by_laser ~~12~0.1"]},
              weight: 2
            }
          ]
        }
      ]
    }
  }
};
