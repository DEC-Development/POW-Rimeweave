/** dec:entity_soul_1 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:entity_soul_1",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"soul"}},"deals_damage":false}
      ]
    },
    type_family: {"family":["undead","monster","soul","entity_soul","boss","mob"]},
    boss: {"should_darken_sky":false,"name":"boss.dec:entity_soul.name","hud_range":64},
    breathable: {"totalSupply":15,"suffocateTime":0},
    nameable: {},
    health: {"value":100,"max":100},
    collision_box: {"width":0.6,"height":1.8},
    knockback_resistance: {"value":1},
    movement: {"value":0.5},
    "navigation.walk": {"can_path_over_water":true,"can_pass_doors":true,"can_open_doors":true,"avoid_water":true},
    "movement.basic": {},
    fire_immune: true,
    "jump.static": {},
    can_climb: {},
    "behavior.float": {"priority":20},
    "behavior.summon_entity": {
      priority: 7,
      summon_choices: [
        {
          weight: 5,
          cooldown_time: 2,
          cast_duration: 1,
          particle_color: "#FFB3B3CC",
          sequence: [
            {
              shape: "circle",
              target: "self",
              base_delay: 2,
              num_entities_spawned: 2,
              entity_type: "dec:real_soul",
              summon_cap: 8,
              summon_cap_radius: 16,
              size: 8,
              entity_lifespan: 40,
              sound_event: "prepare.summon"
            }
          ]
        },
        {
          weight: 3,
          cooldown_time: 1,
          cast_duration: 1,
          particle_color: "#FFB3B3CC",
          sequence: [
            {
              shape: "circle",
              target: "self",
              base_delay: 1,
              num_entities_spawned: 4,
              entity_type: "dec:soul_soldier",
              summon_cap: 8,
              summon_cap_radius: 16,
              size: 3,
              entity_lifespan: 20,
              sound_event: "prepare.summon"
            }
          ]
        },
        {
          weight: 3,
          cooldown_time: 0,
          cast_duration: 0.5,
          particle_color: "#FFB3B3CC",
          sequence: [
            {
              shape: "circle",
              target: "self",
              base_delay: 2,
              num_entities_spawned: 3,
              entity_type: "dec:soul",
              summon_cap: 8,
              summon_cap_radius: 16,
              size: 2,
              entity_lifespan: 20,
              sound_event: "prepare.summon"
            }
          ]
        }
      ]
    },
    "behavior.random_stroll": {"priority":8,"speed_multiplier":0.6},
    "behavior.nearest_attackable_target": {
      priority: 2,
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
          max_dist: 20
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"has_component","subject":"other","operator":"!=","value":"minecraft:is_baby"}
            ]
          },
          max_dist: 20
        }
      ],
      must_see: true
    },
    "behavior.look_at_player": {"priority":9,"look_distance":3,"probability":1},
    "behavior.look_at_entity": {"priority":10,"look_distance":8,"filters":{"test":"is_family","subject":"other","value":"mob"}},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"soul"},"max_dist":64}
    },
    physics: {},
    follow_range: {"value":256}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:summon_by_boss": {
      damage_sensor: {
        triggers: [
          {"cause":"fall","deals_damage":false},
          {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"soul"}},"deals_damage":false},
          {
            on_damage: {"filters":{"all_of":[{"test":"has_damage","value":"fatal"}]},"event":"minecraft:attack_boss"},
            deals_damage: true
          }
        ]
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:entity_spawned": {},
    "minecraft:attack_boss": {
      queue_command: {"command":["event entity @e[c=1,r=64,type=dec:escaped_soul_2] minecraft:can_be_attacked"],"target":"self"}
    },
    "minecraft:summon_by_boss": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:summon_by_boss"]}}
  }
};
