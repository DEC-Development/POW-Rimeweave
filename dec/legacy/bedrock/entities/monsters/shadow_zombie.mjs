/** dec:shadow_zombie 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:shadow_zombie",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    knockback_resistance: {"value":1},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"shadow"},"max_dist":64}
    },
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"shadow"}},"deals_damage":false}
      ]
    },
    on_target_acquired: {"event":"minecraft:has_target","target":"self"},
    on_target_escape: {"event":"minecraft:lost_target","target":"self"},
    follow_range: {"value":64,"max":64},
    nameable: {},
    type_family: {"family":["shadow","zombie","undead","monster","mob"]},
    despawn: {"despawn_from_distance":{}},
    collision_box: {"width":0.6,"height":1.9},
    "movement.basic": {},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_walk":true,"can_break_doors":true},
    "annotation.break_door": {},
    "jump.static": {},
    can_climb: {},
    health: {"value":{"range_min":48,"range_max":55}},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":true,"breathes_water":true},
    loot: {"table":"loot_tables/entities/shadow_zombie.json"},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":7},
    movement: {"value":0.3},
    "behavior.avoid_mob_type": {
      priority: 4,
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
      ]
    },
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
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    },
    "minecraft:summon": {"timer":{"looping":true,"time":7,"time_down_event":{"event":"minecraft:summon_start"}}}
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:summon_start": {"queue_command":{"command":["summon dec:shadow_zombie_puppet ~~~"]}},
    "minecraft:has_target": {"add":{"component_groups":["minecraft:summon"]}},
    "minecraft:lost_target": {"remove":{"component_groups":["minecraft:summon"]}}
  }
};
