/** dec:everlasting_winter_ghast_1 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:everlasting_winter_ghast_1",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    runtime_identifier: "minecraft:ghast",
    scripts: {"animate":["teleport"]},
    animations: {"teleport":"animation.everlasting_winter_ghast_1.teleport"}
  },
  base: {
    on_death: {"event":"minecraft:die","target":"self"},
    scale_by_age: {"start_scale":0.2,"end_scale":1},
    ageable: {"duration":30},
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false},
    collision_box: {"width":5,"height":5},
    boss: {"should_darken_sky":true,"name":"boss.dec:everlasting_winter_ghast.name","hud_range":64},
    experience_reward: {"on_death":"query.last_hit_by_player ? 500 : 0"},
    fire_immune: {},
    type_family: {"family":["monster","ghast","everlasting_winter_ghast","boss","mob","frozen"]},
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_water":true},
    health: {"value":350,"max":350},
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"frozen"}},"deals_damage":false}
      ]
    },
    "navigation.walk": {"is_amphibious":true,"avoid_sun":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    nameable: {},
    shooter: {"def":"dec:frozen_ball"},
    "behavior.ranged_attack": {
      priority: 4,
      burst_shots: 10,
      burst_interval: 0.4,
      charge_charged_trigger: 0,
      charge_shoot_trigger: 4,
      attack_interval_min: 2,
      attack_interval_max: 2,
      attack_radius: 64
    },
    follow_range: {"value":64,"max":64},
    "behavior.nearest_attackable_target": {
      priority: 0,
      within_radius: 64,
      reselect_targets: true,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"snowgolem"},
              {"test":"is_family","subject":"other","value":"irongolem"}
            ]
          },
          max_dist: 64
        },
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 64,
          must_see: false
        }
      ],
      must_see: true
    },
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"frozen"},"max_dist":64}
    },
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:die": {"queue_command":{"command":["event entity @e[type=dec:everlasting_winter_ghast_anchor,c=1] minecraft:die"]}},
    "minecraft:entity_spawned": {
      queue_command: {"command":["particle dec:frozen_shield_particle ~~~"]},
      randomize: [
        {"weight":1,"add":{"component_groups":["minecraft:teleport_zone_1"]},"trigger":"minecraft:teleport_to_1"},
        {"weight":1,"add":{"component_groups":["minecraft:teleport_zone_2"]},"trigger":"minecraft:teleport_to_2"}
      ]
    },
    "minecraft:teleport_to_2": {
      randomize: [
        {
          weight: 1,
          queue_command: {"command":["execute at @e[type=dec:everlasting_winter_ghast_anchor,c=1] run tp ~20~13~20"]}
        },
        {
          weight: 1,
          queue_command: {"command":["execute at @e[type=dec:everlasting_winter_ghast_anchor,c=1] run tp ~-20~13~20"]}
        },
        {
          weight: 1,
          queue_command: {"command":["execute at @e[type=dec:everlasting_winter_ghast_anchor,c=1] run tp ~18~16~"]}
        },
        {
          weight: 1,
          queue_command: {"command":["execute at @e[type=dec:everlasting_winter_ghast_anchor,c=1] run tp ~~16~18"]}
        }
      ]
    },
    "minecraft:teleport_to_1": {
      randomize: [
        {
          weight: 1,
          queue_command: {"command":["execute at @e[type=dec:everlasting_winter_ghast_anchor,c=1] run tp ~-20~13~-20"]}
        },
        {
          weight: 1,
          queue_command: {"command":["execute at @e[type=dec:everlasting_winter_ghast_anchor,c=1] run tp ~20~13~-20"]}
        },
        {
          weight: 1,
          queue_command: {"command":["execute at @e[type=dec:everlasting_winter_ghast_anchor,c=1] run tp ~-18~16~"]}
        },
        {
          weight: 1,
          queue_command: {"command":["execute at @e[type=dec:everlasting_winter_ghast_anchor,c=1] run tp ~~16~-18"]}
        }
      ]
    },
    "minecraft:summon": {
      randomize: [
        {"weight":1,"queue_command":{"command":["summon dec:frozen_shadow ^6^^"]}},
        {"weight":1,"queue_command":{"command":["summon dec:frozen_shadow ^-6^^"]}},
        {"weight":1,"queue_command":{"command":["summon dec:frozen_shadow ^^6^"]}},
        {"weight":1,"queue_command":{"command":["summon dec:frozen_shadow ^^-6^"]}},
        {"weight":1,"queue_command":{"command":["summon dec:frozen_ghast ^6^^ ~~ minecraft:from_boss"]}},
        {"weight":1,"queue_command":{"command":["summon dec:frozen_ghast ^-6^^ ~~ minecraft:from_boss"]}},
        {"weight":1,"queue_command":{"command":["summon dec:frozen_ghast ^^6^ ~~ minecraft:from_boss"]}},
        {"weight":1,"queue_command":{"command":["summon dec:frozen_ghast ^^-6^ ~~ minecraft:from_boss"]}}
      ]
    }
  }
};
