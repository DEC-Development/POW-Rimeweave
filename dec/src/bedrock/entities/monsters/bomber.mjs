/** dec:bomber 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:bomber",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    fire_immune: {},
    hurt_on_condition: {
      damage_conditions: [
        {"filters":{"test":"in_water_or_rain","operator":"==","value":true},"cause":"drowning","damage_per_tick":1},
        {"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":1}
      ]
    },
    experience_reward: {"on_death":"query.last_hit_by_player ? 5 + (query.equipment_count * Math.Random(1,3)) : 0"},
    equip_item: {},
    collision_box: {"width":0.6,"height":1.9},
    type_family: {"family":["nether","bomber","undead","monster","mob"]},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_water":true},
    health: {"value":{"range_min":18,"range_max":30}},
    loot: {"table":"loot_tables/entities/bomber.json"},
    movement: {"value":0.25},
    "navigation.walk": {"is_amphibious":true,"avoid_sun":false,"avoid_water":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    nameable: {},
    equipment: {
      table: "loot_tables/entities/zombie_equipment.json",
      slot_drop_chance: [
        {"slot":"slot.weapon.mainhand","drop_chance":0.0005},
        {"slot":"slot.armor.head","drop_chance":0.0005},
        {"slot":"slot.armor.chestplate","drop_chance":0.0005},
        {"slot":"slot.armor.leggings","drop_chance":0.0005},
        {"slot":"slot.armor.boots","drop_chance":0.0005}
      ]
    },
    shooter: {"def":"minecraft:fireball"},
    despawn: {"despawn_from_distance":{}},
    "behavior.ranged_attack": {"priority":0,"attack_interval_min":5,"attack_interval_max":5,"attack_radius":64},
    "behavior.hurt_by_target": {"priority":1},
    follow_range: {"value":64,"max":64},
    "behavior.nearest_attackable_target": {
      priority: 2,
      must_see: false,
      reselect_targets: false,
      entity_types: [
        {
          filters: {
            any_of: [
              {"test":"is_family","subject":"other","operator":"!=","value":"bomber"},
              {"test":"in_water","subject":"other","operator":"!=","value":true}
            ]
          },
          max_dist: 64
        }
      ]
    },
    "behavior.equip_item": {"priority":3},
    "behavior.pickup_items": {
      priority: 5,
      max_dist: 3,
      goal_radius: 2,
      speed_multiplier: 1,
      pickup_based_on_chance: true,
      can_pickup_any_item: true
    },
    "behavior.random_stroll": {"priority":6,"speed_multiplier":1},
    "behavior.look_at_player": {"priority":7,"look_distance":8},
    "behavior.random_look_around": {"priority":8},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {}
};
