/** dec:escaped_soul_3 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:escaped_soul_3",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"scripts":{"animate":["ticking"]},"animations":{"ticking":"controller.animation.particle_ghost_purt_slow"}},
  base: {
    damage_sensor: {
      triggers: [
        {
          on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"soul"}},
          deals_damage: false
        }
      ]
    },
    loot: {"table":"loot_tables/entities/escaped_soul.json"},
    type_family: {"family":["escaped_soul","soul","boss","monster","mob"]},
    health: {"value":100000,"max":100000},
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false,"has_collision":false},
    timer: {"looping":true,"time":15,"time_down_event":{"event":"minecraft:summon"}},
    collision_box: {"width":0,"height":0}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:entity_spawned": {"trigger":"minecraft:summon","queue_command":{"command":["summon dec:escaped_soul_entity ~~~"],"target":"self"}},
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:summon": {
      randomize: [
        {
          weight: 1,
          queue_command: {
            command: [
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~24~3~ 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~24~3~ 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~24~3~ 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~24~3~ 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~24~3~ 0 0 minecraft:summon_by_boss_last"
            ],
            target: "self"
          }
        },
        {
          weight: 1,
          queue_command: {
            command: [
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-24~3~ 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-24~3~ 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-24~3~ 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-24~3~ 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-24~3~ 0 0 minecraft:summon_by_boss_last"
            ],
            target: "self"
          }
        },
        {
          weight: 1,
          queue_command: {
            command: [
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~~3~24 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~~3~24 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~~3~24 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~~3~24 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~~3~24 0 0 minecraft:summon_by_boss_last"
            ],
            target: "self"
          }
        },
        {
          weight: 1,
          queue_command: {
            command: [
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~~3~-24 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~~3~-24 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~~3~-24 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~~3~-24 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~~3~-24 0 0 minecraft:summon_by_boss_last"
            ],
            target: "self"
          }
        },
        {
          weight: 1,
          queue_command: {
            command: [
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~17~3~17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~17~3~17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~17~3~17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~17~3~17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~17~3~17 0 0 minecraft:summon_by_boss_last"
            ],
            target: "self"
          }
        },
        {
          weight: 1,
          queue_command: {
            command: [
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-17~3~-17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-17~3~-17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-17~3~-17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-17~3~-17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-17~3~-17 0 0 minecraft:summon_by_boss_last"
            ],
            target: "self"
          }
        },
        {
          weight: 1,
          queue_command: {
            command: [
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~17~3~-17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~17~3~-17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~17~3~-17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~17~3~-17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~17~3~-17 0 0 minecraft:summon_by_boss_last"
            ],
            target: "self"
          }
        },
        {
          weight: 1,
          queue_command: {
            command: [
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-17~3~17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-17~3~17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-17~3~17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-17~3~17 0 0 minecraft:summon_by_boss_last",
              "execute if entity @e[family=!soul,r=64] run summon dec:soul_soldier ~-17~3~17 0 0 minecraft:summon_by_boss_last"
            ],
            target: "self"
          }
        }
      ]
    }
  }
};
