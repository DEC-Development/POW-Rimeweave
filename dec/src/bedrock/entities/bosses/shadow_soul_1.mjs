/** dec:shadow_soul_1 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:shadow_soul_1",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"scripts":{"animate":["support"]},"animations":{"support":"animation.shadow_soul_1"}},
  base: {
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
    experience_reward: {"on_death":"query.last_hit_by_player ? 100 : 0"},
    boss: {"should_darken_sky":false,"hud_range":64,"name":"boss.dec:shadow_soul.name"},
    collision_box: {"width":0.6,"height":1.8},
    type_family: {"family":["soul","shadow_soul","monster","boss","mob"]},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesWater":true},
    health: {"value":200,"max":200},
    loot: {"table":"loot_tables/entity_soul.json"},
    movement: {"value":0.15},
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
    "minecraft:has_partner_attack": {
      on_death: {"event":"minecraft:die","target":"self"},
      movement: {"value":0.25},
      variant: {"value":0},
      timer: {"looping":true,"time":10,"time_down_event":{"event":"minecraft:time_down"}},
      "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
      attack: {"damage":14,"effect_name":"blindness","effect_duration":1}
    },
    "minecraft:has_partner_stay": {
      on_death: {"event":"minecraft:die","target":"self"},
      "behavior.avoid_mob_type": {
        priority: 5,
        entity_types: [
          {
            filters: {"test":"is_family","subject":"other","value":"player"},
            max_dist: 16,
            walk_speed_multiplier: 1,
            sprint_speed_multiplier: 1.2
          }
        ]
      },
      variant: {"value":1}
    },
    "minecraft:no_partner": {
      movement: {"value":0.35},
      variant: {"value":0},
      "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
      attack: {"damage":20,"effect_name":"blindness","effect_duration":1}
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:summon_by_boss": {"add":{"component_groups":["minecraft:has_partner_attack"]}},
    "minecraft:has_partner_attack": {
      remove: {"component_groups":["minecraft:has_partner_stay"]},
      add: {"component_groups":["minecraft:has_partner_attack"]}
    },
    "minecraft:has_partner_stay": {
      remove: {"component_groups":["minecraft:has_partner_attack"]},
      add: {"component_groups":["minecraft:has_partner_stay"]}
    },
    "minecraft:no_partner": {
      remove: {"component_groups":["minecraft:has_partner_attack","minecraft:has_partner_stay"]},
      add: {"component_groups":["minecraft:no_partner"]},
      queue_command: {"command":["particle dec:ghost_spurt_big_particle ~~1~"]}
    },
    "minecraft:die_wait": {
      add: {"component_groups":["minecraft:die_wait"]},
      queue_command: {"command":["event entity @e[c=1,r=64,type=dec:shadow_soul_2] minecraft:no_partner"],"target":"self"}
    },
    "minecraft:die": {
      queue_command: {"command":["event entity @e[c=1,r=64,type=dec:shadow_soul_2] minecraft:no_partner"],"target":"self"},
      add: {"component_groups":["minecraft:despawn"]}
    },
    "minecraft:time_down": {
      trigger: "minecraft:has_partner_stay",
      queue_command: {"command":["event entity @e[c=1,r=64,type=dec:shadow_soul_2] minecraft:has_partner_attack"],"target":"self"}
    }
  }
};
