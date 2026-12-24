/** minecraft:ghast 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "minecraft:ghast",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    breathable: {"total_supply":15,"suffocate_time":0},
    fire_immune: {},
    nameable: {},
    health: {"value":{"range_min":8,"range_max":15}},
    collision_box: {"width":4,"height":4},
    movement: {"value":0.03},
    "navigation.float": {"can_path_over_water":true},
    "behavior.float_wander": {"priority":2,"must_reach":true},
    can_fly: {},
    loot: {"table":"loot_tables/entities/ghast.json"},
    shooter: {"def":"minecraft:fireball"},
    type_family: {"family":["ghast","monster","mob"]},
    damage_sensor: {"triggers":{"cause":"fall","deals_damage":false}},
    "jump.static": {},
    despawn: {"despawn_from_distance":{}},
    "behavior.float": {"priority":0},
    "behavior.ranged_attack": {"priority":1,"attack_radius":64,"charge_shoot_trigger":2,"charge_charged_trigger":1},
    follow_range: {"value":64,"max":64},
    "behavior.hurt_by_target": {"priority":1},
    "behavior.nearest_attackable_target": {
      priority: 2,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":28}],
      must_see: true
    },
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:ghast_baby": {
      experience_reward: {"on_death":"query.last_hit_by_player ? 8 + (query.equipment_count * Math.Random(1,3)) : 0"},
      is_baby: {},
      scale_by_age: {"start_scale":0.5,"end_scale":1},
      ageable: {"duration":1200,"grow_up":{"event":"minecraft:grow_up","target":"self"}},
      movement: {"value":0.033}
    },
    "minecraft:ghast_adult": {
      experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(1,3)) : 0"},
      movement: {"value":0.03}
    }
  },
  events: {
    "minecraft:grow_up": {"remove":{"component_groups":["minecraft:ghast_baby"]},"add":{"component_groups":["minecraft:ghast_adult"]}},
    "minecraft:entity_spawned": {
      randomize: [
        {"weight":70,"remove":{},"add":{"component_groups":["minecraft:ghast_adult"]}},
        {"weight":25,"remove":{},"add":{"component_groups":["minecraft:ghast_baby"]}}
      ]
    }
  }
};
