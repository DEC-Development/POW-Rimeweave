/** dec:escaped_soul_entity 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:escaped_soul_entity",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"scripts":{"animate":["teleport"]},"animations":{"teleport":"animation.escaped_soul_entity"}},
  base: {
    on_death: {"event":"minecraft:die","target":"self"},
    movement: {"value":0.32},
    variant: {"value":0},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
    attack: {"damage":20,"effect_name":"blindness","effect_duration":1},
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {
          on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"soul"}},
          deals_damage: true
        }
      ]
    },
    "navigation.walk": {"is_amphibious":true,"avoid_sun":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    nameable: {},
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6},
    knockback_resistance: {"value":0.7},
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    fire_immune: true,
    experience_reward: {"on_death":"query.last_hit_by_player ? 400 : 0"},
    boss: {"should_darken_sky":false,"hud_range":64,"name":"boss.dec:escaped_soul.name"},
    collision_box: {"width":0.6,"height":1.8},
    type_family: {"family":["soul","escaped_soul","monster","boss","mob"]},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesWater":true},
    health: {"value":400,"max":400},
    loot: {"table":"loot_tables/entities/escaped_soul.json"},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"soul"},"max_dist":64}
    },
    "behavior.nearest_attackable_target": {
      priority: 2,
      reselect_targets: true,
      entity_types: [
        {"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":16},
        {"filters":{"test":"is_family","subject":"other","value":"irongolem"},"max_dist":16},
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"baby_turtle"},
              {"test":"in_water","subject":"other","operator":"!=","value":true}
            ]
          },
          max_dist: 16
        }
      ],
      must_see: true
    },
    physics: {}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:entity": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"soul"}},
            deals_damage: true
          }
        ]
      },
      timer: {"looping":true,"time":20,"time_down_event":{"event":"minecraft:become_soul"}},
      variant: {"value":0}
    },
    "minecraft:soul": {
      timer: {"looping":true,"time":10,"time_down_event":{"event":"minecraft:become_entity"}},
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"soul"}},
            deals_damage: false
          }
        ]
      },
      variant: {"value":1}
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:soul"]}},
    "minecraft:become_entity": {"remove":{"component_groups":["minecraft:soul"]},"add":{"component_groups":["minecraft:entity"]}},
    "minecraft:become_soul": {"remove":{"component_groups":["minecraft:entity"]},"add":{"component_groups":["minecraft:soul"]}},
    "minecraft:die": {
      queue_command: {"command":["event entity @e[c=1,r=64,type=dec:escaped_soul_3] minecraft:despawn"],"target":"self"}
    }
  }
};
