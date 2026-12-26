/** dec:blood_zombie 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:blood_zombie",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:zombie"},
  base: {
    "behavior.leap_at_target": {"priority":4,"yd":0,"must_be_on_ground":true,"target_dist":1.2},
    burns_in_daylight: {},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesWater":true},
    collision_box: {"width":0.6,"height":1.6},
    despawn: {"despawn_from_distance":{}},
    nameable: {},
    type_family: {"family":["undead","monster","blood_zombie","zombie","mob"]},
    loot: {"table":"loot_tables/entities/blood_zombie.json"},
    equipment: {
      table: "loot_tables/entities/zombie_gear.json",
      slot_drop_chance: [
        {"slot":"slot.weapon.mainhand","drop_chance":0.02},
        {"slot":"slot.armor.head","drop_chance":0.0005},
        {"slot":"slot.armor.chestplate","drop_chance":0.0005},
        {"slot":"slot.armor.leggings","drop_chance":0.0005},
        {"slot":"slot.armor.boots","drop_chance":0.0005}
      ]
    },
    health: {"value":{"range_min":28,"range_max":50}},
    attack: {"damage":2},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_break_doors":true,"avoid_portals":false},
    "annotation.break_door": {},
    "movement.basic": {},
    movement: {"value":{"range_min":0.15,"range_max":0.4}},
    "jump.static": {},
    can_climb: {},
    "behavior.melee_attack": {"priority":5,"target_dist":1.2,"track_target":true,"reach_multiplier":1},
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
  groups: {},
  events: {}
};
