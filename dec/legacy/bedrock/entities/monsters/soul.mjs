/** dec:soul 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:soul",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:vex"},
  base: {
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"soul"},"max_dist":64}
    },
    damage_sensor: {"triggers":{"on_damage":{"filters":{"test":"is_family","subject":"other","value":"soul"}},"deals_damage":false}},
    nameable: {},
    type_family: {"family":["soul","monster","undead","mob"]},
    health: {"value":15,"max":15},
    despawn: {"despawn_from_distance":{}},
    attack: {"damage":4,"effect_name":"blindness","effect_duration":1},
    collision_box: {"width":0.35,"height":0.6},
    movement: {"value":3},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    fire_immune: true,
    "behavior.float": {"priority":0},
    "behavior.charge_attack": {"priority":4},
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
    physics: {"has_gravity":false,"has_collision":false}
  },
  groups: {
    "minecraft:from_soul_blaze": {
      experience_reward: {"on_death":"query.last_hit_by_player ? 12 : 0"},
      explode: {"fuseLength":20,"fuseLit":true,"power":0,"causesFire":false},
      loot: {"table":"loot_tables/entities/soul_blaze.json"}
    },
    "minecraft:timer": {"explode":{"fuseLength":20,"fuseLit":true,"power":0,"causesFire":false}}
  },
  events: {
    "minecraft:from_summoner": {"add":{"component_groups":["minecraft:timer"]}},
    "minecraft:from_soul_blaze": {"add":{"component_groups":["minecraft:from_soul_blaze"]}}
  }
};
