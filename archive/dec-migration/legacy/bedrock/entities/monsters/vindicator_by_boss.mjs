/** dec:vindicator_by_boss 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:vindicator_by_boss",
  version: "1.13.0",
  egg: false,
  summon: false,
  experimental: false,
  settings: {},
  base: {
    type_family: {"family":["vindicator","monster","illager","mob"]},
    variant: {"value":0},
    breathable: {"total_supply":15,"suffocate_time":0},
    collision_box: {"width":0.6,"height":1.9},
    despawn: {"despawn_from_distance":{}},
    health: {"value":24,"max":24},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    attack: {"damage":4},
    movement: {"value":0.35},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    follow_range: {"value":64},
    equipment: {"table":"loot_tables/entities/vindicator_gear.json"},
    "behavior.float": {"priority":0},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
    "behavior.random_stroll": {"priority":9,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":10,"look_distance":8,"probability":0.02},
    "behavior.hurt_by_target": {"priority":1},
    on_target_acquired: {"event":"minecraft:become_aggro","target":"self"},
    on_target_escape: {"event":"minecraft:stop_aggro","target":"self"},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:vindicator_aggro": {"angry":{"duration":-1,"broadcast_anger":false,"calm_event":{"event":"minecraft:stop_aggro","target":"self"}}},
    "minecraft:default_targeting": {
      "behavior.nearest_attackable_target": {
        priority: 2,
        within_radius: 12,
        must_see: true,
        must_see_forget_duration: 40,
        entity_types: [
          {
            filters: {
              any_of: [
                {"test":"is_family","subject":"other","value":"player"},
                {"test":"is_family","subject":"other","value":"snowgolem"},
                {"test":"is_family","subject":"other","value":"irongolem"},
                {"test":"is_family","subject":"other","value":"wandering_trader"}
              ]
            },
            max_dist: 12
          },
          {
            filters: {
              all_of: [
                {"test":"is_family","subject":"other","value":"villager"},
                {"test":"has_component","subject":"other","operator":"!=","value":"minecraft:is_baby"}
              ]
            },
            max_dist: 12
          }
        ]
      }
    },
    "minecraft:illager_squad_captain": {
      is_illager_captain: {},
      variant: {"value":1},
      equipment: {
        table: "loot_tables/entities/vindicator_captain_equipment.json",
        slot_drop_chance: [{"slot":"slot.armor.chest","drop_chance":0}]
      },
      damage_sensor: {
        triggers: {
          on_damage: {
            filters: {"all_of":[{"test":"has_damage","value":"fatal"},{"test":"is_family","subject":"other","value":"player"}]},
            event: "minecraft:gain_bad_omen",
            target: "other"
          }
        }
      }
    },
    "minecraft:patrol_captain": {
      is_illager_captain: {},
      variant: {"value":1},
      equipment: {
        table: "loot_tables/entities/vindicator_captain_equipment.json",
        slot_drop_chance: [{"slot":"slot.armor.chest","drop_chance":0}]
      },
      damage_sensor: {
        triggers: {
          on_damage: {
            filters: {"all_of":[{"test":"has_damage","value":"fatal"},{"test":"is_family","subject":"other","value":"player"}]},
            event: "minecraft:gain_bad_omen",
            target: "other"
          }
        }
      },
      "behavior.move_to_random_block": {"priority":5,"speed_multiplier":0.55,"within_radius":8,"block_distance":512}
    },
    "minecraft:patrol_follower": {"behavior.follow_target_captain":{"priority":5,"speed_multiplier":0.8,"within_radius":64,"follow_distance":5}}
  },
  events: {
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:default_targeting"]}},
    "minecraft:spawn_as_patrol_follower": {"add":{"component_groups":["minecraft:default_targeting","minecraft:patrol_follower"]}},
    "minecraft:become_aggro": {"add":{"component_groups":["minecraft:vindicator_aggro"]}},
    "minecraft:stop_aggro": {"remove":{"component_groups":["minecraft:vindicator_aggro"]}},
    "minecraft:spawn_for_raid": {"add":{"component_groups":["minecraft:default_targeting","minecraft:raid_configuration"]}},
    "minecraft:spawn_as_illager_captain": {"add":{"component_groups":["minecraft:illager_squad_captain"]}},
    "minecraft:promote_to_illager_captain": {
      add: {"component_groups":["minecraft:illager_squad_captain"]},
      remove: {"component_groups":["minecraft:patrol_follower"]}
    },
    "minecraft:promote_to_patrol_captain": {
      add: {"component_groups":["minecraft:patrol_captain"]},
      remove: {"component_groups":["minecraft:patrol_follower"]}
    }
  }
};
