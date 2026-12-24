/** dec:predators 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:predators",
  version: "1.13.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {
    runtime_identifier: "minecraft:bat",
    scripts: {"animate":[{"summon":"query.variant == 1"},{"attack":"query.variant == 0"}]},
    animations: {"summon":"animation.predators.summon","attack":"animation.predators.attack"}
  },
  base: {
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    fire_immune: true,
    experience_reward: {"on_death":"query.last_hit_by_player ? 200 : 0"},
    type_family: {"family":["bat","predators","monster","boss","mob"]},
    loot: {"table":"loot_tables/entities/predators.json"},
    nameable: {},
    health: {"value":300,"max":300},
    physics: {"has_gravity":false},
    attack: {"damage":12},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":false},
    collision_box: {"width":2.5,"height":4.5},
    movement: {"value":1},
    follow_range: {"value":256,"max":256},
    boss: {"should_darken_sky":false,"name":"boss.dec:predators.name","hud_range":64},
    "behavior.nearest_attackable_target": {
      priority: 1,
      within_radius: 256,
      reselect_targets: true,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64}],
      must_see: false,
      must_see_forget_duration: 0.5,
      scan_interval: 5,
      target_search_height: 80
    }
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:spawn": {"timer":{"looping":false,"time":5,"time_down_event":{"event":"minecraft:change_attack"}}},
    "minecraft:summon_mode": {"variant":{"value":1},"timer":{"looping":false,"time":5,"time_down_event":{"event":"minecraft:change_attack"}}},
    "minecraft:attack_mode": {
      variant: {"value":0},
      "movement.glide": {"start_speed":0.8,"speed_when_turning":0.6},
      "behavior.swoop_attack": {"priority":2,"delay_range":[5,5]},
      "behavior.circle_around_anchor": {
        priority: 3,
        radius_range: [5,9],
        radius_change_chance: 150,
        height_above_target_range: [3,6],
        height_offset_range: [-4,5],
        height_change_chance: 250,
        goal_radius: 1
      },
      timer: {"looping":false,"time":20,"time_down_event":{"event":"minecraft:change_attack"}}
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:spawn"]}},
    "minecraft:change_attack": {
      sequence: [
        {
          randomize: [
            {
              weight: 1,
              remove: {"component_groups":["minecraft:summon_mode","minecraft:attack_mode","minecraft:spawn"]},
              add: {"component_groups":["minecraft:summon_mode"]}
            },
            {
              weight: 1,
              remove: {"component_groups":["minecraft:summon_mode","minecraft:attack_mode","minecraft:spawn"]},
              add: {"component_groups":["minecraft:attack_mode"]}
            }
          ]
        }
      ]
    }
  }
};
