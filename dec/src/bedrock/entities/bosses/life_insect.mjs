/** dec:life_insect 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:life_insect",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{}},
    boss: {"should_darken_sky":false,"name":"mini_boss.dec:life_insect.name","hud_range":16},
    "behavior.melee_attack": {"priority":4,"speed_multiplier":1,"track_target":true},
    type_family: {"family":["mini_boss","monster","arthropod","life_insect"]},
    experience_reward: {"on_death":"query.last_hit_by_player ? 20 : 0"},
    breathable: {"totalSupply":15,"suffocateTime":0},
    nameable: {},
    loot: {"table":"loot_tables/entities/life_insect.json"},
    health: {"value":40,"max":40},
    movement: {"value":0.3},
    "navigation.walk": {"can_path_over_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    fire_immune: true,
    attack: {"damage":7},
    collision_box: {"width":0.4,"height":0.3},
    "behavior.float": {"priority":1},
    "behavior.silverfish_merge_with_stone": {"priority":5},
    "behavior.nearest_attackable_target": {
      priority: 2,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","value":"player"},
              {"test":"is_family","subject":"other","value":"snowgolem"},
              {"test":"is_family","subject":"other","value":"irongolem"}
            ]
          },
          max_dist: 8,
          attack_interval: 10
        }
      ]
    },
    "behavior.hurt_by_target": {"priority":1,"alert_same_type":true},
    physics: {}
  },
  groups: {},
  events: {}
};
