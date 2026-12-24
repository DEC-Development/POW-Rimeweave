/** 各池独立抽取。choices 按权重选择，when 为前置条件，apply 按顺序修改结果。 */
export default {
  "blocks/amethyst_lantern": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:amethyst_lantern","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/ancient_ice": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:ancient_ice","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "blocks/ash": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:ash","weight":10,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:coal","weight":5,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"minecraft:flint","weight":1,"apply":[["set_count",{"count":{"min":0,"max":1}}]]}
        ]
      }
    ]
  },
  "blocks/baby_blue_eyes_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:baby_blue_eyes_flower","weight":1}]}]},
  "blocks/balloon_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:balloon_flower","weight":1}]}]},
  "blocks/bizarre_chilli_crop": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:bizarre_chilli_seeds","weight":1,"apply":[["set_count",{"count":{"min":0,"max":2}}]]}]
      },
      {
        rolls: 1,
        choices: [{"item":"dec:bizarre_chilli","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}]
      }
    ]
  },
  "blocks/blue_gem_ore": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}]
      }
    ]
  },
  "blocks/bracken_crop": {
    pools: [{"rolls":1,"choices":[{"item":"dec:bracken","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}]}]
  },
  "blocks/breeze_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:breeze_flower","weight":1}]}]},
  "blocks/butter_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:butter_flower","weight":1}]}]},
  "blocks/butterfly_pea_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:butterfly_pea","weight":1}]}]},
  "blocks/candy_block": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:candy_block","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "blocks/cave_crate": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:alchemic_stone","weight":3},
          {"item":"dec:herb_bag","weight":3},
          {"item":"dec:stones_bag","weight":3},
          {"item":"minecraft:coal_ore","weight":200,"apply":[["set_count",{"count":{"min":1,"max":10}}]]},
          {
            item: "minecraft:bow",
            weight: 20,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {"item":"dec:uranium_ore","weight":50,"apply":[["set_count",{"count":{"min":1,"max":9}}]]},
          {
            item: "minecraft:stone_sword",
            weight: 40,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {"item":"minecraft:stone","weight":200,"apply":[["set_count",{"count":{"min":1,"max":16}}]]},
          {"item":"dec:small_stone","weight":220,"apply":[["set_count",{"count":{"min":1,"max":48}}]]},
          {"item":"minecraft:iron_nugget","weight":170,"apply":[["set_count",{"count":{"min":1,"max":16}}]]},
          {"item":"minecraft:gold_nugget","weight":40,"apply":[["set_count",{"count":{"min":1,"max":6}}]]},
          {"item":"dec:diamond_nugget","weight":30,"apply":[["set_count",{"count":{"min":1,"max":6}}]]},
          {"item":"dec:coal_nugget","weight":220,"apply":[["set_count",{"count":{"min":1,"max":20}}]]},
          {"item":"dec:pure_ingot","weight":10,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {
            item: "minecraft:iron_sword",
            weight: 30,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {"item":"minecraft:iron_ore","weight":150,"apply":[["set_count",{"count":{"min":1,"max":6}}]]},
          {
            item: "minecraft:golden_sword",
            weight: 30,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {"item":"minecraft:gold_ore","weight":20,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {
            item: "minecraft:fishing_rod",
            weight: 40,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {
            item: "minecraft:diamond_sword",
            weight: 1,
            apply: [["set_damage",{"damage":{"min":0,"max":0.25}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {"item":"minecraft:diamond_ore","weight":10,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "blocks/christmas_gift_block": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:christmas_cap","weight":3},
          {"item":"dec:gingerbread_totem","weight":1},
          {"item":"dec:gingerbread_sword","weight":2},
          {"item":"dec:candy_cane","weight":3},
          {"item":"dec:gingerbread_man","weight":5},
          {"item":"dec:christmas_sock","weight":1}
        ]
      }
    ]
  },
  "blocks/cloud_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:cloud_flower","weight":1}]}]},
  "blocks/corn_crop": {
    pools: [{"rolls":1,"choices":[{"item":"dec:corn","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}]}]
  },
  "blocks/crate": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:alchemic_stone","weight":2},
          {"item":"dec:herb_bag","weight":2},
          {"item":"dec:stones_bag","weight":2},
          {"item":"dec:bat_wing","weight":10,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:beetroot_seeds","weight":22,"apply":[["set_count",{"count":{"min":1,"max":10}}]]},
          {"item":"minecraft:carrot","weight":20,"apply":[["set_count",{"count":{"min":1,"max":23}}]]},
          {"item":"minecraft:coal_ore","weight":40,"apply":[["set_count",{"count":{"min":1,"max":10}}]]},
          {"item":"dec:complete_bat_wing","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:diamond_ore","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:dirt","weight":40,"apply":[["set_count",{"count":{"min":11,"max":20}}]]},
          {"item":"minecraft:egg","weight":16,"apply":[["set_count",{"count":{"min":4,"max":15}}]]},
          {"item":"minecraft:gold_ore","weight":4,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:hemp_rope","weight":32,"apply":[["set_count",{"count":{"min":7,"max":11}}]]},
          {"item":"minecraft:iron_ore","weight":30,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:log","weight":40,"apply":[["set_count",{"count":{"min":6,"max":18}}]]},
          {"item":"minecraft:potato","weight":20,"apply":[["set_count",{"count":{"min":12,"max":23}}]]},
          {"item":"dec:star_debris","weight":5,"apply":[["set_count",{"count":{"min":2,"max":3}}]]},
          {"item":"minecraft:stone","weight":30,"apply":[["set_count",{"count":{"min":7,"max":16}}]]},
          {"item":"dec:straw_rope","weight":34,"apply":[["set_count",{"count":{"min":4,"max":13}}]]},
          {"item":"minecraft:wheat","weight":24,"apply":[["set_count",{"count":{"min":3,"max":12}}]]},
          {"item":"minecraft:wheat_seeds","weight":16,"apply":[["set_count",{"count":{"min":12,"max":20}}]]}
        ]
      }
    ]
  },
  "blocks/crimson_lamp": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:crimson_lamp","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "blocks/crinum_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:crinum","weight":1}]}]},
  "blocks/dandelion_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:dandelion","weight":1}]}]},
  "blocks/deep_dandelion_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:deep_dandelion","weight":1}]}]},
  "blocks/depart_grass_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:depart_grass","weight":1}]}]},
  "blocks/desert_fan_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:desert_fan_flower","weight":1}]}]},
  "blocks/end_altar": {
    pools: [{"rolls":1,"choices":[{"item":"dec:end_altar","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}]
  },
  "blocks/end_coal_ore": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:coal_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}]}
    ]
  },
  "blocks/end_diamond_ore": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:diamond_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}]
      }
    ]
  },
  "blocks/end_emerald_ore": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:emerald_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}]
      }
    ]
  },
  "blocks/end_gold_ore": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:gold_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}]
      }
    ]
  },
  "blocks/end_iron_ore": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:iron_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}]
      }
    ]
  },
  "blocks/end_lapis_ore": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:lapis_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}]}
    ]
  },
  "blocks/end_ore": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:ender_powder","weight":1,"apply":[["set_count",{"count":{"min":1,"max":4}}]]}]}
    ]
  },
  "blocks/end_redstone_ore": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:redstone","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]}]
      }
    ]
  },
  "blocks/experience_flower_crop": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:experience_flower_seeds","weight":1,"apply":[["set_count",{"count":{"min":0,"max":2}}]]}]
      }
    ]
  },
  "blocks/eye_of_nature_log": {
    pools: [
      {
        rolls: 2,
        choices: [
          {"item":"dec:eye_of_nature","weight":1,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"minecraft:log","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      }
    ]
  },
  "blocks/fan_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:fan_flower","weight":1}]}]},
  "blocks/flowing_block": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:flowing_block","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/fritillary_crop": {
    pools: [{"rolls":1,"choices":[{"item":"dec:fritillary","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}]}]
  },
  "blocks/frozen_crate": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:alchemic_stone","weight":2},
          {"item":"dec:herb_bag","weight":1},
          {"item":"dec:stones_bag","weight":2},
          {"item":"dec:ice_brick","weight":5,"apply":[["set_count",{"count":{"min":1,"max":20}}]]},
          {"item":"minecraft:ice","weight":150,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:gold_ore","weight":20,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:frozen_boots","weight":7,"apply":[["set_damage",{"damage":{"min":0,"max":0.1}}]]},
          {"item":"dec:frozen_leggings","weight":7,"apply":[["set_damage",{"damage":{"min":0,"max":0.1}}]]},
          {"item":"dec:frozen_chestplate","weight":7,"apply":[["set_damage",{"damage":{"min":0,"max":0.1}}]]},
          {"item":"dec:frozen_helmet","weight":7,"apply":[["set_damage",{"damage":{"min":0,"max":0.1}}]]},
          {"item":"minecraft:dirt","weight":200,"apply":[["set_count",{"count":{"min":14,"max":20}}]]},
          {"item":"minecraft:diamond_ore","weight":10,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:compressed_ice","weight":100,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:coal_ore","weight":200,"apply":[["set_count",{"count":{"min":4,"max":10}}]]},
          {"item":"minecraft:stone","weight":150,"apply":[["set_count",{"count":{"min":13,"max":16}}]]},
          {"item":"minecraft:snowball","weight":180,"apply":[["set_count",{"count":{"min":12,"max":32}}]]},
          {"item":"dec:snow_brick_block","weight":70,"apply":[["set_count",{"count":{"min":5,"max":12}}]]},
          {"item":"minecraft:snow","weight":300,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:iron_ore","weight":150,"apply":[["set_count",{"count":{"min":1,"max":6}}]]},
          {"item":"dec:ice_rod","weight":50,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:ice_nugget","weight":10,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:ice_heart","weight":20,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:ice_brick_block","weight":40,"apply":[["set_count",{"count":{"min":1,"max":8}}]]}
        ]
      }
    ]
  },
  "blocks/frozen_mirror_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:frozen_mirror_flower","weight":1}]}]},
  "blocks/fuse": {
    pools: [{"rolls":1,"choices":[{"item":"dec:fuse","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}]
  },
  "blocks/gold_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:gold_flower_crop","weight":1}]}]},
  "blocks/golden_bookshelf": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:golden_bookshelf","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/golden_bookshelf_frame": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:golden_bookshelf_frame","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/golden_chain": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:golden_chain","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "blocks/golden_fence_block": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:golden_fence","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "blocks/golden_lamp": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:golden_lamp","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "blocks/hammer_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:hammer_flower","weight":1}]}]},
  "blocks/houttuynia_crop": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:houttuynia_seeds","weight":1,"apply":[["set_count",{"count":{"min":0,"max":2}}]]}]
      },
      {"rolls":1,"choices":[{"item":"dec:houttuynia","weight":1,"apply":[["set_count",{"count":{"min":0,"max":2}}]]}]}
    ]
  },
  "blocks/ice_bookshelf": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:book","weight":40,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:snowball_magic_book","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:old_book","weight":3,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:unknow_book","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:lapis_magic_book","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:experience_book_empty","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:experience_book","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      }
    ]
  },
  "blocks/ice_lantern": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:ice_lantern","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "blocks/item_picker": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:item_picker","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "blocks/lace_block_black": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:lace_block_black","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/lace_block_light_red": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:lace_block_light_red","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/lamp_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:lamp_flower","weight":1}]}]},
  "blocks/lampshade": {
    pools: [{"rolls":1,"choices":[{"item":"dec:lampshade","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}]
  },
  "blocks/lava_flower_crop": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:lava_flower_seeds","weight":1,"apply":[["set_count",{"count":{"min":0,"max":2}}]]}]
      },
      {"rolls":1,"choices":[{"item":"dec:lava_essence","weight":1}]}
    ]
  },
  "blocks/lava_ore": {
    pools: [{"rolls":1,"choices":[{"item":"dec:lava_ore","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}]
  },
  "blocks/leaves_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:leaves_flower","weight":1}]}]},
  "blocks/leek_crop": {
    pools: [
      {
        rolls: 2,
        choices: [
          {"item":"dec:leek_seeds","weight":1,"apply":[["set_count",{"count":{"min":0,"max":2}}]]},
          {"item":"dec:leek","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "blocks/light_obsidian": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:light_obsidian","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/lightning_summoner": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:lightning_summoner","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/lurk_block": {"pools":[{"rolls":1,"choices":[{"empty":true,"weight":9},{"item":"dec:lurk_spring","weight":1}]}]},
  "blocks/lurk_bud_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:lurk_bud","weight":1}]}]},
  "blocks/lurk_end_stone": {
    pools: [{"rolls":1,"choices":[{"item":"dec:lurk_end_stone","weight":1},{"item":"minecraft:end_stone","weight":4}]}]
  },
  "blocks/lurk_fruit_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:lurk_fruit","weight":1}]}]},
  "blocks/lurk_grass": {
    pools: [{"rolls":1,"choices":[{"item":"dec:lurk_grass","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}]
  },
  "blocks/lurk_log": {
    pools: [{"rolls":1,"choices":[{"item":"dec:lurk_log","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}]
  },
  "blocks/lurk_mushroom": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:lurk_mushroom","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/lurk_orchid_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:lurk_orchid","weight":1}]}]},
  "blocks/lurk_spring": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:lurk_spring","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "blocks/magic_letter_box/magic_letter_box": {"pools":[{"rolls":1,"choices":[{"item":"dec:magic_letter_box","weight":1,"apply":[["set_count",{"count":1}]]}]}]},
  "blocks/magic_letter_box/magic_scroll_blue": {
    pools: [{"rolls":1,"choices":[{"item":"dec:magic_scroll_blue","weight":1,"apply":[["set_count",{"count":1}]]}]}]
  },
  "blocks/maple_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:maple_flower","weight":1}]}]},
  "blocks/mining_machine": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:mining_machine","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/mock_strawberry_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:mock_strawberry","weight":1}]}]},
  "blocks/monitor": {
    pools: [{"rolls":1,"choices":[{"item":"dec:monitor","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}]
  },
  "blocks/mooli_crop": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:mooli","weight":1}]},
      {"rolls":1,"choices":[{"item":"dec:mooli_seeds","weight":1,"apply":[["set_count",{"count":{"min":0,"max":3}}]]}]}
    ]
  },
  "blocks/mouth_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:mouth_flower","weight":1}]}]},
  "blocks/nether_coal_ore": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:coal_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}]}
    ]
  },
  "blocks/nether_dandelion_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:nether_dandelion_crop","weight":1}]}]},
  "blocks/nether_diamond_ore": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:diamond_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}]
      }
    ]
  },
  "blocks/nether_emerald_ore": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:emerald_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}]
      }
    ]
  },
  "blocks/nether_iron_ore": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:iron_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}]
      }
    ]
  },
  "blocks/nether_lapis_ore": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:lapis_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}]}
    ]
  },
  "blocks/nether_redstone_ore": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:redstone","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]}]
      }
    ]
  },
  "blocks/nether_stick_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:nether_stick_flower_crop","weight":1}]}]},
  "blocks/nuke_block": {
    pools: [{"rolls":1,"choices":[{"item":"dec:nuke_block","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}]
  },
  "blocks/patterned_vase_red": {
    pools: [
      {"rolls":1,"choices":[{"item":"minecraft:brick","weight":1,"apply":[["set_count",{"count":{"min":2,"max":7}}]]}]}
    ]
  },
  "blocks/pink_dandelion_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:pink_dandelion","weight":1}]}]},
  "blocks/pink_fan_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:pink_fan_flower","weight":1}]}]},
  "blocks/radiate_dirt": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:radiate_dirt","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:dirt","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      }
    ]
  },
  "blocks/radiate_stone": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:radiate_stone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:small_stone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:cobblestone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      }
    ]
  },
  "blocks/raining_summoner": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:raining_summoner","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/red_gem_ore": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}]
      }
    ]
  },
  "blocks/red_lantern": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:red_lantern","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "blocks/red_patterned_stonebrick": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:red_patterned_stonebrick","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/red_spider_lily_crop": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:red_spider_lily","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/red_stonebrick": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:red_stonebrick","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/rice_crop": {
    pools: [{"rolls":1,"choices":[{"item":"dec:rice_seeds","weight":1,"apply":[["set_count",{"count":{"min":2,"max":7}}]]}]}]
  },
  "blocks/rosemary_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:rosemary","weight":1}]}]},
  "blocks/rotten_flesh_block": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:rotten_flesh_block","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/russet_grass_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:russet_grass","weight":1}]}]},
  "blocks/scale_block": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:scale_block.json","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/small_stone": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:small_stone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "blocks/smooth_amethyst_block": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:smooth_amethyst_block","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/snow_brick_block": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"minecraft:snowball","weight":1,"apply":[["set_count",{"count":{"min":5,"max":16}}]]}]
      }
    ]
  },
  "blocks/snow_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:snow_flower","weight":1}]}]},
  "blocks/snow_lotus_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:snow_lotus","weight":1}]}]},
  "blocks/solidified_lava_block": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:solidified_lava_block","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/soul_soil_diamond_ore": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:diamond_nugget","weight":1,"apply":[["set_count",{"count":{"min":1,"max":4}}]]}]
      }
    ]
  },
  "blocks/soybean_crop": {
    pools: [{"rolls":1,"choices":[{"item":"dec:soybean","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]}]}]
  },
  "blocks/spark_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:spark_flower","weight":1}]}]},
  "blocks/spell_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:spell_flower","weight":1}]}]},
  "blocks/star_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:cloud_flower","weight":1}]}]},
  "blocks/steel_block": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:steel_block","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "blocks/stick_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:stick_flower","weight":1}]}]},
  "blocks/stone_heap": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:small_stone","weight":1,"apply":[["set_count",{"count":{"min":2,"max":5}}]]}]}
    ]
  },
  "blocks/stream_ore": {
    pools: [{"rolls":1,"choices":[{"item":"dec:stream_ore","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}]
  },
  "blocks/sunny_summoner": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:sunny_summoner","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/sweet_berries_block": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:sweet_berries_block","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/thyme_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:thyme","weight":1}]}]},
  "blocks/trellis": {"pools":[{"rolls":1,"choices":[{"item":"dec:trellis"}]}]},
  "blocks/trellis_cover": {"pools":[{"rolls":1,"choices":[{"item":"dec:trellis_cover"}]}]},
  "blocks/uranium_block": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:uranium_block","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]
      }
    ]
  },
  "blocks/uranium_ore": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:uranium_ore","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}]}
    ]
  },
  "blocks/wither_cone_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:wither_cone","weight":1}]}]},
  "blocks/yellow_butterfly_flower_crop": {"pools":[{"rolls":1,"choices":[{"item":"dec:yellow_butterfly_flower","weight":1}]}]},
  "blocks/yellow_flower_block": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/blocks/flower_blocks/dye11.json","weight":10},
          {"loot_table":"loot_tables/blocks/flower_blocks/dye14.json","weight":1}
        ]
      }
    ]
  }
};
