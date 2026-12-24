/** dec:archer 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:archer",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:pillager"},
  base: {
    "behavior.move_through_village": {"priority":10,"speed_multiplier":0.6,"only_at_night":true},
    "behavior.move_towards_restriction": {"priority":9,"speed_multiplier":1},
    dweller: {
      dwelling_type: "village",
      dweller_role: "defender",
      update_interval_base: 60,
      update_interval_variant: 40,
      can_find_poi: false,
      can_migrate: true,
      first_founding_reward: 0
    },
    "behavior.stroll_towards_village": {"priority":11,"speed_multiplier":1.3,"goal_radius":128,"cooldown_time":0,"search_range":1028,"start_chance":1},
    "behavior.ranged_attack": {"priority":4,"attack_interval_min":1,"attack_interval_max":1,"attack_radius":16},
    shooter: {"type":"Arrow","def":"minecraft:arrow"},
    "behavior.defend_village_target": {
      priority: 1,
      entity_types: {"filters":{"any_of":[{"test":"is_family","subject":"other","operator":"!=","value":"villager"}]}}
    },
    experience_reward: {
      on_death: "query.last_hit_by_player ? (query.is_baby ? 12 : 5) + (Math.die_roll(query.equipment_count,1,3)) : 0"
    },
    collision_box: {"width":0.6,"height":1.9},
    type_family: {"family":["archer","villager","mob"]},
    variant: {"value":0},
    breathable: {"total_supply":15,"suffocate_time":0},
    health: {"value":24,"max":24},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    movement: {"value":0.35},
    "navigation.walk": {"can_path_over_water":true,"can_pass_doors":true,"can_open_doors":true,"avoid_water":false},
    "movement.basic": {},
    "jump.static": {},
    nameable: {},
    equipment: {"table":"loot_tables/entities/archer_gear.json"},
    "behavior.float": {"priority":0},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"villager"}}
    },
    "behavior.nearest_attackable_target": {
      priority: 2,
      within_radius: 16,
      reselect_targets: true,
      entity_types: [
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"monster"},
              {"test":"is_family","subject":"other","operator":"!=","value":"creeper"}
            ]
          },
          within_default: 10
        }
      ],
      must_see: true
    },
    "behavior.random_stroll": {"priority":7,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":8,"look_distance":8},
    "behavior.random_look_around": {"priority":8},
    "behavior.charge_held_item": {"priority":3,"items":["minecraft:arrow"]},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true},
    follow_range: {"value":64}
  },
  groups: {},
  events: {}
};
