/** dec:brown_bear 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:brown_bear",
  version: "1.14.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:polar_bear"},
  base: {
    type_family: {"family":["browm_bear","bear","mob"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    health: {"value":{"range_min":30,"range_max":40}},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    rideable: {"seat_count":1,"family_types":["zombie"],"seats":{"position":[0,1.4,0]}},
    collision_box: {"width":1.3,"height":1.4},
    movement: {"value":0.28},
    water_movement: {"drag_factor":0.8},
    "navigation.walk": {"can_path_over_water":true,"avoid_damage_blocks":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    follow_range: {"value":32},
    "behavior.float": {"priority":0},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.random_stroll": {"priority":5},
    "behavior.look_at_player": {"priority":6,"target_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":7},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    leashable: {"soft_distance":4,"hard_distance":6,"max_distance":10}
  },
  groups: {
    "minecraft:baby_tamed": {
      health: {"value":30,"max":30},
      is_tamed: {},
      leashable: {
        soft_distance: 4,
        hard_distance: 6,
        max_distance: 10,
        on_leash: {"event":"minecraft:on_leash","target":"self"},
        on_unleash: {"event":"minecraft:on_unleash","target":"self"}
      },
      "behavior.follow_owner": {"priority":6,"speed_multiplier":1,"start_distance":10,"stop_distance":2},
      sittable: {},
      is_baby: {},
      scale: {"value":0.5},
      ageable: {
        duration: 1200,
        feed_items: [{"item":"fish","growth":0.05},{"item":"salmon","growth":0.07}],
        grow_up: {"event":"minecraft:ageable_grow_up_tamed","target":"self"}
      }
    },
    "minecraft:brown_bear_saddled": {
      is_saddled: {},
      loot: {"table":"loot_tables/entities/brown_bear_saddled.json"},
      input_ground_controlled: {},
      "behavior.controlled_by_player": {"priority":0}
    },
    "minecraft:brown_bear_unsaddled": {
      interact: {
        interactions: [
          {
            on_interact: {
              filters: {"test":"has_equipment","subject":"other","domain":"hand","value":"saddle"},
              event: "minecraft:on_saddled"
            },
            use_item: true,
            play_sounds: "saddle",
            interact_text: "action.interact.saddle"
          }
        ]
      }
    },
    "minecraft:adult_tamed": {
      movement: {"value":0.15},
      health: {"value":50,"max":50},
      healable: {"items":[{"item":"minecraft:fish","heal_amount":4},{"item":"minecraft:salmon","heal_amount":4}]},
      is_tamed: {},
      rideable: {
        seat_count: 1,
        family_types: ["player"],
        interact_text: "action.interact.ride.brown_bear",
        seats: {"position":[0,1.3,-0.2]}
      },
      scale: {"value":1},
      leashable: {
        soft_distance: 4,
        hard_distance: 6,
        max_distance: 10,
        on_leash: {"event":"minecraft:on_leash","target":"self"},
        on_unleash: {"event":"minecraft:on_unleash","target":"self"}
      },
      "behavior.stomp_attack": {"priority":3,"track_target":true,"require_complete_path":true},
      "behavior.follow_owner": {"priority":4,"speed_multiplier":1,"start_distance":8,"stop_distance":2},
      "behavior.breed": {"priority":2,"speed_multiplier":1},
      sittable: {}
    },
    "minecraft:baby": {
      is_baby: {},
      scale: {"value":0.5},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:ageable_grow_up","target":"self"}},
      "behavior.follow_parent": {"priority":4,"speed_multiplier":1.25}
    },
    "minecraft:baby_wild": {
      attack: {"damage":8},
      tameable: {"probability":0.08,"tame_items":"salmon","tame_event":{"event":"minecraft:on_tame","target":"self"}},
      on_target_acquired: {"event":"minecraft:on_scared","target":"self"},
      "behavior.nearest_attackable_target": {
        priority: 4,
        entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":16}],
        must_see: false
      }
    },
    "minecraft:baby_scared": {
      angry: {
        duration: 1,
        broadcast_anger: true,
        broadcast_range: 41,
        calm_event: {"event":"minecraft:baby_on_calm","target":"self"}
      }
    },
    "minecraft:adult": {
      experience_reward: {"on_death":"query.last_hit_by_player ? Math.Random(1,3) : 0"},
      loot: {"table":"loot_tables/entities/brown_bear.json"}
    },
    "minecraft:adult_wild": {
      on_target_acquired: {"event":"minecraft:on_anger","target":"self"},
      on_friendly_anger: {"event":"minecraft:on_anger","target":"self"},
      "behavior.nearest_attackable_target": {
        priority: 4,
        entity_types: [{"filters":{"test":"is_family","subject":"other","value":"fox"},"max_dist":16}],
        must_see: false
      }
    },
    "minecraft:adult_hostile": {
      attack: {"damage":8},
      angry: {
        duration: 500,
        broadcast_anger: false,
        broadcast_range: 20,
        calm_event: {"event":"minecraft:on_calm","target":"self"}
      },
      "behavior.stomp_attack": {"priority":1,"track_target":true,"require_complete_path":true}
    }
  },
  events: {
    "minecraft:on_tame": {
      remove: {"component_groups":["minecraft:baby","minecraft:baby_wild","minecraft:baby_scared"]},
      add: {"component_groups":["minecraft:baby_tamed"]}
    },
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":9,"add":{"component_groups":["minecraft:adult","minecraft:adult_wild"]}},
        {"weight":1,"add":{"component_groups":["minecraft:baby","minecraft:baby_wild"]}}
      ]
    },
    "minecraft:entity_born": {"add":{"component_groups":["minecraft:baby","minecraft:baby_wild"]}},
    "minecraft:ageable_grow_up": {
      remove: {"component_groups":["minecraft:baby","minecraft:baby_wild","minecraft:baby_scared"]},
      add: {"component_groups":["minecraft:adult","minecraft:adult_wild"]}
    },
    "minecraft:ageable_grow_up_tamed": {
      remove: {"component_groups":["minecraft:baby_tamed"]},
      add: {"component_groups":["minecraft:adult_tamed","minecraft:brown_bear_unsaddled"]}
    },
    "minecraft:on_saddled": {
      remove: {"component_groups":["minecraft:brown_bear_unsaddled"]},
      add: {"component_groups":["minecraft:brown_bear_saddled"]}
    },
    "minecraft:on_calm": {"remove":{"component_groups":["minecraft:adult_hostile"]},"add":{"component_groups":["minecraft:adult_wild"]}},
    "minecraft:on_anger": {"remove":{"component_groups":["minecraft:adult_wild"]},"add":{"component_groups":["minecraft:adult_hostile"]}},
    "minecraft:baby_on_calm": {"remove":{"component_groups":["minecraft:baby_scared"]},"add":{"component_groups":["minecraft:baby_wild"]}},
    "minecraft:on_scared": {"remove":{"component_groups":["minecraft:baby_wild"]},"add":{"component_groups":["minecraft:baby_scared"]}}
  }
};
