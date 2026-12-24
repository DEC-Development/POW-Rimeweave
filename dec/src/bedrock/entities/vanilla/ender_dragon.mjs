/** minecraft:ender_dragon 的基岩组件。组名与事件引用一一对应，序列按声明顺序执行。 */
export default {
  id: "minecraft:ender_dragon",
  version: "1.13.0",
  egg: false,
  summon: true,
  experimental: false,
  settings: {},
  base: {
    type_family: {"family":["ender_dragon","dragon","mob","boss","ender"]},
    health: {"value":300,"max":300},
    boss: {"should_darken_sky":false,"hud_range":64},
    collision_box: {"width":13,"height":4},
    movement: {"value":0.35},
    fire_immune: true,
    knockback_resistance: {"value":100,"max":100},
    flying_speed: {"value":0.7},
    attack: {"damage":3,"effect_name":"hunger","effect_duration":30},
    damage_sensor: {"triggers":{"cause":"fall","deals_damage":false}},
    on_start_landing: {"event":"minecraft:start_land","target":"self"},
    on_start_takeoff: {"event":"minecraft:start_fly","target":"self"},
    on_death: {"event":"minecraft:start_death","target":"self"},
    persistent: {},
    physics: {"has_gravity":false,"has_collision":false}
  },
  groups: {
    dragon_sitting: {
      "behavior.dragonlanding": {"priority":0},
      "behavior.dragonflaming": {"priority":1},
      "behavior.dragonscanning": {"priority":2}
    },
    dragon_flying: {
      "behavior.dragontakeoff": {"priority":0},
      "behavior.dragonchargeplayer": {"priority":1},
      "behavior.dragonstrafeplayer": {"priority":2},
      "behavior.dragonholdingpattern": {"priority":3},
      shooter: {"type":"dragonfireball","def":"minecraft:dragon_fireball"}
    },
    dragon_death: {"behavior.dragondeath":{"priority":0}}
  },
  events: {
    "minecraft:entity_spawned": {"remove":{},"add":{"component_groups":["dragon_flying"]}},
    "minecraft:start_land": {"remove":{"component_groups":["dragon_flying"]},"add":{"component_groups":["dragon_sitting"]}},
    "minecraft:start_fly": {"remove":{"component_groups":["dragon_sitting"]},"add":{"component_groups":["dragon_flying"]}},
    "minecraft:start_death": {"remove":{"component_groups":["dragon_sitting","dragon_flying"]},"add":{"component_groups":["dragon_death"]}}
  }
};
