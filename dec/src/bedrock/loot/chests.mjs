/** 各池独立抽取。choices 按权重选择，when 为前置条件，apply 按顺序修改结果。 */
export default {
  "chests/abandoned_mineshaft": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:red_gem_debris","weight":5,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:blue_gem_debris","weight":10,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:golden_apple","weight":20},
          {"item":"dec:lapis_apple","weight":5},
          {"item":"dec:stream_stone","weight":10,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:appleEnchanted","weight":1,"apply":[["set_data",{"data":1}]]},
          {"item":"minecraft:name_tag","weight":30},
          {"item":"minecraft:book","weight":10,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:iron_pickaxe","weight":5},
          {"empty":true,"weight":5}
        ]
      },
      {
        rolls: {"min":3,"max":5},
        choices: [
          {"item":"dec:unknow_book","weight":10,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:iron_ingot","weight":10,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:amethyst_shard","weight":10,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:gold_ingot","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:redstone","weight":5,"apply":[["set_count",{"count":{"min":4,"max":9}}]]},
          {"item":"minecraft:dye","weight":5,"apply":[["set_data",{"data":4}],["set_count",{"count":{"min":4,"max":9}}]]},
          {"item":"minecraft:diamond","weight":3,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:coal","weight":10,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:bread","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:melon_seeds","weight":10,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:pumpkin_seeds","weight":10,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:beetroot_seeds","weight":10,"apply":[["set_count",{"count":{"min":2,"max":4}}]]}
        ]
      },
      {
        rolls: 3,
        choices: [
          {"item":"minecraft:rail","weight":20,"apply":[["set_count",{"count":{"min":4,"max":8}}]]},
          {"item":"minecraft:golden_rail","weight":5,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:detector_rail","weight":5,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:activator_rail","weight":5,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:torch","weight":15,"apply":[["set_count",{"count":{"min":1,"max":16}}]]}
        ]
      }
    ]
  },
  "chests/ash_castle": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:sticky_ash","weight":1,"apply":[["set_count",{"count":{"min":3,"max":7}}]]}]},
      {"rolls":1,"choices":[{"item":"dec:ash","weight":1,"apply":[["set_count",{"count":{"min":10,"max":43}}]]}]},
      {"rolls":1,"choices":[{"item":"dec:ash_key","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}]},
      {
        rolls: {"min":1,"max":3},
        choices: [
          {"item":"dec:red_gem_debris","weight":5,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"dec:blue_gem_debris","weight":6,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"dec:lava_ingot","weight":10,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:netherite_ingot","weight":10,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:ancient_debris","weight":14,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:netherite_scrap","weight":10,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:ancient_debris","weight":1,"apply":[["set_count",{"count":2}]]},
          {"item":"minecraft:diamond","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:lapis_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:emerald_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:iron_apple","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]}
        ]
      },
      {
        rolls: {"min":2,"max":7},
        choices: [
          {"item":"dec:iron_apple","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:lava_ore","weight":5,"apply":[["set_count",{"count":2}]]},
          {"item":"minecraft:arrow","weight":1,"apply":[["set_count",{"count":{"min":5,"max":21}}]]},
          {"item":"minecraft:gold_block","weight":1,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"minecraft:gold_ingot","weight":1,"apply":[["set_count",{"count":{"min":3,"max":9}}]]},
          {"item":"minecraft:iron_ingot","weight":1,"apply":[["set_count",{"count":{"min":3,"max":9}}]]},
          {"item":"minecraft:crying_obsidian","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:quartz","weight":1,"apply":[["set_count",{"count":{"min":8,"max":23}}]]},
          {"item":"minecraft:gilded_blackstone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:magma_cream","weight":1,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"minecraft:iron_nugget","weight":1,"apply":[["set_count",{"count":{"min":8,"max":16}}]]}
        ]
      }
    ]
  },
  "chests/ash_castle_treasure": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:sticky_ash","weight":1,"apply":[["set_count",{"count":{"min":5,"max":9}}]]}]},
      {"rolls":1,"choices":[{"item":"dec:ash","weight":1,"apply":[["set_count",{"count":{"min":5,"max":21}}]]}]},
      {"rolls":1,"choices":[{"item":"dec:ash_key","weight":1}]},
      {
        rolls: {"min":1,"max":3},
        choices: [
          {"item":"dec:red_gem_debris","weight":5,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"dec:blue_gem_debris","weight":6,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"dec:lava_ingot","weight":10,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:netherite_ingot","weight":10,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:ancient_debris","weight":14,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:netherite_scrap","weight":10,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:ancient_debris","weight":1,"apply":[["set_count",{"count":2}]]},
          {
            item: "minecraft:diamond_sword",
            weight: 10,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}],["enchant_randomly",{}]]
          },
          {
            item: "minecraft:diamond_chestplate",
            weight: 6,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}],["enchant_randomly",{}]]
          },
          {"item":"dec:red_gem_hat","weight":2},
          {
            item: "minecraft:diamond_helmet",
            weight: 6,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}],["enchant_randomly",{}]]
          },
          {
            item: "minecraft:diamond_leggings",
            weight: 6,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}],["enchant_randomly",{}]]
          },
          {
            item: "minecraft:diamond_boots",
            weight: 6,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}],["enchant_randomly",{}]]
          },
          {"item":"minecraft:diamond_sword","weight":6,"apply":[["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}]]},
          {
            item: "minecraft:diamond_chestplate",
            weight: 5,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}]]
          },
          {
            item: "minecraft:diamond_helmet",
            weight: 5,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}]]
          },
          {"item":"minecraft:diamond_boots","weight":5,"apply":[["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}]]},
          {
            item: "minecraft:diamond_leggings",
            weight: 5,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}]]
          },
          {"item":"minecraft:diamond","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:diamond_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:lapis_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:emerald_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:iron_apple","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]}
        ]
      },
      {
        rolls: {"min":2,"max":7},
        choices: [
          {"item":"dec:iron_apple","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:lava_ore","weight":5,"apply":[["set_count",{"count":2}]]},
          {"item":"minecraft:arrow","weight":1,"apply":[["set_count",{"count":{"min":5,"max":21}}]]},
          {"item":"minecraft:gold_block","weight":1,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"minecraft:gold_ingot","weight":1,"apply":[["set_count",{"count":{"min":3,"max":9}}]]},
          {"item":"minecraft:iron_ingot","weight":1,"apply":[["set_count",{"count":{"min":3,"max":9}}]]},
          {"item":"minecraft:crying_obsidian","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:quartz","weight":1,"apply":[["set_count",{"count":{"min":8,"max":23}}]]},
          {"item":"minecraft:gilded_blackstone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:magma_cream","weight":1,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"minecraft:iron_nugget","weight":1,"apply":[["set_count",{"count":{"min":8,"max":16}}]]}
        ]
      }
    ]
  },
  "chests/bastion_bridge": {
    pools: [
      {"rolls":1,"choices":[{"item":"minecraft:lodestone","apply":[["set_count",{"count":1}]]}]},
      {
        rolls: {"min":1,"max":4},
        choices: [
          {"item":"dec:diamond_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:lapis_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:emerald_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:iron_apple","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {
            item: "minecraft:crossbow",
            weight: 1,
            apply: [["minecraft:set_damage",{"damage":{"min":0.1,"max":0.5}}],["enchant_randomly",{}]]
          },
          {"item":"minecraft:arrow","weight":1,"apply":[["set_count",{"count":{"min":2,"max":12}}]]},
          {"item":"minecraft:gilded_blackstone","weight":1,"apply":[["set_count",{"count":{"min":5,"max":8}}]]},
          {"item":"minecraft:crying_obsidian","weight":1,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:gold_block","weight":1,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:gold_ingot","weight":1,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"minecraft:iron_ingot","weight":1,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"minecraft:golden_sword","weight":1,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:golden_chestplate","weight":1,"apply":[["set_count",{"count":1}],["enchant_randomly",{}]]},
          {"item":"minecraft:golden_helmet","weight":1,"apply":[["set_count",{"count":1}],["enchant_randomly",{}]]},
          {"item":"minecraft:golden_leggings","weight":1,"apply":[["set_count",{"count":1}],["enchant_randomly",{}]]},
          {"item":"minecraft:golden_boots","weight":1,"apply":[["set_count",{"count":1}],["enchant_randomly",{}]]}
        ]
      },
      {
        rolls: {"min":2,"max":7},
        choices: [
          {"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:string","weight":1,"apply":[["set_count",{"count":{"min":1,"max":6}}]]},
          {"item":"minecraft:leather","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:arrow","weight":1,"apply":[["set_count",{"count":{"min":5,"max":17}}]]},
          {"item":"minecraft:iron_nugget","weight":1,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:gold_nugget","weight":1,"apply":[["set_count",{"count":{"min":2,"max":6}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [{"empty":true,"weight":9},{"item":"minecraft:netherite_upgrade_smithing_template","weight":1}]
      }
    ]
  },
  "chests/bastion_hoglin_stable": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:diamond_shovel",
            weight: 5,
            apply: [["minecraft:set_damage",{"damage":{"min":0.15,"max":0.45}}],["enchant_randomly",{}]]
          },
          {"item":"minecraft:netherite_scrap","weight":2,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:ancient_debris","weight":3,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:saddle","weight":10,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:gold_block","weight":25,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:golden_hoe","weight":15,"apply":[["set_count",{"count":1}],["enchant_randomly",{}]]},
          {"empty":true,"weight":45}
        ]
      },
      {
        rolls: {"min":3,"max":5},
        choices: [
          {"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:diamond_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:lapis_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:emerald_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:iron_apple","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:glowstone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:gilded_blackstone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:soul_sand","weight":1,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:crimson_nylium","weight":1,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:gold_nugget","weight":1,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"minecraft:leather","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:arrow","weight":1,"apply":[["set_count",{"count":{"min":5,"max":17}}]]},
          {"item":"minecraft:string","weight":1,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:porkchop","weight":1,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"minecraft:cooked_porkchop","weight":1,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"minecraft:crimson_fungus","weight":1,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:crimson_roots","weight":1,"apply":[["set_count",{"count":{"min":2,"max":7}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [{"empty":true,"weight":11},{"item":"minecraft:snout_armor_trim_smithing_template","weight":1}]
      },
      {
        rolls: 1,
        choices: [{"empty":true,"weight":9},{"item":"minecraft:netherite_upgrade_smithing_template","weight":1}]
      }
    ]
  },
  "chests/bastion_other": {
    pools: [
      {
        rolls: 1,
        choices: [
          {
            item: "minecraft:crossbow",
            weight: 3,
            apply: [["minecraft:set_damage",{"damage":{"min":0.1,"max":0.5}}],["enchant_with_levels",{"levels":30,"treasure":true}]]
          },
          {
            item: "minecraft:crossbow",
            weight: 12,
            apply: [["minecraft:set_damage",{"damage":{"min":0.1,"max":0.5}}],["enchant_randomly",{}]]
          },
          {"item":"minecraft:ancient_debris","weight":2,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:netherite_scrap","weight":2,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:arrow","weight":16,"apply":[["set_count",{"count":{"min":2,"max":15}}]]},
          {"item":"minecraft:banner_pattern","weight":5,"apply":[["set_count",{"count":1}],["set_data",{"data":6}]]},
          {"item":"minecraft:record_pigstep","weight":3,"apply":[["set_count",{"count":1}]]},
          {
            item: "minecraft:book",
            weight: 10,
            apply: [["specific_enchants",{"enchants":[{"id":"soul_speed","level":[1,3]}]}]]
          },
          {"empty":true,"weight":50},
          {"item":"dec:diamond_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:lapis_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}
        ]
      },
      {
        rolls: {"min":2,"max":4},
        choices: [
          {"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:emerald_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:iron_apple","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:lava_ore","weight":1,"apply":[["set_count",{"count":2}]]},
          {
            item: "minecraft:golden_boots",
            weight: 1,
            apply: [["set_count",{"count":1}],["specific_enchants",{"enchants":[{"id":"soul_speed","level":[1,3]}]}]]
          },
          {"item":"minecraft:gold_block","weight":1,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:crossbow","weight":1,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:gold_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":6}}]]},
          {"item":"minecraft:iron_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":6}}]]},
          {"item":"minecraft:golden_sword","weight":1,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:golden_chestplate","weight":1,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:golden_helmet","weight":1,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:golden_leggings","weight":1,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:golden_boots","weight":1,"apply":[["set_count",{"count":1}]]},
          {"empty":true,"weight":2}
        ]
      },
      {
        rolls: {"min":3,"max":5},
        choices: [
          {"item":"minecraft:crying_obsidian","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:gilded_blackstone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:chain","weight":1,"apply":[["set_count",{"count":{"min":2,"max":10}}]]},
          {"item":"minecraft:magma_cream","weight":1,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:bone_block","weight":1,"apply":[["set_count",{"count":{"min":3,"max":6}}]]},
          {"item":"minecraft:iron_nugget","weight":1,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"minecraft:obsidian","weight":1,"apply":[["set_count",{"count":{"min":4,"max":6}}]]},
          {"item":"minecraft:gold_nugget","weight":1,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"minecraft:string","weight":1,"apply":[["set_count",{"count":{"min":4,"max":6}}]]},
          {"item":"minecraft:arrow","weight":2,"apply":[["set_count",{"count":{"min":5,"max":17}}]]},
          {"item":"minecraft:cooked_porkchop","weight":1,"apply":[["set_count",{"count":1}]]}
        ]
      },
      {
        rolls: 1,
        choices: [{"empty":true,"weight":11},{"item":"minecraft:snout_armor_trim_smithing_template","weight":1}]
      },
      {
        rolls: 1,
        choices: [{"empty":true,"weight":9},{"item":"minecraft:netherite_upgrade_smithing_template","weight":1}]
      }
    ]
  },
  "chests/bastion_treasure": {
    pools: [
      {
        rolls: {"min":1,"max":3},
        choices: [
          {"item":"dec:red_gem_debris","weight":5,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:blue_gem_debris","weight":6,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:lava_ingot","weight":10,"apply":[["set_count",{"count":2}]]},
          {"item":"minecraft:netherite_ingot","weight":10,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:ancient_debris","weight":14,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:netherite_scrap","weight":10,"apply":[["set_count",{"count":1}]]},
          {"item":"minecraft:ancient_debris","weight":1,"apply":[["set_count",{"count":2}]]},
          {
            item: "minecraft:diamond_sword",
            weight: 10,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}],["enchant_randomly",{}]]
          },
          {
            item: "minecraft:diamond_chestplate",
            weight: 6,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}],["enchant_randomly",{}]]
          },
          {
            item: "minecraft:diamond_helmet",
            weight: 6,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}],["enchant_randomly",{}]]
          },
          {
            item: "minecraft:diamond_leggings",
            weight: 6,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}],["enchant_randomly",{}]]
          },
          {
            item: "minecraft:diamond_boots",
            weight: 6,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}],["enchant_randomly",{}]]
          },
          {"item":"minecraft:diamond_sword","weight":6,"apply":[["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}]]},
          {
            item: "minecraft:diamond_chestplate",
            weight: 5,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}]]
          },
          {
            item: "minecraft:diamond_helmet",
            weight: 5,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}]]
          },
          {"item":"minecraft:diamond_boots","weight":5,"apply":[["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}]]},
          {
            item: "minecraft:diamond_leggings",
            weight: 5,
            apply: [["minecraft:set_damage",{"damage":{"min":0.2,"max":0.65}}]]
          },
          {"item":"minecraft:diamond","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:diamond_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:lapis_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:emerald_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:iron_apple","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]}
        ]
      },
      {
        rolls: {"min":2,"max":7},
        choices: [
          {"item":"dec:iron_apple","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:lava_ore","weight":5,"apply":[["set_count",{"count":2}]]},
          {"item":"minecraft:arrow","weight":1,"apply":[["set_count",{"count":{"min":5,"max":21}}]]},
          {"item":"minecraft:gold_block","weight":1,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"minecraft:gold_ingot","weight":1,"apply":[["set_count",{"count":{"min":3,"max":9}}]]},
          {"item":"minecraft:iron_ingot","weight":1,"apply":[["set_count",{"count":{"min":3,"max":9}}]]},
          {"item":"minecraft:crying_obsidian","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:quartz","weight":1,"apply":[["set_count",{"count":{"min":8,"max":23}}]]},
          {"item":"minecraft:gilded_blackstone","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:magma_cream","weight":1,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"minecraft:iron_nugget","weight":1,"apply":[["set_count",{"count":{"min":8,"max":16}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [{"empty":true,"weight":11},{"item":"minecraft:snout_armor_trim_smithing_template","weight":1}]
      },
      {"rolls":1,"choices":[{"item":"minecraft:netherite_upgrade_smithing_template","weight":1}]}
    ]
  },
  "chests/buriedtreasure": {
    pools: [
      {"rolls":1,"choices":[{"item":"minecraft:heart_of_the_sea"}]},
      {
        rolls: {"min":5,"max":12},
        choices: [
          {"item":"dec:red_gem_debris","weight":8,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:blue_gem_debris","weight":6,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"minecraft:prismarine_crystals","weight":5,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:iron_ingot","weight":20,"apply":[["set_count",{"count":{"min":3,"max":5}}]]},
          {"item":"dec:coral_ingot","weight":30,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"dec:lapis_apple","weight":5},
          {"item":"minecraft:gold_ingot","weight":10,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:tnt","weight":10,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:diamond","weight":15},
          {"item":"minecraft:record_wait","weight":5},
          {"item":"minecraft:record_mellohi","weight":5},
          {"item":"minecraft:name_tag","weight":10},
          {"item":"minecraft:chainmail_chestplate","weight":20},
          {"item":"minecraft:chainmail_helmet","weight":20},
          {"item":"minecraft:chainmail_leggings","weight":20},
          {"item":"minecraft:chainmail_boots","weight":20},
          {"item":"minecraft:writable_book","weight":5,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:lead","weight":10,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:experience_bottle","weight":3},
          {"item":"minecraft:potion","weight":15,"apply":[["set_data",{"data":19}]]},
          {"item":"minecraft:potion","weight":10,"apply":[["set_data",{"data":28}]]},
          {"item":"minecraft:cake","weight":1},
          {"item":"dec:blue_gem_hat","weight":3}
        ]
      }
    ]
  },
  "chests/cemetery/buried": {
    pools: [
      {
        rolls: {"min":1,"max":2},
        choices: [
          {"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      },
      {
        rolls: {"min":1,"max":4},
        choices: [
          {"item":"minecraft:golden_apple","weight":1},
          {"item":"dec:iron_apple","weight":1},
          {"item":"dec:redstone_apple","weight":1},
          {"item":"minecraft:fermented_spider_eye","weight":9,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:spider_eye","weight":12,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:skeleton_skull","weight":1},
          {"item":"dec:spider_staff","weight":1},
          {"item":"dec:blue_gem_hat","weight":1},
          {"item":"dec:diamond_ring","weight":1},
          {"item":"dec:stones_bag","weight":1},
          {"item":"minecraft:rotten_flesh","weight":14,"apply":[["set_count",{"count":{"min":4,"max":9}}]]},
          {"item":"minecraft:bone","weight":14,"apply":[["set_count",{"count":{"min":4,"max":12}}]]},
          {"item":"minecraft:gold_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:amethyst_shard","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      }
    ]
  },
  "chests/challenger_tower": {
    pools: [
      {
        rolls: {"min":2,"max":5},
        choices: [
          {"loot_table":"loot_tables/template/potion/harmful/lingering_potion.json","weight":1},
          {"loot_table":"loot_tables/template/potion/benefit/lingering_potion.json","weight":1},
          {"loot_table":"loot_tables/template/potion/harmful/splash_potion.json","weight":1},
          {"loot_table":"loot_tables/template/potion/benefit/splash_potion.json","weight":1},
          {"loot_table":"loot_tables/template/potion/harmful/potion.json","weight":2},
          {"loot_table":"loot_tables/template/potion/benefit/potion.json","weight":2},
          {"item":"minecraft:obsidian","apply":[["minecraft:set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:red_gem_debris","apply":[["minecraft:set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:iron_apple_enchanted","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:blue_gem_debris","weight":7,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:unknow_book","weight":10,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:diamond","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_ingot","weight":15,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:golden_sword","weight":5},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"dec:emerald_apple","weight":1},
          {"item":"minecraft:gold_ingot","weight":15,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:emerald","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:bone","weight":25,"apply":[["set_count",{"count":{"min":4,"max":6}}]]},
          {"item":"minecraft:spider_eye","weight":25,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:rotten_flesh","weight":25,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:saddle","weight":20},
          {"item":"minecraft:horsearmoriron","weight":15},
          {"item":"minecraft:horsearmorgold","weight":10},
          {"item":"minecraft:horsearmordiamond","weight":5},
          {"item":"minecraft:book","weight":20,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:golden_apple","weight":20},
          {"item":"minecraft:appleEnchanted","weight":2,"apply":[["set_data",{"data":1}]]},
          {"empty":true,"weight":15}
        ]
      },
      {
        rolls: 4,
        choices: [
          {"item":"minecraft:bone","weight":10,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:gunpowder","weight":10,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:rotten_flesh","weight":10,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:string","weight":10,"apply":[["set_count",{"count":{"min":1,"max":8}}]]}
        ]
      }
    ]
  },
  "chests/deep_garden": {
    pools: [
      {
        rolls: {"min":3,"max":5},
        choices: [
          {"item":"dec:lava_dart","weight":1,"apply":[["set_count",{"count":{"min":6,"max":32}}]]},
          {"item":"dec:god_of_sun","weight":1},
          {"item":"dec:lava_sword","weight":1},
          {"item":"dec:red_gem_hat","weight":1},
          {"item":"dec:blaze_staff","weight":1},
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:lava_nugget","weight":2,"apply":[["set_count",{"count":{"min":4,"max":16}}]]},
          {"item":"dec:lava_ingot","weight":2,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:netherite_scrap","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:enchanted_book","weight":2,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:gold_ingot","weight":3,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"minecraft:fire_charge","weight":3,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:blaze_rod","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:blaze_powder","weight":3,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:magma_cream","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:lava_helmet","weight":1},
          {"item":"dec:lava_chestplate","weight":1},
          {"item":"dec:lava_leggings","weight":1},
          {"item":"dec:lava_boots","weight":1},
          {"item":"dec:health_nugget","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:coal","weight":3,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:skull","weight":1,"apply":[["set_data",{"data":1}]]}
        ]
      }
    ]
  },
  "chests/desert_pyramid": {
    pools: [
      {
        rolls: {"min":2,"max":5},
        choices: [
          {"item":"minecraft:dune_armor_trim_smithing_template","weight":2},
          {"item":"dec:dead_wood_dagger","weight":1},
          {"item":"dec:dead_wood_rapier","weight":1},
          {"item":"dec:iron_apple_enchanted","weight":2,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:blue_gem_debris","weight":7,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:unknow_book","weight":10,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:diamond","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_ingot","weight":15,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:golden_sword","weight":5},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"dec:emerald_apple","weight":1},
          {"item":"minecraft:gold_ingot","weight":15,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:emerald","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:bone","weight":25,"apply":[["set_count",{"count":{"min":4,"max":6}}]]},
          {"item":"minecraft:spider_eye","weight":25,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:rotten_flesh","weight":25,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:saddle","weight":20},
          {"item":"minecraft:horsearmoriron","weight":15},
          {"item":"minecraft:horsearmorgold","weight":10},
          {"item":"minecraft:horsearmordiamond","weight":5},
          {"item":"minecraft:book","weight":20,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:golden_apple","weight":20},
          {"item":"minecraft:appleEnchanted","weight":2,"apply":[["set_data",{"data":1}]]},
          {"empty":true,"weight":15}
        ]
      },
      {
        rolls: 4,
        choices: [
          {"item":"minecraft:bone","weight":10,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:gunpowder","weight":10,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"dec:mooli_seeds","weight":10,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:fritillary_seeds","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:rotten_flesh","weight":10,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:string","weight":10,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:sand","weight":10,"apply":[["set_count",{"count":{"min":1,"max":8}}]]}
        ]
      }
    ]
  },
  "chests/dispenser_trap": {
    pools: [
      {
        rolls: {"min":2,"max":2},
        choices: [{"item":"minecraft:arrow","weight":30,"apply":[["set_count",{"count":{"min":2,"max":7}}]]}]
      }
    ]
  },
  "chests/effigy_2": {
    pools: [
      {
        rolls: {"min":1,"max":2},
        choices: [
          {"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]}
        ]
      },
      {
        rolls: 2,
        choices: [
          {"item":"minecraft:golden_apple","weight":1},
          {"item":"minecraft:tnt","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"minecraft:mud","weight":2,"apply":[["set_count",{"count":{"min":5,"max":9}}]]},
          {"item":"minecraft:packed_mud","weight":2,"apply":[["set_count",{"count":{"min":5,"max":9}}]]}
        ]
      }
    ]
  },
  "chests/enchanted_house": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: {"min":3,"max":6},
        choices: [
          {"item":"dec:red_gem_debris","weight":3,"apply":[["minecraft:set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:blue_gem_debris","weight":5,"apply":[["minecraft:set_count",{"count":{"min":3,"max":6}}]]},
          {"item":"dec:lapis_nugget","weight":10,"apply":[["minecraft:set_count",{"count":{"min":5,"max":21}}]]},
          {"item":"minecraft:lapis_lazuli","weight":6,"apply":[["minecraft:set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:book","weight":5},
          {"item":"minecraft:enchanted_book","weight":2,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"dec:mooli_seeds","weight":3,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {
            item: "dec:lapis_sword",
            weight: 1,
            apply: [["set_damage",{"damage":{"min":0,"max":0.3}}],["enchant_with_levels",{"levels":50,"treasure":true}]]
          },
          {
            item: "dec:lapis_dagger",
            weight: 1,
            apply: [["set_damage",{"damage":{"min":0,"max":0.3}}],["enchant_with_levels",{"levels":50,"treasure":true}]]
          },
          {"item":"dec:lapis_magic_book","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.5}}]]},
          {"item":"minecraft:enchanted_book","weight":5,"apply":[["enchant_with_levels",{"levels":10,"treasure":true}]]}
        ]
      }
    ]
  },
  "chests/end_city_treasure": {
    pools: [
      {
        rolls: {"min":4,"max":8},
        choices: [
          {"item":"dec:shadow_crystal","weight":1},
          {"item":"dec:iron_apple_enchanted","weight":5,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:diamond_apple_enchanted","weight":5,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:emerald_apple_enchanted","weight":5,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:red_gem_debris","weight":5,"apply":[["set_count",{"count":{"min":4,"max":9}}]]},
          {"item":"dec:blue_gem_debris","weight":5,"apply":[["set_count",{"count":{"min":5,"max":11}}]]},
          {"item":"dec:magic_crystal","weight":10},
          {"item":"dec:unknow_book","weight":10,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:ender_substance","weight":5,"apply":[["set_count",{"count":{"min":2,"max":9}}]]},
          {"item":"dec:ender_breath","weight":5,"apply":[["set_count",{"count":{"min":2,"max":3}}]]},
          {"item":"dec:lapis_apple","weight":2,"apply":[["set_count",{"count":{"min":2,"max":3}}]]},
          {"item":"dec:ender_stone","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:diamond","weight":5,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:iron_ingot","weight":10,"apply":[["set_count",{"count":{"min":4,"max":8}}]]},
          {"item":"minecraft:gold_ingot","weight":15,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:emerald","weight":2,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:beetroot_seeds","weight":5,"apply":[["set_count",{"count":{"min":1,"max":10}}]]},
          {"item":"minecraft:saddle","weight":3},
          {"item":"minecraft:horsearmoriron","weight":1},
          {"item":"minecraft:horsearmorgold","weight":1},
          {"item":"minecraft:horsearmordiamond","weight":1},
          {
            item: "minecraft:diamond_sword",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:diamond_boots",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:diamond_chestplate",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:diamond_leggings",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:diamond_helmet",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:diamond_pickaxe",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:diamond_shovel",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_sword",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_boots",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_chestplate",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_leggings",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_helmet",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_pickaxe",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_shovel",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [{"empty":true,"weight":14},{"item":"minecraft:spire_armor_trim_smithing_template","weight":1}]
      }
    ]
  },
  "chests/end_vestiges": {
    pools: [
      {
        rolls: {"min":1,"max":3},
        choices: [
          {"item":"minecraft:end_stone","weight":10,"apply":[["set_count",{"count":{"min":10,"max":23}}]]},
          {"item":"dec:magic_crystal","weight":5},
          {"item":"minecraft:purpur_block","weight":10,"apply":[["set_count",{"count":{"min":8,"max":16}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"dec:amethyst_ray_staff","weight":1},
          {"item":"dec:iron_staff","weight":1},
          {"item":"dec:wind_of_shadow","weight":1},
          {"item":"minecraft:saddle","weight":3},
          {"item":"minecraft:horsearmoriron","weight":1},
          {"item":"minecraft:horsearmorgold","weight":1},
          {"item":"minecraft:horsearmordiamond","weight":1},
          {"item":"dec:dragon_fireball_by_player","weight":1,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {
            item: "minecraft:diamond_sword",
            weight: 1,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:diamond_boots",
            weight: 1,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:diamond_chestplate",
            weight: 1,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:diamond_leggings",
            weight: 1,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:diamond_helmet",
            weight: 1,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:diamond_pickaxe",
            weight: 1,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:diamond_shovel",
            weight: 1,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_sword",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_boots",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_chestplate",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_leggings",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_helmet",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_pickaxe",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          },
          {
            item: "minecraft:iron_shovel",
            weight: 3,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":20,"max":39}}]]
          }
        ]
      },
      {
        rolls: {"min":4,"max":8},
        choices: [
          {"item":"dec:shadow_crystal","weight":1},
          {"item":"dec:magic_powder","weight":9,"apply":[["set_count",{"count":{"min":31,"max":69}}]]},
          {"item":"dec:ender_bone","weight":2,"apply":[["set_count",{"count":{"min":2,"max":9}}]]},
          {"item":"minecraft:amethyst_shard","weight":2,"apply":[["set_count",{"count":{"min":7,"max":15}}]]},
          {"item":"dec:iron_apple_enchanted","weight":5,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:diamond_apple_enchanted","weight":5,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:emerald_apple_enchanted","weight":5,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:red_gem_debris","weight":5,"apply":[["set_count",{"count":{"min":4,"max":9}}]]},
          {"item":"dec:blue_gem_debris","weight":5,"apply":[["set_count",{"count":{"min":5,"max":11}}]]},
          {"item":"dec:magic_crystal","weight":10,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:unknow_book","weight":10,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:ender_substance","weight":5,"apply":[["set_count",{"count":{"min":2,"max":9}}]]},
          {"item":"dec:ender_breath","weight":5,"apply":[["set_count",{"count":{"min":2,"max":3}}]]},
          {"item":"dec:lapis_apple","weight":2,"apply":[["set_count",{"count":{"min":2,"max":3}}]]},
          {"item":"dec:ender_stone","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:diamond","weight":5,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:iron_ingot","weight":10,"apply":[["set_count",{"count":{"min":4,"max":8}}]]},
          {"item":"minecraft:gold_ingot","weight":15,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:emerald","weight":2,"apply":[["set_count",{"count":{"min":2,"max":6}}]]}
        ]
      }
    ]
  },
  "chests/everlasting_winter_city/outside": {
    pools: [
      {
        rolls: {"min":5,"max":7},
        choices: [
          {"item":"dec:frozen_power_debris","weight":1},
          {"item":"dec:everlasting_winter_heart","weight":1},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"dec:red_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:ice_nugget","weight":3,"apply":[["set_count",{"count":{"min":4,"max":16}}]]},
          {"item":"dec:ice_ingot","weight":2,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:enchanted_book","weight":2,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"dec:ice_cream","weight":5,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"dec:magic_ice_cream","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:diamond","weight":1,"apply":[["set_count",{"count":{"min":3,"max":10}}]]},
          {"item":"dec:ice_rod","weight":3,"apply":[["set_count",{"count":{"min":4,"max":9}}]]},
          {"item":"dec:ice_heart","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:iron_key","weight":4,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "chests/everlasting_winter_city/tower": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:frozen_power_debris"}]},
      {
        rolls: {"min":6,"max":10},
        choices: [
          {"item":"dec:everlasting_winter_heart","weight":1},
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:ice_nugget","weight":2,"apply":[["set_count",{"count":{"min":4,"max":16}}]]},
          {"item":"dec:ice_ingot","weight":2,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:enchanted_book","weight":2,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"dec:ice_cream","weight":2,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"dec:magic_ice_cream","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:diamond","weight":1,"apply":[["set_count",{"count":{"min":3,"max":10}}]]},
          {"item":"dec:ice_rod","weight":1,"apply":[["set_count",{"count":{"min":4,"max":9}}]]},
          {"item":"dec:ice_heart","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:iron_key","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "chests/everlasting_winter_city/tower_4": {
    pools: [
      {
        rolls: 1,
        choices: [{"item":"dec:everlasting_winter_heart","weight":1},{"item":"dec:frozen_power_debris","weight":1}]
      },
      {
        rolls: {"min":6,"max":10},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:ice_nugget","weight":2,"apply":[["set_count",{"count":{"min":4,"max":16}}]]},
          {"item":"dec:ice_ingot","weight":2,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:enchanted_book","weight":2,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"dec:ice_cream","weight":2,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"dec:magic_ice_cream","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:diamond","weight":1,"apply":[["set_count",{"count":{"min":3,"max":10}}]]},
          {"item":"dec:ice_rod","weight":1,"apply":[["set_count",{"count":{"min":4,"max":9}}]]},
          {"item":"dec:ice_heart","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:iron_key","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "chests/giant_tree_barrel": {
    pools: [
      {
        rolls: {"min":1,"max":3},
        choices: [
          {"item":"minecraft:leaves","weight":6,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:log","weight":6,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:stick","weight":6,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:apple","weight":6,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:emerald","weight":3,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:emerald_nugget","weight":4,"apply":[["set_count",{"count":{"min":1,"max":14}}]]},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:wood_boots","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:wood_chestplate","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:wood_helmet","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:wood_leggings","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      }
    ]
  },
  "chests/goblin_house_1": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: {"min":0,"max":1},
        choices: [
          {"loot_table":"loot_tables/entities/goblin_wizard_gear.json","weight":1},
          {"loot_table":"loot_tables/entities/goblin_sniper_gear.json","weight":1},
          {"loot_table":"loot_tables/entities/goblin_gear.json","weight":3}
        ]
      },
      {
        rolls: {"min":3,"max":6},
        choices: [
          {"item":"dec:red_gem_debris","weight":3,"apply":[["minecraft:set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:blue_gem_debris","weight":5,"apply":[["minecraft:set_count",{"count":{"min":3,"max":6}}]]},
          {"item":"minecraft:gold_nugget","weight":10,"apply":[["minecraft:set_count",{"count":{"min":5,"max":21}}]]},
          {"item":"dec:diamond_nugget","weight":2,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"dec:coal_nugget","weight":12,"apply":[["set_count",{"count":{"min":15,"max":42}}]]},
          {"item":"minecraft:iron_nugget","weight":8,"apply":[["set_count",{"count":{"min":7,"max":24}}]]},
          {"item":"minecraft:copper_ingot","weight":10,"apply":[["minecraft:set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:gold_ingot","weight":2,"apply":[["minecraft:set_count",{"count":{"min":2,"max":9}}]]},
          {"item":"dec:stream_stone","weight":2,"apply":[["minecraft:set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:redstone","weight":2,"apply":[["minecraft:set_count",{"count":{"min":8,"max":19}}]]},
          {
            item: "minecraft:leather",
            weight: 4,
            apply: [["set_count",{"count":{"min":1,"max":4}}],["looting_enchant",{"count":{"min":0,"max":1}}]]
          },
          {"item":"dec:fritillary_seeds","weight":2,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:corn_seeds","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "chests/grave": {
    pools: [
      {
        rolls: {"min":1,"max":2},
        choices: [
          {"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      },
      {
        rolls: {"min":1,"max":4},
        choices: [
          {"item":"minecraft:golden_apple","weight":1},
          {"item":"dec:iron_apple","weight":1},
          {"item":"dec:redstone_apple","weight":1},
          {"item":"minecraft:fermented_spider_eye","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:spider_eye","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:spider_staff","weight":1},
          {"item":"dec:blue_gem_hat","weight":1},
          {"item":"dec:diamond_ring","weight":1},
          {"item":"dec:stones_bag","weight":1},
          {"item":"minecraft:rotten_flesh","weight":4,"apply":[["set_count",{"count":{"min":4,"max":9}}]]},
          {"item":"minecraft:bone","weight":4,"apply":[["set_count",{"count":{"min":4,"max":12}}]]},
          {"item":"minecraft:gold_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:amethyst_shard","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      }
    ]
  },
  "chests/guard_tower": {
    pools: [
      {
        rolls: {"min":2,"max":5},
        choices: [
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:village_guardian","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:iron_ingot","weight":10,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:bread","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:apple","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_sword","weight":5},
          {"item":"minecraft:iron_chestplate","weight":5},
          {"item":"minecraft:iron_helmet","weight":5},
          {"item":"minecraft:iron_leggings","weight":5},
          {"item":"minecraft:iron_boots","weight":5},
          {"item":"minecraft:log","weight":5,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["set_count",{"count":{"min":3,"max":7}}],["set_data",{"data":0}]]
          },
          {"item":"minecraft:saddle","weight":3},
          {"item":"minecraft:horsearmoriron","weight":4},
          {"item":"minecraft:horsearmorgold","weight":3},
          {"item":"minecraft:horsearmordiamond","weight":1},
          {"item":"dec:farmer_hat","weight":2},
          {"item":"dec:stones_bag","weight":1},
          {"item":"dec:corn_seeds","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "chests/haunted_house": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: {"min":3,"max":8},
        choices: [
          {"item":"dec:red_gem_debris","apply":[["minecraft:set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:blue_gem_debris","apply":[["minecraft:set_count",{"count":{"min":3,"max":6}}]]},
          {"item":"dec:lapis_nugget","apply":[["minecraft:set_count",{"count":{"min":5,"max":21}}]]},
          {"item":"dec:emerald_nugget","apply":[["minecraft:set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:coal_nugget","apply":[["minecraft:set_count",{"count":{"min":6,"max":16}}]]},
          {"item":"dec:diamond_nugget","apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:iron_nugget","apply":[["minecraft:set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:gold_nugget","apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:yellow_flower","weight":2},
          {"item":"minecraft:red_flower","apply":[["minecraft:set_data",{"data":0}]]},
          {"item":"minecraft:potato","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":7}}]]},
          {"item":"minecraft:bread","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:apple","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:book"},
          {"item":"minecraft:feather"},
          {"item":"minecraft:emerald","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":0}]]
          },
          {"item":"dec:stones_bag","weight":1}
        ]
      }
    ]
  },
  "chests/hunter_house": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: {"min":3,"max":8},
        choices: [
          {"item":"dec:blue_gem_debris","apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:coal_nugget","apply":[["minecraft:set_count",{"count":{"min":6,"max":16}}]]},
          {"item":"dec:diamond_nugget","apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:iron_nugget","apply":[["minecraft:set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:yellow_flower","weight":2},
          {"item":"minecraft:red_flower","apply":[["minecraft:set_data",{"data":0}]]},
          {"item":"minecraft:potato","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":7}}]]},
          {"item":"minecraft:bread","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:apple","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:book"},
          {"item":"minecraft:feather"},
          {"item":"minecraft:emerald","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":0}]]
          },
          {"item":"dec:stones_bag","weight":1}
        ]
      },
      {
        rolls: {"min":0,"max":2},
        choices: [
          {"item":"dec:stones_bag","weight":1},
          {"item":"dec:flintlock_bullet","weight":1,"apply":[["minecraft:set_count",{"count":{"min":16,"max":28}}]]},
          {"item":"dec:flintlock","weight":1},
          {"item":"dec:short_flintlock","weight":1},
          {"item":"dec:hunter_bullet_bag","weight":2},
          {"item":"dec:archer_hat","weight":2},
          {"item":"dec:bullet_bag","weight":1}
        ]
      }
    ]
  },
  "chests/igloo_chest": {
    pools: [
      {
        rolls: {"min":2,"max":8},
        choices: [
          {"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"minecraft:apple","weight":15,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:emerald_apple","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:lapis_apple","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:iron_apple","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:coal","weight":15,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:gold_nugget","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:stone_axe","weight":2},
          {"item":"minecraft:rotten_flesh","weight":10},
          {"item":"minecraft:emerald","weight":1},
          {"item":"minecraft:wheat","weight":10,"apply":[["minecraft:set_count",{"count":{"min":2,"max":3}}]]}
        ]
      },
      {"rolls":1,"choices":[{"item":"minecraft:golden_apple","weight":1}]}
    ]
  },
  "chests/illusioner_house": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: {"min":2,"max":6},
        choices: [
          {"item":"dec:red_gem_debris","apply":[["minecraft:set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:blue_gem_debris","apply":[["minecraft:set_count",{"count":{"min":3,"max":6}}]]},
          {"item":"dec:dark_pearl","apply":[["minecraft:set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"dec:magic_powder","apply":[["minecraft:set_count",{"count":{"min":3,"max":15}}]]},
          {"item":"dec:lapis_nugget","apply":[["minecraft:set_count",{"count":{"min":5,"max":21}}]]},
          {"item":"dec:emerald_nugget","apply":[["minecraft:set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:coal_nugget","apply":[["minecraft:set_count",{"count":{"min":6,"max":16}}]]},
          {"item":"dec:diamond_nugget","apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:iron_nugget","apply":[["minecraft:set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:gold_nugget","apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:potato","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":7}}]]},
          {"item":"minecraft:bread","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:apple","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:book"},
          {"item":"minecraft:emerald","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]}
        ]
      }
    ]
  },
  "chests/jungle_temple": {
    pools: [
      {
        rolls: {"min":3,"max":6},
        choices: [
          {"item":"dec:bamboo_yataghan","weight":1},
          {"item":"dec:bamboo_katana","weight":2},
          {"item":"dec:hard_bamboo_katana","weight":1},
          {"item":"dec:red_gem_debris","weight":10,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":15,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:unknow_book","weight":10,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:diamond","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"minecraft:iron_ingot","weight":50,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:vine","weight":10,"apply":[["set_count",{"count":{"min":3,"max":10}}]]},
          {"item":"dec:poison_gland","weight":30,"apply":[["set_count",{"count":{"min":3,"max":5}}]]},
          {"item":"minecraft:gold_ingot","weight":75,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:emerald","weight":10,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:bone","weight":100,"apply":[["set_count",{"count":{"min":4,"max":6}}]]},
          {"item":"minecraft:rotten_flesh","weight":80,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:bamboo","weight":75,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:saddle","weight":15},
          {"item":"minecraft:horsearmoriron","weight":5},
          {"item":"minecraft:horsearmorgold","weight":5},
          {"item":"minecraft:horsearmordiamond","weight":5},
          {"item":"dec:fritillary_seeds","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:book","weight":6,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"empty":true,"weight":2},
          {"item":"minecraft:wild_armor_trim_smithing_template","weight":1,"apply":[["set_count",{"count":2}]]}
        ]
      }
    ]
  },
  "chests/magic_forest/barrel": {
    pools: [
      {
        rolls: {"min":1,"max":3},
        choices: [
          {"item":"minecraft:leaves","weight":6,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:log","weight":6,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:stick","weight":6,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:apple","weight":6,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:emerald","weight":3,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:emerald_nugget","weight":4,"apply":[["set_count",{"count":{"min":1,"max":14}}]]},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:wood_boots","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:wood_chestplate","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:wood_helmet","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:wood_leggings","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]}
        ]
      }
    ]
  },
  "chests/monster_room": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:iron_apple_enchanted","weight":2,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:red_gem_debris","weight":7,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":10,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"dec:unknow_book","weight":5,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:iron_ingot","weight":10,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"minecraft:redstone","weight":10,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:redstone","weight":10,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:amethyst_shard","weight":3,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:bread","weight":10},
          {"item":"minecraft:golden_apple","weight":10},
          {"item":"minecraft:wheat","weight":10,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:gunpowder","weight":10,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:string","weight":10,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:name_tag","weight":10},
          {"item":"minecraft:bucket","weight":5},
          {"item":"minecraft:horsearmoriron","weight":5},
          {"item":"minecraft:horsearmorgold","weight":2},
          {"item":"minecraft:book","weight":1,"apply":[["enchant_randomly",{}]]}
        ]
      }
    ]
  },
  "chests/muddy_altar": {
    pools: [
      {
        rolls: {"min":1,"max":2},
        choices: [
          {"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      },
      {
        rolls: 2,
        choices: [
          {"item":"dec:iron_apple","weight":1},
          {"item":"minecraft:mangrove_log","weight":2,"apply":[["set_count",{"count":{"min":5,"max":10}}]]},
          {"item":"minecraft:mangrove_propagule","weight":2,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"dec:copper_dagger","weight":1},
          {"item":"minecraft:copper_sword","weight":1},
          {"item":"minecraft:copper_helmet","weight":1},
          {"item":"minecraft:copper_chestplate","weight":1},
          {"item":"minecraft:copper_leggings","weight":1},
          {"item":"minecraft:copper_boots","weight":1},
          {"item":"dec:copper_dart","weight":1,"apply":[["set_count",{"count":{"min":7,"max":16}}]]},
          {"item":"dec:empty_totem","weight":1},
          {"item":"dec:gold_ring","weight":1},
          {"item":"dec:herb_bag","weight":1},
          {"item":"minecraft:torch","weight":1,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:mud","weight":2,"apply":[["set_count",{"count":{"min":5,"max":9}}]]},
          {"item":"minecraft:packed_mud","weight":2,"apply":[["set_count",{"count":{"min":5,"max":9}}]]}
        ]
      }
    ]
  },
  "chests/nether_bridge": {
    pools: [
      {
        rolls: {"min":2,"max":6},
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:unknow_book","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:diamond","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:health_stone","weight":3},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"dec:health_nugget","weight":4},
          {"item":"dec:lava_nugget","weight":1},
          {"item":"minecraft:iron_ingot","weight":5,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:gold_ingot","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:golden_sword","weight":5},
          {"item":"minecraft:golden_chestplate","weight":5},
          {"item":"minecraft:flint_and_steel","weight":5},
          {"item":"minecraft:nether_wart","weight":5,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:saddle","weight":10},
          {"item":"minecraft:horsearmorgold","weight":8},
          {"item":"minecraft:horsearmoriron","weight":5},
          {"item":"minecraft:horsearmordiamond","weight":3},
          {"item":"minecraft:obsidian","weight":2,"apply":[["set_count",{"count":{"min":2,"max":4}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [{"empty":true,"weight":14},{"item":"minecraft:rib_armor_trim_smithing_template","weight":1}]
      }
    ]
  },
  "chests/pillager_outpost": {
    pools: [
      {
        rolls: {"min":0,"max":1},
        choices: [
          {"item":"minecraft:crossbow","weight":3},
          {
            item: "minecraft:crossbow",
            weight: 1,
            apply: [["enchant_with_levels",{"treasure":true,"levels":{"min":5,"max":30}}]]
          }
        ]
      },
      {
        rolls: {"min":2,"max":3},
        choices: [
          {"item":"minecraft:wheat","weight":7,"apply":[["set_count",{"count":{"min":3,"max":5}}]]},
          {"item":"minecraft:potato","weight":5,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"minecraft:carrot","weight":5,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}
        ]
      },
      {
        rolls: {"min":1,"max":3},
        choices: [{"item":"minecraft:log2","weight":1,"apply":[["set_data",{"data":1}],["set_count",{"count":{"min":2,"max":3}}]]}]
      },
      {
        rolls: {"min":2,"max":3},
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:experience_bottle","weight":7},
          {"item":"minecraft:string","weight":4,"apply":[["set_count",{"count":{"min":1,"max":6}}]]},
          {"item":"minecraft:arrow","weight":4,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:tripwire_hook","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_ingot","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"minecraft:book","apply":[["minecraft:enchant_randomly",{}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"empty":true,"weight":3},
          {"item":"minecraft:sentry_armor_trim_smithing_template","weight":1,"apply":[["set_count",{"count":2}]]}
        ]
      }
    ]
  },
  "chests/pirate_fleet_dark_oak/ship_normal": {
    pools: [
      {
        rolls: 5,
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:diamond_nugget","weight":1,"apply":[["set_count",{"count":{"min":11,"max":27}}]]},
          {"item":"minecraft:compass","weight":1},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"minecraft:map","weight":1},
          {"item":"minecraft:clock","weight":1},
          {"item":"dec:flintlock","weight":1},
          {"item":"dec:scimitar","weight":1},
          {"item":"dec:short_flintlock","weight":1},
          {"item":"minecraft:gunpowder","weight":2,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:flintlock_bullet","weight":3,"apply":[["set_count",{"count":{"min":7,"max":24}}]]},
          {"item":"dec:coral_ingot","weight":3,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:iron_ingot","weight":5,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:diamond","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:gold_ingot","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:cod","weight":10,"apply":[["set_count",{"count":{"min":4,"max":8}}]]},
          {"item":"minecraft:carrot","weight":4,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:salmon","weight":10,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:apple","weight":4,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      }
    ]
  },
  "chests/pirate_fleet_oak/ship_normal": {
    pools: [
      {"rolls":1,"choices":[{"item":"minecraft:map","apply":[["exploration_map",{"destination":"buriedtreasure"}]]}]},
      {
        rolls: 5,
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:diamond_nugget","weight":1,"apply":[["set_count",{"count":{"min":11,"max":27}}]]},
          {"item":"minecraft:compass","weight":1},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"minecraft:map","weight":1},
          {"item":"minecraft:clock","weight":1},
          {"item":"dec:flintlock","weight":1},
          {"item":"dec:scimitar","weight":1},
          {"item":"dec:short_flintlock","weight":1},
          {"item":"minecraft:gunpowder","weight":2,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:flintlock_bullet","weight":3,"apply":[["set_count",{"count":{"min":7,"max":24}}]]},
          {"item":"dec:coral_ingot","weight":15,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:iron_ingot","weight":2,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:diamond","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:gold_ingot","weight":2,"apply":[["set_count",{"count":{"min":1,"max":5}}]]}
        ]
      }
    ]
  },
  "chests/pirate_fleet_spruce/ship_normal": {
    pools: [
      {
        rolls: 5,
        choices: [
          {"item":"minecraft:map","apply":[["exploration_map",{"destination":"buriedtreasure"}]]},
          {"item":"dec:blue_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:diamond_nugget","weight":1,"apply":[["set_count",{"count":{"min":8,"max":19}}]]},
          {"item":"minecraft:compass","weight":1},
          {"item":"dec:emerald_apple","weight":1},
          {"item":"minecraft:map","weight":1},
          {"item":"minecraft:clock","weight":1},
          {"item":"dec:flintlock","weight":1},
          {"item":"dec:village_guardian","weight":1},
          {"item":"dec:short_flintlock","weight":1},
          {"item":"minecraft:gunpowder","weight":2,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:flintlock_bullet","weight":3,"apply":[["set_count",{"count":{"min":7,"max":24}}]]},
          {"item":"dec:coral_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_ingot","weight":2,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:diamond","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:gold_ingot","weight":2,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:emerald","weight":5,"apply":[["set_count",{"count":{"min":2,"max":5}}]]}
        ]
      }
    ]
  },
  "chests/plain_tower": {
    pools: [
      {
        rolls: {"min":2,"max":3},
        choices: [
          {"item":"dec:mysterious_key_debris","weight":7,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:wheat","weight":7,"apply":[["set_count",{"count":{"min":3,"max":5}}]]},
          {"item":"minecraft:potato","weight":5,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"minecraft:carrot","weight":5,"apply":[["set_count",{"count":{"min":3,"max":5}}]]}
        ]
      },
      {
        rolls: {"min":1,"max":3},
        choices: [{"item":"minecraft:log2","weight":1,"apply":[["set_data",{"data":1}],["set_count",{"count":{"min":2,"max":3}}]]}]
      },
      {
        rolls: {"min":2,"max":3},
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:experience_bottle","weight":7},
          {"item":"minecraft:string","weight":4,"apply":[["set_count",{"count":{"min":1,"max":6}}]]},
          {"item":"minecraft:arrow","weight":4,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:tripwire_hook","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_ingot","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"minecraft:book","apply":[["minecraft:enchant_randomly",{}]]}
        ]
      }
    ]
  },
  "chests/ruined_house": {
    pools: [
      {
        rolls: {"min":1,"max":2},
        choices: [
          {"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      },
      {
        rolls: 2,
        choices: [
          {"item":"dec:iron_apple","weight":1},
          {"item":"minecraft:mangrove_log","weight":2,"apply":[["set_count",{"count":{"min":5,"max":10}}]]},
          {"item":"minecraft:mangrove_propagule","weight":2,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"dec:empty_totem","weight":1},
          {"item":"dec:herb_bag","weight":1},
          {"item":"minecraft:torch","weight":1,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:mud","weight":2,"apply":[["set_count",{"count":{"min":5,"max":9}}]]},
          {"item":"minecraft:packed_mud","weight":2,"apply":[["set_count",{"count":{"min":5,"max":9}}]]}
        ]
      }
    ]
  },
  "chests/ruined_muddy_4": {
    pools: [
      {
        rolls: {"min":1,"max":2},
        choices: [
          {"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]}
        ]
      },
      {
        rolls: 2,
        choices: [
          {"item":"dec:iron_apple","weight":1},
          {"item":"minecraft:oak_log","weight":2,"apply":[["set_count",{"count":{"min":5,"max":10}}]]},
          {"item":"dec:empty_totem","weight":1},
          {"item":"minecraft:torch","weight":1,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:mud","weight":2,"apply":[["set_count",{"count":{"min":5,"max":9}}]]},
          {"item":"minecraft:packed_mud","weight":2,"apply":[["set_count",{"count":{"min":5,"max":9}}]]}
        ]
      }
    ]
  },
  "chests/ruined_portal": {
    pools: [
      {
        rolls: {"min":4,"max":9},
        choices: [
          {"item":"dec:blue_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"dec:lapis_apple","weight":8},
          {"item":"dec:emerald_apple","weight":10},
          {"item":"dec:iron_apple","weight":25},
          {"item":"minecraft:obsidian","weight":40,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:flint","weight":40,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:iron_nugget","weight":40,"apply":[["set_count",{"count":{"min":9,"max":18}}]]},
          {"item":"minecraft:flint_and_steel","weight":40},
          {"item":"minecraft:fireball","weight":40},
          {"item":"minecraft:golden_apple","weight":15},
          {"item":"minecraft:gold_nugget","weight":15,"apply":[["set_count",{"count":{"min":4,"max":24}}]]},
          {"item":"minecraft:golden_sword","weight":15,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:golden_axe","weight":15,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:golden_hoe","weight":15,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:golden_shovel","weight":15,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:golden_pickaxe","weight":15,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:golden_boots","weight":15,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:golden_chestplate","weight":15,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:golden_helmet","weight":15,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:golden_leggings","weight":15,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:speckled_melon","weight":5},
          {"item":"minecraft:horsearmorgold","weight":5},
          {"item":"minecraft:light_weighted_pressure_plate","weight":5},
          {"item":"minecraft:golden_carrot","weight":5,"apply":[["set_count",{"count":{"min":4,"max":12}}]]},
          {"item":"minecraft:clock","weight":5},
          {"item":"minecraft:gold_ingot","weight":5,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"minecraft:bell","weight":1},
          {"item":"minecraft:appleEnchanted","weight":1,"apply":[["set_data",{"data":1}]]},
          {"item":"minecraft:gold_block","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "chests/ruined_stable": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: {"min":2,"max":4},
        choices: [
          {"item":"dec:red_gem_debris","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:hay_block","weight":17,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:wheat","weight":34,"apply":[["minecraft:set_count",{"count":{"min":5,"max":13}}]]},
          {"item":"minecraft:yellow_flower","weight":5},
          {"item":"minecraft:red_flower","weight":5,"apply":[["minecraft:set_data",{"data":0}]]},
          {"item":"minecraft:potato","weight":5,"apply":[["minecraft:set_count",{"count":{"min":1,"max":7}}]]},
          {"item":"minecraft:apple","weight":4,"apply":[["minecraft:set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"dec:soybean","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":6}}]]},
          {"item":"dec:leek","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":9}}]]}
        ]
      },
      {
        rolls: {"min":1,"max":2},
        choices: [
          {"item":"minecraft:saddle","weight":25},
          {"item":"minecraft:diamond_horse_armor","weight":1},
          {"item":"minecraft:golden_horse_armor","weight":3},
          {"item":"minecraft:iron_horse_armor","weight":10},
          {"item":"minecraft:leather_horse_armor","weight":20}
        ]
      }
    ]
  },
  "chests/shipwreck": {
    pools: [
      {"rolls":1,"choices":[{"item":"minecraft:map","apply":[["exploration_map",{"destination":"buriedtreasure"}]]}]},
      {
        rolls: 3,
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:compass","weight":1},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"minecraft:map","weight":1},
          {"item":"minecraft:clock","weight":1},
          {"item":"minecraft:paper","weight":20,"apply":[["set_count",{"count":{"min":1,"max":10}}]]},
          {"item":"minecraft:feather","weight":10,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"dec:coral_ingot","weight":25,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:book","weight":5,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"dec:stones_bag","weight":1}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"empty":true,"weight":5},
          {"item":"minecraft:coast_armor_trim_smithing_template","weight":1,"apply":[["set_count",{"count":2}]]}
        ]
      }
    ]
  },
  "chests/shipwrecksupply": {
    pools: [
      {
        rolls: {"min":3,"max":10},
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:paper","weight":8,"apply":[["set_count",{"count":{"min":1,"max":12}}]]},
          {"item":"minecraft:potato","weight":7,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"dec:coral_ingot","weight":7,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:poisonous_potato","weight":7,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:carrot","weight":7,"apply":[["set_count",{"count":{"min":4,"max":8}}]]},
          {"item":"minecraft:wheat","weight":7,"apply":[["set_count",{"count":{"min":8,"max":21}}]]},
          {"item":"minecraft:coal","weight":6,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"minecraft:rotten_flesh","weight":5,"apply":[["set_count",{"count":{"min":5,"max":24}}]]},
          {"item":"minecraft:bamboo","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:pumpkin","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:gunpowder","weight":3,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:tnt","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:leather_helmet","weight":3,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:leather_chestplate","weight":3,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:leather_leggings","weight":3,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:leather_boots","weight":3,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:suspicious_stew","weight":10,"apply":[["random_aux_value",{"values":{"min":0,"max":6}}]]},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"dec:stones_bag","weight":1}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"empty":true,"weight":5},
          {"item":"minecraft:coast_armor_trim_smithing_template","weight":1,"apply":[["set_count",{"count":2}]]}
        ]
      }
    ]
  },
  "chests/shipwrecktreasure": {
    pools: [
      {
        rolls: {"min":3,"max":6},
        choices: [
          {"item":"dec:unknow_book","weight":10},
          {"item":"minecraft:iron_ingot","weight":90,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:gold_ingot","weight":10,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:emerald","weight":40,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"dec:coral_ingot","weight":60,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:diamond","weight":5},
          {"item":"minecraft:experience_bottle","weight":5}
        ]
      },
      {
        rolls: {"min":2,"max":5},
        choices: [
          {"item":"minecraft:iron_nugget","weight":50,"apply":[["set_count",{"count":{"min":1,"max":10}}]]},
          {"item":"minecraft:gold_nugget","weight":10,"apply":[["set_count",{"count":{"min":1,"max":10}}]]},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"minecraft:dye","weight":20,"apply":[["set_count",{"count":{"min":1,"max":10}}],["set_data",{"data":4}]]},
          {"item":"dec:red_gem_debris","weight":7,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":10,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:stones_bag","weight":1}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"empty":true,"weight":5},
          {"item":"minecraft:coast_armor_trim_smithing_template","weight":1,"apply":[["set_count",{"count":2}]]}
        ]
      }
    ]
  },
  "chests/simple_dungeon": {
    pools: [
      {
        rolls: {"min":1,"max":3},
        choices: [
          {"item":"dec:unknow_book","weight":10,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:saddle","weight":20},
          {"item":"minecraft:golden_apple","weight":15},
          {"item":"minecraft:appleEnchanted","weight":2,"apply":[["set_data",{"data":1}]]},
          {"item":"minecraft:record_13","weight":15},
          {"item":"minecraft:record_cat","weight":15},
          {"item":"minecraft:name_tag","weight":20},
          {"item":"minecraft:horsearmorgold","weight":10},
          {"item":"minecraft:horsearmoriron","weight":15},
          {"item":"minecraft:horsearmordiamond","weight":5},
          {"item":"minecraft:book","weight":10,"apply":[["enchant_randomly",{}]]}
        ]
      },
      {
        rolls: {"min":1,"max":4},
        choices: [
          {"item":"dec:red_gem_debris","weight":7,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":10,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:iron_ingot","weight":10,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:gold_ingot","weight":5,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:bread","weight":20},
          {"item":"minecraft:wheat","weight":20,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:bucket","weight":10},
          {"item":"minecraft:redstone","weight":15,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:coal","weight":15,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:melon_seeds","weight":10,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:pumpkin_seeds","weight":10,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:beetroot_seeds","weight":10,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:wheat_seeds","weight":10,"apply":[["set_count",{"count":{"min":2,"max":4}}]]}
        ]
      },
      {
        rolls: 3,
        choices: [
          {"item":"minecraft:bone","weight":10,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:gunpowder","weight":10,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:rotten_flesh","weight":10,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"dec:zombie_brain","weight":10,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"minecraft:string","weight":10,"apply":[["set_count",{"count":{"min":1,"max":8}}]]}
        ]
      }
    ]
  },
  "chests/snow_altar": {
    pools: [
      {
        rolls: {"min":2,"max":7},
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"dec:magic_ice_cream","weight":1},
          {"item":"dec:everlasting_winter_heart","weight":1},
          {"item":"dec:frozen_staff","weight":1},
          {"item":"dec:snowball_magic_book","weight":1},
          {"item":"dec:ice_sword","weight":1},
          {"item":"minecraft:snow","weight":8,"apply":[["set_count",{"count":{"min":4,"max":13}}]]},
          {"item":"minecraft:ice","weight":5,"apply":[["set_count",{"count":{"min":3,"max":9}}]]},
          {"item":"minecraft:packed_ice","weight":4,"apply":[["set_count",{"count":{"min":3,"max":9}}]]},
          {"item":"minecraft:blue_ice","weight":2,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"dec:chiseled_ice_brick","weight":3,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"dec:ice_heart","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:ice_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:ice_rod","weight":1,"apply":[["set_count",{"count":{"min":2,"max":6}}]]}
        ]
      }
    ]
  },
  "chests/snowflake_kiosk": {
    pools: [
      {
        rolls: {"min":2,"max":5},
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"dec:frozen_staff","weight":1},
          {"item":"dec:snowball_magic_book","weight":1},
          {"item":"minecraft:snow","weight":8,"apply":[["set_count",{"count":{"min":4,"max":13}}]]},
          {"item":"minecraft:ice","weight":5,"apply":[["set_count",{"count":{"min":3,"max":9}}]]},
          {"item":"minecraft:packed_ice","weight":4,"apply":[["set_count",{"count":{"min":3,"max":9}}]]},
          {"item":"minecraft:blue_ice","weight":2,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"dec:chiseled_ice_brick","weight":3,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"dec:ice_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:ice_rod","weight":1,"apply":[["set_count",{"count":{"min":2,"max":6}}]]}
        ]
      }
    ]
  },
  "chests/snowflake_tower": {
    pools: [
      {
        rolls: {"min":2,"max":5},
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"dec:frozen_staff","weight":1},
          {"item":"dec:snowball_magic_book","weight":1},
          {"item":"minecraft:snow","weight":8,"apply":[["set_count",{"count":{"min":4,"max":13}}]]},
          {"item":"minecraft:ice","weight":5,"apply":[["set_count",{"count":{"min":3,"max":9}}]]},
          {"item":"minecraft:packed_ice","weight":4,"apply":[["set_count",{"count":{"min":3,"max":9}}]]},
          {"item":"minecraft:blue_ice","weight":2,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"dec:chiseled_ice_brick","weight":3,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"dec:ice_ingot","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:ice_rod","weight":1,"apply":[["set_count",{"count":{"min":2,"max":6}}]]}
        ]
      }
    ]
  },
  "chests/soul_room/room_boss": {
    pools: [
      {
        rolls: {"min":1,"max":3},
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:unknow_book","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_ingot","weight":5,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"dec:soul","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:soul_torch","weight":3,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:soul_sand","weight":3,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:soul_soil","weight":3,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:soul_lantern","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:soul_staff","weight":1,"apply":[["set_damage",{"damage":{"min":0,"max":0.5}}]]},
          {"item":"minecraft:experience_bottle","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:diamond_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":12}}]]},
          {"item":"dec:magic_powder","weight":1,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"dec:bizarre_chilli_seeds","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      }
    ]
  },
  "chests/soul_room/room_har": {
    pools: [
      {"rolls":{"min":1,"max":4},"choices":[{"item":"dec:soul_key","weight":1},{"item":"dec:iron_key","weight":1}]},
      {
        rolls: {"min":1,"max":4},
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:unknow_book","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_ingot","weight":5,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"dec:soul","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:soul_torch","weight":3,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:soul_sand","weight":3,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:soul_soil","weight":3,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:soul_lantern","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:soul_staff","weight":1,"apply":[["set_damage",{"damage":{"min":0,"max":0.5}}]]},
          {"item":"minecraft:experience_bottle","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:diamond_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":12}}]]},
          {"item":"dec:magic_powder","weight":1,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"dec:bizarre_chilli_seeds","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      }
    ]
  },
  "chests/soul_room/room_nor": {
    pools: [
      {"rolls":{"min":1,"max":4},"choices":[{"item":"dec:soul_key","weight":1},{"item":"dec:iron_key","weight":49}]},
      {
        rolls: {"min":1,"max":4},
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:unknow_book","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_ingot","weight":5,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:gold_ingot","weight":10,"apply":[["set_count",{"count":{"min":2,"max":3}}]]},
          {"item":"dec:waste","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:soul","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:soul_torch","weight":3,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:soul_sand","weight":3,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:soul_soil","weight":3,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:soul_lantern","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:soul_staff","weight":1,"apply":[["set_damage",{"damage":{"min":0,"max":0.5}}]]},
          {"item":"minecraft:experience_bottle","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:diamond_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":12}}]]},
          {"item":"dec:steel_nugget","weight":2,"apply":[["set_count",{"count":{"min":4,"max":15}}]]},
          {"item":"dec:magic_powder","weight":1,"apply":[["set_count",{"count":{"min":2,"max":8}}]]},
          {"item":"dec:iron_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:bizarre_chilli_seeds","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:quartz","weight":3,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:bone","weight":3,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:red_mushroom","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:brown_mushroom","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      }
    ]
  },
  "chests/soul_room/room_small": {
    pools: [
      {
        rolls: {"min":1,"max":4},
        choices: [
          {"item":"dec:red_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:blue_gem_debris","weight":4,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:unknow_book","weight":5},
          {"item":"minecraft:iron_ingot","weight":5,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:gold_ingot","weight":10,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:waste","weight":5,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"dec:soul","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:soul_torch","weight":3,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:soul_sand","weight":3,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:soul_soil","weight":3,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:soul_lantern","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:soul_staff","weight":1,"apply":[["set_damage",{"damage":{"min":0,"max":0.5}}]]},
          {"item":"minecraft:experience_bottle","weight":2,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:diamond_nugget","weight":1,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"dec:steel_nugget","weight":2,"apply":[["set_count",{"count":{"min":4,"max":12}}]]},
          {"item":"dec:magic_powder","weight":1,"apply":[["set_count",{"count":{"min":2,"max":10}}]]},
          {"item":"dec:iron_apple","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:bizarre_chilli_seeds","weight":4,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:quartz","weight":3,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:bone","weight":3,"apply":[["set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:red_mushroom","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:brown_mushroom","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      }
    ]
  },
  "chests/spawn_bonus_chest": {
    pools: [
      {"rolls":1,"choices":[{"item":"dec:guide_book","weight":1}]},
      {"rolls":1,"choices":[{"item":"dec:magic_letter_box","weight":1}]},
      {
        rolls: 4,
        choices: [
          {"item":"dec:magic_scroll_blue","weight":1,"apply":[["set_lore",{"lore":["Ao Ao Ch"]}]]},
          {"item":"dec:magic_scroll_blue","weight":1,"apply":[["set_lore",{"lore":["Ao Ao Om"]}]]},
          {"item":"dec:magic_scroll_blue","weight":1,"apply":[["set_lore",{"lore":["Ao Jf Hd"]}]]},
          {"item":"dec:magic_scroll_blue","weight":1,"apply":[["set_lore",{"lore":["Ao Jf Gx"]}]]},
          {"item":"dec:magic_scroll_blue","weight":1,"apply":[["set_lore",{"lore":["Ao Om Jf"]}]]},
          {"item":"dec:magic_scroll_blue","weight":1,"apply":[["set_lore",{"lore":["Ao Om Ch"]}]]},
          {"item":"dec:magic_scroll_blue","weight":1,"apply":[["set_lore",{"lore":["Ao Om Gx"]}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:stone_axe","weight":2},
          {"item":"minecraft:wooden_axe","weight":6},
          {"item":"dec:red_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":3,"max":7}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [{"item":"minecraft:stone_pickaxe","weight":1},{"item":"minecraft:wooden_pickaxe","weight":3}]
      },
      {
        rolls: 1,
        choices: [{"item":"minecraft:apple","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]}]
      },
      {
        rolls: 1,
        choices: [{"item":"minecraft:bread","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]}]
      },
      {
        rolls: 1,
        choices: [{"item":"minecraft:salmon","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]}]
      },
      {
        rolls: 1,
        choices: [{"item":"minecraft:stick","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":12}}]]}]
      },
      {
        rolls: 1,
        choices: [{"item":"minecraft:planks","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":12}}]]}]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:log2","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {
            item: "minecraft:log2",
            weight: 1,
            apply: [["minecraft:set_data",{"data":1}],["minecraft:set_count",{"count":{"min":1,"max":3}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:log","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {
            item: "minecraft:log",
            weight: 1,
            apply: [["minecraft:set_data",{"data":1}],["minecraft:set_count",{"count":{"min":1,"max":3}}]]
          },
          {
            item: "minecraft:log",
            weight: 1,
            apply: [["minecraft:set_data",{"data":2}],["minecraft:set_count",{"count":{"min":1,"max":3}}]]
          },
          {
            item: "minecraft:log",
            weight: 1,
            apply: [["minecraft:set_data",{"data":3}],["minecraft:set_count",{"count":{"min":1,"max":3}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:potato","weight":3,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:carrot","weight":3,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:sapling","weight":2,"apply":[["minecraft:set_count",{"count":{"min":4,"max":4}}]]},
          {
            item: "minecraft:sapling",
            weight: 2,
            apply: [["minecraft:set_data",{"data":1}],["minecraft:set_count",{"count":{"min":4,"max":4}}]]
          },
          {
            item: "minecraft:sapling",
            weight: 2,
            apply: [["minecraft:set_data",{"data":2}],["minecraft:set_count",{"count":{"min":4,"max":4}}]]
          },
          {
            item: "minecraft:sapling",
            weight: 4,
            apply: [["minecraft:set_data",{"data":3}],["minecraft:set_count",{"count":{"min":4,"max":4}}]]
          },
          {
            item: "minecraft:sapling",
            weight: 2,
            apply: [["minecraft:set_data",{"data":4}],["minecraft:set_count",{"count":{"min":4,"max":4}}]]
          },
          {
            item: "minecraft:sapling",
            weight: 2,
            apply: [["minecraft:set_data",{"data":5}],["minecraft:set_count",{"count":{"min":4,"max":4}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:melon_seeds","weight":3,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:pumpkin_seeds","weight":3,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:beetroot_seeds","weight":3,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:cactus","weight":3,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {
            item: "minecraft:dye",
            weight: 2,
            apply: [["set_data",{"data":3}],["minecraft:set_count",{"count":{"min":1,"max":2}}]]
          }
        ]
      },
      {
        rolls: 1,
        choices: [{"item":"minecraft:brown_mushroom","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]}]
      }
    ]
  },
  "chests/stronghold_corridor": {
    pools: [
      {
        rolls: {"min":2,"max":3},
        choices: [
          {"item":"dec:red_gem_debris","weight":7,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":10,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:ender_pearl","weight":50},
          {"item":"minecraft:emerald","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:diamond","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_ingot","weight":50,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:gold_ingot","weight":25,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:redstone","weight":25,"apply":[["set_count",{"count":{"min":4,"max":9}}]]},
          {"item":"minecraft:bread","weight":75,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:apple","weight":75,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_pickaxe","weight":25},
          {"item":"minecraft:iron_sword","weight":25},
          {"item":"minecraft:iron_chestplate","weight":25},
          {"item":"minecraft:iron_helmet","weight":25},
          {"item":"minecraft:iron_leggings","weight":25},
          {"item":"minecraft:iron_boots","weight":25},
          {"item":"minecraft:golden_apple","weight":5},
          {"item":"minecraft:saddle","weight":5},
          {"item":"minecraft:horsearmoriron","weight":5},
          {"item":"minecraft:horsearmorgold","weight":5},
          {"item":"minecraft:horsearmordiamond","weight":5},
          {"item":"minecraft:book","weight":6,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"dec:stones_bag","weight":1}
        ]
      },
      {"rolls":1,"choices":[{"empty":true,"weight":9},{"item":"minecraft:eye_armor_trim_smithing_template","weight":1}]}
    ]
  },
  "chests/stronghold_crossing": {
    pools: [
      {
        rolls: {"min":1,"max":4},
        choices: [
          {"item":"dec:red_gem_debris","weight":7,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":10,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:iron_ingot","weight":50,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:gold_ingot","weight":25,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:redstone","weight":25,"apply":[["set_count",{"count":{"min":4,"max":9}}]]},
          {"item":"minecraft:coal","weight":50,"apply":[["set_count",{"count":{"min":3,"max":8}}]]},
          {"item":"minecraft:bread","weight":75,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:apple","weight":75,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_pickaxe","weight":5},
          {"item":"minecraft:book","weight":6,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"dec:lapis_apple","weight":1},
          {"item":"minecraft:dye","weight":75,"apply":[["set_count",{"count":{"min":1,"max":3}}],["set_data",{"data":0}]]},
          {"item":"dec:stones_bag","weight":1}
        ]
      }
    ]
  },
  "chests/stronghold_library": {
    pools: [
      {
        rolls: {"min":2,"max":10},
        choices: [
          {"item":"dec:red_gem_debris","weight":7,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":10,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:unknow_book","weight":50,"apply":[["set_count",{"count":{"min":2,"max":3}}]]},
          {"item":"minecraft:book","weight":100,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:paper","weight":100,"apply":[["set_count",{"count":{"min":2,"max":7}}]]},
          {"item":"minecraft:map","weight":5},
          {"item":"minecraft:compass","weight":5},
          {"item":"minecraft:book","weight":60,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"dec:lapis_apple","weight":1}
        ]
      },
      {"rolls":1,"choices":[{"item":"minecraft:eye_armor_trim_smithing_template","weight":1}]}
    ]
  },
  "chests/tower_of_watcher": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: 1,
        choices: [
          {"loot_table":"loot_tables/chests/tower_of_watcher/armor.json","weight":1},
          {"loot_table":"loot_tables/chests/tower_of_watcher/sundries.json","weight":1},
          {"loot_table":"loot_tables/chests/tower_of_watcher/weapon.json","weight":1},
          {"loot_table":"loot_tables/chests/tower_of_watcher/book.json","weight":1},
          {"loot_table":"loot_tables/chests/tower_of_watcher/plant.json","weight":1},
          {"loot_table":"loot_tables/chests/tower_of_watcher/ore.json","weight":1}
        ]
      }
    ]
  },
  "chests/tower_of_watcher/armor": {
    pools: [
      {
        rolls: {"min":0,"max":4},
        choices: [
          {"item":"dec:black_courtesy","weight":1},
          {"item":"dec:blue_gem_hat","weight":1},
          {"loot_table":"loot_tables/template/armor/amethyst.json","weight":1},
          {"loot_table":"loot_tables/template/armor/dirt.json","weight":3},
          {"loot_table":"loot_tables/template/armor/copper.json","weight":3},
          {"loot_table":"loot_tables/template/armor/emerald.json","weight":2},
          {"loot_table":"loot_tables/template/armor/steel.json","weight":2},
          {"loot_table":"loot_tables/template/armor/stone.json","weight":3},
          {"loot_table":"loot_tables/template/armor/iron.json","weight":3},
          {"loot_table":"loot_tables/template/armor/diamond.json","weight":1},
          {"loot_table":"loot_tables/template/armor/golden.json","weight":3},
          {"loot_table":"loot_tables/template/armor/chainmail.json","weight":3},
          {"loot_table":"loot_tables/template/armor/leather.json","weight":3}
        ]
      }
    ]
  },
  "chests/tower_of_watcher/book": {
    pools: [
      {
        rolls: {"min":1,"max":3},
        choices: [
          {"item":"minecraft:book","weight":1,"apply":[["enchant_with_levels",{"levels":30,"treasure":true}]]},
          {"item":"minecraft:book","weight":2,"apply":[["enchant_with_levels",{"levels":20,"treasure":true}]]},
          {"item":"minecraft:book","weight":7,"apply":[["enchant_with_levels",{"levels":10,"treasure":true}]]},
          {"item":"minecraft:book","weight":8,"apply":[["enchant_with_levels",{"levels":5,"treasure":true}]]},
          {"item":"minecraft:book","weight":8,"apply":[["minecraft:set_count",{"count":{"min":1,"max":6}}]]}
        ]
      }
    ]
  },
  "chests/tower_of_watcher/ore": {
    pools: [
      {
        rolls: {"min":0,"max":4},
        choices: [
          {"item":"dec:red_gem_debris","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {
            item: "minecraft:dye",
            weight: 2,
            apply: [["minecraft:set_count",{"count":{"min":3,"max":7}}],["minecraft:set_data",{"data":4}]]
          },
          {"item":"dec:lapis_nugget","weight":2,"apply":[["minecraft:set_count",{"count":{"min":5,"max":21}}]]},
          {"item":"minecraft:redstone","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":7}}]]},
          {"item":"dec:emerald_nugget","weight":2,"apply":[["minecraft:set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"minecraft:emerald","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:coal_nugget","weight":2,"apply":[["minecraft:set_count",{"count":{"min":6,"max":16}}]]},
          {
            item: "minecraft:coal",
            weight: 1,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":5}}],["minecraft:set_data",{"data":0}]]
          },
          {"item":"dec:diamond_nugget","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:diamond","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:iron_nugget","weight":2,"apply":[["minecraft:set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:iron_ingot","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:gold_nugget","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:gold_ingot","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:emerald","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:glass_ingot","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "chests/tower_of_watcher/plant": {
    pools: [
      {
        rolls: {"min":3,"max":7},
        choices: [
          {"item":"minecraft:yellow_flower","weight":5},
          {"item":"minecraft:red_flower","weight":5,"apply":[["minecraft:set_data",{"data":0}]]},
          {"item":"minecraft:potato","weight":5,"apply":[["minecraft:set_count",{"count":{"min":1,"max":7}}]]},
          {"item":"minecraft:bread","weight":4,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:apple","weight":4,"apply":[["minecraft:set_count",{"count":{"min":1,"max":5}}]]},
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":0}]]
          },
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":1}]]
          },
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":2}]]
          },
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":3}]]
          },
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":4}]]
          },
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":5}]]
          },
          {"item":"dec:corn_seeds","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "chests/tower_of_watcher/sundries": {
    pools: [
      {
        rolls: {"min":2,"max":6},
        choices: [
          {"item":"minecraft:feather","weight":1,"apply":[["minecraft:set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:leather","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":6}}]]},
          {"item":"minecraft:wool","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":6}}]]},
          {"item":"minecraft:rabbit_foot","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:rabbit_hide","weight":1,"apply":[["minecraft:set_count",{"count":{"min":3,"max":12}}]]},
          {"item":"minecraft:gunpowder","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:rotten_flesh","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":6}}]]},
          {"item":"minecraft:bone","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":6}}]]},
          {"item":"minecraft:ender_pearl","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:ender_eye","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]}
        ]
      }
    ]
  },
  "chests/tower_of_watcher/weapon": {
    pools: [
      {
        rolls: {"min":1,"max":3},
        choices: [
          {"item":"dec:wood_dart","weight":1,"apply":[["minecraft:set_count",{"count":{"min":6,"max":12}}]]},
          {"item":"dec:stone_dart","weight":1,"apply":[["minecraft:set_count",{"count":{"min":6,"max":12}}]]},
          {"item":"dec:steel_dart","weight":1,"apply":[["minecraft:set_count",{"count":{"min":6,"max":12}}]]},
          {"item":"dec:iron_dart","weight":1,"apply":[["minecraft:set_count",{"count":{"min":6,"max":12}}]]},
          {"item":"dec:gold_dart","weight":1,"apply":[["minecraft:set_count",{"count":{"min":6,"max":12}}]]},
          {"item":"dec:emerald_dart","weight":1,"apply":[["minecraft:set_count",{"count":{"min":6,"max":12}}]]},
          {"item":"dec:copper_dart","weight":1,"apply":[["minecraft:set_count",{"count":{"min":6,"max":12}}]]},
          {"item":"dec:amethyst_dart","weight":1,"apply":[["minecraft:set_count",{"count":{"min":6,"max":12}}]]},
          {"item":"minecraft:gold_sword","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.9}}]]},
          {"item":"dec:steel_battleaxe","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.75}}]]},
          {"item":"minecraft:flint_and_steel","weight":1,"apply":[["set_damage",{"damage":{"min":0,"max":0.75}}]]},
          {"item":"dec:steel_dagger","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.75}}]]},
          {"item":"dec:steel_sickle","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.75}}]]},
          {"item":"dec:steel_sword","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.75}}]]},
          {"item":"dec:iron_sickle","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.75}}]]},
          {"item":"dec:iron_dagger","weight":3,"apply":[["set_damage",{"damage":{"min":0,"max":0.75}}]]},
          {"item":"minecraft:iron_sword","weight":3,"apply":[["set_damage",{"damage":{"min":0,"max":0.75}}]]},
          {"item":"dec:village_guardian","weight":1,"apply":[["set_damage",{"damage":{"min":0,"max":0.75}}]]},
          {
            item: "minecraft:bow",
            weight: 2,
            apply: [["set_damage",{"damage":{"min":0,"max":0.75}}],["enchant_with_levels",{"levels":5,"treasure":true}]]
          },
          {
            item: "minecraft:fishing_rod",
            weight: 2,
            apply: [["set_damage",{"damage":{"min":0,"max":0.75}}],["enchant_with_levels",{"levels":5,"treasure":true}]]
          },
          {"item":"minecraft:bow","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.75}}]]},
          {"item":"minecraft:fishing_rod","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.75}}]]}
        ]
      }
    ]
  },
  "chests/underwater_ruin_big": {
    pools: [
      {
        rolls: {"min":2,"max":4},
        choices: [
          {"item":"dec:red_gem_debris","weight":3,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":5,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:coal","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:gold_nugget","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:coral_ingot","weight":15,"apply":[["minecraft:set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:emerald","weight":1},
          {"item":"minecraft:wheat","weight":10,"apply":[["minecraft:set_count",{"count":{"min":2,"max":3}}]]}
        ]
      },
      {
        rolls: {"min":1,"max":2},
        choices: [
          {"item":"dec:unknow_book","weight":2},
          {"item":"minecraft:golden_apple","weight":1},
          {"item":"minecraft:book","weight":5,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:leather_chestplate","weight":1},
          {"item":"minecraft:golden_helmet","weight":1},
          {"item":"minecraft:fishing_rod","weight":5,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:map","weight":10,"apply":[["exploration_map",{"destination":"buriedtreasure"}]]},
          {"item":"dec:lapis_apple","weight":1}
        ]
      }
    ]
  },
  "chests/underwater_ruin_small": {
    pools: [
      {
        rolls: {"min":2,"max":8},
        choices: [
          {"item":"dec:red_gem_debris","weight":3,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":5,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:coal","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"dec:coral_ingot","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:stone_axe","weight":2},
          {"item":"minecraft:rotten_flesh","weight":5},
          {"item":"minecraft:emerald","weight":1},
          {"item":"minecraft:wheat","weight":10,"apply":[["minecraft:set_count",{"count":{"min":2,"max":3}}]]}
        ]
      },
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:leather_chestplate","weight":1},
          {"item":"minecraft:golden_helmet","weight":1},
          {"item":"minecraft:fishing_rod","weight":5,"apply":[["enchant_randomly",{}]]},
          {"item":"minecraft:map","weight":5,"apply":[["exploration_map",{"destination":"buriedtreasure"}]]},
          {"item":"dec:lapis_apple","weight":1}
        ]
      }
    ]
  },
  "chests/village/village_armorer": {
    pools: [
      {
        rolls: {"min":3,"max":5},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:iron_ingot","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:village_guardian","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:bread","weight":4,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:iron_helmet","weight":2},
          {"item":"minecraft:emerald","weight":2}
        ]
      }
    ]
  },
  "chests/village/village_butcher": {
    pools: [
      {
        rolls: {"min":3,"max":5},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:emerald","weight":3},
          {"item":"minecraft:porkchop","weight":6,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:wheat","weight":6,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:beef","weight":6,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:bat_wing","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:muttonRaw","weight":6,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:coal","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      }
    ]
  },
  "chests/village/village_cartographer": {
    pools: [
      {
        rolls: {"min":2,"max":5},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:map","weight":10,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:paper","weight":15,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:compass","weight":5},
          {"item":"minecraft:bread","weight":15,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["set_count",{"count":{"min":1,"max":2}}],["set_data",{"data":0}]]
          }
        ]
      }
    ]
  },
  "chests/village/village_desert_house": {
    pools: [
      {
        rolls: {"min":5,"max":8},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:clay_ball","weight":4},
          {"item":"minecraft:dye","weight":4,"apply":[["set_data",{"data":2}]]},
          {"item":"minecraft:cactus","weight":10,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:wheat","weight":10,"apply":[["set_count",{"count":{"min":1,"max":7}}]]},
          {"item":"minecraft:bread","weight":10,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:book"},
          {"item":"minecraft:deadbush","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:fritillary_seeds","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:emerald","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      }
    ]
  },
  "chests/village/village_fletcher": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: {"min":3,"max":5},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:emerald","weight":3},
          {"item":"minecraft:arrow","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:feather","weight":6,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:egg","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:flint","weight":6,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:stick","weight":6,"apply":[["set_count",{"count":{"min":1,"max":3}}]]}
        ]
      }
    ]
  },
  "chests/village/village_mason": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: {"min":3,"max":5},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:clay_ball","weight":4,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:flower_pot","weight":4},
          {"item":"minecraft:stone","weight":2},
          {"item":"minecraft:amethyst_shard","weight":1},
          {"item":"minecraft:stonebrick","weight":2},
          {"item":"minecraft:bread","weight":4,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:dye","apply":[["minecraft:set_data",{"data":11}]]},
          {"item":"minecraft:smooth_stone","weight":3},
          {"item":"minecraft:emerald","weight":3}
        ]
      }
    ]
  },
  "chests/village/village_plains_house": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: {"min":5,"max":8},
        choices: [
          {"item":"dec:farmer_hat","weight":1},
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:gold_nugget","weight":3,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:yellow_flower","weight":2},
          {"item":"minecraft:red_flower","weight":2,"apply":[["minecraft:set_data",{"data":0}]]},
          {"item":"minecraft:potato","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":7}}]]},
          {"item":"minecraft:bread","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:apple","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:book","weight":3},
          {"item":"dec:iron_apple","weight":2},
          {"item":"minecraft:feather","weight":4},
          {"item":"minecraft:emerald","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":0}]]
          },
          {"item":"dec:corn_seeds","weight":1,"apply":[["minecraft:set_count",{"count":{"min":4,"max":7}}]]}
        ]
      }
    ]
  },
  "chests/village/village_savanna_house": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: {"min":5,"max":8},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:gold_nugget","weight":3,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:tallgrass","weight":5,"apply":[["minecraft:set_data",{"data":1}]]},
          {"item":"minecraft:double_plant","weight":5,"apply":[["minecraft:set_data",{"data":2}]]},
          {"item":"minecraft:bread","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:wheat_seeds","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:emerald","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {
            item: "minecraft:sapling",
            weight: 10,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":4}]]
          },
          {"item":"minecraft:saddle","weight":2},
          {"item":"minecraft:torch","weight":5,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:bucket","weight":3}
        ]
      }
    ]
  },
  "chests/village/village_shepherd": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: {"min":3,"max":5},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {
            item: "minecraft:wool",
            weight: 6,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":8}}],["set_data",{"data":0}]]
          },
          {
            item: "minecraft:wool",
            weight: 3,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":3}}],["set_data",{"data":15}]]
          },
          {
            item: "minecraft:wool",
            weight: 2,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":3}}],["set_data",{"data":7}]]
          },
          {
            item: "minecraft:wool",
            weight: 2,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":3}}],["set_data",{"data":12}]]
          },
          {
            item: "minecraft:wool",
            weight: 2,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":3}}],["set_data",{"data":8}]]
          },
          {"item":"minecraft:emerald","weight":4},
          {"item":"minecraft:shears","weight":2},
          {"item":"minecraft:wheat","weight":6,"apply":[["minecraft:set_count",{"count":{"min":1,"max":6}}]]}
        ]
      }
    ]
  },
  "chests/village/village_snowy_house": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: {"min":5,"max":8},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:blue_ice","weight":1},
          {"item":"minecraft:snow","weight":4},
          {"item":"minecraft:potato","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":7}}]]},
          {"item":"minecraft:bread","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:beetroot_seeds","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:beetroot_soup","weight":5},
          {"item":"minecraft:furnace","weight":2},
          {"item":"minecraft:emerald","apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:snowball","weight":10,"apply":[["minecraft:set_count",{"count":{"min":1,"max":7}}]]},
          {"item":"minecraft:coal","weight":5,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]}
        ]
      }
    ]
  },
  "chests/village/village_taiga_house": {
    pools: [
      {
        rolls: {"min":5,"max":8},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:iron_nugget","weight":3,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:tallgrass","weight":2,"apply":[["set_data",{"data":2}]]},
          {"item":"minecraft:double_plant","weight":2,"apply":[["set_data",{"data":3}]]},
          {"item":"minecraft:potato","weight":10,"apply":[["set_count",{"count":{"min":1,"max":7}}]]},
          {"item":"minecraft:bread","weight":10,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:pumpkin_seeds","weight":5,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:pumpkin_pie","weight":3},
          {"item":"minecraft:emerald","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["set_count",{"count":{"min":1,"max":5}}],["set_data",{"data":1}]]
          },
          {"item":"minecraft:sign","weight":2,"apply":[["set_data",{"data":1}]]},
          {"item":"minecraft:log","weight":10,"apply":[["set_count",{"count":{"min":1,"max":5}}],["set_data",{"data":1}]]}
        ]
      }
    ]
  },
  "chests/village/village_tannery": {
    pools: [
      {
        rolls: {"min":3,"max":5},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:leather","weight":6,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:leather_chestplate","weight":2},
          {"item":"minecraft:leather_boots","weight":2},
          {"item":"minecraft:leather_helmet","weight":2},
          {"item":"minecraft:bread","weight":5,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:leather_leggings","weight":2},
          {"item":"minecraft:saddle","weight":2},
          {"item":"minecraft:emerald","apply":[["set_count",{"count":{"min":1,"max":4}}]]}
        ]
      }
    ]
  },
  "chests/village/village_temple": {
    pools: [
      {
        rolls: {"min":5,"max":8},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:redstone","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:bread","weight":7,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:rotten_flesh","weight":7,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {
            item: "minecraft:dye",
            weight: 3,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":4}}],["set_data",{"data":4}]]
          },
          {"item":"minecraft:gold_ingot","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:emerald","weight":3,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]}
        ]
      }
    ]
  },
  "chests/village/village_toolsmith": {
    pools: [
      {
        rolls: {"min":3,"max":8},
        choices: [
          {"item":"dec:blue_gem_debris","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:diamond","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"dec:village_guardian","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:iron_ingot","weight":5,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:gold_ingot","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:bread","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_pickaxe","weight":5},
          {"item":"minecraft:coal","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:stick","weight":20,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_shovel","weight":5}
        ]
      }
    ]
  },
  "chests/village/village_weaponsmith": {
    pools: [
      {
        rolls: {"min":3,"max":8},
        choices: [
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:diamond","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:village_guardian","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"minecraft:iron_ingot","weight":10,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:gold_ingot","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:bread","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:apple","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_pickaxe","weight":5},
          {"item":"minecraft:iron_sword","weight":5},
          {"item":"minecraft:iron_chestplate","weight":5},
          {"item":"minecraft:iron_helmet","weight":5},
          {"item":"minecraft:iron_leggings","weight":5},
          {"item":"minecraft:iron_boots","weight":5},
          {"item":"minecraft:obsidian","weight":5,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["set_count",{"count":{"min":3,"max":7}}],["set_data",{"data":0}]]
          },
          {"item":"minecraft:saddle","weight":3},
          {"item":"minecraft:horsearmoriron","weight":4},
          {"item":"minecraft:horsearmorgold","weight":3},
          {"item":"minecraft:horsearmordiamond","weight":1}
        ]
      }
    ]
  },
  "chests/village_blacksmith": {
    pools: [
      {
        rolls: {"min":3,"max":8},
        choices: [
          {"item":"dec:blue_gem_debris","weight":3,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:diamond","weight":3,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_ingot","weight":10,"apply":[["set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:gold_ingot","weight":5,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:bread","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:apple","weight":15,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:iron_pickaxe","weight":5},
          {"item":"minecraft:iron_sword","weight":5},
          {"item":"minecraft:iron_chestplate","weight":5},
          {"item":"minecraft:iron_helmet","weight":5},
          {"item":"minecraft:iron_leggings","weight":5},
          {"item":"minecraft:iron_boots","weight":5},
          {"item":"minecraft:obsidian","weight":5,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:sapling","weight":5,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"minecraft:saddle","weight":3},
          {"item":"minecraft:horsearmoriron","weight":1},
          {"item":"minecraft:horsearmorgold","weight":1},
          {"item":"minecraft:horsearmordiamond","weight":1}
        ]
      }
    ]
  },
  "chests/village_two_room_house": {
    pools: [
      {
        rolls: {"min":6,"max":8},
        choices: [
          {"item":"dec:blue_gem_debris","weight":5,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:potato","weight":10,"apply":[["set_count",{"count":{"min":5,"max":8}}]]},
          {"item":"minecraft:carrot","weight":10,"apply":[["set_count",{"count":{"min":4,"max":8}}]]},
          {"item":"minecraft:wheat","weight":15,"apply":[["set_count",{"count":{"min":8,"max":12}}]]},
          {"item":"minecraft:wheat_seeds","weight":5,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:beetroot","weight":5,"apply":[["set_count",{"count":{"min":5,"max":8}}]]},
          {"item":"minecraft:wooden_hoe","weight":1,"apply":[["set_count",{"count":1}]]},
          {"item":"dec:corn_seeds","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]}
        ]
      }
    ]
  },
  "chests/warehouse_of_watcher": {
    type: "minecraft:chest",
    pools: [
      {
        rolls: {"min":0,"max":4},
        choices: [
          {"item":"dec:red_gem_debris","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:blue_gem_debris","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {
            item: "minecraft:dye",
            weight: 2,
            apply: [["minecraft:set_count",{"count":{"min":3,"max":7}}],["minecraft:set_data",{"data":4}]]
          },
          {"item":"dec:lapis_nugget","weight":2,"apply":[["minecraft:set_count",{"count":{"min":5,"max":21}}]]},
          {"item":"minecraft:redstone","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":7}}]]},
          {"item":"dec:emerald_nugget","weight":2,"apply":[["minecraft:set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"minecraft:emerald","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:coal_nugget","weight":2,"apply":[["minecraft:set_count",{"count":{"min":6,"max":16}}]]},
          {
            item: "minecraft:coal",
            weight: 1,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":5}}],["minecraft:set_data",{"data":0}]]
          },
          {
            item: "minecraft:coal",
            weight: 1,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":5}}],["minecraft:set_data",{"data":1}]]
          },
          {"item":"dec:diamond_nugget","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:diamond","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:iron_nugget","weight":2,"apply":[["minecraft:set_count",{"count":{"min":2,"max":6}}]]},
          {"item":"minecraft:iron_ingot","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:gold_nugget","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:gold_ingot","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"minecraft:yellow_flower","weight":5},
          {"item":"minecraft:red_flower","weight":5,"apply":[["minecraft:set_data",{"data":0}]]},
          {"item":"minecraft:potato","weight":5,"apply":[["minecraft:set_count",{"count":{"min":1,"max":7}}]]},
          {"item":"minecraft:bread","weight":4,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:apple","weight":4,"apply":[["minecraft:set_count",{"count":{"min":1,"max":5}}]]},
          {"item":"minecraft:book","weight":4},
          {"item":"minecraft:feather","weight":5},
          {"item":"minecraft:emerald","weight":2,"apply":[["minecraft:set_count",{"count":{"min":1,"max":4}}]]},
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":0}]]
          },
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":1}]]
          },
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":2}]]
          },
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":3}]]
          },
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":4}]]
          },
          {
            item: "minecraft:sapling",
            weight: 5,
            apply: [["minecraft:set_count",{"count":{"min":1,"max":2}}],["minecraft:set_data",{"data":5}]]
          },
          {
            item: "minecraft:bow",
            weight: 2,
            apply: [["set_damage",{"damage":{"min":0,"max":0.75}}],["enchant_with_levels",{"levels":5,"treasure":true}]]
          },
          {
            item: "minecraft:fishing_rod",
            weight: 2,
            apply: [["set_damage",{"damage":{"min":0,"max":0.75}}],["enchant_with_levels",{"levels":5,"treasure":true}]]
          },
          {"item":"minecraft:book","weight":2,"apply":[["enchant_with_levels",{"levels":5,"treasure":true}]]},
          {"item":"minecraft:bow","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.75}}]]},
          {"item":"minecraft:fishing_rod","weight":2,"apply":[["set_damage",{"damage":{"min":0,"max":0.75}}]]},
          {"item":"minecraft:book","weight":4},
          {"item":"minecraft:glowstone_dust","weight":3,"apply":[["minecraft:set_count",{"count":{"min":0,"max":5}}]]},
          {"item":"minecraft:glowstone","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":3}}]]},
          {"item":"minecraft:glow_berries","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":3}}]]},
          {"item":"dec:soybean","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":6}}]]},
          {"item":"minecraft:cocoa_beans","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":7}}]]},
          {"item":"minecraft:amethyst_shard","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":6}}]]},
          {"item":"dec:tofu","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":6}}]]},
          {"item":"dec:rice","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":10}}]]},
          {"item":"dec:a_bowl_of_rice","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":2}}]]},
          {"item":"dec:potato_rice","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":2}}]]},
          {"item":"dec:rice_seeds","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":8}}]]},
          {"item":"dec:rice_wine","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":6}}]]},
          {"item":"dec:wine_glass","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":6}}]]},
          {"item":"dec:stream_stone","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":6}}]]},
          {"item":"dec:pulse_stone","weight":1,"apply":[["minecraft:set_count",{"count":{"min":0,"max":2}}]]},
          {"item":"dec:candy","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":6}}]]},
          {"item":"dec:candy_cane","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":1}}]]},
          {"item":"dec:leek","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":9}}]]},
          {"item":"dec:leek_seeds","weight":2,"apply":[["minecraft:set_count",{"count":{"min":0,"max":7}}]]},
          {"item":"dec:red_bag","weight":1,"apply":[["minecraft:set_count",{"count":{"min":0,"max":2}}]]},
          {"item":"dec:christmas_sock","weight":1,"apply":[["minecraft:set_count",{"count":{"min":0,"max":2}}]]},
          {"item":"dec:christmas_gift","weight":1,"apply":[["minecraft:set_count",{"count":{"min":0,"max":2}}]]},
          {"loot_table":"loot_tables/template/mask.json","weight":1},
          {"loot_table":"loot_tables/template/potion/harmful/lingering_potion.json","weight":1},
          {"loot_table":"loot_tables/template/potion/benefit/lingering_potion.json","weight":1},
          {"loot_table":"loot_tables/template/potion/harmful/splash_potion.json","weight":1},
          {"loot_table":"loot_tables/template/potion/benefit/splash_potion.json","weight":1},
          {"loot_table":"loot_tables/template/potion/harmful/potion.json","weight":2},
          {"loot_table":"loot_tables/template/potion/benefit/potion.json","weight":2},
          {"loot_table":"loot_tables/gameplay/desert_fishing.json","weight":1}
        ]
      }
    ]
  },
  "chests/woodland_mansion": {
    pools: [
      {
        rolls: {"min":1,"max":3},
        choices: [
          {"item":"dec:emerald_apple_enchanted","weight":1,"apply":[["set_count",{"count":{"min":1,"max":1}}]]},
          {"item":"dec:iron_apple_enchanted","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:red_gem_debris","weight":7,"apply":[["set_count",{"count":{"min":2,"max":5}}]]},
          {"item":"dec:blue_gem_debris","weight":10,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:unknow_book","weight":10,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:lead","weight":100},
          {"item":"minecraft:golden_apple","weight":75},
          {"item":"dec:emerald_apple","weight":5},
          {"item":"dec:black_courtesy","weight":1},
          {"item":"dec:iron_apple","weight":50},
          {"item":"minecraft:appleEnchanted","weight":10,"apply":[["set_data",{"data":1}]]},
          {"item":"minecraft:record_13","weight":75},
          {"item":"minecraft:record_cat","weight":75},
          {"item":"minecraft:name_tag","weight":100},
          {"item":"minecraft:chainmail_chestplate","weight":50},
          {"item":"minecraft:diamond_hoe","weight":75},
          {"item":"minecraft:diamond_chestplate","weight":25},
          {"item":"minecraft:book","weight":60,"apply":[["enchant_randomly",{"treasure":true}]]},
          {"item":"dec:lapis_apple","weight":1}
        ]
      },
      {
        rolls: {"min":1,"max":4},
        choices: [
          {"item":"minecraft:iron_ingot","weight":50,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:gold_ingot","weight":25,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:bread","weight":100},
          {"item":"minecraft:wheat","weight":100,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:bucket","weight":50},
          {"item":"minecraft:redstone","weight":75,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:coal","weight":75,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:melon_seeds","weight":50,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:pumpkin_seeds","weight":50,"apply":[["set_count",{"count":{"min":2,"max":4}}]]},
          {"item":"minecraft:beetroot_seeds","weight":50,"apply":[["set_count",{"count":{"min":2,"max":4}}]]}
        ]
      },
      {
        rolls: 3,
        choices: [
          {"item":"minecraft:bone","weight":50,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:gunpowder","weight":50,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"minecraft:rotten_flesh","weight":50,"apply":[["set_count",{"count":{"min":1,"max":8}}]]},
          {"item":"dec:corn_seeds","weight":1,"apply":[["minecraft:set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"minecraft:string","weight":50,"apply":[["set_count",{"count":{"min":1,"max":8}}]]}
        ]
      },
      {"rolls":1,"choices":[{"empty":true,"weight":1},{"item":"minecraft:vex_armor_trim_smithing_template","weight":1}]}
    ]
  }
};
