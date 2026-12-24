/** dec:simple_glider 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:simple_glider",
  version: "1.12.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {"runtime_identifier":"minecraft:chicken"},
  base: {
    loot: {"table":"loot_tables/entities/simple_glider.json"},
    "navigation.walk": {"can_path_over_water":true},
    "behavior.controlled_by_player": {"priority":0},
    input_ground_controlled: {},
    boostable: {
      speed_multiplier: 1.2,
      duration: 10,
      boost_items: [{"item":"dec:paraffin_bucket","damage":1,"replace_item":"bucket"}]
    },
    rideable: {
      seat_count: 1,
      interact_text: "action.interact.ride.minecart",
      pull_in_entities: false,
      seats: {"position":[0,0.1,-0.2]}
    },
    healable: {
      items: [
        {"item":"dec:steel_ingot","heal_amount":20},
        {"item":"minecraft:iron_ingot","heal_amount":4},
        {"item":"minecraft:copper_ingot","heal_amount":4}
      ]
    },
    damage_sensor: {"triggers":{"cause":"fall","deals_damage":false}},
    health: {"value":20,"max":20},
    is_stackable: {},
    type_family: {"family":["simple_car","inanimate"]},
    movement: {"value":0.2},
    collision_box: {"width":0.98,"height":0.7},
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {},
  events: {}
};
