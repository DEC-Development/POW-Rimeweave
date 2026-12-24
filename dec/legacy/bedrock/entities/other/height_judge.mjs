/** dec:height_judge 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:height_judge",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    explode: {"fuseLength":30,"fuseLit":true,"power":0,"causesFire":false},
    health: {"value":100000,"max":100000},
    damage_sensor: {
      triggers: [
        {
          on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"empty_family"}},
          deals_damage: false
        }
      ]
    },
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false,"has_collision":false},
    collision_box: {"width":0,"height":0}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:below_and_70": {
      queue_command: {
        command: ["execute if entity @s[y=71,dy=300,x=~,z=~] run setblock ~~~ stone","event entity @s minecraft:despawn"],
        target: "self"
      }
    }
  }
};
