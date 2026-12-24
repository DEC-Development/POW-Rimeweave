/** dec:enchant_diamond_armor 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:enchant_diamond_armor",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    movement: {"value":0.1},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesWater":true},
    collision_box: {"width":0.6,"height":1.8},
    nameable: {},
    type_family: {"family":["undead","monster","enchant_diamond_armor","mob"]},
    despawn: {"despawn_from_distance":{}},
    equipment: {
      table: "loot_tables/entities/enchant_diamond_armor_gear.json",
      slot_drop_chance: [
        {"slot":"slot.armor.head","drop_chance":0},
        {"slot":"slot.armor.chest","drop_chance":0},
        {"slot":"slot.armor.legs","drop_chance":0},
        {"slot":"slot.armor.feet","drop_chance":0}
      ]
    },
    experience_reward: {"on_death":"query.last_hit_by_player ? 10 : 0"},
    health: {"value":60,"max":60},
    attack: {"damage":8,"effect_name":"weakness","effect_duration":40},
    variant: {"value":2},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_break_doors":true,"avoid_portals":false},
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
      must_see: true
    },
    physics: {}
  },
  groups: {},
  events: {}
};
