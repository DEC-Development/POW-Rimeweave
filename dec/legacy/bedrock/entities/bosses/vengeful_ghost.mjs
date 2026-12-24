/** dec:vengeful_ghost 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "dec:vengeful_ghost",
  version: "1.16.0",
  egg: true,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    boss: {"should_darken_sky":false,"name":"mini_boss.dec:vengeful_ghost.name","hud_range":16},
    "behavior.pickup_items": {
      priority: 6,
      max_dist: 3,
      goal_radius: 2,
      speed_multiplier: 1,
      pickup_based_on_chance: true,
      can_pickup_any_item: true
    },
    "behavior.equip_item": {"priority":2},
    shareables: {
      items: [
        {"item":"minecraft:netherite_sword","want_amount":1,"surplus_amount":1,"priority":0},
        {"item":"minecraft:diamond_sword","want_amount":1,"surplus_amount":1,"priority":1},
        {"item":"minecraft:iron_sword","want_amount":1,"surplus_amount":1,"priority":2},
        {"item":"minecraft:stone_sword","want_amount":1,"surplus_amount":1,"priority":3},
        {"item":"minecraft:golden_sword","want_amount":1,"surplus_amount":1,"priority":4},
        {"item":"minecraft:wooden_sword","want_amount":1,"surplus_amount":1,"priority":5},
        {"item":"minecraft:netherite_helmet","want_amount":1,"surplus_amount":1,"priority":0},
        {"item":"minecraft:diamond_helmet","want_amount":1,"surplus_amount":1,"priority":1},
        {"item":"minecraft:iron_helmet","want_amount":1,"surplus_amount":1,"priority":2},
        {"item":"minecraft:chainmail_helmet","want_amount":1,"surplus_amount":1,"priority":3},
        {"item":"minecraft:golden_helmet","want_amount":1,"surplus_amount":1,"priority":4},
        {"item":"minecraft:leather_helmet","want_amount":1,"surplus_amount":1,"priority":5},
        {"item":"minecraft:turtle_helmet","want_amount":1,"surplus_amount":1,"priority":6},
        {"item":"minecraft:skull:0","want_amount":1,"surplus_amount":1,"priority":7},
        {"item":"minecraft:skull:1","want_amount":1,"surplus_amount":1,"priority":7},
        {"item":"minecraft:carved_pumpkin","want_amount":1,"surplus_amount":1,"priority":7},
        {"item":"minecraft:netherite_chestplate","want_amount":1,"surplus_amount":1,"priority":0},
        {"item":"minecraft:diamond_chestplate","want_amount":1,"surplus_amount":1,"priority":1},
        {"item":"minecraft:iron_chestplate","want_amount":1,"surplus_amount":1,"priority":2},
        {"item":"minecraft:chainmail_chestplate","want_amount":1,"surplus_amount":1,"priority":3},
        {"item":"minecraft:golden_chestplate","want_amount":1,"surplus_amount":1,"priority":4},
        {"item":"minecraft:leather_chestplate","want_amount":1,"surplus_amount":1,"priority":5},
        {"item":"minecraft:netherite_leggings","want_amount":1,"surplus_amount":1,"priority":0},
        {"item":"minecraft:diamond_leggings","want_amount":1,"surplus_amount":1,"priority":1},
        {"item":"minecraft:iron_leggings","want_amount":1,"surplus_amount":1,"priority":2},
        {"item":"minecraft:chainmail_leggings","want_amount":1,"surplus_amount":1,"priority":3},
        {"item":"minecraft:golden_leggings","want_amount":1,"surplus_amount":1,"priority":4},
        {"item":"minecraft:leather_leggings","want_amount":1,"surplus_amount":1,"priority":5},
        {"item":"minecraft:netherite_boots","want_amount":1,"surplus_amount":1,"priority":0},
        {"item":"minecraft:diamond_boots","want_amount":1,"surplus_amount":1,"priority":1},
        {"item":"minecraft:iron_boots","want_amount":1,"surplus_amount":1,"priority":2},
        {"item":"minecraft:chainmail_boots","want_amount":1,"surplus_amount":1,"priority":3},
        {"item":"minecraft:golden_boots","want_amount":1,"surplus_amount":1,"priority":4},
        {"item":"minecraft:leather_boots","want_amount":1,"surplus_amount":1,"priority":5}
      ]
    },
    equip_item: {},
    movement: {"value":0.3},
    "behavior.mount_pathing": {"priority":2,"speed_multiplier":1.25,"target_dist":0,"track_target":true},
    nameable: {"always_show":true},
    type_family: {"family":["player_ghost","mini_boss"]},
    collision_box: {"width":0.6,"height":1.9},
    "movement.basic": {},
    "navigation.walk": {"is_amphibious":true,"can_pass_doors":true,"can_walk":true,"can_break_doors":true},
    "annotation.break_door": {},
    "jump.static": {},
    can_climb: {},
    health: {"value":30,"max":30},
    breathable: {"total_supply":15,"suffocate_time":0,"breathes_air":true,"breathes_water":true},
    attack: {"damage":6,"effect_name":"blindness","effect_duration":5},
    "behavior.melee_attack": {"priority":3},
    "behavior.look_at_player": {"priority":8,"look_distance":6,"probability":0.02},
    "behavior.nearest_attackable_target": {
      priority: 2,
      entity_types: [{"filters":{"test":"is_family","subject":"other","value":"player"},"max_dist":64}],
      must_see: true
    },
    physics: {},
    pushable: {"is_pushable":true,"is_pushable_by_piston":true}
  },
  groups: {
    "minecraft:despawn": {"instant_despawn":{}},
    "minecraft:from_night_event": {
      environment_sensor: {
        triggers: {"filters":{"test":"is_daytime","subject":"self","operator":"==","value":true},"event":"minecraft:despawn"}
      }
    }
  },
  events: {
    "minecraft:despawn": {"add":{"component_groups":["minecraft:despawn"]}},
    "minecraft:from_night_event": {"trigger":"minecraft:entity_spawned","add":{"component_groups":["minecraft:from_night_event"]}}
  }
};
