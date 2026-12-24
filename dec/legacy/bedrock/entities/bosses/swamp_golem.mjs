/** dec:swamp_golem 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:swamp_golem",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:iron_golem"},
  base: {
    loot: {"table":"loot_tables/entities/swamp_golem.json"},
    "navigation.generic": {
      is_amphibious: true,
      can_path_over_water: false,
      can_break_doors: true,
      can_swim: false,
      can_walk: true,
      avoid_sun: true
    },
    boss: {"should_darken_sky":false,"name":"mini_boss.dec:swamp_golem.name","hud_range":16},
    type_family: {"family":["mini_boss","swamp_golem","mob","monster","golem","swamp"]},
    despawn: {"despawn_from_distance":{}},
    knockback_resistance: {"value":1},
    fire_immune: true,
    experience_reward: {"on_death":"query.last_hit_by_player ? 40 : 0"},
    nameable: {},
    health: {"value":110,"max":110},
    physics: {},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":true},
    collision_box: {"width":0.6,"height":2},
    movement: {"value":0.25},
    underwater_movement: {"value":0.12},
    follow_range: {"value":64,"max":64},
    "navigation.walk": {"can_path_over_water":false},
    "movement.basic": {},
    "jump.static": {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      within_radius: 16,
      reselect_targets: true,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"irongolem"},
              {"test":"is_family","subject":"other","value":"wandering_trader"},
              {"test":"is_family","subject":"other","value":"villager"}
            ]
          },
          max_dist: 16
        }
      ],
      must_see: true
    },
    "behavior.random_stroll": {"priority":7,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":8,"look_distance":8},
    "behavior.random_look_around": {"priority":8}
  },
  groups: {
    "minecraft:spurt_mode": {
      timer: {"looping":false,"time":1,"time_down_event":{"event":"minecraft:spurt_change_attack"}},
      spawn_entity: {"min_wait_time":0,"max_wait_time":0,"num_to_spawn":20,"single_use":true,"spawn_entity":"dec:poison_powder"}
    },
    "minecraft:ranged_mode": {
      timer: {"looping":false,"time":5,"time_down_event":{"event":"minecraft:change_attack"}},
      shooter: {"type":"PoisonSpit","def":"dec:poison_spit"},
      "behavior.ranged_attack": {"attack_interval_min":1,"attack_interval_max":1,"attack_radius":8,"burst_shots":2}
    },
    "minecraft:attack_mode": {
      "behavior.melee_attack": {"priority":4,"target_dist":1.2,"speed_multiplier":1,"track_target":true},
      attack: {"damage":{"range_min":5,"range_max":7}},
      timer: {"looping":false,"time":10,"time_down_event":{"event":"minecraft:change_attack"}}
    }
  },
  events: {
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":1,"add":{"component_groups":["minecraft:ranged_mode"]}},
        {"weight":1,"add":{"component_groups":["minecraft:attack_mode"]}}
      ]
    },
    "minecraft:change_attack": {
      randomize: [
        {
          weight: 1,
          remove: {"component_groups":["minecraft:ranged_mode","minecraft:attack_mode"]},
          add: {"component_groups":["minecraft:ranged_mode"]}
        },
        {
          weight: 1,
          remove: {"component_groups":["minecraft:ranged_mode","minecraft:attack_mode"]},
          add: {"component_groups":["minecraft:attack_mode"]}
        },
        {
          weight: 2,
          remove: {"component_groups":["minecraft:ranged_mode","minecraft:attack_mode"]},
          add: {"component_groups":["minecraft:spurt_mode"]},
          queue_command: {"command":["tp ~~~ ~ -180","effect @s regeneration 5"]}
        }
      ]
    },
    "minecraft:spurt_change_attack": {
      randomize: [
        {
          weight: 1,
          remove: {"component_groups":["minecraft:spurt_mode"]},
          add: {"component_groups":["minecraft:ranged_mode"]}
        },
        {
          weight: 1,
          remove: {"component_groups":["minecraft:spurt_mode"]},
          add: {"component_groups":["minecraft:attack_mode"]}
        }
      ]
    }
  }
};
