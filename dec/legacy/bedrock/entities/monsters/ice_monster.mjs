/** dec:ice_monster 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ice_monster",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    collision_box: {"width":1.2,"height":2.9},
    nameable: {},
    movement: {"value":0.25},
    type_family: {"family":["ice_monster","frozen","monster","mob"]},
    loot: {"table":"loot_tables/entities/ice_monster.json"},
    health: {"value":100,"max":100},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":8}]
    },
    attack: {"damage":15},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_break_doors":true,"avoid_portals":false},
    "annotation.break_door": {},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1.2,"track_target":true},
    "behavior.move_towards_restriction": {"priority":5,"speed_multiplier":1},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":7},
    "behavior.nearest_attackable_target": {
      priority: 2,
      within_radius: 24,
      reselect_targets: true,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"irongolem"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 24
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"has_component","subject":"other","operator":"!=","value":"minecraft:is_baby"}
            ]
          },
          max_dist: 24
        }
      ],
      must_see: true
    },
    target_nearby_sensor: {
      inside_range: 4,
      outside_range: 6,
      on_inside_range: {"event":"melee","target":"self"},
      on_outside_range: {"event":"shoot","target":"self"}
    },
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"frozen"},"max_dist":64}
    },
    damage_sensor: {
      triggers: [{"on_damage":{"filters":{"test":"is_family","subject":"other","value":"frozen"}},"deals_damage":false}]
    },
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    shoot: {
      "behavior.ranged_attack": {"charge_shoot_trigger":0.5,"charge_charged_trigger":0,"attack_radius":24},
      shooter: {"def":"dec:ice_block"}
    }
  },
  events: {"shoot":{"add":{"component_groups":["shoot"]}},"melee":{"remove":{"component_groups":["shoot"]}}}
};
