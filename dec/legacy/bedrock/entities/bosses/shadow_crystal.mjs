/** dec:shadow_crystal 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:shadow_crystal",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"scripts":{"animate":["shadow_crystal"]},"animations":{"shadow_crystal":"animation.shadow_crystal"}},
  base: {
    type_family: {"family":["boss"]},
    health: {"value":100000,"max":100000},
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false,"has_collision":false},
    collision_box: {"width":0,"height":0},
    boss: {"should_darken_sky":false,"name":"event.dec:shadow_crystal.name","hud_range":64}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:start_judge": {"timer":{"looping":false,"time":1,"time_down_event":{"event":"minecraft:success_judge"}}}
  },
  events: {
    "minecraft:entity_spawned": {
      add: {"component_groups":["minecraft:start_judge"]},
      queue_command: {
        command: [
          "execute if block ~~-1~ dec:purpur_summoner if block ~-1~-1~ purpur_stairs [\"weirdo_direction\"=0] if block ~1~-1~ purpur_stairs [\"weirdo_direction\"=1] if block ~~-1~-1 purpur_stairs [\"weirdo_direction\"=2] if block ~~-1~1 purpur_stairs [\"weirdo_direction\"=3] if block ~1~-1~1 stone_block_slab3 if block ~1~-1~-1 stone_block_slab3 if block ~-1~-1~1 stone_block_slab3 if block ~-1~-1~-1 stone_block_slab3 if block ~~-2~ reinforced_deepslate run tag @s add success"
        ]
      }
    },
    "minecraft:success_judge": {
      queue_command: {
        command: [
          "execute if entity @s[tag=!success] run loot spawn ~~~ loot \"entities/shadow_crystal_fail\" mainhand",
          "execute if entity @s[tag=!success] run tellraw @a[r=7] { \"rawtext\" : [ { \"translate\" : \"text.dec:shadow_crystal_fail.name\" } ] }",
          "kill @s[tag=!success]"
        ]
      }
    },
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}}
  }
};
