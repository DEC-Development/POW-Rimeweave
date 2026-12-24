/** dec:ash_bomb 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ash_bomb",
  version: "1.16.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    "behavior.summon_entity": {
      priority: 2,
      summon_choices: [
        {
          min_activation_range: 3,
          weight: 1,
          cooldown_time: 2,
          cast_duration: 2,
          start_sound_event: "cast.spell",
          sequence: [
            {
              shape: "line",
              target: "self",
              base_delay: 1,
              delay_per_summon: 0.3,
              num_entities_spawned: 10,
              entity_type: "dec:blackstone_thorn",
              size: 20,
              entity_lifespan: 5
            }
          ]
        }
      ]
    },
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
          max_dist: 64
        },
        {
          filters: {
            all_of: [
              {"test":"is_family","subject":"other","value":"villager"},
              {"test":"has_component","subject":"other","operator":"!=","value":"minecraft:is_baby"}
            ]
          },
          max_dist: 64
        }
      ],
      must_see: false
    },
    type_family: {"family":["monster","mob","ash"]},
    knockback_resistance: {"value":1},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"ash"},"max_dist":64}
    },
    damage_sensor: {"triggers":[{"cause":"fall","deals_damage":false}]},
    health: {"value":10,"max":10},
    collision_box: {"width":1,"height":0.5},
    physics: {},
    pushable: {"is_pushable":false,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {}
};
