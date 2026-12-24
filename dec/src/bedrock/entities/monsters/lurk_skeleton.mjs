/** dec:lurk_skeleton 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:lurk_skeleton",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    movement_sound_distance_offset: {"value":0.55},
    experience_reward: {"on_death":"query.last_hit_by_player ? 7 : 0"},
    attack: {"damage":2},
    vibration_listener: {},
    vibration_damper: {},
    suspect_tracking: {},
    anger_level: {
      max_anger: 80,
      angry_threshold: 40,
      remove_targets_below_angry_threshold: true,
      angry_boost: 40,
      anger_decrement_interval: 1,
      default_annoyingness: 40,
      default_projectile_annoyingness: 40,
      on_increase_sounds: [
        {"sound":"listening_angry","condition":"query.anger_level(this) >= 30"},
        {"sound":"listening","condition":"query.anger_level(this) >= 0"}
      ],
      nuisance_filter: {
        all_of: [
          {"test":"is_family","subject":"other","operator":"not","value":"warden"},
          {"test":"is_family","subject":"other","operator":"not","value":"inanimate"}
        ]
      }
    },
    is_hidden_when_invisible: {},
    type_family: {"family":["lurk_skeleton","skeleton","monster","mob","warden"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    "navigation.walk": {"can_path_over_water":true,"can_path_over_lava":true,"avoid_damage_blocks":true},
    ambient_sound_interval: {
      value: 2,
      range: 4,
      event_name: "ambient",
      event_names: [
        {"event_name":"angry","condition":"query.anger_level(this) >= 40"},
        {"event_name":"agitated","condition":"query.anger_level(this) >= 30"}
      ]
    },
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    collision_box: {"width":0.6,"height":1.8},
    burns_in_daylight: {},
    health: {"value":60,"max":60},
    movement: {"value":0.2},
    knockback_resistance: {"value":0.3},
    "behavior.float": {"priority":0},
    "behavior.roar": {"priority":2,"duration":4.2},
    "behavior.sonic_boom": {
      priority: 3,
      duration: 5,
      speed_multiplier: 1,
      attack_damage: 7,
      attack_range_horizontal: 21,
      attack_range_vertical: 30,
      attack_cooldown: 3,
      knockback_vertical_strength: 0.7,
      knockback_horizontal_strength: 2.1,
      knockback_height_cap: 0.4,
      duration_until_attack_sound: 1.7,
      charge_sound: "sonic_charge",
      attack_sound: "sonic_boom"
    },
    "behavior.melee_attack": {"priority":4,"speed_multiplier":1.1,"melee_fov":360},
    "behavior.investigate_suspicious_location": {"priority":5,"speed_multiplier":0.8},
    "behavior.sniff": {
      priority: 6,
      duration: 3,
      sniffing_radius: 36,
      suspicion_radius_horizontal: 6,
      suspicion_radius_vertical: 20,
      cooldown_range: [2,5]
    },
    "behavior.random_stroll": {"priority":9,"speed_multiplier":0.5},
    "behavior.random_look_around": {"priority":11},
    physics: {},
    follow_range: 48,
    nameable: {},
    loot: {"table":"loot_tables/entities/lurk_skeleton.json"}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}}
  }
};
