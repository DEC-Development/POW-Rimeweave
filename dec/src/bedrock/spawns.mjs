/** 每条规则为一个生成候选。保留亮度、难度、群系、权重及地表和地下各自的密度上限。 */
export default {
  ash_blaze: {
    id: "dec:ash_blaze",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        brightness_filter: {"min":0,"max":15,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":10},
        density_limit: {"surface":5,"underground":0},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"basalt_deltas"}
      }
    ]
  },
  ash_pufferfish: {
    id: "dec:ash_pufferfish",
    population: "water_animal",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underwater: {},
        weight: {"default":2},
        herd: {"min_size":2,"max_size":4},
        density_limit: {"surface":1,"underground":7},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"ocean"}]
      }
    ]
  },
  bomber: {
    id: "dec:bomber",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":1},
        density_limit: {"surface":4,"underground":3},
        herd: {"min_size":1,"max_size":2},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"nether_wastes"}
      }
    ]
  },
  brown_bear: {
    id: "dec:brown_bear",
    population: "animal",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        brightness_filter: {"min":7,"max":15,"adjust_for_weather":false},
        weight: {"default":5},
        density_limit: {"surface":4,"underground":0},
        herd: {"min_size":1,"max_size":2,"event":"minecraft:entity_born","event_skip_count":1},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"taiga"}]
      }
    ]
  },
  carnager: {
    id: "dec:carnager",
    population: "animal",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":false},
        weight: {"default":1},
        density_limit: {"surface":1,"underground":0},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"taiga"}
      }
    ]
  },
  chest_monster: {
    id: "dec:chest_monster",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        height_filter: {"min":-64,"max":16},
        density_limit: {"surface":1,"underground":4},
        weight: {"default":1},
        herd: {"min_size":1,"max_size":1},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"deep_dark"}
      }
    ]
  },
  clam: {
    id: "dec:clam",
    population: "animal",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underwater: {},
        weight: {"default":100},
        herd: {"min_size":1,"max_size":3},
        density_limit: {"surface":3,"underground":3},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"ocean"}]
      }
    ]
  },
  crab: {
    id: "dec:crab",
    population: "animal",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        spawns_underwater: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":40},
        herd: {"min_size":1,"max_size":2},
        density_limit: {"surface":4,"underground":4},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"ocean"}
      },
      {
        spawns_underground: {},
        spawns_underwater: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":60},
        herd: {"min_size":1,"max_size":2},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"river"}
      }
    ]
  },
  crimson_slime: {
    id: "dec:crimson_slime",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":6},
        herd: {"min_size":0,"max_size":4},
        density_limit: {"surface":3,"underground":0},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"crimson_forest"}
      }
    ]
  },
  dark_snow_man: {
    id: "dec:dark_snow_man",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":1},
        density_limit: {"surface":4,"underground":3},
        permute_type: [{"weight":5},{"weight":5,"entity_type":"dec:evil_snow_man"},{"weight":2,"entity_type":"dec:tnt_snow_man"}],
        herd: {"min_size":1,"max_size":3},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"frozen"}
      },
      {
        spawns_on_surface: {},
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":2},
        permute_type: [{"weight":5},{"weight":5,"entity_type":"dec:evil_snow_man"},{"weight":1,"entity_type":"dec:tnt_snow_man"}],
        herd: {"min_size":1,"max_size":3},
        biome_filter: [
          {
            all_of: [
              {"test":"has_biome_tag","operator":"==","value":"cold"},
              {"test":"has_biome_tag","operator":"==","value":"forest"}
            ]
          }
        ]
      }
    ]
  },
  drowned: {
    id: "minecraft:drowned",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underwater: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":100},
        density_limit: {"surface":5},
        herd: {"min_size":2,"max_size":4},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"ocean"}
      },
      {
        spawns_on_surface: {},
        spawns_underwater: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":5},
        density_limit: {"surface":2},
        herd: {"min_size":2,"max_size":4},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"river"}
      }
    ]
  },
  ender_snail: {
    id: "dec:ender_snail",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        weight: {"default":1},
        permute_type: [{"weight":1},{"weight":4,"entity_type":"minecraft:enderman"}],
        density_limit: {"surface":6,"underground":0},
        herd: {"min_size":1,"max_size":1},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"the_end"}]
      }
    ]
  },
  ender_snake: {
    id: "dec:ender_snake",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        weight: {"default":1},
        permute_type: [{"weight":1},{"weight":4,"entity_type":"minecraft:enderman"}],
        density_limit: {"surface":6,"underground":0},
        herd: {"min_size":1,"max_size":1},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"the_end"}]
      }
    ]
  },
  enderman: {
    id: "minecraft:enderman",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":10},
        herd: {"min_size":1,"max_size":2},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"monster"}
      },
      {
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":6},
        herd: {"min_size":1,"max_size":1},
        biome_filter: {
          all_of: [
            {"test":"has_biome_tag","operator":"==","value":"nether"},
            {"test":"has_biome_tag","operator":"==","value":"spawn_endermen"}
          ]
        }
      },
      {
        spawns_underground: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":10},
        herd: {"min_size":1,"max_size":1},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"warped_forest"}
      },
      {
        spawns_on_surface: {},
        weight: {"default":10},
        herd: {"min_size":4,"max_size":4},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"the_end"}]
      }
    ]
  },
  frozen_spider: {
    id: "dec:frozen_spider",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        brightness_filter: {"min":0,"max":5,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":1},
        herd: {"min_size":1,"max_size":1},
        density_limit: {"surface":2,"underground":4},
        permute_type: [{"weight":1},{"weight":5,"entity_type":"dec:empty"}],
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"frozen"}
      }
    ]
  },
  goblin: {
    id: "dec:goblin",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        height_filter: {"min":-64,"max":62},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        weight: {"default":2},
        density_limit: {"surface":1,"underground":9},
        permute_type: [{"weight":25},{"weight":10,"entity_type":"dec:goblin_wizard"},{"weight":5,"entity_type":"dec:goblin_sniper"}],
        herd: {"min_size":5,"max_size":10},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"monster"}
      }
    ]
  },
  ice_zombie: {
    id: "dec:ice_zombie",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":150},
        density_limit: {"surface":5,"underground":5},
        herd: {"min_size":2,"max_size":4},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"frozen"}
      }
    ]
  },
  illusioner: {
    id: "dec:illusioner",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        herd: {"min_size":0,"max_size":1},
        density_limit: {"surface":5,"underground":3},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":1},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"jungle"}
      }
    ]
  },
  jungle_spider: {
    id: "dec:jungle_spider",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        herd: {"min_size":4,"max_size":6},
        density_limit: {"surface":10,"underground":12},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":200},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"jungle"}
      }
    ]
  },
  lava_lizard: {
    id: "dec:lava_lizard",
    population: "animal",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_lava: {},
        spawns_underground: {},
        weight: {"default":2},
        herd: {"min_size":1,"max_size":3},
        density_limit: {"surface":3},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"nether"}
      }
    ]
  },
  life_insect: {
    id: "dec:life_insect",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":3},
        herd: {"min_size":1,"max_size":1},
        density_limit: {"surface":1,"underground":1},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"nether_wastes"}
      },
      {
        spawns_underground: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":5},
        density_limit: {"surface":2,"underground":1},
        herd: {"min_size":1,"max_size":1},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"crimson_forest"}
      }
    ]
  },
  mummy: {
    id: "dec:mummy",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        density_limit: {"surface":5,"underground":0},
        weight: {"default":180},
        herd: {"min_size":1,"max_size":2},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"desert"}
      }
    ]
  },
  mummy_skeleton: {
    id: "dec:mummy_skeleton",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        density_limit: {"surface":5,"underground":0},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":80},
        herd: {"min_size":1,"max_size":1},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"desert"}]
      }
    ]
  },
  murloc: {
    id: "dec:murloc",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        spawns_underwater: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":1},
        herd: {"min_size":1,"max_size":2},
        density_limit: {"surface":3,"underground":0},
        permute_type: [{"weight":95},{"weight":5,"entity_type":"dec:murloc_wizard"}],
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"ocean"}
      }
    ]
  },
  mushroom_zombie: {
    id: "dec:mushroom_zombie",
    population: "animal",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        brightness_filter: {"min":9,"max":7,"adjust_for_weather":false},
        weight: {"default":3},
        herd: {"min_size":4,"max_size":8},
        density_limit: {"surface":5,"underground":0},
        permute_type: [{"weight":1},{"weight":2,"entity_type":"dec:mushroom_monster"}],
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"mushroom_island"}
      }
    ]
  },
  mystical_skeleton: {
    id: "dec:mystical_skeleton",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        herd: {"min_size":1,"max_size":2},
        density_limit: {"surface":4,"underground":2},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":10},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"jungle"}
      }
    ]
  },
  nautilus: {
    id: "dec:nautilus",
    population: "animal",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        spawns_underwater: {},
        weight: {"default":2},
        herd: {"min_size":1,"max_size":2},
        density_limit: {"surface":2,"underground":2},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"ocean"}
      }
    ]
  },
  nether_creeper: {
    id: "dec:nether_creeper",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":20},
        herd: {"min_size":1,"max_size":3},
        density_limit: {"surface":3,"underground":3},
        permute_type: [{"weight":25},{"weight":5,"entity_type":"dec:tnt_creeper"}],
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"nether_wastes"}
      }
    ]
  },
  nether_golem: {
    id: "dec:nether_golem",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":2},
        herd: {"min_size":1,"max_size":1},
        density_limit: {"surface":3,"underground":3},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"nether_wastes"}
      }
    ]
  },
  nether_phantom: {
    id: "dec:nether_phantom",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":1},
        herd: {"min_size":1,"max_size":1},
        density_limit: {"surface":3,"underground":0},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"nether_wastes"}
      }
    ]
  },
  nether_skeleton: {
    id: "dec:nether_skeleton",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":10},
        herd: {"min_size":1,"max_size":2},
        density_limit: {"surface":6,"underground":3},
        permute_type: [{"weight":25},{"weight":5,"entity_type":"dec:nether_skeleton_wizard"}],
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"nether_wastes"}
      }
    ]
  },
  obsidian_golem: {
    id: "dec:obsidian_golem",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        height_filter: {"min":-64,"max":16},
        weight: {"default":5},
        herd: {"min_size":1,"max_size":1},
        density_limit: {"surface":0,"underground":1},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"monster"}
      }
    ]
  },
  polar_wolf: {
    id: "dec:polar_wolf",
    population: "animal",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        brightness_filter: {"min":7,"max":15,"adjust_for_weather":false},
        weight: {"default":2},
        herd: {"min_size":1,"max_size":3},
        density_limit: {"surface":3,"underground":0},
        biome_filter: {"all_of":[{"test":"has_biome_tag","operator":"==","value":"frozen"}]}
      }
    ]
  },
  pumpkin_slime: {
    id: "dec:pumpkin_slime",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":2},
        density_limit: {"surface":2,"underground":2},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"swamp"}
      }
    ]
  },
  rumorer: {
    id: "dec:rumorer",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        density_limit: {"surface":2,"underground":2},
        weight: {"default":2},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"swamp"}
      }
    ]
  },
  sardine: {
    id: "dec:sardine",
    population: "water_animal",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underwater: {},
        distance_filter: {"min":12,"max":32},
        weight: {"default":2},
        density_limit: {"surface":20},
        herd: {"min_size":2,"max_size":3},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"ocean"},{"test":"has_biome_tag","operator":"==","value":"warm"}]
      },
      {
        spawns_on_surface: {},
        spawns_underwater: {},
        distance_filter: {"min":12,"max":32},
        weight: {"default":2},
        density_limit: {"surface":20},
        herd: {"min_size":2,"max_size":3},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"ocean"},{"test":"has_biome_tag","operator":"==","value":"cold"}]
      }
    ]
  },
  saucer: {
    id: "dec:saucer",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        brightness_filter: {"min":1,"max":10,"adjust_for_weather":false},
        density_limit: {"surface":2,"underground":0},
        weight: {"default":5},
        herd: {"min_size":1,"max_size":1},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"mountain"}
      }
    ]
  },
  sea_urchin: {
    id: "dec:sea_urchin",
    population: "animal",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underwater: {},
        weight: {"default":50},
        herd: {"min_size":1,"max_size":2},
        density_limit: {"surface":5,"underground":0},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"ocean"}]
      }
    ]
  },
  shadow_of_sea: {
    id: "dec:shadow_of_sea",
    population: "water_animal",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underwater: {},
        weight: {"default":1},
        herd: {"min_size":1,"max_size":2},
        density_limit: {"surface":2,"underground":2},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"ocean"}]
      }
    ]
  },
  skeleton: {
    id: "minecraft:skeleton",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        spawns_on_block_prevented_filter: ["minecraft:nether_wart_block","minecraft:shroomlight"],
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        density_limit: {"surface":10,"underground":0},
        permute_type: [
          {"weight":25},
          {"weight":10,"entity_type":"dec:skeleton_warrior"},
          {"weight":5,"entity_type":"dec:skeleton_wizard"},
          {"weight":10,"entity_type":"dec:skeleton_knight"}
        ],
        weight: {"default":80},
        herd: {"min_size":1,"max_size":2},
        biome_filter: {
          any_of: [
            {
              all_of: [
                {"test":"has_biome_tag","operator":"==","value":"monster"},
                {"test":"has_biome_tag","operator":"!=","value":"frozen"}
              ]
            },
            {"test":"has_biome_tag","operator":"==","value":"soulsand_valley"}
          ]
        }
      }
    ]
  },
  soul_blaze: {
    id: "dec:soul_blaze",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        weight: {"default":2},
        herd: {"min_size":1,"max_size":2},
        density_limit: {"surface":3,"underground":2},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"soul_sand_valley"}
      }
    ]
  },
  soul_insect: {
    id: "dec:soul_insect",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        weight: {"default":10},
        herd: {"min_size":1,"max_size":1},
        density_limit: {"surface":3,"underground":2},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"soulsand_valley"}]
      }
    ]
  },
  soul_skeleton: {
    id: "dec:soul_skeleton",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        weight: {"default":5},
        herd: {"min_size":1,"max_size":2},
        density_limit: {"surface":7,"underground":0},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"soulsand_valley"}]
      }
    ]
  },
  soul_zombie: {
    id: "dec:soul_zombie",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        weight: {"default":40},
        herd: {"min_size":1,"max_size":3},
        density_limit: {"surface":7,"underground":0},
        biome_filter: [{"test":"has_biome_tag","operator":"==","value":"soulsand_valley"}]
      }
    ]
  },
  star: {
    id: "dec:star",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        brightness_filter: {"min":0,"max":15,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":2},
        density_limit: {"surface":2,"underground":2},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"basalt_deltas"}
      }
    ]
  },
  stone_golem: {
    id: "dec:stone_golem",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        height_filter: {"min":-64,"max":62},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        weight: {"default":15},
        herd: {"min_size":1,"max_size":1},
        density_limit: {"surface":2,"underground":0},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"monster"}
      }
    ]
  },
  swamp_drowned: {
    id: "dec:swamp_drowned",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        spawns_underwater: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        weight: {"default":10},
        density_limit: {"surface":7,"underground":0},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"swamp"}
      }
    ]
  },
  swamp_golem: {
    id: "dec:swamp_golem",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        spawns_underwater: {},
        difficulty_filter: {"min":"easy","max":"hard"},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        density_limit: {"surface":2},
        weight: {"default":2},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"swamp"}
      }
    ]
  },
  vampire_bat: {
    id: "dec:vampire_bat",
    population: "ambient",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        height_filter: {"min":-64,"max":32},
        weight: {"default":1},
        herd: {"min_size":1,"max_size":1},
        density_limit: {"surface":1,"underground":5},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"animal"}
      }
    ]
  },
  warped_skeleton: {
    id: "dec:warped_skeleton",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_underground: {},
        brightness_filter: {"min":0,"max":15},
        weight: {"default":1},
        density_limit: {"surface":3,"underground":4},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"warped_forest"}
      }
    ]
  },
  werewolf: {
    id: "dec:werewolf",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        spawns_on_surface: {},
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":10},
        herd: {"min_size":1,"max_size":2},
        permute_type: [{"weight":49},{"weight":1,"entity_type":"dec:dark_werewolf"}],
        density_limit: {"surface":2,"underground":1},
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"mesa"}
      }
    ]
  },
  zombie: {
    id: "minecraft:zombie",
    population: "monster",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        density_limit: {"surface":7,"underground":5},
        spawns_on_surface: {},
        spawns_underground: {},
        brightness_filter: {"min":0,"max":7,"adjust_for_weather":true},
        difficulty_filter: {"min":"easy","max":"hard"},
        weight: {"default":100},
        herd: {"min_size":2,"max_size":4},
        permute_type: [
          {"weight":74},
          {"weight":1,"entity_type":"dec:zombie_summoner"},
          {"weight":20,"entity_type":"dec:zombie_warrior"},
          {"weight":5,"entity_type":"minecraft:zombie_villager_v2"}
        ],
        biome_filter: {"test":"has_biome_tag","operator":"==","value":"monster"}
      }
    ]
  },
  zombie_fish: {
    id: "dec:zombie_fish",
    population: "water_animal",
    version: "1.8.0",
    settings: {},
    rules: [
      {
        density_limit: {"surface":3,"underground":4},
        spawns_on_surface: {},
        spawns_underwater: {},
        distance_filter: {"min":12,"max":32},
        weight: {"default":3},
        herd: {"min_size":1,"max_size":2},
        biome_filter: [
          {"test":"has_biome_tag","operator":"==","value":"river"},
          {"test":"has_biome_tag","operator":"==","value":"jungle"}
        ]
      }
    ]
  }
};
