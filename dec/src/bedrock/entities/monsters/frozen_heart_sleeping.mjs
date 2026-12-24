/** dec:frozen_heart_sleeping 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:frozen_heart_sleeping",
  version: "1.16.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    breathable: {"total_supply":15,"suffocate_time":0},
    nameable: {},
    health: {"value":1000000,"max":1000000},
    collision_box: {"width":1,"height":1},
    movement: {"value":0},
    type_family: {"family":["frozen_heart_sleeping","frozen_heart","monster","ghast","mob","frozen"]},
    damage_sensor: {"triggers":[{"on_damage":{"event":"minecraft:awake"}}]},
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:awake": {
      transformation: {"into":"dec:frozen_heart<minecraft:from_night_event>","transformation_sound":"mob.ghast.scream"}
    },
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"add":{"component_groups":["minecraft:from_night_event"]}},
    "minecraft:awake": {"add":{"component_groups":["minecraft:awake"]}}
  }
};
