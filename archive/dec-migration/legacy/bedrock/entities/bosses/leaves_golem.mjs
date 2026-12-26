/** dec:leaves_golem 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:leaves_golem",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:iron_golem"},
  base: {
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    fire_immune: true,
    type_family: {"family":["leaves_golem","mob","monster","golem","boss"]},
    experience_reward: {"on_death":"query.last_hit_by_player ? 100 : 0"},
    boss: {"should_darken_sky":false,"name":"boss.dec:leaves_golem.name","hud_range":64},
    nameable: {},
    collision_box: {"width":1.4,"height":2.9},
    loot: {"table":"loot_tables/entities/leaves_golem.json"},
    health: {"value":200,"max":200},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    movement: {"value":0.3},
    "navigation.walk": {"can_path_over_water":false,"avoid_water":true,"avoid_damage_blocks":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    attack: {"damage":{"range_min":5,"range_max":9}},
    damage_sensor: {"triggers":{"cause":"fall","deals_damage":false}},
    knockback_resistance: {"value":1},
    balloonable: {},
    "behavior.target_when_pushed": {
      priority: 1,
      percent_chance: 5,
      entity_types: [{"filters":{"all_of":[{"test":"is_family","subject":"other","value":"player"}]}}]
    },
    "behavior.move_towards_target": {"priority":2,"speed_multiplier":0.9,"within_radius":256},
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
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:spawn": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"empty_family"}},
            deals_damage: false
          }
        ]
      },
      timer: {"looping":false,"time":5,"time_down_event":{"event":"minecraft:normal_attack"}},
      spell_effects: {
        add_effects: [{"effect":"slowness","amplifier":50,"visible":0,"ambient":0,"duration":5,"display_on_screen_animation":true}]
      }
    },
    "minecraft:normal_attack": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"empty_family"}},
            deals_damage: true
          }
        ]
      },
      timer: {"looping":false,"time":10,"time_down_event":{"event":"minecraft:roaring_attack"}},
      "behavior.melee_attack": {"priority":1,"target_dist":1,"track_target":true}
    },
    "minecraft:roaring": {
      damage_sensor: {
        triggers: [
          {
            on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"empty_family"}},
            deals_damage: true
          }
        ]
      },
      spawn_entity: {
        min_wait_time: 0.9,
        max_wait_time: 0.9,
        num_to_spawn: 1,
        single_use: true,
        spawn_event: "minecraft:timer",
        spawn_entity: "dec:elf_of_leaves"
      },
      "behavior.knockback_roar": {
        priority: 1,
        duration: 1.2,
        attack_time: 0.5,
        knockback_damage: 6,
        knockback_strength: 3,
        knockback_range: 4,
        damage_filters: {"test":"is_family","subject":"other","operator":"!=","value":"monster"},
        on_roar_end: {"event":"minecraft:normal_attack"},
        cooldown_time: 0.1
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:entity_spawned": {"sequence":[{},{"add":{"component_groups":["minecraft:spawn"]}}]},
    "minecraft:roaring_attack": {"remove":{"component_groups":["minecraft:normal_attack"]},"add":{"component_groups":["minecraft:roaring"]}},
    "minecraft:normal_attack": {
      add: {"component_groups":["minecraft:normal_attack"]},
      remove: {"component_groups":["minecraft:roaring","minecraft:spawn"]}
    }
  }
};
