/** dec:ender_witch 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ender_witch",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    type_family: {"family":["ender_witch","monster","mob","witch","ender"]},
    experience_reward: {"on_death":"query.last_hit_by_player ? 78 : 0"},
    teleport: {
      random_teleports: true,
      max_random_teleport_time: 20,
      random_teleport_cube: [4,4,4],
      target_distance: 4,
      target_teleport_chance: 0.05,
      light_teleport_chance: 0.05
    },
    breathable: {"totalSupply":15,"suffocateTime":0},
    nameable: {},
    loot: {"table":"loot_tables/entities/enderman.json"},
    health: {"value":10,"max":10},
    collision_box: {"width":0.6,"height":1.9},
    movement: {"value":0.25},
    "navigation.walk": {"can_path_over_water":true,"can_pass_doors":true,"can_open_doors":true,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.float": {"priority":20},
    "behavior.summon_entity": {
      priority: 7,
      summon_choices: [
        {
          weight: 1,
          cooldown_time: 1,
          cast_duration: 0.5,
          particle_color: "#FFB3B3CC",
          sequence: [
            {
              shape: "circle",
              target: "self",
              base_delay: 0,
              num_entities_spawned: 2,
              entity_type: "dec:ender_witch_puppet",
              summon_cap: 4,
              summon_cap_radius: 16,
              size: 3,
              entity_lifespan: 16,
              sound_event: "prepare.summon"
            }
          ]
        }
      ]
    },
    "behavior.random_stroll": {"priority":8,"speed_multiplier":0.6},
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
        }
      ]
    },
    "behavior.look_at_player": {"priority":9,"look_distance":3,"probability":1},
    "behavior.look_at_entity": {"priority":10,"look_distance":8,"filters":{"test":"is_family","subject":"other","value":"mob"}},
    "behavior.hurt_by_target": {"priority":1},
    physics: {},
    follow_range: {"value":64}
  },
  groups: {},
  events: {}
};
