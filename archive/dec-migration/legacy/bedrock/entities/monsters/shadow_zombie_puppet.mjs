/** dec:shadow_zombie_puppet 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:shadow_zombie_puppet",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    explode: {"fuseLength":10,"fuseLit":true,"power":0,"causesFire":false},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"shadow"},"max_dist":64}
    },
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"shadow"}},"deals_damage":false}
      ]
    },
    follow_range: {"value":64,"max":64},
    nameable: {},
    type_family: {"family":["shadow","zombie","undead","monster","mob","puppet"]},
    collision_box: {"width":0.6,"height":1.9},
    despawn: {"despawn_from_distance":{}},
    "movement.basic": {},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_walk":true,"can_break_doors":true},
    "annotation.break_door": {},
    "jump.static": {},
    can_climb: {},
    health: {"value":30,"max":30},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":true,"breathes_water":true},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":true},
    attack: {"damage":5,"effect_name":"blindness","effect_duration":5},
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":7,"look_distance":6,"probability":0.02},
    "behavior.random_look_around": {"priority":7},
    movement: {"value":0.25},
    "behavior.nearest_attackable_target": {
      priority: 0,
      within_radius: 64,
      reselect_targets: true,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"snowgolem"},
              {"test":"is_family","subject":"other","value":"irongolem"}
            ]
          },
          max_dist: 64
        },
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 64,
          must_see: false
        }
      ],
      must_see: true
    },
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {"minecraft:timer":{"add":{"component_groups":["minecraft:timer"]}}}
};
