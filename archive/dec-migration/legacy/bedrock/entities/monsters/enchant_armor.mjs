/** dec:enchant_armor 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:enchant_armor",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesWater":true},
    collision_box: {"width":0.6,"height":1.8},
    nameable: {},
    despawn: {"despawn_from_distance":{}},
    type_family: {"family":["undead","monster","enchant_armor","mob"]},
    loot: {"table":"loot_tables/empty.json"},
    equipment: {
      table: "loot_tables/entities/enchant_armor_gear.json",
      slot_drop_chance: [
        {"slot":"slot.armor.head","drop_chance":0},
        {"slot":"slot.armor.chestplate","drop_chance":0},
        {"slot":"slot.armor.leggings","drop_chance":0},
        {"slot":"slot.armor.boots","drop_chance":0}
      ]
    },
    experience_reward: {"on_death":"query.last_hit_by_player ? 10 : 0"},
    health: {"value":50,"max":50},
    attack: {"damage":6,"effect_name":"weakness","effect_duration":20},
    variant: {"value":2},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_break_doors":true,"avoid_portals":false},
    "annotation.break_door": {},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
    "behavior.stomp_turtle_egg": {
      priority: 4,
      speed_multiplier: 1,
      search_range: 10,
      search_height: 3,
      goal_radius: 1.14,
      search_count: 4,
      interval: 20
    },
    "behavior.move_towards_restriction": {"priority":5,"speed_multiplier":1},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":7},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      within_radius: 25,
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
      ],
      must_see: true
    },
    physics: {}
  },
  groups: {
    "minecraft:zombie_husk_baby": {"is_baby":{},"scale":{"value":0.53125},"movement":{"value":0.1}},
    "minecraft:zombie_husk_adult": {
      movement: {"value":0.1},
      rideable: {"seat_count":1,"family_types":["zombie"],"seats":{"position":[0,1.1,-0.35],"lock_rider_rotation":0}},
      "behavior.mount_pathing": {"priority":2,"speed_multiplier":1.25,"target_dist":0,"track_target":true},
      scale: {"value":1.0625}
    },
    "minecraft:zombie_husk_jockey": {"behavior.find_mount":{"priority":1,"within_radius":16}}
  },
  events: {
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":9500,"remove":{},"add":{"component_groups":["minecraft:zombie_husk_adult"]}},
        {"weight":425,"remove":{},"add":{"component_groups":["minecraft:zombie_husk_baby"]}},
        {"weight":75,"remove":{},"add":{"component_groups":["minecraft:zombie_husk_baby","minecraft:zombie_husk_jockey"]}}
      ]
    }
  }
};
