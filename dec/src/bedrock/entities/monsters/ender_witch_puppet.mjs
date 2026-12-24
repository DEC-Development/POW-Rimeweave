/** dec:ender_witch_puppet 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ender_witch_puppet",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    explode: {"fuseLength":5,"fuseLit":true,"power":0,"causesFire":false},
    teleport: {
      random_teleports: true,
      max_random_teleport_time: 20,
      random_teleport_cube: [4,4,4],
      target_distance: 4,
      target_teleport_chance: 0.05,
      light_teleport_chance: 0.05
    },
    follow_range: {"value":64,"max":64},
    nameable: {},
    type_family: {"family":["ender_witch","monster","mob","witch","ender","puppet"]},
    collision_box: {"width":0.6,"height":1.9},
    "movement.basic": {},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_walk":true,"can_break_doors":true},
    "annotation.break_door": {},
    "jump.static": {},
    can_climb: {},
    health: {"value":2,"max":2},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":true,"breathes_water":true},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":true},
    attack: {"damage":4,"effect_name":"blindness","effect_duration":3},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":7},
    movement: {"value":0.25},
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
  groups: {},
  events: {}
};
