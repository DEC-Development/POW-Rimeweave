/** 各池独立抽取。choices 按权重选择，when 为前置条件，apply 按顺序修改结果。 */
export default {
  "gameplay/desert_fishing": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/gameplay/fishing/junk.json","weight":85,"quality":-2},
          {"loot_table":"loot_tables/gameplay/fishing/treasure.json","weight":5,"quality":2},
          {"loot_table":"loot_tables/gameplay/fishing/desert_fish.json","weight":10,"quality":-1}
        ]
      }
    ]
  },
  "gameplay/end_fishing": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/gameplay/fishing/end_thing.json","weight":20,"quality":-2},
          {"loot_table":"loot_tables/gameplay/fishing/end_treasure.json","weight":15,"quality":2},
          {"loot_table":"loot_tables/gameplay/fishing/end_fish.json","weight":85,"quality":-1}
        ]
      }
    ]
  },
  "gameplay/fishing": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/gameplay/fishing/junk.json","weight":20,"quality":-2},
          {"loot_table":"loot_tables/gameplay/fishing/treasure.json","weight":15,"quality":2},
          {"loot_table":"loot_tables/gameplay/fishing/fish.json","weight":85,"quality":-1}
        ]
      }
    ]
  },
  "gameplay/fishing/desert_fish": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:fish","weight":600},
          {"item":"minecraft:salmon","weight":400},
          {"item":"dec:blood_worm","weight":1},
          {"item":"dec:coal_fish","weight":20},
          {"item":"dec:iron_fish","weight":5},
          {"item":"dec:gold_fish","weight":10},
          {"item":"dec:emerald_fish","weight":2},
          {"item":"dec:diamond_fish","weight":1}
        ]
      }
    ]
  },
  "gameplay/fishing/end_fish": {"pools":[{"rolls":1,"choices":[{"item":"dec:ender_fish","weight":1}]}]},
  "gameplay/fishing/end_thing": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:purpur_block","weight":25},
          {"item":"minecraft:end_bricks","weight":25},
          {"item":"minecraft:end_stone","weight":25},
          {"item":"minecraft:chorus_fruit","weight":40},
          {"item":"minecraft:chorus_fruit_popped","weight":30},
          {"item":"dec:ender_substance","weight":5},
          {"item":"dec:unknow_book","weight":7},
          {"item":"minecraft:elytra","weight":2,"apply":[["set_damage",{"damage":{"min":0.5,"max":0.99}}]]}
        ]
      }
    ]
  },
  "gameplay/fishing/end_treasure": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:ender_eye","weight":60},
          {"item":"minecraft:ender_pearl","weight":40},
          {"item":"dec:ender_crystal","weight":5},
          {"item":"minecraft:shulker_shell","weight":20},
          {"item":"minecraft:skull","weight":1,"apply":[["set_data",{"data":5}]]},
          {
            item: "minecraft:elytra",
            weight: 5,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          }
        ]
      }
    ]
  },
  "gameplay/fishing/fish": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:fish","weight":600},
          {"item":"minecraft:salmon","weight":250},
          {"item":"minecraft:clownfish","weight":20},
          {"item":"minecraft:pufferfish","weight":130},
          {"item":"dec:ender_fish","weight":10},
          {"item":"dec:coal_fish","weight":10},
          {"item":"dec:iron_fish","weight":5},
          {"item":"dec:gold_fish","weight":3},
          {"item":"dec:emerald_fish","weight":2},
          {"item":"dec:diamond_fish","weight":1},
          {"item":"dec:skeleton_fish","weight":1},
          {"item":"dec:zombie_fish","weight":1}
        ]
      }
    ]
  },
  "gameplay/fishing/ice_fish": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:fish","weight":200},
          {"item":"minecraft:salmon","weight":400},
          {"item":"minecraft:clownfish","weight":20},
          {"item":"minecraft:pufferfish","weight":110},
          {"item":"dec:sardine","weight":50},
          {"item":"dec:ender_fish","weight":10},
          {"item":"dec:coal_fish","weight":10},
          {"item":"dec:iron_fish","weight":10},
          {"item":"dec:gold_fish","weight":3},
          {"item":"dec:emerald_fish","weight":2},
          {"item":"dec:diamond_fish","weight":1},
          {"item":"dec:frozen_fish","weight":400}
        ]
      }
    ]
  },
  "gameplay/fishing/ice_junk": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:drift_bottle","weight":1},
          {"item":"minecraft:leather_boots","weight":10,"apply":[["set_damage",{"damage":{"min":0,"max":0.9}}]]},
          {"item":"minecraft:leather","weight":10},
          {"item":"dec:zombie_brain","weight":5},
          {"item":"dec:unknow_book","weight":5},
          {"item":"minecraft:bone","weight":10},
          {"item":"dec:rice","weight":5},
          {"item":"minecraft:potion","weight":10},
          {"item":"minecraft:string","weight":5},
          {"item":"minecraft:fishing_rod","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.9}}]]},
          {"item":"minecraft:bowl","weight":10},
          {"item":"minecraft:stick","weight":5},
          {"item":"minecraft:dye","weight":1,"apply":[["set_data",{"data":0}],["set_count",{"count":10}]]},
          {"item":"minecraft:tripwire_hook","weight":10},
          {"item":"dec:pollution_algae","weight":10},
          {"item":"minecraft:rotten_flesh","weight":10},
          {"item":"minecraft:snowball","weight":10},
          {"item":"minecraft:snow","weight":10},
          {"item":"minecraft:ice","weight":5}
        ]
      }
    ]
  },
  "gameplay/fishing/ice_treasure": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:nautilus_shell","weight":5},
          {"item":"minecraft:waterlily","weight":5},
          {"item":"minecraft:diamond","weight":1},
          {"item":"minecraft:emerald","weight":1},
          {"item":"minecraft:gold_ingot","weight":5},
          {"item":"minecraft:iron_ingot","weight":5},
          {"item":"minecraft:name_tag","weight":5},
          {"item":"minecraft:saddle","weight":5},
          {"item":"dec:ice_nugget","weight":1},
          {"item":"dec:ice_rod","weight":5},
          {
            item: "minecraft:bow",
            weight: 5,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {
            item: "minecraft:fishing_rod",
            weight: 5,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {"item":"minecraft:book","weight":6,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]}
        ]
      }
    ]
  },
  "gameplay/fishing/jungle_fish": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:fish","weight":400},
          {"item":"dec:perch","weight":200},
          {"item":"minecraft:salmon","weight":400},
          {"item":"dec:poison_fish","weight":200},
          {"item":"dec:ender_fish","weight":10},
          {"item":"dec:coal_fish","weight":10},
          {"item":"dec:iron_fish","weight":5},
          {"item":"dec:gold_fish","weight":3},
          {"item":"dec:emerald_fish","weight":2},
          {"item":"dec:diamond_fish","weight":1}
        ]
      }
    ]
  },
  "gameplay/fishing/jungle_junk": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:leek_seeds","weight":1},
          {"item":"dec:rice_seeds","weight":1},
          {"item":"dec:drift_bottle","weight":1},
          {"item":"minecraft:leather_boots","weight":10,"apply":[["set_damage",{"damage":{"min":0,"max":0.9}}]]},
          {"item":"minecraft:leather","weight":10},
          {"item":"minecraft:bone","weight":10},
          {"item":"dec:unknow_book","weight":5},
          {"item":"minecraft:potion","weight":10},
          {"item":"minecraft:string","weight":5},
          {"item":"minecraft:fishing_rod","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.9}}]]},
          {"item":"minecraft:bowl","weight":10},
          {"item":"minecraft:stick","weight":5},
          {"item":"minecraft:dye","weight":1,"apply":[["set_data",{"data":0}],["set_count",{"count":10}]]},
          {"item":"minecraft:dye","weight":10,"apply":[["set_data",{"data":3}],["set_count",{"count":1}]]},
          {"item":"minecraft:tripwire_hook","weight":10},
          {"item":"minecraft:rotten_flesh","weight":10},
          {"item":"minecraft:bamboo","weight":10}
        ]
      }
    ]
  },
  "gameplay/fishing/junk": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:leek_seeds","weight":1},
          {"item":"dec:rice_seeds","weight":1},
          {"item":"dec:drift_bottle","weight":1},
          {"item":"minecraft:leather_boots","weight":10,"apply":[["set_damage",{"damage":{"min":0,"max":0.9}}]]},
          {"item":"minecraft:leather","weight":10},
          {"item":"dec:zombie_brain","weight":5},
          {"item":"dec:unknow_book","weight":5},
          {"item":"minecraft:bone","weight":10},
          {"item":"dec:rice","weight":5},
          {"item":"minecraft:potion","weight":10},
          {"item":"minecraft:string","weight":5},
          {"item":"minecraft:fishing_rod","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.9}}]]},
          {"item":"minecraft:bowl","weight":10},
          {"item":"minecraft:stick","weight":5},
          {"item":"minecraft:dye","weight":1,"apply":[["set_data",{"data":0}],["set_count",{"count":10}]]},
          {"item":"minecraft:tripwire_hook","weight":10},
          {"item":"dec:pollution_algae","weight":10},
          {"item":"minecraft:rotten_flesh","weight":10}
        ]
      }
    ]
  },
  "gameplay/fishing/mangrove_swamp_fish": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:fish","weight":400},
          {"item":"dec:muddy_fish","weight":100},
          {"item":"minecraft:salmon","weight":200},
          {"item":"minecraft:clownfish","weight":20},
          {"item":"minecraft:pufferfish","weight":100},
          {"item":"dec:ender_fish","weight":10},
          {"item":"dec:coal_fish","weight":10},
          {"item":"dec:iron_fish","weight":5},
          {"item":"dec:gold_fish","weight":3},
          {"item":"dec:emerald_fish","weight":2},
          {"item":"dec:diamond_fish","weight":1},
          {"item":"dec:skeleton_fish","weight":5},
          {"item":"dec:zombie_fish","weight":5}
        ]
      }
    ]
  },
  "gameplay/fishing/mangrove_swamp_junk": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:muddy_ball","weight":10},
          {"item":"dec:leek_seeds","weight":1},
          {"item":"dec:rice_seeds","weight":1},
          {"item":"dec:drift_bottle","weight":1},
          {"item":"minecraft:leather_boots","weight":10,"apply":[["set_damage",{"damage":{"min":0,"max":0.9}}]]},
          {"item":"minecraft:leather","weight":10},
          {"item":"dec:zombie_brain","weight":5},
          {"item":"dec:unknow_book","weight":5},
          {"item":"minecraft:bone","weight":10},
          {"item":"dec:rice","weight":5},
          {"item":"minecraft:potion","weight":10},
          {"item":"minecraft:string","weight":5},
          {"item":"minecraft:fishing_rod","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.9}}]]},
          {"item":"minecraft:bowl","weight":10},
          {"item":"minecraft:stick","weight":5},
          {"item":"minecraft:dye","weight":1,"apply":[["set_data",{"data":0}],["set_count",{"count":10}]]},
          {"item":"minecraft:tripwire_hook","weight":10},
          {"item":"dec:pollution_algae","weight":10},
          {"item":"minecraft:rotten_flesh","weight":10}
        ]
      }
    ]
  },
  "gameplay/fishing/mangrove_swamp_treasure": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:firefly_bottle","weight":7},
          {"item":"minecraft:nautilus_shell","weight":5},
          {"item":"minecraft:waterlily","weight":5},
          {"item":"minecraft:diamond","weight":1},
          {"item":"minecraft:emerald","weight":1},
          {"item":"minecraft:gold_ingot","weight":5},
          {"item":"minecraft:iron_ingot","weight":5},
          {"item":"minecraft:name_tag","weight":5},
          {"item":"minecraft:saddle","weight":5},
          {
            item: "minecraft:bow",
            weight: 5,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {
            item: "minecraft:fishing_rod",
            weight: 5,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {"item":"minecraft:book","weight":6,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]}
        ]
      }
    ]
  },
  "gameplay/fishing/ocean_fish": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:fish","weight":400},
          {"item":"minecraft:salmon","weight":250},
          {"item":"minecraft:clownfish","weight":20},
          {"item":"minecraft:pufferfish","weight":130},
          {"item":"dec:ender_fish","weight":10},
          {"item":"dec:coal_fish","weight":10},
          {"item":"dec:iron_fish","weight":5},
          {"item":"dec:gold_fish","weight":3},
          {"item":"dec:emerald_fish","weight":2},
          {"item":"dec:diamond_fish","weight":1},
          {"item":"dec:sword_fish","weight":4},
          {"item":"dec:spiral_shell","weight":40},
          {"item":"dec:snailfish","weight":30},
          {"item":"dec:tropical_fish","weight":400},
          {"item":"dec:yellow_jellyfish","weight":1},
          {"item":"dec:pink_jellyfish","weight":1},
          {"item":"dec:blue_jellyfish","weight":1},
          {"item":"dec:moon_jellyfish","weight":1},
          {"item":"dec:lamprey","weight":1},
          {"item":"dec:nautilus_alive","weight":1}
        ]
      }
    ]
  },
  "gameplay/fishing/ocean_junk": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:leek_seeds","weight":1},
          {"item":"dec:rice_seeds","weight":1},
          {"item":"dec:drift_bottle","weight":1},
          {"item":"minecraft:leather_boots","weight":10,"apply":[["set_damage",{"damage":{"min":0,"max":0.9}}]]},
          {"item":"minecraft:leather","weight":10},
          {"item":"dec:zombie_brain","weight":5},
          {"item":"dec:unknow_book","weight":6},
          {"item":"minecraft:bone","weight":10},
          {"item":"dec:rice","weight":5},
          {"item":"minecraft:potion","weight":10},
          {"item":"minecraft:string","weight":5},
          {"item":"minecraft:fishing_rod","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.9}}]]},
          {"item":"minecraft:bowl","weight":10},
          {"item":"minecraft:stick","weight":5},
          {"item":"minecraft:dye","weight":1,"apply":[["set_data",{"data":0}],["set_count",{"count":10}]]},
          {"item":"minecraft:tripwire_hook","weight":10},
          {"item":"dec:pollution_algae","weight":10},
          {"item":"minecraft:rotten_flesh","weight":10},
          {"item":"minecraft:seagrass","weight":10},
          {"item":"minecraft:sea_pickle","weight":5}
        ]
      }
    ]
  },
  "gameplay/fishing/ocean_treasure": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:nautilus_shell","weight":5},
          {"item":"minecraft:waterlily","weight":5},
          {"item":"minecraft:diamond","weight":1},
          {"item":"minecraft:emerald","weight":1},
          {"item":"minecraft:gold_ingot","weight":5},
          {"item":"minecraft:iron_ingot","weight":5},
          {"item":"minecraft:name_tag","weight":5},
          {"item":"minecraft:saddle","weight":5},
          {"item":"minecraft:prismarine","weight":1},
          {"item":"minecraft:prismarine_crystals","weight":1},
          {"item":"minecraft:prismarine_shard","weight":1},
          {"item":"dec:blue_of_the_sea","weight":1},
          {"item":"minecraft:sponge","weight":1,"apply":[["set_data",{"data":1}]]},
          {
            item: "minecraft:bow",
            weight: 5,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {
            item: "minecraft:fishing_rod",
            weight: 5,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {"item":"minecraft:book","weight":6,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]}
        ]
      }
    ]
  },
  "gameplay/fishing/treasure": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:nautilus_shell","weight":5},
          {"item":"minecraft:waterlily","weight":5},
          {"item":"minecraft:diamond","weight":1},
          {"item":"minecraft:emerald","weight":1},
          {"item":"minecraft:gold_ingot","weight":5},
          {"item":"minecraft:iron_ingot","weight":5},
          {"item":"minecraft:name_tag","weight":5},
          {"item":"minecraft:saddle","weight":5},
          {
            item: "minecraft:bow",
            weight: 5,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {
            item: "minecraft:fishing_rod",
            weight: 5,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {"item":"minecraft:book","weight":6,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]}
        ]
      }
    ]
  },
  "gameplay/ice_fishing": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/gameplay/fishing/ice_junk.json","weight":20,"quality":-2},
          {"loot_table":"loot_tables/gameplay/fishing/ice_treasure.json","weight":10,"quality":2},
          {"loot_table":"loot_tables/gameplay/fishing/ice_fish.json","weight":70,"quality":-1}
        ]
      }
    ]
  },
  "gameplay/jungle_fishing": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/gameplay/fishing/jungle_junk.json","weight":10,"quality":-2},
          {"loot_table":"loot_tables/gameplay/fishing/treasure.json","weight":5,"quality":2},
          {"loot_table":"loot_tables/gameplay/fishing/jungle_fish.json","weight":85,"quality":-1}
        ]
      }
    ]
  },
  "gameplay/mangrove_swamp_fishing": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/gameplay/fishing/mangrove_swamp_junk.json","weight":25,"quality":-2},
          {"loot_table":"loot_tables/gameplay/fishing/mangrove_swamp_treasure.json","weight":15,"quality":2},
          {"loot_table":"loot_tables/gameplay/fishing/mangrove_swamp_fish.json","weight":80,"quality":-1}
        ]
      }
    ]
  },
  "gameplay/ocean_fishing": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/gameplay/fishing/ocean_junk.json","weight":20,"quality":-2},
          {"loot_table":"loot_tables/gameplay/fishing/ocean_treasure.json","weight":15,"quality":2},
          {"loot_table":"loot_tables/gameplay/fishing/ocean_fish.json","weight":85,"quality":-1}
        ]
      }
    ]
  }
};
