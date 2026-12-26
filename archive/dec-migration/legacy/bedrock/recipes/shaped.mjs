/** 保留旧数据值及多产物。网易使用完整配方集，国际版优先使用框架配方。 */
export default {
  a_bowl_of_rice: {
    version: "1.12",
    id: "dec:a_bowl_of_rice",
    stations: ["crafting_table"],
    shape: ["###"," X "],
    slots: {"#":{"item":"dec:rice"},"X":{"item":"minecraft:bowl"}},
    product: {"item":"dec:a_bowl_of_rice"},
    settings: {},
    options: {}
  },
  a_piece_of_salmon: {
    version: "1.12",
    id: "dec:a_piece_of_salmon",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"minecraft:salmon","data":0}},
    product: {"item":"dec:a_piece_of_salmon","data":0,"count":3},
    settings: {},
    options: {}
  },
  absolute_zero: {
    version: "1.12",
    id: "dec:absolute_zero",
    stations: ["crafting_table"],
    shape: ["XAX","A#A","XAX"],
    slots: {"#":{"item":"dec:blizzard_sword"},"A":{"item":"dec:ancient_ice"},"X":{"item":"dec:ice_heart"}},
    product: {"item":"dec:absolute_zero"},
    settings: {},
    options: {}
  },
  amethyst_axe: {
    version: "1.12",
    id: "dec:amethyst_axe",
    stations: ["crafting_table"],
    shape: ["XX","X#"," #"],
    slots: {"#":{"item":"minecraft:stick"},"X":{"item":"minecraft:amethyst_shard"}},
    product: {"item":"dec:amethyst_axe"},
    settings: {},
    options: {}
  },
  amethyst_boots: {
    version: "1.12",
    id: "dec:amethyst_boots",
    stations: ["crafting_table"],
    shape: ["X X","X X"],
    slots: {"X":{"item":"minecraft:amethyst_shard"}},
    product: {"item":"dec:amethyst_boots"},
    settings: {},
    options: {}
  },
  amethyst_chestplate: {
    version: "1.12",
    id: "dec:amethyst_chestplate",
    stations: ["crafting_table"],
    shape: ["X X","XXX","XXX"],
    slots: {"X":{"item":"minecraft:amethyst_shard"}},
    product: {"item":"dec:amethyst_chestplate"},
    settings: {},
    options: {}
  },
  amethyst_dagger: {
    version: "1.12",
    id: "dec:amethyst_dagger",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:amethyst_shard"}},
    product: {"item":"dec:amethyst_dagger"},
    settings: {},
    options: {}
  },
  amethyst_dart: {
    version: "1.12",
    id: "dec:amethyst_dart",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"minecraft:iron_nugget"},"A":{"item":"minecraft:amethyst_shard"}},
    product: {"item":"dec:amethyst_dart","count":16},
    settings: {},
    options: {}
  },
  amethyst_helmet: {
    version: "1.12",
    id: "dec:amethyst_helmet",
    stations: ["crafting_table"],
    shape: ["XXX","X X"],
    slots: {"X":{"item":"minecraft:amethyst_shard"}},
    product: {"item":"dec:amethyst_helmet"},
    settings: {},
    options: {}
  },
  amethyst_lantern: {
    version: "1.12",
    id: "dec:amethyst_lantern",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"dec:smooth_amethyst_block"},"A":{"item":"minecraft:torch"}},
    product: {"item":"dec:amethyst_lantern"},
    settings: {},
    options: {}
  },
  amethyst_leggings: {
    version: "1.12",
    id: "dec:amethyst_leggings",
    stations: ["crafting_table"],
    shape: ["XXX","X X","X X"],
    slots: {"X":{"item":"minecraft:amethyst_shard"}},
    product: {"item":"dec:amethyst_leggings"},
    settings: {},
    options: {}
  },
  amethyst_pickaxe: {
    version: "1.12",
    id: "dec:amethyst_pickaxe",
    stations: ["crafting_table"],
    shape: ["XXX"," # "," # "],
    slots: {"#":{"item":"minecraft:stick"},"X":{"item":"minecraft:amethyst_shard"}},
    product: {"item":"dec:amethyst_pickaxe"},
    settings: {},
    options: {}
  },
  amethyst_ray_staff: {
    version: "1.12",
    id: "dec:amethyst_ray_staff",
    stations: ["crafting_table"],
    shape: [" BB"," AB","#  "],
    slots: {"A":{"item":"dec:iron_staff"},"#":{"item":"dec:iron_stick"},"B":{"item":"minecraft:amethyst_shard"}},
    product: {"item":"dec:amethyst_ray_staff"},
    settings: {},
    options: {}
  },
  amethyst_sword: {
    version: "1.12",
    id: "dec:amethyst_sword",
    stations: ["crafting_table"],
    shape: ["X","X","#"],
    slots: {"#":{"item":"minecraft:stick"},"X":{"item":"minecraft:amethyst_shard"}},
    product: {"item":"dec:amethyst_sword"},
    settings: {},
    options: {}
  },
  ancient_ice: {
    version: "1.12",
    id: "dec:ancient_ice",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:blue_ice"}},
    product: {"item":"dec:ancient_ice"},
    settings: {},
    options: {}
  },
  ancient_ice_by_ingot: {
    version: "1.12",
    id: "dec:ancient_ice_by_ingot",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"dec:ice_ingot"}},
    product: {"item":"dec:ancient_ice"},
    settings: {},
    options: {}
  },
  angel_purification: {
    version: "1.12",
    id: "dec:angel_purification",
    stations: ["crafting_table"],
    shape: ["AXA","A#A","B#B"],
    slots: {
      "#": {"item":"dec:iron_stick"},
      X: {"item":"dec:pure_ingot"},
      A: {"item":"minecraft:glow_berries"},
      B: {"item":"minecraft:vine"}
    },
    product: {"item":"dec:angel_purification"},
    settings: {},
    options: {}
  },
  appleEnchanted: {
    version: "1.12",
    id: "dec:appleEnchanted",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:gold_block"},"X":{"item":"minecraft:apple"}},
    product: {"item":"minecraft:appleEnchanted"},
    settings: {},
    options: {}
  },
  apple_pie: {
    version: "1.12",
    id: "dec:apple_pie",
    stations: ["crafting_table"],
    shape: ["#","X "],
    slots: {"#":{"item":"minecraft:apple"},"X":{"item":"minecraft:pumpkin_pie"}},
    product: {"item":"dec:apple_pie"},
    settings: {},
    options: {}
  },
  archer_bullet_bag: {
    version: "1.12",
    id: "dec:archer_bullet_bag",
    stations: ["crafting_table"],
    shape: ["CXC","#B#","DXD"],
    slots: {
      C: {"item":"dec:ender_core"},
      D: {"item":"dec:soul_blaze_rod"},
      "#": {"item":"dec:ghost_ingot"},
      X: {"item":"dec:ice_heart"},
      B: {"item":"dec:lava_bullet_bag"}
    },
    product: {"item":"dec:archer_bullet_bag","count":1},
    settings: {},
    options: {}
  },
  archer_stones_bag: {
    version: "1.12",
    id: "dec:archer_stones_bag",
    stations: ["crafting_table"],
    shape: [" X ","#B#"," X "],
    slots: {"#":{"item":"dec:ghost_ingot"},"X":{"item":"dec:ice_heart"},"B":{"item":"dec:stones_bag"}},
    product: {"item":"dec:archer_stones_bag","count":1},
    settings: {},
    options: {}
  },
  ash_by_waste: {
    version: "1.12",
    id: "dec:ash_by_waste",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"dec:waste"}},
    product: {"item":"dec:ash"},
    settings: {},
    options: {}
  },
  bamboo_yataghan: {
    version: "1.12",
    id: "dec:bamboo_yataghan",
    stations: ["crafting_table"],
    shape: ["X","X","A"],
    slots: {"X":{"item":"minecraft:bamboo"},"A":{"item":"minecraft:stick"}},
    product: {"item":"dec:bamboo_yataghan"},
    settings: {},
    options: {}
  },
  bat_bait: {
    version: "1.12",
    id: "dec:bat_bait",
    stations: ["crafting_table"],
    shape: [" A ","X#X"," A "],
    slots: {"A":{"item":"minecraft:leather"},"#":{"item":"dec:rotten_flesh_block"},"X":{"item":"dec:complete_bat_wing"}},
    product: {"item":"dec:bat_bait","count":10},
    settings: {},
    options: {}
  },
  black_flower_block: {
    version: "1.12",
    id: "dec:black_flower_block",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:wither_rose"}},
    product: {"item":"dec:black_flower_block"},
    settings: {},
    options: {}
  },
  blaze_staff: {
    version: "1.12",
    id: "dec:blaze_staff",
    stations: ["crafting_table"],
    shape: ["AA#","AXA","XAA"],
    slots: {"#":{"item":"minecraft:magma_cream"},"A":{"item":"minecraft:blaze_powder"},"X":{"item":"minecraft:blaze_rod"}},
    product: {"item":"dec:blaze_staff"},
    settings: {},
    options: {}
  },
  blizzard_staff: {
    version: "1.12",
    id: "dec:blizzard_staff",
    stations: ["crafting_table"],
    shape: [" BX"," AB","#  "],
    slots: {
      A: {"item":"dec:frozen_ray_staff"},
      "#": {"item":"dec:ice_rod"},
      X: {"item":"minecraft:diamond_block"},
      B: {"item":"dec:ice_heart"}
    },
    product: {"item":"dec:blizzard_staff"},
    settings: {},
    options: {}
  },
  blizzard_sword: {
    version: "1.12",
    id: "dec:blizzard_sword",
    stations: ["crafting_table"],
    shape: ["XAX","A#A","XAX"],
    slots: {"#":{"item":"dec:ice_sword"},"A":{"item":"dec:ice_ingot"},"X":{"item":"minecraft:diamond"}},
    product: {"item":"dec:blizzard_sword"},
    settings: {},
    options: {}
  },
  blood_bullet_bag: {
    version: "1.12",
    id: "dec:blood_bullet_bag",
    stations: ["crafting_table"],
    shape: ["CXC","#B#","CXC"],
    slots: {
      C: {"item":"dec:intestine"},
      "#": {"item":"dec:health_nugget"},
      X: {"item":"dec:zombie_brain"},
      B: {"item":"dec:bullet_bag"}
    },
    product: {"item":"dec:blood_bullet_bag"},
    settings: {},
    options: {}
  },
  blood_mare: {
    version: "1.12",
    id: "dec:blood_mare",
    stations: ["crafting_table"],
    shape: ["XXX","XAX","XXX"],
    slots: {"X":{"item":"dec:health_stone"},"A":{"item":"dec:the_blade"}},
    product: {"item":"dec:blood_mare"},
    settings: {},
    options: {}
  },
  blood_meat: {
    version: "1.12",
    id: "dec:blood_meat",
    stations: ["crafting_table"],
    shape: ["CAC","#X#","ABA"],
    slots: {
      C: {"item":"dec:intestine"},
      "#": {"item":"dec:health_nugget"},
      X: {"item":"minecraft:rotten_flesh"},
      A: {"item":"dec:zombie_brain"},
      B: {"item":"dec:pollution_algae"}
    },
    product: {"item":"dec:blood_meat","count":1},
    settings: {},
    options: {}
  },
  blood_sickle: {
    version: "1.12",
    id: "dec:blood_sickle",
    stations: ["crafting_table"],
    shape: ["  A"," XA","X A"],
    slots: {"X":{"item":"dec:iron_stick"},"A":{"item":"dec:health_stone"}},
    product: {"item":"dec:blood_sickle"},
    settings: {},
    options: {}
  },
  blue_flower_block1: {
    version: "1.12",
    id: "dec:blue_flower_block1",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:red_flower","data":1}},
    product: {"item":"dec:blue_flower_block"},
    settings: {},
    options: {}
  },
  blue_flower_block9: {
    version: "1.12",
    id: "dec:blue_flower_block10",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:red_flower","data":9}},
    product: {"item":"dec:blue_flower_block"},
    settings: {},
    options: {}
  },
  blue_gem: {
    version: "1.12",
    id: "dec:blue_gem",
    stations: ["crafting_table"],
    shape: ["XX","XX"],
    slots: {"X":{"item":"dec:blue_gem_debris"}},
    product: {"item":"dec:blue_gem"},
    settings: {},
    options: {}
  },
  book_of_deep: {
    version: "1.12",
    id: "dec:book_of_deep",
    stations: ["crafting_table"],
    shape: [" B ","AXA"],
    slots: {"B":{"item":"minecraft:netherite_scrap"},"X":{"item":"minecraft:book"},"A":{"item":"minecraft:crimson_fungus"}},
    product: {"item":"dec:book_of_deep","count":10},
    settings: {},
    options: {}
  },
  brain_rice: {
    version: "1.12",
    id: "dec:brain_rice",
    stations: ["crafting_table"],
    shape: ["AXA","# "],
    slots: {"#":{"item":"dec:a_bowl_of_rice"},"X":{"item":"dec:cooked_brain"},"A":{"item":"dec:tofu"}},
    product: {"item":"dec:brain_rice"},
    settings: {},
    options: {}
  },
  bucket_by_copper: {
    version: "1.12",
    id: "dec:bucket_by_copper",
    stations: ["crafting_table"],
    shape: ["# #"," # "],
    slots: {"#":{"item":"minecraft:copper_ingot"}},
    product: {"item":"minecraft:bucket"},
    settings: {},
    options: {}
  },
  bucket_by_steel: {
    version: "1.12",
    id: "dec:bucket_by_steel",
    stations: ["crafting_table"],
    shape: ["# #"," # "],
    slots: {"#":{"item":"dec:steel_ingot"}},
    product: {"item":"minecraft:bucket"},
    settings: {},
    options: {}
  },
  bullet_bag: {
    version: "1.12",
    id: "dec:bullet_bag",
    stations: ["crafting_table"],
    shape: [" A ","X#X","XXX"],
    slots: {"#":{"item":"dec:flintlock_bullet"},"X":{"item":"minecraft:leather"},"A":{"item":"dec:hemp_rope"}},
    product: {"item":"dec:bullet_bag"},
    settings: {},
    options: {}
  },
  cactus_sword: {
    version: "1.12",
    id: "dec:cactus_sword",
    stations: ["crafting_table"],
    shape: ["A","A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:cactus"}},
    product: {"item":"dec:cactus_sword"},
    settings: {},
    options: {}
  },
  candy: {
    version: "1.12",
    id: "dec:candy",
    stations: ["crafting_table"],
    shape: ["XXX","XAX","XXX"],
    slots: {"X":{"item":"minecraft:sugar"},"A":{"item":"minecraft:paper"}},
    product: {"item":"dec:candy","count":9},
    settings: {},
    options: {}
  },
  candy_block: {
    version: "1.12",
    id: "dec:candy_block",
    stations: ["crafting_table"],
    shape: ["###","###","###"],
    slots: {"#":{"item":"dec:candy","data":0}},
    product: {"item":"dec:candy_block","data":0,"count":1},
    settings: {},
    options: {}
  },
  candy_by_block: {
    version: "1.12",
    id: "dec:candy_by_block",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"dec:candy_block"}},
    product: {"item":"dec:candy","data":0,"count":9},
    settings: {},
    options: {}
  },
  catapult: {
    version: "1.12",
    id: "dec:catapult",
    stations: ["crafting_table"],
    shape: ["XAX"," X "," X "],
    slots: {"X":{"item":"minecraft:log"},"A":{"item":"dec:hemp_rope"}},
    product: {"item":"dec:catapult"},
    settings: {},
    options: {}
  },
  challenge_of_ash: {
    version: "1.12",
    id: "dec:challenge_of_ash",
    stations: ["crafting_table"],
    shape: ["AXA","XBX","AXA"],
    slots: {"B":{"item":"minecraft:netherite_scrap"},"X":{"item":"dec:ash"},"A":{"item":"minecraft:gold_ingot"}},
    product: {"item":"dec:challenge_of_ash","count":10},
    settings: {},
    options: {}
  },
  chicken_staff: {
    version: "1.12",
    id: "dec:chicken_staff",
    stations: ["crafting_table"],
    shape: ["  X"," # ","#  "],
    slots: {"#":{"item":"minecraft:bamboo"},"X":{"item":"minecraft:egg"}},
    product: {"item":"dec:chicken_staff"},
    settings: {},
    options: {}
  },
  chocolate_cookie: {
    version: "1.12",
    id: "dec:chocolate_cookie",
    stations: ["crafting_table"],
    shape: ["#","X"],
    slots: {"#":{"item":"minecraft:dye","data":3},"X":{"item":"minecraft:cookie"}},
    product: {"item":"dec:chocolate_cookie"},
    settings: {},
    options: {}
  },
  chocolates: {
    version: "1.12",
    id: "dec:chocolates",
    stations: ["crafting_table"],
    shape: ["###","#A#"," X "],
    slots: {"#":{"item":"minecraft:dye","data":3},"X":{"item":"minecraft:paper"},"A":{"item":"minecraft:sugar"}},
    product: {"item":"dec:chocolates","count":4},
    settings: {},
    options: {}
  },
  coal_by_nugget: {
    version: "1.12",
    id: "dec:coal_by_nugget",
    stations: ["crafting_table"],
    shape: ["###","###","###"],
    slots: {"#":{"item":"dec:coal_nugget","data":0}},
    product: {"item":"minecraft:coal","data":0,"count":1},
    settings: {},
    options: {}
  },
  coal_nugget_by_ingot: {
    version: "1.12",
    id: "dec:coal_nugget_by_ingot",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"minecraft:coal"}},
    product: {"item":"dec:coal_nugget","data":0,"count":9},
    settings: {},
    options: {}
  },
  cobblestone_by_small_stone: {
    version: "1.12",
    id: "dec:cobblestone_by_small_stone",
    stations: ["crafting_table"],
    shape: ["##","##"],
    slots: {"#":{"item":"dec:small_stone","data":0}},
    product: {"item":"minecraft:cobblestone","data":0,"count":1},
    settings: {},
    options: {}
  },
  complete_bat_wing: {
    version: "1.12",
    id: "dec:complete_bat_wing",
    stations: ["crafting_table"],
    shape: ["XX","XX"],
    slots: {"X":{"item":"dec:bat_wing"}},
    product: {"item":"dec:complete_bat_wing"},
    settings: {},
    options: {}
  },
  compress_flower_block_by_black: {
    version: "1.12",
    id: "dec:compress_flower_block_by_black",
    stations: ["crafting_table"],
    shape: ["YX","XY"],
    slots: {"X":{"item":"dec:black_flower_block"},"Y":{"item":"dec:steel_nugget"}},
    product: {"item":"dec:compress_flower_block"},
    settings: {},
    options: {}
  },
  compress_flower_block_by_blue: {
    version: "1.12",
    id: "dec:compress_flower_block_by_blue",
    stations: ["crafting_table"],
    shape: ["YX","XY"],
    slots: {"X":{"item":"dec:blue_flower_block"},"Y":{"item":"dec:steel_nugget"}},
    product: {"item":"dec:compress_flower_block"},
    settings: {},
    options: {}
  },
  compress_flower_block_by_pink: {
    version: "1.12",
    id: "dec:compress_flower_block_by_pink",
    stations: ["crafting_table"],
    shape: ["YX","XY"],
    slots: {"X":{"item":"dec:pink_flower_block"},"Y":{"item":"dec:steel_nugget"}},
    product: {"item":"dec:compress_flower_block"},
    settings: {},
    options: {}
  },
  compress_flower_block_by_red: {
    version: "1.12",
    id: "dec:compress_flower_block_by_red",
    stations: ["crafting_table"],
    shape: ["YX","XY"],
    slots: {"X":{"item":"dec:red_flower_block"},"Y":{"item":"dec:steel_nugget"}},
    product: {"item":"dec:compress_flower_block"},
    settings: {},
    options: {}
  },
  compress_flower_block_by_white: {
    version: "1.12",
    id: "dec:compress_flower_block_by_white",
    stations: ["crafting_table"],
    shape: ["YX","XY"],
    slots: {"X":{"item":"dec:white_flower_block"},"Y":{"item":"dec:steel_nugget"}},
    product: {"item":"dec:compress_flower_block"},
    settings: {},
    options: {}
  },
  compress_flower_block_by_yellow: {
    version: "1.12",
    id: "dec:compress_flower_block_by_yellow",
    stations: ["crafting_table"],
    shape: ["YX","XY"],
    slots: {"X":{"item":"dec:yellow_flower_block"},"Y":{"item":"dec:steel_nugget"}},
    product: {"item":"dec:compress_flower_block"},
    settings: {},
    options: {}
  },
  compressed_ice: {
    version: "1.12",
    id: "dec:compressed_ice",
    stations: ["crafting_table"],
    shape: ["XX","XX"],
    slots: {"X":{"item":"minecraft:ice"}},
    product: {"item":"dec:compressed_ice"},
    settings: {},
    options: {}
  },
  copper_battleaxe: {
    version: "1.12",
    id: "dec:copper_battleaxe",
    stations: ["crafting_table"],
    shape: ["XXX"," #X"," # "],
    slots: {"#":{"item":"dec:iron_stick"},"X":{"item":"minecraft:copper_ingot"}},
    product: {"item":"dec:copper_battleaxe"},
    settings: {},
    options: {}
  },
  copper_dagger: {
    version: "1.12",
    id: "dec:copper_dagger",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:copper_ingot"}},
    product: {"item":"dec:copper_dagger"},
    settings: {},
    options: {}
  },
  copper_dart: {
    version: "1.12",
    id: "dec:copper_dart",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"minecraft:copper_nugget"},"A":{"item":"minecraft:copper_ingot"}},
    product: {"item":"dec:copper_dart","count":16},
    settings: {},
    options: {}
  },
  copper_sickle: {
    version: "1.12",
    id: "dec:copper_sickle",
    stations: ["crafting_table"],
    shape: ["  X"," #X","# X"],
    slots: {"#":{"item":"dec:iron_stick"},"X":{"item":"minecraft:copper_ingot"}},
    product: {"item":"dec:copper_sickle"},
    settings: {},
    options: {}
  },
  coral_axe: {
    version: "1.12",
    id: "dec:coral_axe",
    stations: ["crafting_table"],
    shape: ["XX","X#"," #"],
    slots: {"#":{"item":"dec:sharp_coral"},"X":{"item":"dec:coral_ingot"}},
    product: {"item":"dec:coral_axe"},
    settings: {},
    options: {}
  },
  coral_dart: {
    version: "1.12",
    id: "dec:coral_dart",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"minecraft:iron_nugget"},"A":{"item":"dec:coral_ingot"}},
    product: {"item":"dec:coral_dart","count":16},
    settings: {},
    options: {}
  },
  coral_pickaxe: {
    version: "1.12",
    id: "dec:coral_pickaxe",
    stations: ["crafting_table"],
    shape: ["XXX"," # "," # "],
    slots: {"#":{"item":"dec:sharp_coral"},"X":{"item":"dec:coral_ingot"}},
    product: {"item":"dec:coral_pickaxe"},
    settings: {},
    options: {}
  },
  coral_sword: {
    version: "1.12",
    id: "dec:coral_sword",
    stations: ["crafting_table"],
    shape: ["X","X","#"],
    slots: {"#":{"item":"minecraft:stick"},"X":{"item":"dec:sharp_coral"}},
    product: {"item":"dec:coral_sword"},
    settings: {},
    options: {}
  },
  crimson_lamp: {
    version: "1.12",
    id: "dec:crimson_lamp",
    stations: ["crafting_table"],
    shape: ["XAX","X#X","XAX"],
    slots: {
      "#": {"item":"minecraft:crimson_fungus"},
      X: {"item":"minecraft:shroomlight"},
      A: {"item":"minecraft:nether_wart_block"}
    },
    product: {"item":"dec:crimson_lamp","count":3},
    settings: {},
    options: {}
  },
  crying_boots: {
    version: "1.12",
    id: "dec:crying_boots",
    stations: ["crafting_table"],
    shape: [" X ","A A","C C"],
    slots: {"X":{"item":"minecraft:amethyst_shard"},"A":{"item":"minecraft:crying_obsidian"},"C":{"item":"dec:ender_bone"}},
    product: {"item":"dec:crying_boots"},
    settings: {},
    options: {}
  },
  crying_chestplate: {
    version: "1.12",
    id: "dec:crying_chestplate",
    stations: ["crafting_table"],
    shape: ["C C","AXA","BAB"],
    slots: {
      X: {"item":"minecraft:amethyst_shard"},
      A: {"item":"minecraft:crying_obsidian"},
      B: {"item":"dec:steel_ingot"},
      C: {"item":"dec:ender_bone"}
    },
    product: {"item":"dec:crying_chestplate"},
    settings: {},
    options: {}
  },
  crying_helmet: {
    version: "1.12",
    id: "dec:crying_helmet",
    stations: ["crafting_table"],
    shape: ["AXA","BCB"],
    slots: {
      X: {"item":"minecraft:amethyst_shard"},
      A: {"item":"minecraft:crying_obsidian"},
      B: {"item":"dec:steel_ingot"},
      C: {"item":"dec:ender_bone"}
    },
    product: {"item":"dec:crying_helmet"},
    settings: {},
    options: {}
  },
  crying_leggings: {
    version: "1.12",
    id: "dec:crying_leggings",
    stations: ["crafting_table"],
    shape: ["BXB","A A","C C"],
    slots: {
      X: {"item":"minecraft:amethyst_shard"},
      A: {"item":"minecraft:crying_obsidian"},
      B: {"item":"dec:steel_ingot"},
      C: {"item":"dec:ender_bone"}
    },
    product: {"item":"dec:crying_leggings"},
    settings: {},
    options: {}
  },
  crystal_nucleus: {
    version: "1.12",
    id: "dec:crystal_nucleus",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"dec:magic_powder"},"X":{"item":"minecraft:dye","data":4}},
    product: {"item":"dec:crystal_nucleus","count":16},
    settings: {},
    options: {}
  },
  dark_debris: {
    version: "1.12",
    id: "dec:dark_debris",
    stations: ["crafting_table"],
    shape: ["XXX","XAX","XXX"],
    slots: {"X":{"item":"dec:pollution_algae"},"A":{"item":"dec:star_debris"}},
    product: {"item":"dec:dark_debris"},
    settings: {},
    options: {}
  },
  dark_pearl: {
    version: "1.12",
    id: "dec:dark_pearl",
    stations: ["crafting_table"],
    shape: ["#A#","AXA","#A#"],
    slots: {"#":{"item":"dec:pollution_algae"},"X":{"item":"minecraft:ender_pearl"},"A":{"item":"dec:blue_gem_debris"}},
    product: {"item":"dec:dark_pearl","count":10},
    settings: {},
    options: {}
  },
  dark_stone: {
    version: "1.12",
    id: "dec:dark_stone",
    stations: ["crafting_table"],
    shape: ["XXX","XAX","XXX"],
    slots: {"X":{"item":"dec:pollution_algae"},"A":{"item":"dec:stream_stone"}},
    product: {"item":"dec:dark_stone","count":10},
    settings: {},
    options: {}
  },
  destroy_staff: {
    version: "1.12",
    id: "dec:destroy_staff",
    stations: ["crafting_table"],
    shape: [" X ","ABA","C#C"],
    slots: {
      "#": {"item":"dec:iron_stick"},
      X: {"item":"minecraft:diamond_shovel"},
      A: {"item":"minecraft:obsidian"},
      B: {"item":"minecraft:diamond_pickaxe"},
      C: {"item":"minecraft:copper_block"}
    },
    product: {"item":"dec:destroy_staff"},
    settings: {},
    options: {}
  },
  diamond_apple: {
    version: "1.12",
    id: "dec:diamond_apple",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:diamond"},"X":{"item":"minecraft:apple"}},
    product: {"item":"dec:diamond_apple"},
    settings: {},
    options: {}
  },
  diamond_apple_enchanted: {
    version: "1.12",
    id: "dec:diamond_apple_enchanted",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:diamond_block"},"X":{"item":"minecraft:apple"}},
    product: {"item":"dec:diamond_apple_enchanted"},
    settings: {},
    options: {}
  },
  diamond_by_nugget: {
    version: "1.12",
    id: "dec:diamond_by_nugget",
    stations: ["crafting_table"],
    shape: ["###","###","###"],
    slots: {"#":{"item":"dec:diamond_nugget","data":0}},
    product: {"item":"minecraft:diamond","data":0,"count":1},
    settings: {},
    options: {}
  },
  diamond_crystal_nucleus: {
    version: "1.12",
    id: "dec:diamond_crystal_nucleus",
    stations: ["crafting_table"],
    shape: ["#A#","AXA","#A#"],
    slots: {"#":{"item":"dec:magic_powder"},"X":{"item":"dec:diamond_nugget"},"A":{"item":"dec:crystal_nucleus"}},
    product: {"item":"dec:diamond_crystal_nucleus","count":6},
    settings: {},
    options: {}
  },
  diamond_dagger: {
    version: "1.12",
    id: "dec:diamond_dagger",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:diamond"}},
    product: {"item":"dec:diamond_dagger"},
    settings: {},
    options: {}
  },
  diamond_dart: {
    version: "1.12",
    id: "dec:diamond_dart",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"dec:diamond_nugget"},"A":{"item":"minecraft:diamond"}},
    product: {"item":"dec:diamond_dart","count":16},
    settings: {},
    options: {}
  },
  diamond_horse_armor: {
    version: "1.12",
    id: "dec:diamond_horse_armor",
    stations: ["crafting_table"],
    shape: ["# #","#A#","# #"],
    slots: {"#":{"item":"minecraft:diamond"},"A":{"item":"minecraft:leather"}},
    product: {"item":"minecraft:horsearmordiamond"},
    settings: {},
    options: {}
  },
  diamond_nugget_by_ingot: {
    version: "1.12",
    id: "dec:diamond_nugget_by_ingot",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"minecraft:diamond"}},
    product: {"item":"dec:diamond_nugget","data":0,"count":9},
    settings: {},
    options: {}
  },
  diamond_ring: {
    version: "1.12",
    id: "dec:diamond_ring",
    stations: ["crafting_table"],
    shape: [" X ","# #"," # "],
    slots: {"#":{"item":"minecraft:iron_ingot"},"X":{"item":"minecraft:diamond"}},
    product: {"item":"dec:diamond_ring"},
    settings: {},
    options: {}
  },
  diamond_sickle: {
    version: "1.12",
    id: "dec:diamond_sickle",
    stations: ["crafting_table"],
    shape: ["  A"," XA","X A"],
    slots: {"X":{"item":"dec:iron_stick"},"A":{"item":"minecraft:diamond"}},
    product: {"item":"dec:diamond_sickle"},
    settings: {},
    options: {}
  },
  diamond_staff: {
    version: "1.12",
    id: "dec:diamond_staff",
    stations: ["crafting_table"],
    shape: ["  X"," # ","#  "],
    slots: {"#":{"item":"minecraft:diamond"},"X":{"item":"dec:stream_stone"}},
    product: {"item":"dec:diamond_staff"},
    settings: {},
    options: {}
  },
  dirt_boots: {
    version: "1.12",
    id: "dec:dirt_boots",
    stations: ["crafting_table"],
    shape: ["X X","X X"],
    slots: {"X":{"item":"minecraft:dirt"}},
    product: {"item":"dec:dirt_boots"},
    settings: {},
    options: {}
  },
  dirt_chestplate: {
    version: "1.12",
    id: "dec:dirt_chestplate",
    stations: ["crafting_table"],
    shape: ["X X","XXX","XXX"],
    slots: {"X":{"item":"minecraft:dirt"}},
    product: {"item":"dec:dirt_chestplate"},
    settings: {},
    options: {}
  },
  dirt_helmet: {
    version: "1.12",
    id: "dec:dirt_helmet",
    stations: ["crafting_table"],
    shape: ["XXX","X X"],
    slots: {"X":{"item":"minecraft:dirt"}},
    product: {"item":"dec:dirt_helmet"},
    settings: {},
    options: {}
  },
  dirt_leggings: {
    version: "1.12",
    id: "dec:dirt_leggings",
    stations: ["crafting_table"],
    shape: ["XXX","X X","X X"],
    slots: {"X":{"item":"minecraft:dirt"}},
    product: {"item":"dec:dirt_leggings"},
    settings: {},
    options: {}
  },
  elytra: {
    version: "1.12",
    id: "dec:elytra",
    stations: ["crafting_table"],
    shape: ["CEC","A#A","XDX"],
    slots: {
      E: {"item":"dec:ender_substance"},
      C: {"item":"dec:ender_breath"},
      D: {"item":"dec:ender_core"},
      "#": {"item":"dec:hemp_rope"},
      A: {"item":"dec:complete_bat_wing"},
      X: {"item":"minecraft:phantom_membrane"}
    },
    product: {"item":"minecraft:elytra"},
    settings: {},
    options: {}
  },
  emerald_apple: {
    version: "1.12",
    id: "dec:emerald_apple",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:emerald"},"X":{"item":"minecraft:apple"}},
    product: {"item":"dec:emerald_apple"},
    settings: {},
    options: {}
  },
  emerald_apple_enchanted: {
    version: "1.12",
    id: "dec:emerald_apple_enchanted",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:emerald_block"},"X":{"item":"minecraft:apple"}},
    product: {"item":"dec:emerald_apple_enchanted"},
    settings: {},
    options: {}
  },
  emerald_axe: {
    version: "1.12",
    id: "dec:emerald_axe",
    stations: ["crafting_table"],
    shape: ["XX","X#"," #"],
    slots: {"#":{"item":"minecraft:stick"},"X":{"item":"minecraft:emerald"}},
    product: {"item":"dec:emerald_axe"},
    settings: {},
    options: {}
  },
  emerald_boots: {
    version: "1.12",
    id: "dec:emerald_boots",
    stations: ["crafting_table"],
    shape: ["X X","X X"],
    slots: {"X":{"item":"minecraft:emerald"}},
    product: {"item":"dec:emerald_boots"},
    settings: {},
    options: {}
  },
  emerald_by_nugget: {
    version: "1.12",
    id: "dec:emerald_by_nugget",
    stations: ["crafting_table"],
    shape: ["###","###","###"],
    slots: {"#":{"item":"dec:emerald_nugget","data":0}},
    product: {"item":"minecraft:emerald","data":0,"count":1},
    settings: {},
    options: {}
  },
  emerald_chestplate: {
    version: "1.12",
    id: "dec:emerald_chestplate",
    stations: ["crafting_table"],
    shape: ["X X","XXX","XXX"],
    slots: {"X":{"item":"minecraft:emerald"}},
    product: {"item":"dec:emerald_chestplate"},
    settings: {},
    options: {}
  },
  emerald_dagger: {
    version: "1.12",
    id: "dec:emerald_dagger",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:emerald"}},
    product: {"item":"dec:emerald_dagger"},
    settings: {},
    options: {}
  },
  emerald_dart: {
    version: "1.12",
    id: "dec:emerald_dart",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"dec:emerald_nugget"},"A":{"item":"minecraft:emerald"}},
    product: {"item":"dec:emerald_dart","count":16},
    settings: {},
    options: {}
  },
  emerald_helmet: {
    version: "1.12",
    id: "dec:emerald_helmet",
    stations: ["crafting_table"],
    shape: ["XXX","X X"],
    slots: {"X":{"item":"minecraft:emerald"}},
    product: {"item":"dec:emerald_helmet"},
    settings: {},
    options: {}
  },
  emerald_leggings: {
    version: "1.12",
    id: "dec:emerald_leggings",
    stations: ["crafting_table"],
    shape: ["XXX","X X","X X"],
    slots: {"X":{"item":"minecraft:emerald"}},
    product: {"item":"dec:emerald_leggings"},
    settings: {},
    options: {}
  },
  emerald_nugget_by_emerald: {
    version: "1.12",
    id: "dec:emerald_nugget_by_emerald",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"minecraft:emerald","data":0}},
    product: {"item":"dec:emerald_nugget","data":0,"count":9},
    settings: {},
    options: {}
  },
  emerald_pickaxe: {
    version: "1.12",
    id: "dec:emerald_pickaxe",
    stations: ["crafting_table"],
    shape: ["XXX"," # "," # "],
    slots: {"#":{"item":"minecraft:stick"},"X":{"item":"minecraft:emerald"}},
    product: {"item":"dec:emerald_pickaxe"},
    settings: {},
    options: {}
  },
  emerald_ring: {
    version: "1.12",
    id: "dec:emerald_ring",
    stations: ["crafting_table"],
    shape: [" X ","# #"," # "],
    slots: {"#":{"item":"minecraft:iron_ingot"},"X":{"item":"minecraft:emerald"}},
    product: {"item":"dec:emerald_ring"},
    settings: {},
    options: {}
  },
  emerald_staff: {
    version: "1.12",
    id: "dec:emerald_staff",
    stations: ["crafting_table"],
    shape: ["  X"," # ","#  "],
    slots: {"#":{"item":"minecraft:emerald"},"X":{"item":"dec:pure_ingot"}},
    product: {"item":"dec:emerald_staff"},
    settings: {},
    options: {}
  },
  emerald_sword: {
    version: "1.12",
    id: "dec:emerald_sword",
    stations: ["crafting_table"],
    shape: ["A","A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:emerald"}},
    product: {"item":"dec:emerald_sword"},
    settings: {},
    options: {}
  },
  empty_totem: {
    version: "1.12",
    id: "dec:empty_totem",
    stations: ["crafting_table"],
    shape: [" # ","AXA"," A "],
    slots: {"#":{"item":"minecraft:gold_ingot"},"A":{"item":"minecraft:gold_nugget"},"X":{"item":"minecraft:golden_apple"}},
    product: {"item":"dec:empty_totem"},
    settings: {},
    options: {}
  },
  empty_totem_by_totem: {
    version: "1.12",
    id: "dec:empty_totem_by_totem",
    stations: ["crafting_table"],
    shape: ["#","X"],
    slots: {"#":{"item":"minecraft:iron_ingot"},"X":{"item":"minecraft:totem"}},
    product: {"item":"dec:empty_totem"},
    settings: {},
    options: {}
  },
  end_altar: {
    version: "1.12",
    id: "dec:end_altar",
    stations: ["crafting_table"],
    shape: ["XAX","B#B","###"],
    slots: {
      "#": {"item":"minecraft:end_stone"},
      B: {"item":"minecraft:end_bricks"},
      X: {"item":"dec:ender_breath"},
      A: {"item":"dec:ender_core"}
    },
    product: {"item":"dec:end_altar"},
    settings: {},
    options: {}
  },
  ender_breath: {
    version: "1.12",
    id: "dec:ender_breath",
    stations: ["crafting_table"],
    shape: ["X","# "],
    slots: {"#":{"item":"minecraft:dragon_breath"},"X":{"item":"dec:ender_powder"}},
    product: {"item":"dec:ender_breath"},
    settings: {},
    options: {}
  },
  ender_core: {
    version: "1.12",
    id: "dec:ender_core",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"X":{"item":"minecraft:ender_eye"},"#":{"item":"dec:ender_stone"}},
    product: {"item":"dec:ender_core"},
    settings: {},
    options: {}
  },
  ender_crystal_nucleus: {
    version: "1.12",
    id: "dec:ender_crystal_nucleus",
    stations: ["crafting_table"],
    shape: ["#A#","AXA","#A#"],
    slots: {"#":{"item":"dec:ender_powder"},"X":{"item":"dec:ender_core"},"A":{"item":"dec:diamond_crystal_nucleus"}},
    product: {"item":"dec:ender_crystal_nucleus","count":6},
    settings: {},
    options: {}
  },
  ender_egg: {
    version: "1.12",
    id: "dec:ender_egg",
    stations: ["crafting_table"],
    shape: ["XAX","A#A","XAX"],
    slots: {"X":{"item":"dec:ender_substance"},"#":{"item":"dec:spurt_egg"},"A":{"item":"dec:ender_breath"}},
    product: {"item":"dec:ender_egg","count":1},
    settings: {},
    options: {}
  },
  ender_ring: {
    version: "1.12",
    id: "dec:ender_ring",
    stations: ["crafting_table"],
    shape: ["AXA","#C#","A#A"],
    slots: {
      "#": {"item":"dec:ender_bone"},
      X: {"item":"dec:ender_core"},
      A: {"item":"dec:ender_powder"},
      C: {"item":"dec:ender_breath"}
    },
    product: {"item":"dec:ender_ring"},
    settings: {},
    options: {}
  },
  ender_stone: {
    version: "1.12",
    id: "dec:ender_stone",
    stations: ["crafting_table"],
    shape: ["###","###","###"],
    slots: {"#":{"item":"dec:ender_powder","data":0}},
    product: {"item":"dec:ender_stone","data":0,"count":1},
    settings: {},
    options: {}
  },
  energy_ray_staff: {
    version: "1.12",
    id: "dec:energy_ray_staff",
    stations: ["crafting_table"],
    shape: [" BX"," AB","#  "],
    slots: {
      A: {"item":"dec:wooden_staff"},
      "#": {"item":"minecraft:stick"},
      X: {"item":"minecraft:copper_block"},
      B: {"item":"minecraft:copper_ingot"}
    },
    product: {"item":"dec:energy_ray_staff"},
    settings: {},
    options: {}
  },
  enriched_uranium: {
    version: "1.12",
    id: "dec:enriched_uranium",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"dec:high_concentration_uranium"}},
    product: {"item":"dec:enriched_uranium"},
    settings: {},
    options: {}
  },
  entity_soul: {
    version: "1.12",
    id: "dec:entity_soul",
    stations: ["crafting_table"],
    shape: [" X ","X#X"," X "],
    slots: {"X":{"item":"dec:soul"},"#":{"item":"dec:ice_heart"}},
    product: {"item":"dec:entity_soul","count":10},
    settings: {},
    options: {}
  },
  everlasting_winter_boots: {
    version: "1.12",
    id: "dec:everlasting_winter_boots",
    stations: ["crafting_table"],
    shape: ["BAB","X X"],
    slots: {
      X: {"item":"dec:everlasting_winter_ingot"},
      B: {"item":"dec:everlasting_winter_stick"},
      A: {"item":"dec:frozen_boots"}
    },
    product: {"item":"dec:everlasting_winter_boots"},
    settings: {},
    options: {}
  },
  everlasting_winter_chestplate: {
    version: "1.12",
    id: "dec:everlasting_winter_chestplate",
    stations: ["crafting_table"],
    shape: [" X ","XAX","BBB"],
    slots: {
      X: {"item":"dec:everlasting_winter_ingot"},
      B: {"item":"dec:everlasting_winter_stick"},
      A: {"item":"dec:frozen_chestplate"}
    },
    product: {"item":"dec:everlasting_winter_chestplate"},
    settings: {},
    options: {}
  },
  everlasting_winter_dagger: {
    version: "1.12",
    id: "dec:everlasting_winter_dagger",
    stations: ["crafting_table"],
    shape: ["X","A","B"],
    slots: {
      X: {"item":"dec:everlasting_winter_ingot"},
      A: {"item":"dec:diamond_dagger"},
      B: {"item":"dec:everlasting_winter_stick"}
    },
    product: {"item":"dec:everlasting_winter_dagger"},
    settings: {},
    options: {}
  },
  everlasting_winter_dart: {
    version: "1.12",
    id: "dec:everlasting_winter_dart",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"minecraft:iron_nugget"},"A":{"item":"dec:everlasting_winter_ingot"}},
    product: {"item":"dec:everlasting_winter_dart","count":16},
    settings: {},
    options: {}
  },
  everlasting_winter_flintlock: {
    version: "1.12",
    id: "dec:everlasting_winter_flintlock",
    stations: ["crafting_table"],
    shape: [" CX","XAX","B  "],
    slots: {
      X: {"item":"dec:everlasting_winter_ingot"},
      B: {"item":"dec:ice_rod"},
      A: {"item":"dec:flintlock_pro"},
      C: {"item":"dec:ice_heart"}
    },
    product: {"item":"dec:everlasting_winter_flintlock"},
    settings: {},
    options: {}
  },
  everlasting_winter_helmet: {
    version: "1.12",
    id: "dec:everlasting_winter_helmet",
    stations: ["crafting_table"],
    shape: ["BXB","XAX"],
    slots: {
      X: {"item":"dec:everlasting_winter_ingot"},
      B: {"item":"dec:everlasting_winter_stick"},
      A: {"item":"dec:frozen_helmet"}
    },
    product: {"item":"dec:everlasting_winter_helmet"},
    settings: {},
    options: {}
  },
  everlasting_winter_leggings: {
    version: "1.12",
    id: "dec:everlasting_winter_leggings",
    stations: ["crafting_table"],
    shape: [" X ","BAB","X X"],
    slots: {
      X: {"item":"dec:everlasting_winter_ingot"},
      B: {"item":"dec:everlasting_winter_stick"},
      A: {"item":"dec:frozen_leggings"}
    },
    product: {"item":"dec:everlasting_winter_leggings"},
    settings: {},
    options: {}
  },
  everlasting_winter_sickle: {
    version: "1.12",
    id: "dec:everlasting_winter_sickle",
    stations: ["crafting_table"],
    shape: [" XX"," AX","B X"],
    slots: {
      B: {"item":"dec:everlasting_winter_stick"},
      X: {"item":"dec:everlasting_winter_ingot"},
      A: {"item":"dec:diamond_sickle"}
    },
    product: {"item":"dec:everlasting_winter_sickle"},
    settings: {},
    options: {}
  },
  everlasting_winter_staff: {
    version: "1.12",
    id: "dec:everlasting_winter_staff",
    stations: ["crafting_table"],
    shape: ["XXX","XAX","XXX"],
    slots: {"X":{"item":"dec:everlasting_winter_ingot"},"A":{"item":"dec:frozen_ray_staff"}},
    product: {"item":"dec:everlasting_winter_staff"},
    settings: {},
    options: {}
  },
  everlasting_winter_sword: {
    version: "1.12",
    id: "dec:everlasting_winter_sword",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," B "],
    slots: {
      X: {"item":"dec:everlasting_winter_ingot"},
      B: {"item":"dec:everlasting_winter_stick"},
      A: {"item":"minecraft:diamond_sword"}
    },
    product: {"item":"dec:everlasting_winter_sword"},
    settings: {},
    options: {}
  },
  experience_book_empty: {
    version: "1.12",
    id: "dec:experience_book_empty",
    stations: ["crafting_table"],
    shape: ["XXX","XAX","XXX"],
    slots: {"X":{"item":"minecraft:glass_pane"},"A":{"item":"minecraft:book"}},
    product: {"item":"dec:experience_book_empty"},
    settings: {},
    options: {}
  },
  experience_book_pro_empty: {
    version: "1.12",
    id: "dec:experience_book_pro_empty",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"minecraft:glass_pane"},"A":{"item":"dec:experience_book_empty"}},
    product: {"item":"dec:experience_book_pro_empty"},
    settings: {},
    options: {}
  },
  exploding_pellets: {
    version: "1.12",
    id: "dec:exploding_pellets",
    stations: ["crafting_table"],
    shape: ["X","A"],
    slots: {"A":{"item":"dec:small_stone"},"X":{"item":"minecraft:gunpowder"}},
    product: {"item":"dec:exploding_pellets","count":3},
    settings: {},
    options: {}
  },
  final_crystal_nucleus: {
    version: "1.12",
    id: "dec:final_crystal_nucleus",
    stations: ["crafting_table"],
    shape: ["#A#","AXA","#A#"],
    slots: {"X":{"item":"dec:infinite_crystal_nucleus_3"},"#":{"item":"dec:ender_breath"},"A":{"item":"dec:ender_core"}},
    product: {"item":"dec:final_crystal_nucleus"},
    settings: {},
    options: {}
  },
  fire_charge_by_lava_essence: {
    version: "1.12",
    id: "dec:fire_charge_by_lava_essence",
    stations: ["crafting_table"],
    shape: ["C","B"],
    slots: {"C":{"item":"minecraft:gunpowder"},"B":{"item":"dec:lava_essence"}},
    product: {"item":"minecraft:fire_charge","count":3},
    settings: {},
    options: {}
  },
  fire_heart: {
    version: "1.12",
    id: "dec:fire_heart",
    stations: ["crafting_table"],
    shape: ["B#B","#X#","C#C"],
    slots: {
      "#": {"item":"minecraft:gold_ingot"},
      B: {"item":"minecraft:netherite_ingot"},
      C: {"item":"dec:lava_ingot"},
      X: {"item":"dec:health_stone"}
    },
    product: {"item":"dec:fire_heart"},
    settings: {},
    options: {}
  },
  fire_ring: {
    version: "1.12",
    id: "dec:fire_ring",
    stations: ["crafting_table"],
    shape: ["CBC","#X#","ADA"],
    slots: {
      "#": {"item":"minecraft:gold_ingot"},
      B: {"item":"minecraft:netherite_ingot"},
      C: {"item":"dec:lava_ingot"},
      X: {"item":"dec:heart_ring"},
      A: {"item":"minecraft:magma_cream"},
      D: {"item":"minecraft:magma"}
    },
    product: {"item":"dec:fire_ring"},
    settings: {},
    options: {}
  },
  fire_totem: {
    version: "1.12",
    id: "dec:fire_totem",
    stations: ["crafting_table"],
    shape: ["B#B","AXA","C#C"],
    slots: {
      "#": {"item":"minecraft:gold_ingot"},
      B: {"item":"minecraft:blaze_rod"},
      C: {"item":"minecraft:magma_cream"},
      A: {"item":"minecraft:skull","data":1},
      X: {"item":"dec:empty_totem"}
    },
    product: {"item":"dec:fire_totem"},
    settings: {},
    options: {}
  },
  flare_magic_book: {
    version: "1.12",
    id: "dec:flare_magic_book",
    stations: ["crafting_table"],
    shape: ["XXX"," A "],
    slots: {"X":{"item":"dec:star_debris"},"A":{"item":"minecraft:book"}},
    product: {"item":"dec:flare_magic_book"},
    settings: {},
    options: {}
  },
  flintlock: {
    version: "1.12",
    id: "dec:flintlock",
    stations: ["crafting_table"],
    shape: ["  X"," X ","#A "],
    slots: {"#":{"item":"minecraft:flint_and_steel"},"X":{"item":"minecraft:log"},"A":{"item":"minecraft:iron_ingot"}},
    product: {"item":"dec:flintlock"},
    settings: {},
    options: {}
  },
  flintlock_bullet: {
    version: "1.12",
    id: "dec:flintlock_bullet",
    stations: ["crafting_table"],
    shape: ["X","#"],
    slots: {"#":{"item":"minecraft:gunpowder"},"X":{"item":"minecraft:iron_ingot"}},
    product: {"item":"dec:flintlock_bullet","count":8},
    settings: {},
    options: {}
  },
  flintlock_pro: {
    version: "1.12",
    id: "dec:flintlock_pro",
    stations: ["crafting_table"],
    shape: [" X ","#BA","## "],
    slots: {
      "#": {"item":"dec:steel_ingot"},
      B: {"item":"dec:flintlock"},
      X: {"item":"minecraft:spyglass"},
      A: {"item":"minecraft:log"}
    },
    product: {"item":"dec:flintlock_pro"},
    settings: {},
    options: {}
  },
  flowing_block: {
    version: "1.16",
    id: "dec:flowing_block",
    stations: ["crafting_table"],
    shape: ["OOO","GGG","OOO"],
    slots: {"O":{"item":"minecraft:crying_obsidian"},"G":{"item":"dec:magic_powder"}},
    product: {"item":"dec:flowing_block","count":1},
    settings: {},
    options: {}
  },
  fritillary_seeds: {
    version: "1.12",
    id: "dec:fritillary_seeds",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"dec:fritillary","data":0}},
    product: {"item":"dec:fritillary_seeds","data":0,"count":2},
    settings: {},
    options: {}
  },
  frozen_boots: {
    version: "1.12",
    id: "dec:frozen_boots",
    stations: ["crafting_table"],
    shape: ["XAX","XBX"],
    slots: {"A":{"item":"minecraft:golden_boots"},"X":{"item":"dec:ice_brick"},"B":{"item":"dec:ice_ingot"}},
    product: {"item":"dec:frozen_boots"},
    settings: {},
    options: {}
  },
  frozen_chestplate: {
    version: "1.12",
    id: "dec:frozen_chestplate",
    stations: ["crafting_table"],
    shape: ["X X","XAX","XBX"],
    slots: {"A":{"item":"minecraft:golden_chestplate"},"X":{"item":"dec:ice_brick"},"B":{"item":"dec:ice_ingot"}},
    product: {"item":"dec:frozen_chestplate"},
    settings: {},
    options: {}
  },
  frozen_dart: {
    version: "1.12",
    id: "dec:frozen_dart",
    stations: ["crafting_table"],
    shape: ["XXX","XAX","XXX"],
    slots: {"X":{"item":"dec:iron_dart"},"A":{"item":"dec:ice_brick"}},
    product: {"item":"dec:frozen_dart","count":16},
    settings: {},
    options: {}
  },
  frozen_helmet: {
    version: "1.12",
    id: "dec:frozen_helmet",
    stations: ["crafting_table"],
    shape: ["XBX","XAX"],
    slots: {"A":{"item":"minecraft:golden_helmet"},"X":{"item":"dec:ice_brick"},"B":{"item":"dec:ice_ingot"}},
    product: {"item":"dec:frozen_helmet"},
    settings: {},
    options: {}
  },
  frozen_leggings: {
    version: "1.12",
    id: "dec:frozen_leggings",
    stations: ["crafting_table"],
    shape: ["XAX","XBX","X X"],
    slots: {"A":{"item":"minecraft:golden_leggings"},"X":{"item":"dec:ice_brick"},"B":{"item":"dec:ice_ingot"}},
    product: {"item":"dec:frozen_leggings"},
    settings: {},
    options: {}
  },
  frozen_ray_staff: {
    version: "1.12",
    id: "dec:frozen_ray_staff",
    stations: ["crafting_table"],
    shape: [" BX"," AB","#  "],
    slots: {
      A: {"item":"dec:energy_ray_staff"},
      "#": {"item":"dec:ice_rod"},
      X: {"item":"dec:ice_heart"},
      B: {"item":"dec:ice_ingot"}
    },
    product: {"item":"dec:frozen_ray_staff"},
    settings: {},
    options: {}
  },
  frozen_staff: {
    version: "1.12",
    id: "dec:frozen_staff",
    stations: ["crafting_table"],
    shape: ["  X"," # ","#  "],
    slots: {"#":{"item":"dec:ice_rod"},"X":{"item":"minecraft:blue_ice"}},
    product: {"item":"dec:frozen_staff"},
    settings: {},
    options: {}
  },
  fuse: {
    version: "1.12",
    id: "dec:fuse",
    stations: ["crafting_table"],
    shape: ["XXX","XAX","XXX"],
    slots: {"X":{"item":"dec:hemp_rope"},"A":{"item":"minecraft:gunpowder"}},
    product: {"item":"dec:fuse","count":4},
    settings: {},
    options: {}
  },
  gas_bomb: {
    version: "1.12",
    id: "dec:gas_bomb",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"dec:smoke_bomb"},"A":{"item":"dec:poison_gland"}},
    product: {"item":"dec:gas_bomb","count":4},
    settings: {},
    options: {}
  },
  ghost_dagger: {
    version: "1.12",
    id: "dec:ghost_dagger",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"dec:ice_rod"},"A":{"item":"dec:ghost_ingot"}},
    product: {"item":"dec:ghost_dagger"},
    settings: {},
    options: {}
  },
  ghost_dirt_wall: {
    version: "1.12",
    id: "dec:ghost_dirt_wall",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:leaves"},"X":{"item":"minecraft:dirt"}},
    product: {"item":"dec:ghost_dirt_wall"},
    settings: {},
    options: {}
  },
  ghost_flintlock: {
    version: "1.12",
    id: "dec:ghost_flintlock",
    stations: ["crafting_table"],
    shape: ["  C","ABA","X  "],
    slots: {
      X: {"item":"dec:ice_rod"},
      A: {"item":"dec:ghost_ingot"},
      B: {"item":"dec:flintlock_pro"},
      C: {"item":"dec:ice_heart"}
    },
    product: {"item":"dec:ghost_flintlock"},
    settings: {},
    options: {}
  },
  ghost_sickle: {
    version: "1.12",
    id: "dec:ghost_sickle",
    stations: ["crafting_table"],
    shape: ["  A"," XA","X A"],
    slots: {"X":{"item":"dec:ice_rod"},"A":{"item":"dec:ghost_ingot"}},
    product: {"item":"dec:ghost_sickle"},
    settings: {},
    options: {}
  },
  ghost_summoner: {
    version: "1.12",
    id: "dec:ghost_summoner",
    stations: ["crafting_table"],
    shape: [" AB"," XA","X  "],
    slots: {"X":{"item":"dec:ice_rod"},"A":{"item":"dec:ghost_ingot"},"B":{"item":"dec:ice_heart"}},
    product: {"item":"dec:ghost_summoner"},
    settings: {},
    options: {}
  },
  ghost_sword: {
    version: "1.12",
    id: "dec:ghost_sword",
    stations: ["crafting_table"],
    shape: ["A","A","X"],
    slots: {"X":{"item":"dec:ice_rod"},"A":{"item":"dec:ghost_ingot"}},
    product: {"item":"dec:ghost_sword"},
    settings: {},
    options: {}
  },
  giant_ivy: {
    version: "1.12",
    id: "dec:giant_ivy",
    stations: ["crafting_table"],
    shape: ["AXA","BCB","B#B"],
    slots: {
      "#": {"item":"dec:iron_stick"},
      X: {"item":"dec:pure_ingot"},
      A: {"item":"minecraft:glow_berries"},
      B: {"item":"minecraft:vine"},
      C: {"item":"minecraft:emerald"}
    },
    product: {"item":"dec:giant_ivy"},
    settings: {},
    options: {}
  },
  glass_axe: {
    version: "1.12",
    id: "dec:glass_axe",
    stations: ["crafting_table"],
    shape: ["XX","X#"," #"],
    slots: {"#":{"item":"minecraft:stick"},"X":{"item":"dec:glass_ingot"}},
    product: {"item":"dec:glass_axe"},
    settings: {},
    options: {}
  },
  glass_pickaxe: {
    version: "1.12",
    id: "dec:glass_pickaxe",
    stations: ["crafting_table"],
    shape: ["XXX"," # "," # "],
    slots: {"#":{"item":"minecraft:stick"},"X":{"item":"dec:glass_ingot"}},
    product: {"item":"dec:glass_pickaxe"},
    settings: {},
    options: {}
  },
  god_of_destroy: {
    version: "1.12",
    id: "dec:god_of_destroy",
    stations: ["crafting_table"],
    shape: ["AXA","ABA","C#C"],
    slots: {
      "#": {"item":"minecraft:blaze_rod"},
      X: {"item":"minecraft:magma_cream"},
      A: {"item":"dec:ender_core"},
      B: {"item":"dec:destroy_staff"},
      C: {"item":"minecraft:diamond_block"}
    },
    product: {"item":"dec:god_of_destroy"},
    settings: {},
    options: {}
  },
  god_of_sun: {
    version: "1.12",
    id: "dec:god_of_sun",
    stations: ["crafting_table"],
    shape: [" BX"," AB","#  "],
    slots: {
      A: {"item":"minecraft:gold_block"},
      "#": {"item":"minecraft:blaze_rod"},
      X: {"item":"minecraft:magma_cream"},
      B: {"item":"dec:lava_ingot"}
    },
    product: {"item":"dec:god_of_sun"},
    settings: {},
    options: {}
  },
  gold_dagger: {
    version: "1.12",
    id: "dec:golden_dagger",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:gold_ingot"}},
    product: {"item":"dec:golden_dagger"},
    settings: {},
    options: {}
  },
  gold_dart: {
    version: "1.12",
    id: "dec:gold_dart",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"minecraft:gold_nugget"},"A":{"item":"minecraft:gold_ingot"}},
    product: {"item":"dec:gold_dart","count":16},
    settings: {},
    options: {}
  },
  gold_horse_armor: {
    version: "1.12",
    id: "dec:gold_horse_armor",
    stations: ["crafting_table"],
    shape: ["# #","#A#","# #"],
    slots: {"#":{"item":"minecraft:gold_ingot"},"A":{"item":"minecraft:leather"}},
    product: {"item":"minecraft:horsearmorgold"},
    settings: {},
    options: {}
  },
  gold_sickle: {
    version: "1.12",
    id: "dec:gold_sickle",
    stations: ["crafting_table"],
    shape: ["  A"," XA","X A"],
    slots: {"X":{"item":"dec:iron_stick"},"A":{"item":"minecraft:gold_ingot"}},
    product: {"item":"dec:gold_sickle"},
    settings: {},
    options: {}
  },
  golden_bookshelf: {
    version: "1.12",
    id: "dec:golden_bookshelf",
    stations: ["crafting_table"],
    shape: ["###"," X "],
    slots: {"#":{"item":"minecraft:book"},"X":{"item":"dec:golden_bookshelf_frame"}},
    product: {"item":"dec:golden_bookshelf"},
    settings: {},
    options: {}
  },
  golden_bookshelf_frame: {
    version: "1.12",
    id: "dec:golden_bookshelf_frame",
    stations: ["crafting_table"],
    shape: ["XAX","X#X","XAX"],
    slots: {"#":{"item":"minecraft:gold_ingot"},"X":{"item":"minecraft:crimson_planks"},"A":{"item":"minecraft:red_dye"}},
    product: {"item":"dec:golden_bookshelf_frame","count":6},
    settings: {},
    options: {}
  },
  golden_chain: {
    version: "1.12",
    id: "dec:golden_chain",
    stations: ["crafting_table"],
    shape: ["XBX","X#X","XAX"],
    slots: {
      "#": {"item":"dec:lace_block_black"},
      X: {"item":"minecraft:chain"},
      A: {"item":"minecraft:red_dye"},
      B: {"item":"minecraft:gold_nugget"}
    },
    product: {"item":"dec:golden_chain","count":6},
    settings: {},
    options: {}
  },
  golden_fence: {
    version: "1.12",
    id: "dec:golden_fence",
    stations: ["crafting_table"],
    shape: ["XAX","X#X","XAX"],
    slots: {
      "#": {"item":"minecraft:gold_nugget"},
      X: {"item":"minecraft:nether_brick_fence"},
      A: {"item":"minecraft:red_dye"}
    },
    product: {"item":"dec:golden_fence","count":6},
    settings: {},
    options: {}
  },
  golden_lamp: {
    version: "1.12",
    id: "dec:golden_lamp",
    stations: ["crafting_table"],
    shape: ["XAX","X#X","XAX"],
    slots: {"#":{"item":"minecraft:gold_nugget"},"X":{"item":"minecraft:glowstone"},"A":{"item":"minecraft:red_dye"}},
    product: {"item":"dec:golden_lamp","count":3},
    settings: {},
    options: {}
  },
  golden_staff: {
    version: "1.12",
    id: "dec:golden_staff",
    stations: ["crafting_table"],
    shape: ["  X"," # ","#  "],
    slots: {"#":{"item":"minecraft:gold_ingot"},"X":{"item":"dec:sun_stone"}},
    product: {"item":"dec:golden_staff"},
    settings: {},
    options: {}
  },
  growth: {
    version: "1.12",
    id: "dec:growth",
    stations: ["crafting_table"],
    shape: ["AXA","AXA","B#B"],
    slots: {
      "#": {"item":"dec:iron_stick"},
      X: {"item":"dec:pure_ingot"},
      A: {"item":"minecraft:glow_berries"},
      B: {"item":"minecraft:vine"}
    },
    product: {"item":"dec:growth"},
    settings: {},
    options: {}
  },
  hard_lollipop: {
    version: "1.12",
    id: "dec:hard_lollipop",
    stations: ["crafting_table"],
    shape: ["#","X"],
    slots: {"#":{"item":"minecraft:obsidian"},"X":{"item":"dec:lollipop"}},
    product: {"item":"dec:hard_lollipop"},
    settings: {},
    options: {}
  },
  health_stone: {
    version: "1.12",
    id: "dec:health_stone",
    stations: ["crafting_table"],
    shape: ["#X"],
    slots: {"#":{"item":"dec:health_nugget"},"X":{"item":"dec:small_stone"}},
    product: {"item":"dec:health_stone","count":1},
    settings: {},
    options: {}
  },
  heart_egg: {
    version: "1.12",
    id: "dec:heart_egg",
    stations: ["crafting_table"],
    shape: ["XXX","X#X","XXX"],
    slots: {"#":{"item":"dec:health_stone"},"X":{"item":"minecraft:egg"}},
    product: {"item":"dec:heart_egg","count":1},
    settings: {},
    options: {}
  },
  heart_ring: {
    version: "1.12",
    id: "dec:heart_ring",
    stations: ["crafting_table"],
    shape: [" A ","#X#"," # "],
    slots: {"#":{"item":"dec:health_nugget"},"A":{"item":"dec:health_stone"},"X":{"item":"dec:gold_ring"}},
    product: {"item":"dec:heart_ring","count":1},
    settings: {},
    options: {}
  },
  herb_bag: {
    version: "1.12",
    id: "dec:herb_bag",
    stations: ["crafting_table"],
    shape: [" A ","BCD","XXX"],
    slots: {
      "#": {"item":"dec:flintlock_bullet"},
      X: {"item":"minecraft:leather"},
      A: {"item":"dec:hemp_rope"},
      B: {"item":"dec:bizarre_chilli"},
      C: {"item":"dec:experience_flower_seeds"},
      D: {"item":"minecraft:nether_wart"}
    },
    product: {"item":"dec:herb_bag"},
    settings: {},
    options: {}
  },
  hook_rope: {
    version: "1.12",
    id: "dec:hook_rope",
    stations: ["crafting_table"],
    shape: [" #B","XBB","AX "],
    slots: {
      A: {"item":"minecraft:iron_ingot"},
      "#": {"item":"minecraft:iron_nugget"},
      B: {"item":"dec:hemp_rope"},
      X: {"item":"dec:magic_powder"}
    },
    product: {"item":"dec:hook_rope","count":2},
    settings: {},
    options: {}
  },
  ice_brick_block: {
    version: "1.12",
    id: "dec:ice_brick_block",
    stations: ["crafting_table"],
    shape: ["XX","XX"],
    slots: {"X":{"item":"dec:ice_brick"}},
    product: {"item":"dec:ice_brick_block"},
    settings: {},
    options: {}
  },
  ice_ingot: {
    version: "1.12",
    id: "dec:ice_ingot",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"dec:ice_nugget"}},
    product: {"item":"dec:ice_ingot"},
    settings: {},
    options: {}
  },
  ice_mixed_brick: {
    version: "1.12",
    id: "dec:ice_mixed_brick",
    stations: ["crafting_table"],
    shape: ["XA","AX"],
    slots: {"X":{"item":"dec:ice_brick_block"},"A":{"item":"dec:snow_brick_block"}},
    product: {"item":"dec:ice_mixed_brick","count":4},
    settings: {},
    options: {}
  },
  ice_nugget: {
    version: "1.12",
    id: "dec:ice_nugget",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"dec:ice_ingot","data":0}},
    product: {"item":"dec:ice_nugget","data":0,"count":9},
    settings: {},
    options: {}
  },
  ice_sword: {
    version: "1.12",
    id: "dec:ice_sword",
    stations: ["crafting_table"],
    shape: ["BXB","BXB","A#A"],
    slots: {
      "#": {"item":"dec:ice_rod"},
      X: {"item":"dec:ice_ingot"},
      A: {"item":"minecraft:ice"},
      B: {"item":"minecraft:snow"}
    },
    product: {"item":"dec:ice_sword"},
    settings: {},
    options: {}
  },
  infinite_crystal_nucleus_1: {
    version: "1.12",
    id: "dec:infinite_crystal_nucleus_1",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"dec:crystal_nucleus"},"X":{"item":"minecraft:diamond"}},
    product: {"item":"dec:infinite_crystal_nucleus_1"},
    settings: {},
    options: {}
  },
  infinite_crystal_nucleus_2: {
    version: "1.12",
    id: "dec:infinite_crystal_nucleus_2",
    stations: ["crafting_table"],
    shape: ["#A#","AXA","#A#"],
    slots: {
      X: {"item":"dec:infinite_crystal_nucleus_1"},
      "#": {"item":"minecraft:diamond"},
      A: {"item":"minecraft:netherite_scrap"}
    },
    product: {"item":"dec:infinite_crystal_nucleus_2"},
    settings: {},
    options: {}
  },
  infinite_crystal_nucleus_3: {
    version: "1.12",
    id: "dec:infinite_crystal_nucleus_3",
    stations: ["crafting_table"],
    shape: ["#A#","AXA","#A#"],
    slots: {"X":{"item":"dec:infinite_crystal_nucleus_2"},"#":{"item":"dec:ghost_essence"},"A":{"item":"dec:ghost_ingot"}},
    product: {"item":"dec:infinite_crystal_nucleus_3"},
    settings: {},
    options: {}
  },
  iron_apple: {
    version: "1.12",
    id: "dec:iron_apple",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:iron_ingot"},"X":{"item":"minecraft:apple"}},
    product: {"item":"dec:iron_apple"},
    settings: {},
    options: {}
  },
  iron_apple_enchanted: {
    version: "1.12",
    id: "dec:iron_apple_enchanted",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:iron_block"},"X":{"item":"minecraft:apple"}},
    product: {"item":"dec:iron_apple_enchanted"},
    settings: {},
    options: {}
  },
  iron_dagger: {
    version: "1.12",
    id: "dec:iron_dagger",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:iron_ingot"}},
    product: {"item":"dec:iron_dagger"},
    settings: {},
    options: {}
  },
  iron_dart: {
    version: "1.12",
    id: "dec:iron_dart",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"minecraft:iron_nugget"},"A":{"item":"minecraft:iron_ingot"}},
    product: {"item":"dec:iron_dart","count":16},
    settings: {},
    options: {}
  },
  iron_horse_armor: {
    version: "1.12",
    id: "dec:iron_horse_armor",
    stations: ["crafting_table"],
    shape: ["# #","#A#","# #"],
    slots: {"#":{"item":"minecraft:iron_ingot"},"A":{"item":"minecraft:leather"}},
    product: {"item":"minecraft:horsearmoriron"},
    settings: {},
    options: {}
  },
  iron_key: {
    version: "1.12",
    id: "dec:iron_key",
    stations: ["crafting_table"],
    shape: ["X","X","X"],
    slots: {"X":{"item":"minecraft:iron_nugget"}},
    product: {"item":"dec:iron_key"},
    settings: {},
    options: {}
  },
  iron_sickle: {
    version: "1.12",
    id: "dec:iron_sickle",
    stations: ["crafting_table"],
    shape: ["  A"," XA","X A"],
    slots: {"X":{"item":"dec:iron_stick"},"A":{"item":"minecraft:iron_ingot"}},
    product: {"item":"dec:iron_sickle"},
    settings: {},
    options: {}
  },
  iron_staff: {
    version: "1.12",
    id: "dec:iron_staff",
    stations: ["crafting_table"],
    shape: ["  X"," # ","#  "],
    slots: {"#":{"item":"dec:iron_stick"},"X":{"item":"minecraft:amethyst_shard"}},
    product: {"item":"dec:iron_staff"},
    settings: {},
    options: {}
  },
  iron_stick: {
    version: "1.12",
    id: "dec:iron_stick",
    stations: ["crafting_table"],
    shape: ["#","#"],
    slots: {"#":{"item":"minecraft:iron_ingot","data":0}},
    product: {"item":"dec:iron_stick","data":0,"count":2},
    settings: {},
    options: {}
  },
  item_picker: {
    version: "1.12",
    id: "dec:item_picker",
    stations: ["crafting_table"],
    shape: ["XBX","A#A","XAX"],
    slots: {
      "#": {"item":"minecraft:smoker"},
      A: {"item":"dec:ender_core"},
      B: {"item":"minecraft:redstone_block"},
      X: {"item":"dec:ender_breath"}
    },
    product: {"item":"dec:item_picker"},
    settings: {},
    options: {}
  },
  jellyfish_staff: {
    version: "1.12",
    id: "dec:jellyfish_staff",
    stations: ["crafting_table"],
    shape: ["  X"," # ","#  "],
    slots: {"#":{"item":"minecraft:dye","data":4},"X":{"item":"dec:blue_jellyfish"}},
    product: {"item":"dec:jellyfish_staff"},
    settings: {},
    options: {}
  },
  lace_block_black: {
    version: "1.12",
    id: "dec:lace_block_black",
    stations: ["crafting_table"],
    shape: ["XXX","X#X","XXX"],
    slots: {"#":{"item":"minecraft:web"},"X":{"item":"minecraft:black_wool"}},
    product: {"item":"dec:lace_block_black","count":16},
    settings: {},
    options: {}
  },
  lace_block_light_red: {
    version: "1.12",
    id: "dec:lace_block_light_red",
    stations: ["crafting_table"],
    shape: ["XXX","X#X","XXX"],
    slots: {"#":{"item":"minecraft:web"},"X":{"item":"minecraft:red_wool"}},
    product: {"item":"dec:lace_block_light_red","count":16},
    settings: {},
    options: {}
  },
  lampshade: {
    version: "1.12",
    id: "dec:lampshade",
    stations: ["crafting_table"],
    shape: [" X ","X#X"," X "],
    slots: {"#":{"item":"minecraft:red_dye"},"X":{"item":"minecraft:iron_ingot"}},
    product: {"item":"dec:lampshade","count":4},
    settings: {},
    options: {}
  },
  lapis_by_nugget: {
    version: "1.12",
    id: "dec:lapis_by_nugget",
    stations: ["crafting_table"],
    shape: ["###","###","###"],
    slots: {"#":{"item":"dec:lapis_nugget","data":0}},
    product: {"item":"minecraft:dye","data":4},
    settings: {},
    options: {}
  },
  lapis_dagger: {
    version: "1.12",
    id: "dec:lapis_dagger",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:dye","data":4}},
    product: {"item":"dec:lapis_dagger"},
    settings: {},
    options: {}
  },
  lapis_magic_book: {
    version: "1.12",
    id: "dec:lapis_magic_book",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"dec:magic_powder"},"X":{"item":"dec:unknow_book"}},
    product: {"item":"dec:lapis_magic_book"},
    settings: {},
    options: {}
  },
  lapis_nugget_by_lapis: {
    version: "1.12",
    id: "dec:lapis_nugget_by_emerald",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"minecraft:dye","data":4}},
    product: {"item":"dec:lapis_nugget","data":0,"count":9},
    settings: {},
    options: {}
  },
  lapis_staff: {
    version: "1.12",
    id: "dec:lapis_staff",
    stations: ["crafting_table"],
    shape: ["  X"," # ","#  "],
    slots: {"#":{"item":"minecraft:dye","data":4},"X":{"item":"minecraft:lapis_block"}},
    product: {"item":"dec:lapis_staff"},
    settings: {},
    options: {}
  },
  lapis_sword: {
    version: "1.12",
    id: "dec:lapis_sword",
    stations: ["crafting_table"],
    shape: ["A","A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:dye","data":4}},
    product: {"item":"dec:lapis_sword"},
    settings: {},
    options: {}
  },
  lava_boots: {
    version: "1.12",
    id: "dec:lava_boots",
    stations: ["crafting_table"],
    shape: ["X X","A A"],
    slots: {"A":{"item":"dec:lava_ingot"},"X":{"item":"minecraft:magma"}},
    product: {"item":"dec:lava_boots"},
    settings: {},
    options: {}
  },
  lava_bullet_bag: {
    version: "1.12",
    id: "dec:lava_bullet_bag",
    stations: ["crafting_table"],
    shape: ["CXC","#B#","DXD"],
    slots: {
      C: {"item":"minecraft:magma"},
      D: {"item":"minecraft:blaze_rod"},
      "#": {"item":"dec:lava_ingot"},
      X: {"item":"minecraft:lava_bucket"},
      B: {"item":"dec:hunter_bullet_bag"}
    },
    product: {"item":"dec:lava_bullet_bag","count":1},
    settings: {},
    options: {}
  },
  lava_chestplate: {
    version: "1.12",
    id: "dec:lava_chestplate",
    stations: ["crafting_table"],
    shape: ["XAX","AXA","X X"],
    slots: {"A":{"item":"dec:lava_ingot"},"X":{"item":"minecraft:magma"}},
    product: {"item":"dec:lava_chestplate"},
    settings: {},
    options: {}
  },
  lava_dart: {
    version: "1.12",
    id: "dec:lava_dart",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"dec:lava_nugget"},"A":{"item":"dec:lava_ingot"}},
    product: {"item":"dec:lava_dart","count":16},
    settings: {},
    options: {}
  },
  lava_flintlock: {
    version: "1.12",
    id: "dec:lava_flintlock",
    stations: ["crafting_table"],
    shape: ["CCA","X#X","BCA"],
    slots: {
      "#": {"item":"dec:flintlock_pro"},
      X: {"item":"dec:lava_ingot"},
      A: {"item":"minecraft:bucket","data":10},
      B: {"item":"minecraft:magma"},
      C: {"item":"minecraft:magma_cream"}
    },
    product: [{"item":"dec:lava_flintlock"},{"item":"minecraft:bucket","count":2,"data":0}],
    settings: {},
    options: {}
  },
  lava_helmet: {
    version: "1.12",
    id: "dec:lava_helmet",
    stations: ["crafting_table"],
    shape: ["XAX","X X"],
    slots: {"A":{"item":"dec:lava_ingot"},"X":{"item":"minecraft:magma"}},
    product: {"item":"dec:lava_helmet"},
    settings: {},
    options: {}
  },
  lava_ingot: {
    version: "1.12",
    id: "dec:lava_ingot",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"dec:lava_nugget"}},
    product: {"item":"dec:lava_ingot"},
    settings: {},
    options: {}
  },
  lava_ingot_by_block: {
    version: "1.12",
    id: "dec:lava_ingot_by_block",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"dec:solidified_lava_block","data":0}},
    product: {"item":"dec:lava_ingot","data":0,"count":9},
    settings: {},
    options: {}
  },
  lava_ingot_by_nugget: {
    version: "1.12",
    id: "dec:lava_ingot_by_nugget",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"dec:lava_nugget"}},
    product: {"item":"dec:lava_ingot"},
    settings: {},
    options: {}
  },
  lava_leggings: {
    version: "1.12",
    id: "dec:lava_leggings",
    stations: ["crafting_table"],
    shape: ["AXA","X X","X X"],
    slots: {"A":{"item":"dec:lava_ingot"},"X":{"item":"minecraft:magma"}},
    product: {"item":"dec:lava_leggings"},
    settings: {},
    options: {}
  },
  lava_nugget: {
    version: "1.12",
    id: "dec:lava_nugget",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"dec:lava_ingot","data":0}},
    product: {"item":"dec:lava_nugget","data":0,"count":9},
    settings: {},
    options: {}
  },
  lava_sword: {
    version: "1.12",
    id: "dec:lava_sword",
    stations: ["crafting_table"],
    shape: ["CXC","BXB","A#A"],
    slots: {
      "#": {"item":"dec:iron_stick"},
      X: {"item":"dec:lava_ingot"},
      A: {"item":"minecraft:bucket","data":10},
      B: {"item":"minecraft:magma"},
      C: {"item":"minecraft:magma_cream"}
    },
    product: [{"item":"dec:lava_sword"},{"item":"minecraft:bucket","count":2,"data":0}],
    settings: {},
    options: {}
  },
  leaves_dagger: {
    version: "1.12",
    id: "dec:leaves_dagger",
    stations: ["crafting_table"],
    shape: ["BXB","BAB","BAB"],
    slots: {"A":{"item":"dec:eye_of_nature"},"X":{"item":"minecraft:log"},"B":{"item":"minecraft:vine"}},
    product: {"item":"dec:leaves_dagger","count":1},
    settings: {},
    options: {}
  },
  leaves_knife: {
    version: "1.12",
    id: "dec:leaves_knife",
    stations: ["crafting_table"],
    shape: ["X","A"],
    slots: {"A":{"item":"dec:eye_of_nature"},"X":{"item":"minecraft:log"}},
    product: {"item":"dec:leaves_knife","count":16},
    settings: {},
    options: {}
  },
  levitation_cloud: {
    version: "1.12",
    id: "dec:levitation_cloud",
    stations: ["crafting_table"],
    shape: ["X","# "],
    slots: {"#":{"item":"minecraft:potion"},"X":{"item":"minecraft:shulker_shell"}},
    product: {"item":"dec:levitation_cloud","count":3},
    settings: {},
    options: {}
  },
  levitation_dirt_wall: {
    version: "1.12",
    id: "dec:levitation_dirt_wall",
    stations: ["crafting_table"],
    shape: ["X","# "],
    slots: {"#":{"item":"dec:levitation_cloud"},"X":{"item":"dec:ghost_dirt_wall"}},
    product: {"item":"dec:levitation_dirt_wall","count":1},
    settings: {},
    options: {}
  },
  light_obsidian: {
    version: "1.12",
    id: "dec:light_obsidian",
    stations: ["crafting_table"],
    shape: [" # ","#X#"," # "],
    slots: {"#":{"item":"minecraft:obsidian"},"X":{"item":"minecraft:slime_ball"}},
    product: {"item":"dec:light_obsidian","count":6},
    settings: {},
    options: {}
  },
  lightning_stone: {
    version: "1.12",
    id: "dec:lightning_stone",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"X":{"item":"dec:stream_stone"},"#":{"item":"minecraft:dye","data":4}},
    product: {"item":"dec:lightning_stone"},
    settings: {},
    options: {}
  },
  lightning_summoner: {
    version: "1.12",
    id: "dec:lightning_summoner",
    stations: ["crafting_table"],
    shape: ["XAX","X#X","XXX"],
    slots: {"#":{"item":"minecraft:iron_block"},"X":{"item":"minecraft:redstone"},"A":{"item":"dec:lightning_stone"}},
    product: {"item":"dec:lightning_summoner"},
    settings: {},
    options: {}
  },
  lollipop: {
    version: "1.12",
    id: "dec:lollipop",
    stations: ["crafting_table"],
    shape: ["X","#","#"],
    slots: {"#":{"item":"minecraft:stick"},"X":{"item":"dec:candy_block"}},
    product: {"item":"dec:lollipop"},
    settings: {},
    options: {}
  },
  long_bread: {
    version: "1.12",
    id: "dec:long_bread",
    stations: ["crafting_table"],
    shape: ["  X"," X ","X  "],
    slots: {"X":{"item":"minecraft:bread"}},
    product: {"item":"dec:long_bread","count":1},
    settings: {},
    options: {}
  },
  magic_article: {
    version: "1.12",
    id: "dec:magic_article",
    stations: ["crafting_table"],
    shape: ["X","#"],
    slots: {"#":{"item":"minecraft:iron_nugget"},"X":{"item":"dec:magic_powder"}},
    product: {"item":"dec:magic_article","count":2},
    settings: {},
    options: {}
  },
  magic_letter_box: {
    version: "1.12",
    id: "dec:magic_letter_box",
    stations: ["crafting_table"],
    shape: ["BBB","XCX","BDB"],
    slots: {
      X: {"item":"minecraft:log"},
      B: {"item":"minecraft:planks"},
      C: {"item":"dec:magic_powder"},
      D: {"item":"minecraft:lapis_block"}
    },
    product: {"item":"dec:magic_letter_box"},
    settings: {},
    options: {}
  },
  magic_mask_bag: {
    version: "1.12",
    id: "dec:magic_mask_bag",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:wool"},"X":{"item":"minecraft:echo_shard"}},
    product: {"item":"dec:magic_mask_bag"},
    settings: {},
    options: {}
  },
  magic_powder_by_blue_gem_debris: {
    version: "1.12",
    id: "dec:magic_powder_by_blue_gem_debris",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:dye","data":4},"X":{"item":"dec:blue_gem_debris"}},
    product: {"item":"dec:magic_powder","count":32},
    settings: {},
    options: {}
  },
  magic_powder_by_red_gem_debris: {
    version: "1.12",
    id: "dec:magic_powder_by_red_gem_debris",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:dye","data":4},"X":{"item":"dec:red_gem_debris"}},
    product: {"item":"dec:magic_powder","count":64},
    settings: {},
    options: {}
  },
  magic_surge_core: {
    version: "1.12",
    id: "dec:magic_surge_core",
    stations: ["crafting_table"],
    shape: ["X#X","#A#","X#X"],
    slots: {"A":{"item":"minecraft:conduit"},"#":{"item":"dec:stream_stone"},"X":{"item":"dec:magic_powder"}},
    product: {"item":"dec:magic_surge_core"},
    settings: {},
    options: {}
  },
  magma_cream_by_lava_essence: {
    version: "1.12",
    id: "dec:magma_cream_by_lava_essence",
    stations: ["crafting_table"],
    shape: ["C","B"],
    slots: {"C":{"item":"dec:lava_nugget"},"B":{"item":"dec:lava_essence"}},
    product: {"item":"minecraft:fire_charge","count":4},
    settings: {},
    options: {}
  },
  melon_piece: {
    version: "1.12",
    id: "dec:melon_piece",
    stations: ["crafting_table"],
    shape: ["###"],
    slots: {"#":{"item":"minecraft:melon","data":0}},
    product: {"item":"dec:melon_piece","data":0,"count":6},
    settings: {},
    options: {}
  },
  mine: {
    version: "1.12",
    id: "dec:mine",
    stations: ["crafting_table"],
    shape: ["#","X "],
    slots: {"X":{"item":"minecraft:dirt","data":1},"#":{"item":"minecraft:tnt"}},
    product: {"item":"dec:mine"},
    settings: {},
    options: {}
  },
  minecart_by_copper: {
    version: "1.12",
    id: "dec:minecart_by_copper",
    stations: ["crafting_table"],
    shape: ["# #","###"],
    slots: {"#":{"item":"minecraft:copper_ingot"}},
    product: {"item":"minecraft:minecart"},
    settings: {},
    options: {}
  },
  minecart_by_steel: {
    version: "1.12",
    id: "dec:minecart_by_steel",
    stations: ["crafting_table"],
    shape: ["# #","###"],
    slots: {"#":{"item":"dec:steel_ingot"}},
    product: {"item":"minecraft:minecart"},
    settings: {},
    options: {}
  },
  mining_machine: {
    version: "1.12",
    id: "dec:mining_machine",
    stations: ["crafting_table"],
    shape: ["XBX","A#A","XAX"],
    slots: {
      "#": {"item":"minecraft:smoker"},
      A: {"item":"minecraft:redstone_block"},
      B: {"item":"minecraft:tnt"},
      X: {"item":"minecraft:ender_pearl"}
    },
    product: {"item":"dec:mining_machine"},
    settings: {},
    options: {}
  },
  muddy_ball: {
    version: "1.12",
    id: "dec:muddy_ball",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"minecraft:mud","data":0}},
    product: {"item":"dec:muddy_ball","data":0,"count":3},
    settings: {},
    options: {}
  },
  mysterious_key: {
    version: "1.12",
    id: "dec:mysterious_key",
    stations: ["crafting_table"],
    shape: [" #","#A"],
    slots: {"#":{"item":"dec:mysterious_key_debris","data":0},"A":{"item":"dec:iron_key","data":0}},
    product: {"item":"dec:mysterious_key","data":0,"count":1},
    settings: {},
    options: {}
  },
  natural_spear: {
    version: "1.12",
    id: "dec:natural_spear",
    stations: ["crafting_table"],
    shape: ["BAX","AXA","#AB"],
    slots: {
      "#": {"item":"minecraft:emerald"},
      A: {"item":"minecraft:vine"},
      X: {"item":"minecraft:log"},
      B: {"item":"dec:eye_of_nature"}
    },
    product: {"item":"dec:natural_spear"},
    settings: {},
    options: {}
  },
  nature_essence: {
    version: "1.12",
    id: "dec:nature_essence",
    stations: ["crafting_table"],
    shape: ["  #"," # ","X  "],
    slots: {"#":{"item":"minecraft:leaves"},"X":{"item":"minecraft:iron_ingot"}},
    product: {"item":"dec:nature_essence","count":5},
    settings: {},
    options: {}
  },
  netherite_dagger: {
    version: "1.12",
    id: "dec:netherite_dagger",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:netherite_ingot"}},
    product: {"item":"dec:netherite_dagger"},
    settings: {},
    options: {}
  },
  netherite_dart: {
    version: "1.12",
    id: "dec:netherite_dart",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"minecraft:gold_nugget"},"A":{"item":"minecraft:netherite_ingot"}},
    product: {"item":"dec:netherite_dart","count":16},
    settings: {},
    options: {}
  },
  netherite_sickle: {
    version: "1.12",
    id: "dec:netherite_sickle",
    stations: ["crafting_table"],
    shape: ["  A"," XA","X A"],
    slots: {"X":{"item":"dec:iron_stick"},"A":{"item":"minecraft:netherite_ingot"}},
    product: {"item":"dec:netherite_sickle"},
    settings: {},
    options: {}
  },
  night_sword: {
    version: "1.12",
    id: "dec:night_sword",
    stations: ["crafting_table"],
    shape: ["XXX","BAB","CDE"],
    slots: {
      X: {"item":"dec:dark_debris"},
      A: {"item":"dec:star_sword"},
      B: {"item":"dec:complete_bat_wing"},
      C: {"item":"dec:leaves_dagger"},
      D: {"item":"dec:bat_staff"},
      E: {"item":"dec:illager_sword"}
    },
    product: {"item":"dec:night_sword"},
    settings: {},
    options: {}
  },
  nightmare: {
    version: "1.12",
    id: "dec:nightmare",
    stations: ["crafting_table"],
    shape: ["XXX","BAB","CDE"],
    slots: {
      X: {"item":"dec:dark_debris"},
      A: {"item":"dec:god_of_sun"},
      B: {"item":"dec:complete_bat_wing"},
      C: {"item":"dec:diamond_staff"},
      D: {"item":"dec:everlasting_winter_staff"},
      E: {"item":"dec:wave_magic_book"}
    },
    product: {"item":"dec:nightmare"},
    settings: {},
    options: {}
  },
  nuke_block: {
    version: "1.12",
    id: "dec:nuke_block",
    stations: ["crafting_table"],
    shape: ["#A#","AXA","#A#"],
    slots: {"#":{"item":"dec:uranium_block"},"A":{"item":"minecraft:tnt"},"X":{"item":"dec:enriched_uranium"}},
    product: {"item":"dec:nuke_block"},
    settings: {},
    options: {}
  },
  ocean_totem: {
    version: "1.12",
    id: "dec:ocean_totem",
    stations: ["crafting_table"],
    shape: ["B#B","AXA","C#C"],
    slots: {
      "#": {"item":"minecraft:diamond"},
      B: {"item":"minecraft:nautilus_shell"},
      C: {"item":"minecraft:sponge"},
      A: {"item":"minecraft:heart_of_the_sea"},
      X: {"item":"dec:empty_totem"}
    },
    product: {"item":"dec:ocean_totem"},
    settings: {},
    options: {}
  },
  paraffin_bucket: {
    version: "1.12",
    id: "dec:paraffin_bucket",
    stations: ["crafting_table"],
    shape: ["###"," X "],
    slots: {"#":{"item":"minecraft:coal"},"X":{"item":"minecraft:bucket"}},
    product: {"item":"dec:paraffin_bucket"},
    settings: {},
    options: {}
  },
  patterned_vase_red: {
    version: "1.12",
    id: "dec:patterned_vase_red",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:brick"},"X":{"item":"minecraft:red_dye"}},
    product: {"item":"dec:patterned_vase_red"},
    settings: {},
    options: {}
  },
  pink_flower_block2: {
    version: "1.12",
    id: "dec:pink_flower_block2",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:red_flower","data":2}},
    product: {"item":"dec:pink_flower_block"},
    settings: {},
    options: {}
  },
  pink_flower_block7: {
    version: "1.12",
    id: "dec:pink_flower_block7",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:red_flower","data":7}},
    product: {"item":"dec:pink_flower_block"},
    settings: {},
    options: {}
  },
  pink_flower_block_d1: {
    version: "1.12",
    id: "dec:pink_flower_block_d1",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:double_plant","data":1}},
    product: {"item":"dec:pink_flower_block"},
    settings: {},
    options: {}
  },
  pink_flower_block_d5: {
    version: "1.12",
    id: "dec:pink_flower_block_d5",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:double_plant","data":5}},
    product: {"item":"dec:pink_flower_block"},
    settings: {},
    options: {}
  },
  poison_bag: {
    version: "1.12",
    id: "dec:poison_bag",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:leather"},"A":{"item":"dec:poison_gland"}},
    product: {"item":"dec:poison_bag","count":2},
    settings: {},
    options: {}
  },
  potato_rice: {
    version: "1.12",
    id: "dec:potato_rice",
    stations: ["crafting_table"],
    shape: ["X","# "],
    slots: {"#":{"item":"dec:a_bowl_of_rice"},"X":{"item":"minecraft:baked_potato"}},
    product: {"item":"dec:potato_rice"},
    settings: {},
    options: {}
  },
  pulse_stone: {
    version: "1.12",
    id: "dec:pulse_stone",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"X":{"item":"dec:stream_stone"},"#":{"item":"minecraft:redstone"}},
    product: {"item":"dec:pulse_stone"},
    settings: {},
    options: {}
  },
  pure_ingot: {
    version: "1.12",
    id: "dec:pure_ingot",
    stations: ["crafting_table"],
    shape: ["X","# "],
    slots: {"#":{"item":"minecraft:iron_ingot"},"X":{"item":"dec:flower_essence"}},
    product: {"item":"dec:pure_ingot"},
    settings: {},
    options: {}
  },
  radiate_crystal: {
    version: "1.12",
    id: "dec:radiate_crystal",
    stations: ["crafting_table"],
    shape: ["GGG","GEG","GTG"],
    slots: {"T":{"item":"minecraft:ghast_tear"},"E":{"item":"dec:high_concentration_uranium"},"G":{"item":"minecraft:glass"}},
    product: {"item":"dec:radiate_crystal"},
    settings: {},
    options: {}
  },
  radiate_dirt: {
    version: "1.12",
    id: "dec:radiate_dirt",
    stations: ["crafting_table"],
    shape: ["#","X "],
    slots: {"#":{"item":"dec:uranium"},"X":{"item":"minecraft:dirt"}},
    product: {"item":"dec:radiate_dirt"},
    settings: {},
    options: {}
  },
  radiate_spreader: {
    version: "1.12",
    id: "dec:radiate_spreader",
    stations: ["crafting_table"],
    shape: ["X","A","B"],
    slots: {
      X: {"item":"dec:high_concentration_uranium"},
      A: {"item":"minecraft:netherstar"},
      B: {"item":"dec:energy_ray_staff"}
    },
    product: {"item":"dec:radiate_spreader"},
    settings: {},
    options: {}
  },
  radiate_stone: {
    version: "1.12",
    id: "dec:radiate_stone",
    stations: ["crafting_table"],
    shape: ["#","X "],
    slots: {"#":{"item":"dec:uranium"},"X":{"item":"minecraft:stone"}},
    product: {"item":"dec:radiate_stone"},
    settings: {},
    options: {}
  },
  radiate_stonebrick: {
    version: "1.12",
    id: "dec:radiate_stonebrick",
    stations: ["crafting_table"],
    shape: ["#","X "],
    slots: {"#":{"item":"dec:uranium"},"X":{"item":"minecraft:stonebrick"}},
    product: {"item":"dec:radiate_stonebrick"},
    settings: {},
    options: {}
  },
  radiate_sword: {
    version: "1.12",
    id: "dec:radiate_sword",
    stations: ["crafting_table"],
    shape: ["X","A","B"],
    slots: {
      X: {"item":"dec:high_concentration_uranium"},
      A: {"item":"minecraft:netherstar"},
      B: {"item":"minecraft:diamond_sword"}
    },
    product: {"item":"dec:radiate_sword"},
    settings: {},
    options: {}
  },
  raining_summoner: {
    version: "1.12",
    id: "dec:raining_summoner",
    stations: ["crafting_table"],
    shape: ["XAX","X#X","XXX"],
    slots: {"#":{"item":"minecraft:iron_block"},"X":{"item":"minecraft:redstone"},"A":{"item":"dec:stream_stone"}},
    product: {"item":"dec:raining_summoner"},
    settings: {},
    options: {}
  },
  red_flower_block: {
    version: "1.12",
    id: "dec:red_flower_block",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:red_flower","data":0}},
    product: {"item":"dec:red_flower_block"},
    settings: {},
    options: {}
  },
  red_flower_block4: {
    version: "1.12",
    id: "dec:red_flower_block4",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:red_flower","data":4}},
    product: {"item":"dec:red_flower_block"},
    settings: {},
    options: {}
  },
  red_flower_block_d4: {
    version: "1.12",
    id: "dec:red_flower_block_d4",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:double_plant","data":4}},
    product: {"item":"dec:red_flower_block"},
    settings: {},
    options: {}
  },
  red_gem: {
    version: "1.12",
    id: "dec:red_gem",
    stations: ["crafting_table"],
    shape: ["XX","XX"],
    slots: {"X":{"item":"dec:red_gem_debris"}},
    product: {"item":"dec:red_gem"},
    settings: {},
    options: {}
  },
  red_patterned_stonebrick: {
    version: "1.12",
    id: "dec:red_patterned_stonebrick",
    stations: ["crafting_table"],
    shape: ["XAX","X#X","XAX"],
    slots: {"#":{"item":"minecraft:gold_nugget"},"X":{"item":"dec:red_stonebrick"},"A":{"item":"minecraft:red_dye"}},
    product: {"item":"dec:red_patterned_stonebrick","count":6},
    settings: {},
    options: {}
  },
  red_stonebrick: {
    version: "1.12",
    id: "dec:red_stonebrick",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:brick_block"},"X":{"item":"minecraft:red_dye"}},
    product: {"item":"dec:red_stonebrick","count":8},
    settings: {},
    options: {}
  },
  redstone_apple: {
    version: "1.12",
    id: "dec:redstone_apple",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:redstone"},"X":{"item":"minecraft:apple"}},
    product: {"item":"dec:redstone_apple"},
    settings: {},
    options: {}
  },
  redstone_apple_enchanted: {
    version: "1.12",
    id: "dec:redstone_apple_enchanted",
    stations: ["crafting_table"],
    shape: ["###","#X#","###"],
    slots: {"#":{"item":"minecraft:redstone_block"},"X":{"item":"minecraft:apple"}},
    product: {"item":"dec:redstone_apple_enchanted"},
    settings: {},
    options: {}
  },
  rice: {
    version: "1.12",
    id: "dec:rice",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"dec:rice_seeds"}},
    product: {"item":"dec:rice","count":1},
    settings: {},
    options: {}
  },
  rice_wine: {
    version: "1.12",
    id: "dec:rice_wine",
    stations: ["crafting_table"],
    shape: ["X","# "],
    slots: {"#":{"item":"dec:wine_glass"},"X":{"item":"dec:rice"}},
    product: {"item":"dec:rice_wine"},
    settings: {},
    options: {}
  },
  rotten_flesh_block: {
    version: "1.12",
    id: "dec:rotten_flesh_block",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:rotten_flesh"}},
    product: {"item":"dec:rotten_flesh_block"},
    settings: {},
    options: {}
  },
  rotten_flesh_by_block: {
    version: "1.12",
    id: "dec:rotten_flesh_by_block",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"dec:rotten_flesh_block"}},
    product: {"item":"minecraft:rotten_flesh","data":0,"count":9},
    settings: {},
    options: {}
  },
  rough_steel: {
    version: "1.12",
    id: "dec:rough_steel",
    stations: ["crafting_table"],
    shape: ["X#","#X"],
    slots: {"#":{"item":"minecraft:coal","data":0},"X":{"item":"minecraft:iron_ingot"}},
    product: {"item":"dec:rough_steel"},
    settings: {},
    options: {}
  },
  rupert_boots: {
    version: "1.12",
    id: "dec:rupert_boots",
    stations: ["crafting_table"],
    shape: [" A ","#X#"],
    slots: {"A":{"item":"dec:soul_blaze_rod"},"X":{"item":"minecraft:iron_boots"},"#":{"item":"minecraft:ghast_tear"}},
    product: {"item":"dec:rupert_boots"},
    settings: {},
    options: {}
  },
  rupert_chestplate: {
    version: "1.12",
    id: "dec:rupert_chestplate",
    stations: ["crafting_table"],
    shape: [" A ","#X#"],
    slots: {"A":{"item":"dec:soul_blaze_rod"},"X":{"item":"minecraft:iron_chestplate"},"#":{"item":"minecraft:ghast_tear"}},
    product: {"item":"dec:rupert_chestplate"},
    settings: {},
    options: {}
  },
  rupert_helmet: {
    version: "1.12",
    id: "dec:rupert_helmet",
    stations: ["crafting_table"],
    shape: [" A ","#X#"],
    slots: {"A":{"item":"dec:soul_blaze_rod"},"X":{"item":"minecraft:iron_helmet"},"#":{"item":"minecraft:ghast_tear"}},
    product: {"item":"dec:rupert_helmet"},
    settings: {},
    options: {}
  },
  rupert_leggings: {
    version: "1.12",
    id: "dec:rupert_leggings",
    stations: ["crafting_table"],
    shape: [" A ","#X#"],
    slots: {"A":{"item":"dec:soul_blaze_rod"},"X":{"item":"minecraft:iron_leggings"},"#":{"item":"minecraft:ghast_tear"}},
    product: {"item":"dec:rupert_leggings"},
    settings: {},
    options: {}
  },
  saddle: {
    version: "1.12",
    id: "dec:saddle",
    stations: ["crafting_table"],
    shape: ["###","XAX"],
    slots: {"#":{"item":"minecraft:leather"},"A":{"item":"dec:hemp_rope"},"X":{"item":"minecraft:iron_ingot"}},
    product: {"item":"minecraft:saddle"},
    settings: {},
    options: {}
  },
  scale_sword_by_diamond_sword: {
    version: "1.12",
    id: "dec:scale_sword_by_diamond_sword",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"dec:scale_block"},"A":{"item":"minecraft:diamond_sword"}},
    product: {"item":"dec:scale_sword"},
    settings: {},
    options: {}
  },
  scale_sword_by_vortex: {
    version: "1.12",
    id: "dec:scale_sword_by_vortex",
    stations: ["crafting_table"],
    shape: ["X","A"],
    slots: {"X":{"item":"dec:scale_block"},"A":{"item":"dec:vortex"}},
    product: {"item":"dec:scale_sword"},
    settings: {},
    options: {}
  },
  scarecrow: {
    version: "1.12",
    id: "dec:scarecrow",
    stations: ["crafting_table"],
    shape: ["BBX","BAB","#BB"],
    slots: {
      "#": {"item":"minecraft:oak_log"},
      X: {"item":"minecraft:carved_pumpkin"},
      A: {"item":"minecraft:hay_block"},
      B: {"item":"dec:soul"}
    },
    product: {"item":"dec:scarecrow"},
    settings: {},
    options: {}
  },
  shadow_crystal: {
    version: "1.12",
    id: "dec:shadow_crystal",
    stations: ["crafting_table"],
    shape: ["GGG","GEG","GTG"],
    slots: {"T":{"item":"dec:ender_breath"},"E":{"item":"dec:ender_core"},"G":{"item":"minecraft:glass"}},
    product: {"item":"dec:shadow_crystal"},
    settings: {},
    options: {}
  },
  shadow_feather: {
    version: "1.12",
    id: "dec:shadow_feather",
    stations: ["crafting_table"],
    shape: ["GTG","TET","GTG"],
    slots: {"T":{"item":"dec:ender_breath"},"E":{"item":"minecraft:feather"},"G":{"item":"dec:ender_powder"}},
    product: {"item":"dec:shadow_feather"},
    settings: {},
    options: {}
  },
  sharp_coral: {
    version: "1.12",
    id: "dec:sharp_coral",
    stations: ["crafting_table"],
    shape: ["#","#","#"],
    slots: {"#":{"item":"dec:coral_ingot","data":0}},
    product: {"item":"dec:sharp_coral","data":0,"count":1},
    settings: {},
    options: {}
  },
  short_flintlock: {
    version: "1.12",
    id: "dec:short_flintlock",
    stations: ["crafting_table"],
    shape: [" X","#A"],
    slots: {"#":{"item":"minecraft:flint_and_steel"},"X":{"item":"minecraft:log"},"A":{"item":"minecraft:iron_ingot"}},
    product: {"item":"dec:short_flintlock"},
    settings: {},
    options: {}
  },
  shulker_helmet: {
    version: "1.12",
    id: "dec:shulker_helmet",
    stations: ["crafting_table"],
    shape: ["XXX","A A"],
    slots: {"X":{"item":"minecraft:shulker_shell"},"A":{"item":"dec:hemp_rope"}},
    product: {"item":"dec:shulker_helmet"},
    settings: {},
    options: {}
  },
  shulker_shell: {
    version: "1.12",
    id: "dec:shulker_shell",
    stations: ["crafting_table"],
    shape: ["XX","XX"],
    slots: {"X":{"item":"dec:ender_substance"}},
    product: {"item":"minecraft:shulker_shell","count":1},
    settings: {},
    options: {}
  },
  simple_car: {
    version: "1.12",
    id: "dec:simple_car",
    stations: ["crafting_table"],
    shape: ["#X#"," A "],
    slots: {"#":{"item":"dec:steel_ingot"},"X":{"item":"minecraft:minecart"},"A":{"item":"minecraft:flint_and_steel"}},
    product: {"item":"dec:simple_car"},
    settings: {},
    options: {}
  },
  simple_glider: {
    version: "1.12",
    id: "dec:simple_glider",
    stations: ["crafting_table"],
    shape: ["#X#"," A "],
    slots: {"#":{"item":"dec:steel_ingot"},"X":{"item":"dec:simple_car"},"A":{"item":"minecraft:flint_and_steel"}},
    product: {"item":"dec:simple_glider"},
    settings: {},
    options: {}
  },
  skull1: {
    version: "1.12",
    id: "dec:skull1",
    stations: ["crafting_table"],
    shape: [" X ","X#X"," X "],
    slots: {"#":{"item":"dec:wither_substance"},"X":{"item":"minecraft:coal"}},
    product: {"item":"minecraft:skull","data":1},
    settings: {},
    options: {}
  },
  slime_axe: {
    version: "1.12",
    id: "dec:slime_axe",
    stations: ["crafting_table"],
    shape: ["XX","X#"," #"],
    slots: {"#":{"item":"minecraft:stick"},"X":{"item":"minecraft:slime_ball"}},
    product: {"item":"dec:slime_axe"},
    settings: {},
    options: {}
  },
  slime_pickaxe: {
    version: "1.12",
    id: "dec:slime_pickaxe",
    stations: ["crafting_table"],
    shape: ["XXX"," # "," # "],
    slots: {"#":{"item":"minecraft:stick"},"X":{"item":"minecraft:slime_ball"}},
    product: {"item":"dec:slime_pickaxe"},
    settings: {},
    options: {}
  },
  small_stone_block: {
    version: "1.12",
    id: "dec:small_stone_block",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"minecraft:cobblestone","data":0}},
    product: {"item":"dec:small_stone_block","data":0,"count":2},
    settings: {},
    options: {}
  },
  smoke_bomb: {
    version: "1.12",
    id: "dec:smoke_bomb",
    stations: ["crafting_table"],
    shape: ["BCA","#XC","B#B"],
    slots: {
      A: {"item":"dec:hemp_rope"},
      "#": {"item":"minecraft:dirt"},
      C: {"item":"minecraft:dirt","data":1},
      X: {"item":"minecraft:gunpowder"},
      B: {"item":"minecraft:gravel"}
    },
    product: {"item":"dec:smoke_bomb","count":4},
    settings: {},
    options: {}
  },
  snow_brick_block: {
    version: "1.12",
    id: "dec:snow_brick_block",
    stations: ["crafting_table"],
    shape: ["XX","XX"],
    slots: {"X":{"item":"minecraft:snow"}},
    product: {"item":"dec:snow_brick_block"},
    settings: {},
    options: {}
  },
  solidified_lava_block: {
    version: "1.12",
    id: "dec:solidified_lava_block",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"dec:lava_ingot"}},
    product: {"item":"dec:solidified_lava_block"},
    settings: {},
    options: {}
  },
  soul_staff: {
    version: "1.12",
    id: "dec:soul_staff",
    stations: ["crafting_table"],
    shape: ["  X"," # ","#  "],
    slots: {"#":{"item":"dec:ice_rod"},"X":{"item":"dec:soul"}},
    product: {"item":"dec:soul_staff"},
    settings: {},
    options: {}
  },
  spider_staff: {
    version: "1.12",
    id: "dec:spider_staff",
    stations: ["crafting_table"],
    shape: ["ABE","ACB","CAA"],
    slots: {
      A: {"item":"minecraft:string"},
      B: {"item":"dec:poison_gland"},
      C: {"item":"minecraft:stick"},
      E: {"item":"minecraft:spider_eye"}
    },
    product: [{"item":"dec:spider_staff"}],
    settings: {},
    options: {}
  },
  star_flintlock: {
    version: "1.12",
    id: "dec:star_flintlock",
    stations: ["crafting_table"],
    shape: [" XB","XAX","BX "],
    slots: {"X":{"item":"dec:star_debris"},"A":{"item":"dec:lava_flintlock"},"B":{"item":"dec:lava_ingot"}},
    product: {"item":"dec:star_flintlock"},
    settings: {},
    options: {}
  },
  star_sword: {
    version: "1.12",
    id: "dec:star_sword",
    stations: ["crafting_table"],
    shape: ["BXB","XAX","CXC"],
    slots: {
      X: {"item":"dec:star_debris"},
      A: {"item":"dec:lava_sword"},
      B: {"item":"dec:lava_ingot"},
      C: {"item":"minecraft:blaze_rod"}
    },
    product: {"item":"dec:star_sword"},
    settings: {},
    options: {}
  },
  steel_battleaxe: {
    version: "1.12",
    id: "dec:steel_battleaxe",
    stations: ["crafting_table"],
    shape: ["BB","AB","X "],
    slots: {"B":{"item":"dec:steel_ingot"},"X":{"item":"dec:iron_stick"},"A":{"item":"minecraft:iron_axe"}},
    product: {"item":"dec:steel_battleaxe"},
    settings: {},
    options: {}
  },
  steel_block: {
    version: "1.12",
    id: "dec:steel_block",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"dec:steel_ingot"}},
    product: {"item":"dec:steel_block"},
    settings: {},
    options: {}
  },
  steel_boots: {
    version: "1.12",
    id: "dec:steel_boots",
    stations: ["crafting_table"],
    shape: ["X X","X X"],
    slots: {"X":{"item":"dec:steel_ingot"}},
    product: {"item":"dec:steel_boots"},
    settings: {},
    options: {}
  },
  steel_by_block: {
    version: "1.12",
    id: "dec:steel_by_block",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"dec:steel_block"}},
    product: {"item":"dec:steel_ingot","data":0,"count":9},
    settings: {},
    options: {}
  },
  steel_chestplate: {
    version: "1.12",
    id: "dec:steel_chestplate",
    stations: ["crafting_table"],
    shape: ["X X","XXX","XXX"],
    slots: {"X":{"item":"dec:steel_ingot"}},
    product: {"item":"dec:steel_chestplate"},
    settings: {},
    options: {}
  },
  steel_dagger: {
    version: "1.12",
    id: "dec:steel_dagger",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"dec:steel_ingot"}},
    product: {"item":"dec:steel_dagger"},
    settings: {},
    options: {}
  },
  steel_dart: {
    version: "1.12",
    id: "dec:steel_dart",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"dec:steel_nugget"},"A":{"item":"dec:steel_ingot"}},
    product: {"item":"dec:steel_dart","count":16},
    settings: {},
    options: {}
  },
  steel_helmet: {
    version: "1.12",
    id: "dec:steel_helmet",
    stations: ["crafting_table"],
    shape: ["XXX","X X"],
    slots: {"X":{"item":"dec:steel_ingot"}},
    product: {"item":"dec:steel_helmet"},
    settings: {},
    options: {}
  },
  steel_ingot_by_nugget: {
    version: "1.12",
    id: "dec:steel_ingot_by_nugget",
    stations: ["crafting_table"],
    shape: ["###","###","###"],
    slots: {"#":{"item":"dec:steel_nugget","data":0}},
    product: {"item":"dec:steel_ingot","data":0,"count":1},
    settings: {},
    options: {}
  },
  steel_leggings: {
    version: "1.12",
    id: "dec:steel_leggings",
    stations: ["crafting_table"],
    shape: ["XXX","X X","X X"],
    slots: {"X":{"item":"dec:steel_ingot"}},
    product: {"item":"dec:steel_leggings"},
    settings: {},
    options: {}
  },
  steel_nugget_by_steel_ingot: {
    version: "1.12",
    id: "dec:steel_nugget_by_steel_ingot",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"dec:steel_ingot","data":0}},
    product: {"item":"dec:steel_nugget","data":0,"count":9},
    settings: {},
    options: {}
  },
  steel_sickle: {
    version: "1.12",
    id: "dec:steel_sickle",
    stations: ["crafting_table"],
    shape: ["  A"," XA","X A"],
    slots: {"X":{"item":"dec:iron_stick"},"A":{"item":"dec:steel_ingot"}},
    product: {"item":"dec:steel_sickle"},
    settings: {},
    options: {}
  },
  steel_sword: {
    version: "1.12",
    id: "dec:steel_sword",
    stations: ["crafting_table"],
    shape: ["A","A","X"],
    slots: {"X":{"item":"dec:iron_stick"},"A":{"item":"dec:steel_ingot"}},
    product: {"item":"dec:steel_sword"},
    settings: {},
    options: {}
  },
  stone_boots: {
    version: "1.12",
    id: "dec:stone_boots",
    stations: ["crafting_table"],
    shape: ["X X","X X"],
    slots: {"X":{"item":"minecraft:stone"}},
    product: {"item":"dec:stone_boots"},
    settings: {},
    options: {}
  },
  stone_chestplate: {
    version: "1.12",
    id: "dec:stone_chestplate",
    stations: ["crafting_table"],
    shape: ["X X","XXX","XXX"],
    slots: {"X":{"item":"minecraft:stone"}},
    product: {"item":"dec:stone_chestplate"},
    settings: {},
    options: {}
  },
  stone_dagger: {
    version: "1.12",
    id: "dec:stone_dagger",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:cobblestone"}},
    product: {"item":"dec:stone_dagger"},
    settings: {},
    options: {}
  },
  stone_dart_by_cobblestone: {
    version: "1.12",
    id: "dec:stone_dart_by_cobblestone",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"dec:small_stone"},"A":{"item":"minecraft:cobblestone"}},
    product: {"item":"dec:stone_dart","count":16},
    settings: {},
    options: {}
  },
  stone_dart_by_stone: {
    version: "1.12",
    id: "dec:stone_dart_by_stone",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"dec:small_stone"},"A":{"item":"minecraft:stone"}},
    product: {"item":"dec:stone_dart","count":16},
    settings: {},
    options: {}
  },
  stone_helmet: {
    version: "1.12",
    id: "dec:stone_helmet",
    stations: ["crafting_table"],
    shape: ["XXX","X X"],
    slots: {"X":{"item":"minecraft:stone"}},
    product: {"item":"dec:stone_helmet"},
    settings: {},
    options: {}
  },
  stone_leggings: {
    version: "1.12",
    id: "dec:stone_leggings",
    stations: ["crafting_table"],
    shape: ["XXX","X X","X X"],
    slots: {"X":{"item":"minecraft:stone"}},
    product: {"item":"dec:stone_leggings"},
    settings: {},
    options: {}
  },
  straw_rope: {
    version: "1.12",
    id: "dec:straw_rope",
    stations: ["crafting_table"],
    shape: ["X","X"],
    slots: {"X":{"item":"minecraft:tallgrass","data":1}},
    product: {"item":"dec:straw_rope"},
    settings: {},
    options: {}
  },
  stream_dart: {
    version: "1.12",
    id: "dec:stream_dart",
    stations: ["crafting_table"],
    shape: ["XXX","XAX","XXX"],
    slots: {"X":{"item":"dec:iron_dart"},"A":{"item":"dec:stream_stone"}},
    product: {"item":"dec:stream_dart","count":16},
    settings: {},
    options: {}
  },
  summoner: {
    version: "1.12",
    id: "dec:summoner",
    stations: ["crafting_table"],
    shape: ["###","#A#","###"],
    slots: {"#":{"item":"minecraft:dirt"},"A":{"item":"minecraft:log"}},
    product: {"item":"dec:summoner","data":0,"count":1},
    settings: {},
    options: {}
  },
  sunny_summoner: {
    version: "1.12",
    id: "dec:sunny_summoner",
    stations: ["crafting_table"],
    shape: ["XAX","X#X","XXX"],
    slots: {"#":{"item":"minecraft:iron_block"},"X":{"item":"minecraft:redstone"},"A":{"item":"dec:sun_stone"}},
    product: {"item":"dec:sunny_summoner"},
    settings: {},
    options: {}
  },
  sweet_berries_block: {
    version: "1.12",
    id: "dec:sweet_berries_block",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:sweet_berries"}},
    product: {"item":"dec:sweet_berries_block"},
    settings: {},
    options: {}
  },
  sweet_berries_by_block: {
    version: "1.12",
    id: "dec:sweet_berries_by_block",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"dec:sweet_berries_block","data":0}},
    product: {"item":"minecraft:sweet_berries","data":0,"count":9},
    settings: {},
    options: {}
  },
  tear_from_dream: {
    version: "1.12",
    id: "dec:tear_from_dream",
    stations: ["crafting_table"],
    shape: [" A ","CXC"," B "],
    slots: {
      X: {"item":"minecraft:ghast_tear"},
      A: {"item":"dec:ghost_ingot"},
      B: {"item":"dec:ice_heart"},
      C: {"item":"dec:soul"}
    },
    product: {"item":"dec:tear_from_dream"},
    settings: {},
    options: {}
  },
  the_blade: {
    version: "1.12",
    id: "dec:the_blade",
    stations: ["crafting_table"],
    shape: ["A","B","X"],
    slots: {"X":{"item":"dec:iron_stick"},"A":{"item":"dec:steel_ingot"},"B":{"item":"minecraft:iron_sword"}},
    product: {"item":"dec:the_blade"},
    settings: {},
    options: {}
  },
  the_imperial_sword: {
    version: "1.12",
    id: "dec:the_imperial_sword",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," B "],
    slots: {
      X: {"item":"dec:everlasting_winter_ingot"},
      B: {"item":"dec:everlasting_winter_stick"},
      A: {"item":"dec:sword_fish"}
    },
    product: {"item":"dec:the_imperial_sword"},
    settings: {},
    options: {}
  },
  throwable_bomb: {
    version: "1.12",
    id: "dec:throwable_bomb",
    stations: ["crafting_table"],
    shape: ["*#*","???","*#*"],
    slots: {"#":{"item":"minecraft:sand"},"*":{"item":"minecraft:gunpowder"},"?":{"item":"minecraft:paper"}},
    product: {"item":"dec:throwable_bomb","count":2},
    settings: {},
    options: {}
  },
  thunder_rapier: {
    version: "1.12",
    id: "dec:thunder_rapier",
    stations: ["crafting_table"],
    shape: ["DD#","B#D","XBD"],
    slots: {
      "#": {"item":"dec:lightning_stone"},
      B: {"item":"minecraft:dye","data":4},
      X: {"item":"dec:iron_stick"},
      D: {"item":"minecraft:copper_block"}
    },
    product: {"item":"dec:thunder_rapier"},
    settings: {},
    options: {}
  },
  thunder_staff: {
    version: "1.12",
    id: "dec:thunder_staff",
    stations: ["crafting_table"],
    shape: ["BA#"," XA","X B"],
    slots: {
      "#": {"item":"dec:lightning_stone"},
      B: {"item":"minecraft:diamond"},
      A: {"item":"minecraft:lapis_block"},
      X: {"item":"dec:iron_stick"}
    },
    product: {"item":"dec:thunder_staff"},
    settings: {},
    options: {}
  },
  tofu: {
    version: "1.12",
    id: "dec:tofu",
    stations: ["crafting_table"],
    shape: ["XX"],
    slots: {"X":{"item":"dec:soybean"}},
    product: {"item":"dec:tofu","count":1},
    settings: {},
    options: {}
  },
  turtle_boots: {
    version: "1.12",
    id: "dec:turtle_boots",
    stations: ["crafting_table"],
    shape: ["X X","X X"],
    slots: {"X":{"item":"minecraft:turtle_shell_piece"}},
    product: {"item":"dec:turtle_boots"},
    settings: {},
    options: {}
  },
  turtle_chestplate: {
    version: "1.12",
    id: "dec:turtle_chestplate",
    stations: ["crafting_table"],
    shape: ["X X","XXX","XXX"],
    slots: {"X":{"item":"minecraft:turtle_shell_piece"}},
    product: {"item":"dec:turtle_chestplate"},
    settings: {},
    options: {}
  },
  turtle_leggings: {
    version: "1.12",
    id: "dec:turtle_leggings",
    stations: ["crafting_table"],
    shape: ["XXX","X X","X X"],
    slots: {"X":{"item":"minecraft:turtle_shell_piece"}},
    product: {"item":"dec:turtle_leggings"},
    settings: {},
    options: {}
  },
  turtle_sword: {
    version: "1.12",
    id: "dec:turtle_sword",
    stations: ["crafting_table"],
    shape: ["XXX","XAX","XXX"],
    slots: {"X":{"item":"minecraft:turtle_shell_piece"},"A":{"item":"minecraft:diamond_sword"}},
    product: {"item":"dec:turtle_sword"},
    settings: {},
    options: {}
  },
  uranium_apple: {
    version: "1.12",
    id: "dec:uranium_apple",
    stations: ["crafting_table"],
    shape: ["###","#X#","#A#"],
    slots: {"#":{"item":"dec:high_concentration_uranium"},"X":{"item":"dec:iron_apple"},"A":{"item":"minecraft:wither_rose"}},
    product: {"item":"dec:uranium_apple"},
    settings: {},
    options: {}
  },
  uranium_block: {
    version: "1.12",
    id: "dec:uranium_block",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"dec:uranium"}},
    product: {"item":"dec:uranium_block"},
    settings: {},
    options: {}
  },
  uranium_by_block: {
    version: "1.12",
    id: "dec:uranium_by_block",
    stations: ["crafting_table"],
    shape: ["#"],
    slots: {"#":{"item":"dec:uranium_block"}},
    product: {"item":"dec:uranium","data":0,"count":9},
    settings: {},
    options: {}
  },
  vortex: {
    version: "1.12",
    id: "dec:vortex",
    stations: ["crafting_table"],
    shape: ["A#A","AXA","AAA"],
    slots: {"#":{"item":"minecraft:heart_of_the_sea"},"A":{"item":"dec:pollution_algae"},"X":{"item":"dec:coral_sword"}},
    product: {"item":"dec:vortex"},
    settings: {},
    options: {}
  },
  white_flower_block10: {
    version: "1.12",
    id: "dec:white_flower_block10",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:red_flower","data":10}},
    product: {"item":"dec:white_flower_block"},
    settings: {},
    options: {}
  },
  white_flower_block3: {
    version: "1.12",
    id: "dec:white_flower_block3",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:red_flower","data":3}},
    product: {"item":"dec:white_flower_block"},
    settings: {},
    options: {}
  },
  white_flower_block6: {
    version: "1.12",
    id: "dec:white_flower_block6",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:red_flower","data":6}},
    product: {"item":"dec:white_flower_block"},
    settings: {},
    options: {}
  },
  white_flower_block8: {
    version: "1.12",
    id: "dec:white_flower_block8",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:red_flower","data":8}},
    product: {"item":"dec:white_flower_block"},
    settings: {},
    options: {}
  },
  wind_dagger: {
    version: "1.12",
    id: "dec:wind_dagger",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"dec:stream_stone"}},
    product: {"item":"dec:wind_dagger"},
    settings: {},
    options: {}
  },
  wind_of_shadow: {
    version: "1.12",
    id: "dec:wind_of_shadow",
    stations: ["crafting_table"],
    shape: ["BAB","BAB","BXB"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"dec:stream_stone"},"B":{"item":"dec:ender_core"}},
    product: {"item":"dec:wind_of_shadow"},
    settings: {},
    options: {}
  },
  wine_glass: {
    version: "1.12",
    id: "dec:wine_glass",
    stations: ["crafting_table"],
    shape: ["X X"," X ","XXX"],
    slots: {"X":{"item":"minecraft:glass"}},
    product: {"item":"dec:wine_glass","data":0,"count":16},
    settings: {},
    options: {}
  },
  wither_substance: {
    version: "1.12",
    id: "dec:wither_substance",
    stations: ["crafting_table"],
    shape: ["XXX","X#X","XXX"],
    slots: {"#":{"item":"dec:ender_substance"},"X":{"item":"minecraft:soul_sand"}},
    product: {"item":"dec:wither_substance","count":1},
    settings: {},
    options: {}
  },
  wood_boots: {
    version: "1.12",
    id: "dec:wood_boots",
    stations: ["crafting_table"],
    shape: ["X X","A A"],
    slots: {"X":{"item":"minecraft:log"},"A":{"item":"dec:eye_of_nature"}},
    product: {"item":"dec:wood_boots"},
    settings: {},
    options: {}
  },
  wood_chestplate: {
    version: "1.12",
    id: "dec:wood_chestplate",
    stations: ["crafting_table"],
    shape: ["X X","XAX","BAB"],
    slots: {"X":{"item":"minecraft:log"},"A":{"item":"dec:eye_of_nature"},"B":{"item":"minecraft:vine"}},
    product: {"item":"dec:wood_chestplate"},
    settings: {},
    options: {}
  },
  wood_dart: {
    version: "1.12",
    id: "dec:wood_dart",
    stations: ["crafting_table"],
    shape: [" X ","XAX"," X "],
    slots: {"X":{"item":"minecraft:planks"},"A":{"item":"minecraft:log"}},
    product: {"item":"dec:wood_dart","count":16},
    settings: {},
    options: {}
  },
  wood_helmet: {
    version: "1.12",
    id: "dec:wood_helmet",
    stations: ["crafting_table"],
    shape: ["AXA","B B"],
    slots: {"X":{"item":"minecraft:log"},"A":{"item":"dec:eye_of_nature"},"B":{"item":"minecraft:vine"}},
    product: {"item":"dec:wood_helmet"},
    settings: {},
    options: {}
  },
  wood_leggings: {
    version: "1.12",
    id: "dec:wood_leggings",
    stations: ["crafting_table"],
    shape: ["XXX","A A","B B"],
    slots: {"X":{"item":"minecraft:log"},"A":{"item":"dec:eye_of_nature"},"B":{"item":"minecraft:vine"}},
    product: {"item":"dec:wood_leggings"},
    settings: {},
    options: {}
  },
  wooden_dagger: {
    version: "1.12",
    id: "dec:wooden_dagger",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:planks"}},
    product: {"item":"dec:wooden_dagger"},
    settings: {},
    options: {}
  },
  wooden_dagger_from_crimson_planks: {
    version: "1.12",
    id: "dec:wooden_dagger_from_crimson_planks",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:crimson_planks"}},
    product: {"item":"dec:wooden_dagger"},
    settings: {},
    options: {}
  },
  wooden_dagger_from_warped_planks: {
    version: "1.12",
    id: "dec:wooden_dagger_from_warped_planks",
    stations: ["crafting_table"],
    shape: ["A","X"],
    slots: {"X":{"item":"minecraft:stick"},"A":{"item":"minecraft:warped_planks"}},
    product: {"item":"dec:wooden_dagger"},
    settings: {},
    options: {}
  },
  wooden_staff: {
    version: "1.12",
    id: "dec:wooden_staff",
    stations: ["crafting_table"],
    shape: [" AX"," #A","#  "],
    slots: {"#":{"item":"minecraft:stick"},"X":{"item":"minecraft:copper_ingot"},"A":{"item":"minecraft:copper_nugget"}},
    product: {"item":"dec:wooden_staff"},
    settings: {},
    options: {}
  },
  yellow_flower_block: {
    version: "1.12",
    id: "dec:yellow_flower_block",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:yellow_flower"}},
    product: {"item":"dec:yellow_flower_block"},
    settings: {},
    options: {}
  },
  yellow_flower_block5: {
    version: "1.12",
    id: "dec:yellow_flower_block5",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:red_flower","data":5}},
    product: {"item":"dec:yellow_flower_block"},
    settings: {},
    options: {}
  },
  yellow_flower_block_d0: {
    version: "1.12",
    id: "dec:yellow_flower_block_d0",
    stations: ["crafting_table"],
    shape: ["XXX","XXX","XXX"],
    slots: {"X":{"item":"minecraft:double_plant","data":0}},
    product: {"item":"dec:yellow_flower_block"},
    settings: {},
    options: {}
  }
};
