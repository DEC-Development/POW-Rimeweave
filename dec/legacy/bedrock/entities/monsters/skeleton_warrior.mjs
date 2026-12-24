/** dec:skeleton_warrior 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:skeleton_warrior",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    burns_in_daylight: {},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesWater":true},
    movement: {"value":0.25},
    fire_immune: false,
    experience_reward: {"on_death":"query.last_hit_by_player ? 12 + (query.equipment_count * Math.Random(1,3)) : 0"},
    collision_box: {"width":0.6,"height":1.9},
    nameable: {},
    type_family: {"family":["skeleton_warrior","skeleton","undead","monster","mob"]},
    loot: {"table":"loot_tables/entities/skeleton.json"},
    despawn: {"despawn_from_distance":{}},
    equipment: {
      table: "loot_tables/entities/skeleton_warrior_gear.json",
      slot_drop_chance: [
        {"slot":"slot.weapon.mainhand","drop_chance":0.07},
        {"slot":"slot.armor.head","drop_chance":0.0005},
        {"slot":"slot.armor.chestplate","drop_chance":0.0005},
        {"slot":"slot.armor.leggings","drop_chance":0.0005},
        {"slot":"slot.armor.boots","drop_chance":0.0005}
      ]
    },
    health: {"value":{"range_min":22,"range_max":30}},
    attack: {"damage":2,"effect_name":"weakness","effect_duration":5},
    variant: {"value":2},
    "navigation.walk": {"is_amphibious":true,"avoid_sun":true,"avoid_water":true},
    "annotation.break_door": {},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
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
      must_see: false
    },
    physics: {}
  },
  groups: {},
  events: {}
};
