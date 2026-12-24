/** dec:end_stone_golem 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:end_stone_golem",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:iron_golem"},
  base: {
    despawn: {"despawn_from_distance":{}},
    type_family: {"family":["end_stone_golem","mob","monster","golem"]},
    experience_reward: {"on_death":"query.last_hit_by_player ? 90 : 0"},
    nameable: {},
    collision_box: {"width":1.4,"height":2.9},
    loot: {"table":"loot_tables/entities/end_stone_golem.json"},
    health: {"value":60,"max":60},
    fire_immune: true,
    movement: {"value":0.21},
    "navigation.walk": {"can_path_over_water":false,"avoid_water":false,"avoid_damage_blocks":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    attack: {"damage":{"range_min":6,"range_max":15},"effect_name":"levitation","effect_duration":4},
    damage_sensor: {"triggers":{"cause":"fall","deals_damage":false}},
    knockback_resistance: {"value":1},
    balloonable: {},
    "behavior.target_when_pushed": {
      priority: 1,
      percent_chance: 5,
      entity_types: [{"filters":{"all_of":[{"test":"is_family","subject":"other","value":"player"}]}}]
    },
    "behavior.melee_attack": {"priority":1,"target_dist":1,"track_target":true},
    "behavior.move_towards_target": {"priority":2,"speed_multiplier":0.9,"within_radius":64},
    "behavior.move_towards_restriction": {"priority":4,"speed_multiplier":1},
    "behavior.offer_flower": {"priority":5},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1,"xz_dist":16},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":8},
    "behavior.nearest_attackable_target": {
      priority: 2,
      within_radius: 16,
      reselect_targets: true,
      entity_types: [
        {
          filters: {
            all_of: [
              {
                any_of: [
                  {"test":"is_family","subject":"other","value":"player"},
                  {"test":"is_family","subject":"other","value":"villager"},
                  {"test":"is_family","subject":"other","value":"irongolem"}
                ]
              }
            ]
          },
          max_dist: 20
        }
      ],
      must_see: true,
      must_see_forget_duration: 17,
      persist_time: 0.5
    },
    persistent: {},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    follow_range: {"value":64}
  },
  groups: {},
  events: {}
};
