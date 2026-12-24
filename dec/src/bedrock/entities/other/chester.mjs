/** dec:chester 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:chester",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    nameable: {},
    type_family: {"family":["chester"]},
    breathable: {"total_supply":15,"suffocate_time":0},
    collision_box: {"width":0.56,"height":0.56},
    health: {"value":20,"max":20},
    hurt_on_condition: {
      damage_conditions: [{"filters":{"test":"in_lava","subject":"self","operator":"==","value":true},"cause":"lava","damage_per_tick":4}]
    },
    movement: {"value":0.3},
    "navigation.walk": {"can_path_over_water":true,"avoid_damage_blocks":true},
    "movement.basic": {},
    "jump.static": {},
    can_climb: {},
    attack: {"damage":3},
    healable: {
      items: [
        {"item":"stick","heal_amount":1},
        {"item":"planks","heal_amount":3},
        {"item":"log","heal_amount":13},
        {"item":"chest","heal_amount":20}
      ]
    },
    "behavior.float": {"priority":0},
    "behavior.mount_pathing": {"priority":1,"speed_multiplier":1.25,"target_dist":0,"track_target":true},
    "behavior.stay_while_sitting": {"priority":3},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:wild": {
      tameable: {"probability":1,"tame_items":"dec:iron_key","tame_event":{"event":"minecraft:on_tame","target":"self"}}
    },
    "minecraft:tame": {
      sittable: {},
      inventory: {"container_type":"minecart_chest","inventory_size":27,"can_be_siphoned_from":true},
      is_tamed: {},
      health: {"value":20,"max":20},
      "behavior.follow_owner": {"priority":2,"speed_multiplier":1,"start_distance":3,"stop_distance":1}
    }
  },
  events: {
    "minecraft:entity_spawned": {"add":{"component_groups":["minecraft:wild"]}},
    "minecraft:on_tame": {"remove":{"component_groups":["minecraft:wild"]},"add":{"component_groups":["minecraft:tame"]}}
  }
};
