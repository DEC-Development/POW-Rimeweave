/** dec:watcher 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:watcher",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:zombie"},
  base: {
    nameable: {},
    type_family: {"family":["zombie","undead","monster","mob"]},
    equip_item: {},
    collision_box: {"width":0.6,"height":1.9},
    "movement.basic": {},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_walk":true,"can_break_doors":true},
    "annotation.break_door": {},
    "jump.static": {},
    can_climb: {},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":true,"breathes_water":true},
    attack: {"damage":3},
    loot: {"table":"loot_tables/entities/zombie.json"},
    shareables: {
      items: [
        {"item":"minecraft:netherite_sword","want_amount":1,"surplus_amount":1,"priority":0},
        {"item":"minecraft:diamond_sword","want_amount":1,"surplus_amount":1,"priority":1},
        {"item":"minecraft:iron_sword","want_amount":1,"surplus_amount":1,"priority":2},
        {"item":"minecraft:stone_sword","want_amount":1,"surplus_amount":1,"priority":3},
        {"item":"minecraft:golden_sword","want_amount":1,"surplus_amount":1,"priority":4},
        {"item":"minecraft:wooden_sword","want_amount":1,"surplus_amount":1,"priority":5},
        {"item":"minecraft:netherite_helmet","want_amount":1,"surplus_amount":1,"priority":0},
        {"item":"minecraft:diamond_helmet","want_amount":1,"surplus_amount":1,"priority":1},
        {"item":"minecraft:iron_helmet","want_amount":1,"surplus_amount":1,"priority":2},
        {"item":"minecraft:chainmail_helmet","want_amount":1,"surplus_amount":1,"priority":3},
        {"item":"minecraft:golden_helmet","want_amount":1,"surplus_amount":1,"priority":4},
        {"item":"minecraft:leather_helmet","want_amount":1,"surplus_amount":1,"priority":5},
        {"item":"minecraft:turtle_helmet","want_amount":1,"surplus_amount":1,"priority":6},
        {"item":"minecraft:skull:0","want_amount":1,"surplus_amount":1,"priority":7},
        {"item":"minecraft:skull:1","want_amount":1,"surplus_amount":1,"priority":7},
        {"item":"minecraft:carved_pumpkin","want_amount":1,"surplus_amount":1,"priority":7},
        {"item":"minecraft:netherite_chestplate","want_amount":1,"surplus_amount":1,"priority":0},
        {"item":"minecraft:diamond_chestplate","want_amount":1,"surplus_amount":1,"priority":1},
        {"item":"minecraft:iron_chestplate","want_amount":1,"surplus_amount":1,"priority":2},
        {"item":"minecraft:chainmail_chestplate","want_amount":1,"surplus_amount":1,"priority":3},
        {"item":"minecraft:golden_chestplate","want_amount":1,"surplus_amount":1,"priority":4},
        {"item":"minecraft:leather_chestplate","want_amount":1,"surplus_amount":1,"priority":5},
        {"item":"minecraft:netherite_leggings","want_amount":1,"surplus_amount":1,"priority":0},
        {"item":"minecraft:diamond_leggings","want_amount":1,"surplus_amount":1,"priority":1},
        {"item":"minecraft:iron_leggings","want_amount":1,"surplus_amount":1,"priority":2},
        {"item":"minecraft:chainmail_leggings","want_amount":1,"surplus_amount":1,"priority":3},
        {"item":"minecraft:golden_leggings","want_amount":1,"surplus_amount":1,"priority":4},
        {"item":"minecraft:leather_leggings","want_amount":1,"surplus_amount":1,"priority":5},
        {"item":"minecraft:netherite_boots","want_amount":1,"surplus_amount":1,"priority":0},
        {"item":"minecraft:diamond_boots","want_amount":1,"surplus_amount":1,"priority":1},
        {"item":"minecraft:iron_boots","want_amount":1,"surplus_amount":1,"priority":2},
        {"item":"minecraft:chainmail_boots","want_amount":1,"surplus_amount":1,"priority":3},
        {"item":"minecraft:golden_boots","want_amount":1,"surplus_amount":1,"priority":4},
        {"item":"minecraft:leather_boots","want_amount":1,"surplus_amount":1,"priority":5}
      ]
    },
    environment_sensor: {
      triggers: {"filters":{"test":"is_underwater","operator":"==","value":true},"event":"minecraft:start_transforming"}
    },
    despawn: {"despawn_from_distance":{}},
    "behavior.equip_item": {"priority":2},
    "behavior.melee_attack": {"priority":3},
    "behavior.stomp_turtle_egg": {"priority":4,"speed_multiplier":1,"search_range":10,"search_height":2,"goal_radius":1.14,"interval":20},
    "behavior.move_towards_restriction": {"priority":5,"speed_multiplier":1},
    "behavior.pickup_items": {
      priority: 6,
      max_dist: 3,
      goal_radius: 2,
      speed_multiplier: 1,
      pickup_based_on_chance: true,
      can_pickup_any_item: true
    },
    "behavior.random_stroll": {"priority":7,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":8,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":9},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      must_see: true,
      reselect_targets: true,
      within_radius: 25,
      must_see_forget_duration: 17,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"snowgolem"},
              {"test":"is_family","subject":"other","value":"irongolem"}
            ]
          },
          max_dist: 35
        },
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 35,
          must_see: false
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"baby_turtle"},
              {"test":"in_water","subject":"other","operator":"!=","value":true}
            ]
          },
          max_dist: 35
        }
      ]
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
    "minecraft:convert_to_baby_drowned": {
      transformation: {
        into: "minecraft:drowned<minecraft:as_baby>",
        transformation_sound: "convert_to_drowned",
        drop_equipment: false,
        delay: {"value":15}
      },
      is_shaking: {}
    },
    "minecraft:attack": {
      health: {"value":{"range_min":40,"range_max":50}},
      equipment: {
        table: "loot_tables/entities/watcher_attack_equipment.json",
        slot_drop_chance: [
          {"slot":"slot.weapon.mainhand","drop_chance":0.0005},
          {"slot":"slot.armor.head","drop_chance":0.0005},
          {"slot":"slot.armor.chestplate","drop_chance":0.0005},
          {"slot":"slot.armor.leggings","drop_chance":0.0005},
          {"slot":"slot.armor.boots","drop_chance":0.0005}
        ]
      }
    },
    "minecraft:shield": {
      knockback_resistance: {"value":1},
      health: {"value":{"range_min":60,"range_max":70}},
      equipment: {
        table: "loot_tables/entities/watcher_shield_equipment.json",
        slot_drop_chance: [
          {"slot":"slot.weapon.mainhand","drop_chance":0.0005},
          {"slot":"slot.armor.head","drop_chance":0.0005},
          {"slot":"slot.armor.chestplate","drop_chance":0.0005},
          {"slot":"slot.armor.leggings","drop_chance":0.0005},
          {"slot":"slot.armor.boots","drop_chance":0.0005}
        ]
      }
    },
    "minecraft:zombie_baby": {
      experience_reward: {"on_death":"query.last_hit_by_player ? 12 + (query.equipment_count * Math.Random(1,3)) : 0"},
      is_baby: {},
      scale_by_age: {"start_scale":0.5,"end_scale":1},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:grow_up","target":"self"}},
      movement: {"value":0.35}
    },
    "minecraft:zombie_adult": {
      experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(1,3)) : 0"},
      movement: {"value":0.23},
      rideable: {"seat_count":1,"family_types":["zombie"],"seats":{"position":[0,1.1,-0.35],"lock_rider_rotation":0}},
      "behavior.mount_pathing": {"priority":2,"speed_multiplier":1.25,"target_dist":0,"track_target":true}
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":70,"remove":{},"add":{"component_groups":["minecraft:zombie_adult","minecraft:attack"]}},
        {"weight":25,"remove":{},"add":{"component_groups":["minecraft:zombie_baby","minecraft:attack"]}},
        {"weight":60,"remove":{},"add":{"component_groups":["minecraft:zombie_adult","minecraft:shield"]}},
        {"weight":10,"remove":{},"add":{"component_groups":["minecraft:zombie_baby","minecraft:shield"]}}
      ]
    },
    "minecraft:grow_up": {"remove":{"component_groups":["minecraft:zombie_baby"]},"add":{"component_groups":["minecraft:zombie_adult"]}},
    "minecraft:as_adult": {"add":{"component_groups":["minecraft:zombie_adult"]}},
    "minecraft:as_baby": {"add":{"component_groups":["minecraft:zombie_baby"]}},
    "minecraft:start_transforming": {
      add: {"component_groups":["minecraft:start_drowned_transformation"]},
      remove: {"component_groups":["minecraft:look_to_start_drowned_transformation"]}
    },
    "minecraft:stop_transforming": {
      add: {"component_groups":["minecraft:look_to_start_drowned_transformation"]},
      remove: {"component_groups":["minecraft:start_drowned_transformation"]}
    },
    "minecraft:convert_to_drowned": {
      sequence: [
        {
          filters: {"test":"has_component","operator":"!=","value":"minecraft:is_baby"},
          add: {"component_groups":["minecraft:convert_to_drowned"]},
          remove: {"component_groups":["minecraft:start_drowned_transformation"]}
        },
        {
          filters: {"test":"has_component","value":"minecraft:is_baby"},
          add: {"component_groups":["minecraft:convert_to_baby_drowned"]},
          remove: {"component_groups":["minecraft:start_drowned_transformation"]}
        }
      ]
    }
  }
};
