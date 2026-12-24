/** dec:ender_snake 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ender_snake",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 : 0"},
    type_family: {"family":["end","monster","mob"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    collision_box: {"width":1,"height":0.6},
    "jump.static": {},
    can_climb: {},
    loot: {"table":"loot_tables/entities/ender_snake.json"},
    health: {"value":30,"max":30},
    "navigation.float": {"can_path_over_water":true},
    "behavior.float_wander": {"priority":2,"must_reach":true},
    can_fly: {},
    damage_sensor: {"triggers":{"cause":"fall","deals_damage":false}},
    interact: {
      interactions: [
        {
          on_interact: {
            filters: {
              all_of: [
                {"test":"is_family","subject":"other","value":"player"},
                {"test":"has_equipment","domain":"hand","subject":"other","value":"glass_bottle"}
              ]
            }
          },
          use_item: true,
          transform_to_item: "dragon_breath",
          play_sounds: "milk",
          interact_text: "action.interact.collect"
        }
      ]
    },
    "behavior.float": {"priority":0},
    shooter: {"def":"dec:ender_snake_ball"},
    "behavior.ranged_attack": {
      priority: 1,
      attack_radius: 64,
      charge_shoot_trigger: 2,
      charge_charged_trigger: 1,
      attack_interval_max: 3,
      burst_shots: 3,
      burst_interval: 0.5
    },
    follow_range: {"value":64,"max":64},
    "behavior.tempt": {"priority":3,"speed_multiplier":1,"items":["chorus_fruit","bone","dragon_breath"]},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":6,"look_distance":8},
    "behavior.random_look_around": {"priority":6},
    "behavior.hurt_by_target": {"priority":2},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    conditional_bandwidth_optimization: {},
    fire_immune: {},
    movement: {"value":0.02},
    flying_speed: {"value":0.02}
  },
  groups: {},
  events: {}
};
