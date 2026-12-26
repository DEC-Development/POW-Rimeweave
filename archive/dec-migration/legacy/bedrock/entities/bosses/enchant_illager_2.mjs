/** dec:enchant_illager_2 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:enchant_illager_2",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    boss: {"should_darken_sky":false,"name":"boss.dec:enchant_illager.name","hud_range":64},
    knockback_resistance: {"value":1},
    experience_reward: {"on_death":"query.last_hit_by_player ? 300 : 0"},
    nameable: {},
    type_family: {"family":["enchant_illager","monster","illager","mob","boss"]},
    variant: {"value":0},
    breathable: {"total_supply":15,"suffocate_time":0},
    collision_box: {"width":0.6,"height":1.9},
    health: {"value":400,"max":400},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    attack: {"damage":1},
    movement: {"value":0.3},
    "navigation.walk": {"can_path_over_water":true,"can_pass_doors":true,"can_open_doors":true,"avoid_water":false},
    "movement.basic": {},
    "jump.static": {},
    follow_range: {"value":256},
    equipment: {
      table: "loot_tables/entities/enchant_illager_gear.json",
      slot_drop_chance: [{"slot":"slot.weapon.mainhand","drop_chance":0.1}]
    },
    loot: {"table":"loot_tables/entities/enchant_illager.json"},
    "behavior.float": {"priority":0},
    "behavior.melee_attack": {"priority":3,"speed_multiplier":1,"track_target":false},
    "behavior.random_stroll": {"priority":9,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":10,"look_distance":8,"probability":0.02},
    "behavior.hurt_by_target": {
      priority: 1,
      entity_types: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"ghost"},"max_dist":64}
    },
    on_target_acquired: {"event":"minecraft:become_aggro","target":"self"},
    on_target_escape: {"event":"minecraft:stop_aggro","target":"self"},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:roar": {
      "behavior.knockback_roar": {
        priority: 1,
        duration: 2,
        attack_time: 2,
        knockback_damage: 5,
        knockback_strength: 3,
        knockback_range: 8,
        damage_filters: {"test":"is_family","subject":"other","operator":"!=","value":"monster"},
        on_roar_end: {"event":"minecraft:start_attack"},
        cooldown_time: 0.1
      }
    },
    "minecraft:vindicator_aggro": {"angry":{"duration":-1,"broadcast_anger":false,"calm_event":{"event":"minecraft:stop_aggro","target":"self"}}},
    "minecraft:default_targeting": {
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
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:entity_spawned": {"sequence":[{"add":{"component_groups":["minecraft:roar"]}}]},
    "minecraft:start_attack": {"add":{"component_groups":["minecraft:default_targeting"]},"remove":{"component_groups":["minecraft:roar"]}},
    "minecraft:become_aggro": {"add":{"component_groups":["minecraft:vindicator_aggro"]}},
    "minecraft:stop_aggro": {"remove":{"component_groups":["minecraft:vindicator_aggro"]}}
  }
};
