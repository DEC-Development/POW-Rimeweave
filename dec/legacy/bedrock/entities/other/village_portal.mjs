/** dec:village_portal 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:village_portal",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {
    scripts: {"animate":["village_portal","portal"]},
    animations: {"village_portal":"animation.village_portal","portal":"animation.portal"}
  },
  base: {
    damage_sensor: {
      triggers: [
        {
          on_damage: {"filters":{"test":"is_family","subject":"other","operator":"!=","value":"empty_family"}},
          deals_damage: false
        }
      ]
    },
    health: {"value":100000,"max":100000},
    knockback_resistance: {"value":1},
    physics: {"has_gravity":false,"has_collision":false},
    collision_box: {"width":0,"height":0}
  },
  groups: {"minecraft:despawn":{"instant_despawn":{}}},
  events: {"minecraft:despawn":{"add":{"component_groups":["minecraft:despawn"]}}}
};
