/** dec:elf_of_deep 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:elf_of_deep",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:vex"},
  base: {
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"deep"}},"deals_damage":false}
      ]
    },
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(1,3)) : 0"},
    nameable: {},
    type_family: {"family":["elf_of_deep","monster","deep","mob"]},
    despawn: {"despawn_from_distance":{}},
    loot: {"table":"loot_tables/entities/elf_of_deep.json"},
    health: {"value":10,"max":10},
    attack: {"damage":1},
    collision_box: {"width":0.4,"height":0.8},
    movement: {"value":1},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    fire_immune: {},
    "behavior.float": {"priority":0},
    "behavior.nearest_attackable_target": {
      priority: 3,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"irongolem"},
              {"test":"is_family","subject":"other","value":"wandering_trader"}
            ]
          },
          max_dist: 70
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"has_component","subject":"other","operator":"!=","value":"minecraft:is_baby"}
            ]
          },
          max_dist: 70
        }
      ],
      must_see: true
    },
    "behavior.look_at_player": {"priority":9,"look_distance":6,"probability":0.02},
    "behavior.look_at_entity": {"priority":9,"look_distance":6,"probability":0.02,"filters":{"test":"is_family","subject":"other","value":"mob"}},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"deep"},"max_dist":64}
    },
    physics: {"has_gravity":false,"has_collision":false}
  },
  groups: {
    "minecraft:ranged_mode": {
      equipment: {"table":"loot_tables/entities/elf_of_deep_ranged_gear.json"},
      shooter: {"def":"dec:mind_controller"},
      "behavior.ranged_attack": {"priority":4,"attack_interval_min":1,"attack_interval_max":3,"attack_radius":15}
    },
    "minecraft:melee_mode": {
      "behavior.charge_attack": {"priority":4,"speed_multiplier":2},
      equipment: {"table":"loot_tables/entities/elf_of_deep_melee_gear.json"}
    }
  },
  events: {
    "minecraft:entity_spawned": {
      sequence: [
        {
          randomize: [
            {
              weight: 1,
              sequence: [
                {
                  randomize: [
                    {"weight":1,"add":{"component_groups":["minecraft:ranged_mode"]}},
                    {"weight":1,"add":{"component_groups":["minecraft:melee_mode"]}}
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  }
};
