/** dec:ash_horse_head 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ash_horse_head",
  version: "1.16.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    scripts: {"animate":["drop_thorn","teleport"]},
    animations: {"drop_thorn":"animation.ash_horse_head.drop_thorn","teleport":"animation.ash_horse_head.teleport"}
  },
  base: {
    scale_by_age: {"start_scale":1,"end_scale":2},
    ageable: {"duration":10},
    shooter: {"def":"dec:ash_energy"},
    "behavior.ranged_attack": {
      priority: 4,
      burst_shots: 7,
      burst_interval: 0.5,
      charge_charged_trigger: 0,
      charge_shoot_trigger: 1,
      attack_interval_min: 1,
      attack_interval_max: 2,
      attack_radius: 64
    },
    loot: {"table":"loot_tables/entities/ash_horse_head.json"},
    knockback_resistance: {"value":1},
    boss: {"should_darken_sky":false,"name":"boss.dec:ash_horse_head.name","hud_range":32},
    experience_reward: {"on_death":"query.last_hit_by_player ? 300 : 0"},
    breathable: {"total_supply":15,"suffocate_time":0},
    fire_immune: {},
    nameable: {},
    health: {"value":150,"max":150},
    collision_box: {"width":1,"height":1},
    movement: {"value":0.01},
    "navigation.float": {"can_path_over_water":true},
    "behavior.float_wander": {"priority":2,"must_reach":true},
    can_fly: {},
    type_family: {"family":["monster","ash_horse_head","boss","undead","mob","ash"]},
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"frozen"}},"deals_damage":false}
      ]
    },
    "jump.static": {},
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    "behavior.float": {"priority":0},
    follow_range: {"value":64,"max":64},
    on_death: {"event":"minecraft:next","target":"self"},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"frozen"},"max_dist":64}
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
        }
      ],
      must_see: true
    },
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {
    "minecraft:next": {"queue_command":{"command":["summon dec:ash_monster ~~~","summon dec:ash_monster ~~~"],"target":"self"}},
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:entity_spawned": {}
  }
};
