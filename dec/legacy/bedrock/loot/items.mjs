/** 各池独立抽取。choices 按权重选择，when 为前置条件，apply 按顺序修改结果。 */
export default {
  "items/christmas_sock": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"dec:christmas_cap","weight":3},
          {"item":"dec:gingerbread_totem","weight":1},
          {"item":"dec:gingerbread_sword","weight":2},
          {"item":"dec:candy_cane","weight":3},
          {"item":"dec:gingerbread_man","weight":5,"apply":[["set_count",{"count":{"min":3,"max":7}}]]}
        ]
      }
    ]
  },
  "items/experience_book": {"pools":[{"rolls":1,"choices":[{"item":"dec:experience_book","weight":1}]}]},
  "items/experience_book_empty": {"pools":[{"rolls":1,"choices":[{"item":"dec:experience_book_empty","weight":1}]}]},
  "items/hunter_book": {
    pools: [
      {
        rolls: 5,
        choices: [
          {"item":"dec:blue_of_the_sea","weight":1},
          {"item":"minecraft:sponge","weight":1,"apply":[["set_count",{"count":{"min":7,"max":13}}]]},
          {"item":"dec:village_guardian","weight":1},
          {"item":"dec:vortex","weight":1},
          {"item":"dec:hunter_bullet_bag","weight":1},
          {"item":"dec:herb_bag","weight":1},
          {"item":"dec:decrepit_atlantis","weight":1},
          {"item":"dec:diamond_staff","weight":1},
          {"item":"dec:everlasting_winter_heart","weight":1},
          {"item":"dec:simple_car","weight":1},
          {"item":"dec:simple_glider","weight":1},
          {"item":"dec:glass_ingot","weight":1,"apply":[["set_count",{"count":{"min":12,"max":26}}]]},
          {"item":"dec:experience_book","weight":1,"apply":[["set_count",{"count":{"min":5,"max":11}}]]},
          {"item":"dec:health_nugget","weight":1,"apply":[["set_count",{"count":{"min":3,"max":7}}]]},
          {"item":"dec:magic_powder","weight":1,"apply":[["set_count",{"count":{"min":32,"max":64}}]]},
          {"item":"minecraft:log","weight":1,"apply":[["set_count",{"count":{"min":128,"max":512}}]]},
          {"item":"dec:soybean","weight":1,"apply":[["set_count",{"count":{"min":64,"max":128}}]]},
          {"item":"minecraft:carrot","weight":1,"apply":[["set_count",{"count":{"min":64,"max":128}}]]}
        ]
      }
    ]
  },
  "items/red_bag": {
    pools: [
      {
        rolls: 1,
        choices: [
          {"item":"minecraft:gold_nugget","weight":3,"apply":[["set_count",{"count":{"min":9,"max":21}}]]},
          {"item":"minecraft:gold_ingot","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]},
          {"item":"minecraft:diamond","weight":1,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:diamond_nugget","weight":2,"apply":[["set_count",{"count":{"min":7,"max":18}}]]},
          {"item":"minecraft:emerald","weight":1,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:red_lantern","weight":2,"apply":[["set_count",{"count":{"min":1,"max":2}}]]},
          {"item":"dec:emerald_nugget","weight":3,"apply":[["set_count",{"count":{"min":7,"max":14}}]]},
          {"item":"dec:gold_yuanbao","weight":2,"apply":[["set_count",{"count":{"min":1,"max":3}}]]},
          {"item":"dec:sliver_yuanbao","weight":2,"apply":[["set_count",{"count":{"min":1,"max":4}}]]}
        ]
      }
    ]
  }
};
