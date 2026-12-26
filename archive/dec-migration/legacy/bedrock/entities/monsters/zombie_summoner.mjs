/** dec:zombie_summoner 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:zombie_summoner",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    environment_sensor: {
      triggers: {"filters":{"test":"is_underwater","operator":"==","value":true},"event":"minecraft:start_transforming"}
    },
    burns_in_daylight: {},
    experience_reward: {"on_death":"query.last_hit_by_player ? 10 : 0"},
    type_family: {"family":["zombie_summoner","zombie","monster","mob","jockey"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    collision_box: {"width":0.6,"height":1.9},
    despawn: {"despawn_from_distance":{}},
    movement: {"value":0.2},
    "navigation.walk": {"is_amphibious":true,"avoid_sun":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    loot: {"table":"loot_tables/entities/zombie.json"},
    equipment: {
      table: "loot_tables/entities/zombie_equipment.json",
      slot_drop_chance: [
        {"slot":"slot.weapon.mainhand","drop_chance":0.0005},
        {"slot":"slot.armor.head","drop_chance":0.0005},
        {"slot":"slot.armor.chestplate","drop_chance":0.0005},
        {"slot":"slot.armor.leggings","drop_chance":0.0005},
        {"slot":"slot.armor.boots","drop_chance":0.0005}
      ]
    },
    health: {"value":{"range_min":18,"range_max":30}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    target_nearby_sensor: {
      inside_range: 3,
      outside_range: 4,
      must_see: true,
      on_inside_range: {"event":"minecraft:melee_attack","target":"self"},
      on_outside_range: {"event":"minecraft:summon_attack","target":"self"},
      on_vision_lost_inside_range: {"event":"minecraft:summon_attack","target":"self"}
    },
    "behavior.float": {"priority":0},
    "behavior.random_stroll": {"priority":5,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6},
    "behavior.nearest_attackable_target": {
      priority: 2,
      reselect_targets: true,
      entity_types: [
        {"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":16},
        {"filters":{"test":"is_family","subject":"other","value":"villager"},"max_dist":16},
        {"filters":{"test":"is_family","subject":"other","value":"irongolem"},"max_dist":16},
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"baby_turtle"},
              {"test":"in_water","subject":"other","operator":"!=","value":true}
            ]
          },
          max_dist: 32
        }
      ],
      must_see: true
    },
    "behavior.hurt_by_target": {"priority":2},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:look_to_start_drowned_transformation": {
      environment_sensor: {
        triggers: {
          filters: {"test":"is_underwater","subject":"self","operator":"==","value":true},
          event: "minecraft:start_transforming"
        }
      }
    },
    "minecraft:start_drowned_transformation": {
      environment_sensor: {
        triggers: {
          filters: {"test":"is_underwater","subject":"self","operator":"==","value":false},
          event: "minecraft:stop_transforming"
        }
      },
      timer: {"looping":false,"time":30,"time_down_event":{"event":"minecraft:convert_to_drowned"}}
    },
    "minecraft:convert_to_drowned": {
      transformation: {
        into: "minecraft:drowned<minecraft:as_adult>",
        transformation_sound: "convert_to_drowned",
        drop_equipment: false,
        delay: {"value":15}
      },
      is_shaking: {}
    },
    "minecraft:melee_attack": {
      "behavior.melee_attack": {"priority":4,"target_dist":1.2,"speed_multiplier":1.25,"track_target":true},
      attack: {"damage":4}
    },
    "minecraft:summon_attack": {
      "behavior.summon_entity": {
        priority: 2,
        summon_choices: [
          {
            min_activation_range: 3,
            weight: 1,
            cooldown_time: 3,
            cast_duration: 2,
            particle_color: "#FF664D59",
            start_sound_event: "cast.spell",
            sequence: [
              {
                shape: "line",
                target: "self",
                base_delay: 1,
                delay_per_summon: 0.05,
                num_entities_spawned: 2,
                entity_type: "dec:illusion_zombie",
                size: 4,
                entity_lifespan: 10
              }
            ]
          }
        ]
      }
    }
  },
  events: {
    "minecraft:melee_attack": {"remove":{"component_groups":["minecraft:summon_attack"]},"add":{"component_groups":["minecraft:melee_attack"]}},
    "minecraft:summon_attack": {"add":{"component_groups":["minecraft:summon_attack"]},"remove":{"component_groups":["minecraft:melee_attack"]}},
    "minecraft:start_transforming": {
      add: {"component_groups":["minecraft:start_drowned_transformation"]},
      remove: {"component_groups":["minecraft:look_to_start_drowned_transformation"]}
    },
    "minecraft:stop_transforming": {
      add: {"component_groups":["minecraft:look_to_start_drowned_transformation"]},
      remove: {"component_groups":["minecraft:start_drowned_transformation"]}
    },
    "minecraft:convert_to_drowned": {
      add: {"component_groups":["minecraft:convert_to_drowned"]},
      remove: {"component_groups":["minecraft:start_drowned_transformation"]}
    }
  }
};
