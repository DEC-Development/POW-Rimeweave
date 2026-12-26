/** 保留旧数据值及多产物。网易使用完整配方集，国际版优先使用框架配方。 */
export default {
  bomber_bullet: {
    version: "1.12",
    id: "dec:bomber_bullet",
    stations: ["crafting_table"],
    inputs: [{"item":"minecraft:fire_charge"},{"item":"minecraft:blaze_powder"}],
    product: {"item":"dec:bomber_bullet","count":3},
    settings: {},
    options: {}
  },
  dragon_fireball_by_player: {
    version: "1.12",
    id: "dec:dragon_fireball_by_player",
    stations: ["crafting_table"],
    inputs: [{"item":"dec:ender_breath","count":1},{"item":"minecraft:fire_charge","count":1}],
    product: {"item":"dec:dragon_fireball_by_player","count":2},
    settings: {},
    options: {}
  },
  everlasting_winter_stick: {
    version: "1.12",
    id: "dec:everlasting_winter_stick",
    stations: ["crafting_table"],
    inputs: [{"item":"dec:ice_rod"},{"item":"dec:everlasting_winter_ingot"}],
    product: {"item":"dec:everlasting_winter_stick"},
    settings: {},
    options: {}
  },
  frozen_power: {
    version: "1.12",
    id: "dec:frozen_power",
    stations: ["crafting_table"],
    inputs: [{"item":"dec:frozen_power_debris","count":7}],
    product: {"item":"dec:frozen_power"},
    settings: {},
    options: {}
  },
  smooth_amethyst_block: {
    version: "1.12",
    id: "dec:smooth_amethyst_block",
    stations: ["stonecutter"],
    inputs: [{"item":"minecraft:amethyst_block"}],
    product: {"item":"dec:smooth_amethyst_block","count":1},
    settings: {},
    options: {"priority":0}
  },
  spurt_egg: {
    version: "1.12",
    id: "dec:spurt_egg",
    stations: ["crafting_table"],
    inputs: [{"item":"dec:lava_nugget"},{"item":"dec:heart_egg"}],
    product: {"item":"dec:spurt_egg"},
    settings: {},
    options: {}
  },
  sticky_ash: {
    version: "1.12",
    id: "dec:sticky_ash",
    stations: ["crafting_table"],
    inputs: [{"item":"minecraft:fire_charge"},{"item":"dec:ash","count":4}],
    product: {"item":"dec:sticky_ash","count":1},
    settings: {},
    options: {}
  },
  stonecutter_broken_dirt: {
    version: "1.12",
    id: "dec:stonecutter_broken_dirt",
    stations: ["stonecutter"],
    inputs: [{"item":"minecraft:dirt","data":1}],
    product: {"item":"dec:broken_dirt","count":2},
    settings: {},
    options: {"priority":0}
  },
  stonecutter_stone_road: {
    version: "1.12",
    id: "dec:stonecutter_stone_road",
    stations: ["stonecutter"],
    inputs: [{"item":"minecraft:stone","data":1}],
    product: {"item":"dec:stone_road","count":8},
    settings: {},
    options: {"priority":0}
  }
};
