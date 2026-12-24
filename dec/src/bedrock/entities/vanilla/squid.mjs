/** minecraft:squid 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "minecraft:squid",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    experience_reward: {"on_death":"!query.is_baby && query.last_hit_by_player ? Math.Random(1,3) : 0"},
    nameable: {},
    type_family: {"family":["squid","mob"]},
    collision_box: {"width":0.95,"height":0.95},
    health: {"value":10,"max":10},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    loot: {"table":"loot_tables/entities/squid.json"},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":false,"breathes_water":true},
    movement: {"value":0.2},
    "navigation.walk": {"can_path_over_water":true,"can_sink":false},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    leashable: {"soft_distance":4,"hard_distance":6,"max_distance":10},
    despawn: {"despawn_from_distance":{}},
    "behavior.squid_move_away_from_ground": {"priority":1},
    "behavior.squid_flee": {"priority":2},
    "behavior.squid_idle": {"priority":2},
    "behavior.squid_dive": {"priority":2},
    "behavior.squid_out_of_water": {"priority":2},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {"minecraft:squid_baby":{"is_baby":{},"scale":{"value":0.5}}},
  events: {
    "minecraft:entity_spawned": {
      randomize: [{"weight":95,"remove":{},"add":{}},{"weight":5,"remove":{},"add":{"component_groups":["minecraft:squid_baby"]}}]
    }
  }
};
