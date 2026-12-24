/** dec:ash_sword 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:ash_sword",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    scale_by_age: {"start_scale":1,"end_scale":2},
    ageable: {"duration":10},
    boss: {"should_darken_sky":false,"name":"boss.dec:ash_sword.name","hud_range":32},
    experience_reward: {"on_death":"query.last_hit_by_player ? 200 : 0"},
    loot: {"table":"loot_tables/entities/ash_sword.json"},
    type_family: {"family":["ash_sword","ash","boss","undead","monster","mob"]},
    nameable: {},
    health: {"value":100,"max":100},
    physics: {"has_gravity":false},
    attack: {"damage":10},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":true},
    collision_box: {"width":1,"height":0.5},
    movement: {"value":1.7},
    "movement.glide": {"start_speed":1.6,"speed_when_turning":0.1},
    follow_range: {"value":64,"max":64},
    "behavior.nearest_attackable_target": {
      priority: 1,
      within_radius: 64,
      reselect_targets: true,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64}],
      must_see: false,
      scan_interval: 20,
      target_search_height: 160
    },
    "behavior.swoop_attack": {"priority":2,"delay_range":[0.2,0.5]},
    "behavior.circle_around_anchor": {
      priority: 3,
      radius_range: [30,30],
      radius_change_chance: 100,
      height_above_target_range: [10,20],
      height_offset_range: [-4,5],
      height_change_chance: 350,
      goal_radius: 1
    }
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {"minecraft:despawn":{"add":{"component_groups":["minecraft:despawn"]}}}
};
