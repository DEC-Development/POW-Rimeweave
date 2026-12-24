/** dec:pumpkin_slime 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:pumpkin_slime",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:slime"},
  base: {
    despawn: {"despawn_from_distance":{}},
    "jump.static": {},
    movement: {"value":0.3},
    "behavior.slime_keep_on_jumping": {"priority":5},
    experience_reward: {"on_death":"query.last_hit_by_player ? query.variant : 5"},
    type_family: {"family":["pumpkin_monster","monster","mob","slime","swamp"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    "navigation.walk": {"can_path_over_water":true,"avoid_water":false},
    can_climb: {},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    collision_box: {"width":0.5,"height":0.5},
    health: {"value":{"range_min":20,"range_max":30}},
    attack: {"damage":6},
    on_target_acquired: {"event":"minecraft:become_aggressive","target":"self"},
    on_target_escape: {"event":"minecraft:become_calm","target":"self"},
    nameable: {},
    "behavior.slime_float": {"priority":1},
    "behavior.slime_attack": {"priority":3},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
    "behavior.slime_random_direction": {"priority":4},
    "behavior.nearest_attackable_target": {
      priority: 2,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"snowgolem"},
              {"test":"is_family","subject":"other","value":"irongolem"}
            ]
          },
          max_dist: 16
        }
      ],
      must_see: true
    },
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    },
    "minecraft:pumpkin_monster_calm": {
      "movement.jump": {"jump_delay":[0.1,0.25]},
      spell_effects: {"add_effects":[{"effect":"regeneration","amplifier":2,"visible":false,"ambient":false,"duration":7}]}
    },
    "minecraft:pumpkin_monster_aggressive": {"movement.jump":{"jump_delay":[0.1,0.25]}}
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:pumpkin_monster_calm"]}},
    "minecraft:become_calm": {"add":{"component_groups":["minecraft:pumpkin_monster_calm"]}},
    "minecraft:become_aggressive": {"add":{"component_groups":["minecraft:pumpkin_aggressive"]}}
  }
};
