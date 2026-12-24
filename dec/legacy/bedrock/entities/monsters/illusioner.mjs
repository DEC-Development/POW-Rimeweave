/** dec:illusioner 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:illusioner",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    experience_reward: {"on_death":"10"},
    type_family: {"family":["illusioner","monster","illager","mob"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    loot: {"table":"loot_tables/entities/evocation_illager.json"},
    equipment: {"table":"loot_tables/entities/illusioner_gear.json"},
    health: {"value":32,"max":32},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    collision_box: {"width":0.6,"height":1.9},
    movement: {"value":0.5},
    "navigation.walk": {"can_path_over_water":true,"can_pass_doors":true,"can_open_doors":true,"avoid_water":true},
    "annotation.open_door": {},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.float": {"priority":0},
    on_target_acquired: {"event":"angry","target":"self"},
    on_target_escape: {"event":"stop_angry","target":"self"},
    "behavior.ranged_attack": {"priority":3,"attack_interval_min":1,"attack_interval_max":3,"attack_radius":15},
    shooter: {"def":"minecraft:arrow"},
    "behavior.summon_entity": {
      priority: 2,
      summon_choices: [
        {
          min_activation_range: 1,
          max_activation_range: 16,
          weight: 3,
          cooldown_time: 15,
          cast_duration: 2,
          sequence: [
            {
              shape: "circle",
              target: "target",
              base_delay: 0,
              num_entities_spawned: 1,
              entity_type: "dec:illusioner_blindness",
              size: 1
            }
          ]
        },
        {
          weight: 2,
          cooldown_time: 17,
          cast_duration: 2,
          particle_color: "#FFB3B3CC",
          sequence: [
            {
              shape: "circle",
              target: "self",
              base_delay: 0,
              num_entities_spawned: 3,
              entity_type: "dec:illusioner_puppet",
              summon_cap: 8,
              summon_cap_radius: 16,
              size: 1,
              entity_lifespan: 10,
              sound_event: "prepare.summon"
            }
          ]
        }
      ]
    },
    "behavior.send_event": {
      priority: 3,
      event_choices: [
        {
          min_activation_range: 0,
          max_activation_range: 16,
          cooldown_time: 5,
          cast_duration: 3,
          particle_color: "#FFB38033",
          weight: 3,
          filters: {
            all_of: [{"test":"is_family","subject":"other","value":"sheep"},{"test":"is_color","subject":"other","value":"blue"}]
          },
          start_sound_event: "cast.spell",
          sequence: [{"base_delay":2,"event":"wololo","sound_event":"prepare.wololo"}]
        }
      ]
    },
    "behavior.avoid_mob_type": {
      priority: 5,
      entity_types: [
        {
          filters: {"test":"is_family","subject":"other","value":"player"},
          max_dist: 8,
          walk_speed_multiplier: 0.6,
          sprint_speed_multiplier: 1
        }
      ]
    },
    "behavior.random_stroll": {"priority":8,"speed_multiplier":0.6},
    "behavior.nearest_attackable_target": {
      priority: 2,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"undead"},
              {"test":"is_family","subject":"other","value":"irongolem"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 16
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"has_component","subject":"other","operator":"!=","value":"minecraft:is_baby"}
            ]
          },
          max_dist: 16
        }
      ],
      must_see: false
    },
    "behavior.look_at_player": {"priority":9,"look_distance":3,"probability":1},
    "behavior.look_at_entity": {"priority":10,"look_distance":8,"filters":{"test":"is_family","subject":"other","value":"mob"}},
    damage_sensor: {
      triggers: {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"illager"}},"deals_damage":false}
    },
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"illager"},"max_dist":64}
    },
    persistent: {},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    follow_range: {"value":64}
  },
  groups: {
    holding: {
      spell_effects: {"add_effects":[{"effect":"invisibility","amplifier":1,"visible":false,"ambient":false,"duration":10}]}
    },
    "minecraft:aggro": {
      timer: {"looping":true,"randomInterval":false,"time":10,"time_down_event":{"event":"holding","target":"self"}},
      angry: {"duration":-1,"broadcastAnger":false,"calm_event":{"event":"stop_angry","target":"self"}}
    }
  },
  events: {
    holding: {"add":{"component_groups":["holding"]}},
    angry: {"add":{"component_groups":["minecraft:aggro"]}},
    stop_angry: {"remove":{"component_groups":["minecraft:aggro"]}}
  }
};
