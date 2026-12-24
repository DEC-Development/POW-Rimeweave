/** dec:everlasting_winter_shadow 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:everlasting_winter_shadow",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    despawn: {"despawn_from_distance":{"min_distance":64,"max_distance":64}},
    damage_sensor: {
      triggers: [
        {"cause":"fall","deals_damage":false},
        {"on_damage":{"filters":{"test":"is_family","subject":"other","value":"frozen"}},"deals_damage":false}
      ]
    },
    type_family: {"family":["monster","everlasting_winter_frozen","mob","frozen"]},
    health: {"value":50,"max":50},
    collision_box: {"width":0.6,"height":1.8},
    knockback_resistance: {"value":1},
    timer: {"looping":false,"time":120,"time_down_event":{"event":"minecraft:despawn"}},
    pushable: {"is_pushable":false,"is_pushable_by_piston":false},
    fire_immune: true,
    physics: {}
  },
  groups: {
    "minecraft:waiting_for_despawn": {"timer":{"looping":false,"time":0.2,"time_down_event":{"event":"minecraft:despawn"}}},
    "minecraft:despawn": {"instant_despawn":{}}
  },
  events: {
    "minecraft:despawn": {
      add: {"component_groups":["minecraft:despawn"]},
      queue_command: {"command":["particle dec:everlasting_winter_explode_particle ~~1~"]}
    },
    "minecraft:teleport_boss": {
      add: {"component_groups":["minecraft:waiting_for_despawn"]},
      queue_command: {"command":["tp @e[r=64,type=dec:everlasting_winter_ghast,c=1] ~~~"]}
    }
  }
};
