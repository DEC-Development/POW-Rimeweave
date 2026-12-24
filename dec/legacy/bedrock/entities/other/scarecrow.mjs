/** dec:scarecrow 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:scarecrow",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    interact: {
      interactions: [
        {
          cooldown: 0,
          use_item: false,
          hurt_item: 1,
          play_sounds: "shear",
          interact_text: "action.interact.scarecrow_resort",
          vibration: "shear",
          on_interact: {
            filters: {
              all_of: [
                {"test":"has_equipment","subject":"other","domain":"hand","value":"shears"},
                {"test":"is_family","subject":"other","value":"player"}
              ]
            },
            event: "minecraft:resort",
            target: "self"
          }
        }
      ]
    },
    health: {"value":100000,"max":100000},
    knockback_resistance: {"value":1},
    physics: {"has_gravity":true,"has_collision":true},
    collision_box: {"width":0.6,"height":1.8},
    type_family: {"family":["scarecrow"]}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:resort": {
      instant_despawn: {},
      spawn_entity: {"entities":{"min_wait_time":0,"max_wait_time":0,"spawn_item":"dec:scarecrow"}}
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:resort": {"add":{"component_groups":["minecraft:resort"]}}
  }
};
