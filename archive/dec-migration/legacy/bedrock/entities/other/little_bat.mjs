/** dec:little_bat 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:little_bat",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    runtime_identifier: "minecraft:bat",
    scripts: {"animate":["disappear"]},
    animations: {"disappear":"animation.disappear.10s"}
  },
  base: {
    tameable: {"probability":1,"tame_items":["diamond"],"tame_event":{"event":"minecraft:on_tame","target":"self"}},
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {
          on_damage: {"filters":{"all_of":[{"test":"has_damage","value":"fatal"}]},"event":"minecraft:disappear"},
          deals_damage: false
        }
      ]
    },
    type_family: {"family":["mob","villager","little_bat","player"]},
    nameable: {},
    health: {"value":5,"max":5},
    physics: {"has_gravity":false},
    attack: {"damage":6},
    breathable: {"totalSupply":15,"suffocateTime":0,"breathesAir":true,"breathesWater":false},
    collision_box: {"width":0.4,"height":0.72},
    movement: {"value":6},
    "movement.glide": {"start_speed":0.1,"speed_when_turning":0.2},
    follow_range: {"value":64,"max":64},
    "behavior.nearest_attackable_target": {
      priority: 1,
      within_radius: 64,
      reselect_targets: true,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"monster"},"max_dist":64}],
      must_see: false,
      must_see_forget_duration: 0.5,
      scan_interval: 5,
      target_search_height: 80
    },
    "behavior.swoop_attack": {"priority":2,"delay_range":[3,3]},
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
  groups: {
    "minecraft:tame": {
      "behavior.owner_hurt_by_target": {"priority":1},
      "behavior.owner_hurt_target": {"priority":2},
      is_tamed: {},
      "behavior.follow_owner": {"priority":2,"speed_multiplier":1,"start_distance":5,"stop_distance":1}
    },
    "minecraft:despawn": {"instant_despawn":{}}
  },
  events: {
    "minecraft:disappear": {
      queue_command: {"command":["particle dec:summon_staff_spawn_disappear ~~~","event entity @s minecraft:despawn"]}
    },
    "minecraft:on_tame": {"add":{"component_groups":["minecraft:tame"]}},
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}}
  }
};
