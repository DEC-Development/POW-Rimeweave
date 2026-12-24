import * as rewards from "../loot/tasks.mts";

export const tasks = [
  {
    id: "000",
    reward: rewards.l_tasks_000,
    lore: "Ao Ao Ao",
    title: "不再寒冷！",
    text: "穿上一整套熔岩盔甲。岩浆锭、粒可以打一部分地狱怪物掉落，或一些遗迹中可以找到。奖励：1岩浆桶，32个岩浆手里剑，1213点经验。",
    level: 0,
    needs: [
      {
        slot: "head",
        item: "dec:lava_helmet",
        count: 1
      },
      {
        slot: "chest",
        item: "dec:lava_chestplate",
        count: 1
      },
      {
        slot: "legs",
        item: "dec:lava_leggings",
        count: 1
      },
      {
        slot: "feet",
        item: "dec:lava_boots",
        count: 1
      }
    ],
    xp: 1213,
    complete: "任务完成！迸发蛋的合成也需要岩浆粒哦！"
  },
  {
    id: "001",
    reward: rewards.l_tasks_001,
    lore: "Ao Ao Jf",
    title: "不再炎热！",
    text: "穿上一整套霜冻盔甲。很多雪地怪物可以掉落冰锭，特别是永冬塔中的怪物。奖励：1冰锭，1霜冻能量碎片，1321点经验。",
    level: 0,
    needs: [
      {
        slot: "head",
        item: "dec:frozen_helmet",
        count: 1
      },
      {
        slot: "chest",
        item: "dec:frozen_chestplate",
        count: 1
      },
      {
        slot: "legs",
        item: "dec:frozen_leggings",
        count: 1
      },
      {
        slot: "feet",
        item: "dec:frozen_boots",
        count: 1
      }
    ],
    xp: 1321,
    complete: "任务完成！你需要七个霜冻能量碎片，才能合成一个完整的霜冻能量以解开塔上召唤者的锁。"
  },
  {
    id: "002",
    reward: rewards.l_tasks_002,
    lore: "Ao Ao Sk",
    title: "最坚硬的装备？",
    text: "穿上一整套鲁伯特盔甲。可以在地狱搜集材料。奖励：1灵魂之息，15个灵魂烈焰弹，1422点经验。",
    level: 0,
    needs: [
      {
        slot: "head",
        item: "dec:rupert_helmet",
        count: 1
      },
      {
        slot: "chest",
        item: "dec:rupert_chestplate",
        count: 1
      },
      {
        slot: "legs",
        item: "dec:rupert_leggings",
        count: 1
      },
      {
        slot: "feet",
        item: "dec:rupert_boots",
        count: 1
      }
    ],
    xp: 1422,
    complete: "任务完成！你可以在绯红森林里找到深渊花园，并在那里挑战深渊之主。"
  },
  {
    id: "003",
    reward: rewards.l_tasks_003,
    lore: "Ao Ao Ch",
    title: "折射！",
    text: "穿上一整套紫水晶盔甲。奖励：1蓝宝石，7魔法晶核，1钻石晶核，961点经验。",
    level: 0,
    needs: [
      {
        slot: "head",
        item: "dec:amethyst_helmet",
        count: 1
      },
      {
        slot: "chest",
        item: "dec:amethyst_chestplate",
        count: 1
      },
      {
        slot: "legs",
        item: "dec:amethyst_leggings",
        count: 1
      },
      {
        slot: "feet",
        item: "dec:amethyst_boots",
        count: 1
      }
    ],
    xp: 961,
    complete: "任务完成！平原上的高大哨塔似乎有主人。"
  },
  {
    id: "004",
    reward: rewards.l_tasks_004,
    lore: "Ao Ao Om",
    title: "大地的重量！",
    text: "穿上一整套铜盔甲。奖励：53橡木原木，1自然之眼，381点经验。",
    level: 0,
    needs: [
      {
        slot: "head",
        item: "minecraft:copper_helmet",
        count: 1
      },
      {
        slot: "chest",
        item: "minecraft:copper_chestplate",
        count: 1
      },
      {
        slot: "legs",
        item: "minecraft:copper_leggings",
        count: 1
      },
      {
        slot: "feet",
        item: "minecraft:copper_boots",
        count: 1
      }
    ],
    xp: 381,
    complete: "任务完成！你可以在森林里找到巨大的树，用铁钥匙点击树顶召唤者即可召唤绿叶之精华。"
  },
  {
    id: "005",
    reward: rewards.l_tasks_005,
    lore: "Ao Ao Bs",
    title: "浸入",
    text: "穿上一整套哭泣盔甲。奖励：46魔法粉末，7末影珍珠，3生命石，2岩浆锭，1623点经验。",
    level: 0,
    needs: [
      {
        slot: "head",
        item: "dec:crying_helmet",
        count: 1
      },
      {
        slot: "chest",
        item: "dec:crying_chestplate",
        count: 1
      },
      {
        slot: "legs",
        item: "dec:crying_leggings",
        count: 1
      },
      {
        slot: "feet",
        item: "dec:crying_boots",
        count: 1
      }
    ],
    xp: 1623,
    complete: "任务完成！不过小心带来的负面效果。"
  },
  {
    id: "006",
    reward: rewards.l_tasks_006,
    lore: "Ao Ao Hd",
    title: "财富外漏",
    text: "穿上一整套绿宝石盔甲。奖励：5玻璃锭，3铁棍，1724点经验。",
    level: 0,
    needs: [
      {
        slot: "head",
        item: "dec:emerald_helmet",
        count: 1
      },
      {
        slot: "chest",
        item: "dec:emerald_chestplate",
        count: 1
      },
      {
        slot: "legs",
        item: "dec:emerald_leggings",
        count: 1
      },
      {
        slot: "feet",
        item: "dec:emerald_boots",
        count: 1
      }
    ],
    xp: 1724,
    complete: "任务完成！传说有一把叫做村庄守卫者的剑，望向天空可以感受到远古之力。"
  },
  {
    id: "007",
    reward: rewards.l_tasks_007,
    lore: "Ao Ao Oa",
    title: "麻木躯体",
    text: "穿上一整套永冬盔甲。奖励：165冰霜魔法球，31霰弹冰霜魔法球，5永冬锭，1尚方宝剑，2310点经验。",
    level: 0,
    needs: [
      {
        slot: "head",
        item: "dec:everlasting_winter_helmet",
        count: 1
      },
      {
        slot: "chest",
        item: "dec:everlasting_winter_chestplate",
        count: 1
      },
      {
        slot: "legs",
        item: "dec:everlasting_winter_leggings",
        count: 1
      },
      {
        slot: "feet",
        item: "dec:everlasting_winter_boots",
        count: 1
      }
    ],
    xp: 2310,
    complete: "任务完成！不过你真的击败永冬恶魂了吗？"
  },
  {
    id: "008",
    reward: rewards.l_tasks_008,
    lore: "Ao Ao Gx",
    title: "骑士之力",
    text: "戴上骑士头盔，穿上铁胸甲，护腿，靴子。只有在骷髅之夜时骷髅骑士长才会出现。奖励：1血腥的肉，1骨剑，945点经验。",
    level: 0,
    needs: [
      {
        slot: "head",
        item: "dec:knight_helmet",
        count: 1
      },
      {
        slot: "chest",
        item: "minecraft:iron_chestplate",
        count: 1
      },
      {
        slot: "legs",
        item: "minecraft:iron_leggings",
        count: 1
      },
      {
        slot: "feet",
        item: "minecraft:iron_boots",
        count: 1
      }
    ],
    xp: 945,
    complete: "任务完成！迷雾来临之时即是危险来临之时。"
  },
  {
    id: "009",
    reward: rewards.l_tasks_009,
    lore: "Ao Ao Xe",
    title: "女巫？",
    text: "戴上女巫帽。奖励：5药水，423点经验。",
    level: 0,
    needs: [
      {
        slot: "head",
        item: "dec:witch_hat",
        count: 1
      }
    ],
    xp: 423,
    complete: "任务完成！宝箱怪喜欢矿物块。"
  },
  {
    id: "010",
    reward: rewards.l_tasks_010,
    lore: "Ao Jf Ao",
    title: "魔法邮件NO:99W 归档00",
    text: "我不晓得谁会收到这份邮件，物件传输我第一次用，但。。。收到的人，能传输一张纸作为回复吗? 任务要求:提交1纸。奖励：72点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:paper",
        count: 1
      }
    ],
    xp: 72,
    complete: "任务完成！"
  },
  {
    id: "011",
    reward: rewards.l_tasks_011,
    lore: "Ao Jf Jf",
    title: "魔法邮件NO:99W 归档01",
    text: "噢！非常感谢你上一次的回信，谢谢你！毕竟是我的第一次传输魔法作业！先生还表扬了我呢！嗯。。。应该没有传错人吧？错了可就尴尬了。。。总之！感谢收到这两封信的陌生人们！ 点击完成任务。奖励：71经验。",
    level: 0,
    needs: [],
    xp: 71,
    complete: "任务完成！"
  },
  {
    id: "012",
    reward: rewards.l_tasks_012,
    lore: "Ao Jf Sk",
    title: "魔法邮件NO:99W 归档02",
    text: "送陌生人们一本书，那是我朋友送我的，不过我不需要两本！ 任务要求:点击完成任务。奖励：1青金石魔法书。",
    level: 0,
    needs: [],
    xp: 0,
    complete: "任务完成！"
  },
  {
    id: "013",
    reward: rewards.l_tasks_013,
    lore: "Ao Jf Ch",
    title: "魔法邮件NO:99W 归档35",
    text: "那个，看到这封信的好心人，能给我口吃的吗！任务要求:提交长面包16个和巧克力8个。奖励：3蓝魔法卷轴，751点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:chocolates",
        count: 8
      },
      {
        slot: "",
        item: "dec:long_bread",
        count: 16
      }
    ],
    xp: 751,
    complete: "任务完成！"
  },
  {
    id: "014",
    reward: rewards.l_tasks_014,
    lore: "Ao Jf Om",
    title: "魔法邮件NO:99W 归档36",
    text: "同志们！收到魔法邮件的，无论您是外面的义乌军，还是村南的，就在我身边的已经干瘪的，失去心跳的孩子们，放下吧，没有意义的争执，没有意义啊！提交1铁剑。奖励：68点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:iron_sword",
        count: 1
      }
    ],
    xp: 68,
    complete: "任务完成！"
  },
  {
    id: "015",
    reward: rewards.l_tasks_015,
    lore: "Ao Jf Bs",
    title: "魔法邮件NO:9#%",
    text: "这蓝魔法卷轴上面的字迹看不清，虽然像从灶台里捡出来的，但起初的手笔一定干劲有力，“迷迷糊糊......没事，真的。”提交14蒲公英。奖励：142点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:dandelion",
        count: 14
      }
    ],
    xp: 142,
    complete: "任务完成！"
  },
  {
    id: "016",
    reward: rewards.l_tasks_016,
    lore: "Ao Jf Hd",
    title: "木头紧缺！",
    text: "哎呀！冬天缺木头啊！木材全被雪打湿了！舅啊!你说我怎么那么又倒霉又蠢的！提交64云杉原木。奖励：471点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:spruce_log",
        count: 64
      }
    ],
    xp: 471,
    complete: "任务完成！"
  },
  {
    id: "017",
    reward: rewards.l_tasks_017,
    lore: "Ao Jf Oa",
    title: "给老天爷的诅咒！",
    text: "他乖乖的！老天爷你就是不服我是吧！东西卖贵几十个绿宝石又怎么了！凭什么生意那么差劲！有种现在就下暴雨带暴雪给我！提交1水桶和12雪块。奖励:512点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:snow_block",
        count: 12
      },
      {
        slot: "",
        item: "minecraft:water_bucket",
        count: 1
      }
    ],
    xp: 512,
    complete: "任务完成！"
  },
  {
    id: "018",
    reward: rewards.l_tasks_018,
    lore: "Ao Jf Gx",
    title: "啦啦啦!糖果糖果！",
    text: "要糖果，要糖果。提交3糖果。奖励：224点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:candy",
        count: 3
      }
    ],
    xp: 224,
    complete: "任务完成！"
  },
  {
    id: "019",
    reward: rewards.l_tasks_019,
    lore: "Ao Jf Xe",
    title: "酿酒技术",
    text: "酒精是一级致癌物！喝酒……诶诶诶，让我把话说完！我知道触及了你们的利益!提交16米酒。奖励:375点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:rice_wine",
        count: 16
      }
    ],
    xp: 375,
    complete: "任务完成！"
  },
  {
    id: "020",
    reward: rewards.l_tasks_020,
    lore: "Ao Sk Ao",
    title: "矿物交易！",
    text: "提交4下界合金锭。奖励1-3星体碎片，1213点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:netherite_ingot",
        count: 4
      }
    ],
    xp: 1213,
    complete: "任务完成！"
  },
  {
    id: "021",
    reward: rewards.l_tasks_021,
    lore: "Ao Sk Jf",
    title: "矿物交易！",
    text: "提交1冰锭，35金锭，62铁锭。奖励：1-2下界合金碎片，742点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:ice_ingot",
        count: 1
      },
      {
        slot: "",
        item: "minecraft:iron_ingot",
        count: 35
      },
      {
        slot: "",
        item: "minecraft:gold_ingot",
        count: 62
      }
    ],
    xp: 742,
    complete: "任务完成！"
  },
  {
    id: "022",
    reward: rewards.l_tasks_022,
    lore: "Ao Sk Sk",
    title: "矿物交易！",
    text: "提交42紫水晶碎片，31溪流石。奖励：1-2岩浆锭，941点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:stream_stone",
        count: 31
      },
      {
        slot: "",
        item: "minecraft:amethyst_shard",
        count: 42
      }
    ],
    xp: 941,
    complete: "任务完成！"
  },
  {
    id: "023",
    reward: rewards.l_tasks_023,
    lore: "Ao Sk Ch",
    title: "矿物交易！",
    text: "提交1冰锭。奖励：8-20紫水晶碎片，421点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:ice_ingot",
        count: 1
      }
    ],
    xp: 421,
    complete: "任务完成！"
  },
  {
    id: "024",
    reward: rewards.l_tasks_024,
    lore: "Ao Sk Om",
    title: "矿物交易！",
    text: "提交4珊瑚锭。奖励：13-31铁锭，761点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:coral_ingot",
        count: 4
      }
    ],
    xp: 761,
    complete: "任务完成！"
  },
  {
    id: "025",
    reward: rewards.l_tasks_025,
    lore: "Ao Sk Bs",
    title: "矿物交易！",
    text: "提交34海晶碎片14溪流石。奖励：2-4玻璃锭，761点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:stream_stone",
        count: 14
      },
      {
        slot: "",
        item: "minecraft:prismarine_shard",
        count: 34
      }
    ],
    xp: 761,
    complete: "任务完成！"
  },
  {
    id: "026",
    reward: rewards.l_tasks_026,
    lore: "Ao Sk Hd",
    title: "矿物交易！",
    text: "提交2幽魂锭。奖励：2-4下界合金碎片，1231点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:ghost_ingot",
        count: 2
      }
    ],
    xp: 1231,
    complete: "任务完成！"
  },
  {
    id: "027",
    reward: rewards.l_tasks_027,
    lore: "Ao Sk Oa",
    title: "矿物交易！",
    text: "提交1纯洁之锭。奖励：12-25铁锭，24-31金锭，541点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:pure_ingot",
        count: 1
      }
    ],
    xp: 541,
    complete: "任务完成！"
  },
  {
    id: "028",
    reward: rewards.l_tasks_028,
    lore: "Ao Sk Gx",
    title: "矿物交易！",
    text: "提交41钢锭。奖励：1-2下界合金锭，2-3玻璃锭，1342点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:steel_ingot",
        count: 41
      }
    ],
    xp: 1342,
    complete: "任务完成！"
  },
  {
    id: "029",
    reward: rewards.l_tasks_029,
    lore: "Ao Sk Xe",
    title: "矿物交易！",
    text: "提交2星体碎片，1岩浆锭。奖励：2-4下界合金锭。1433点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:star_debris",
        count: 2
      }
    ],
    xp: 1433,
    complete: "任务完成！"
  },
  {
    id: "030",
    reward: rewards.l_tasks_030,
    lore: "Ao Ch Ao",
    title: "矿物交易！",
    text: "提交2影击碎片。奖励：21-48铁锭，978点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:echo_shard",
        count: 2
      }
    ],
    xp: 978,
    complete: "任务完成！"
  },
  {
    id: "031",
    reward: rewards.l_tasks_031,
    lore: "Ao Ch Jf",
    title: "黑市交易单",
    text: "提交13溪流石。奖励：1神秘钥匙碎片，134点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:stream_stone",
        count: 13
      }
    ],
    xp: 134,
    complete: "任务完成！"
  },
  {
    id: "032",
    reward: rewards.l_tasks_032,
    lore: "Ao Ch Sk",
    title: "黑市交易单",
    text: "提交32溪流石，26青金石。奖励：1-4污染海藻，134点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:stream_stone",
        count: 32
      },
      {
        slot: "",
        item: "minecraft:lapis_lazuli",
        count: 26
      }
    ],
    xp: 134,
    complete: "任务完成！"
  },
  {
    id: "033",
    reward: rewards.l_tasks_033,
    lore: "Ao Ch Ch",
    title: "黑市交易单",
    text: "提交21溪流石，42青金石。奖励：9-13魔法晶核，432点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:stream_stone",
        count: 21
      },
      {
        slot: "",
        item: "minecraft:lapis_lazuli",
        count: 42
      }
    ],
    xp: 432,
    complete: "任务完成！"
  },
  {
    id: "034",
    reward: rewards.l_tasks_034,
    lore: "Ao Ch Om",
    title: "黑市交易单",
    text: "提交14溪流石。奖励：1-4末影骨，331点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:stream_stone",
        count: 14
      }
    ],
    xp: 331,
    complete: "任务完成！"
  },
  {
    id: "035",
    reward: rewards.l_tasks_035,
    lore: "Ao Ch Bs",
    title: "黑市交易单",
    text: "提交31溪流石，42青金石。奖励：5-11自然之眼，451点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:stream_stone",
        count: 31
      },
      {
        slot: "",
        item: "minecraft:lapis_lazuli",
        count: 42
      }
    ],
    xp: 451,
    complete: "任务完成！"
  },
  {
    id: "036",
    reward: rewards.l_tasks_036,
    lore: "Ao Ch Hd",
    title: "黑市交易单",
    text: "提交34溪流石，13青金石。奖励：1-3花之精华，433点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:stream_stone",
        count: 34
      },
      {
        slot: "",
        item: "minecraft:lapis_lazuli",
        count: 13
      }
    ],
    xp: 433,
    complete: "任务完成！"
  },
  {
    id: "037",
    reward: rewards.l_tasks_037,
    lore: "Ao Ch Oa",
    title: "黑市交易单",
    text: "提交21溪流石，41青金石。奖励：31魔法粉末，264点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:stream_stone",
        count: 21
      },
      {
        slot: "",
        item: "minecraft:lapis_lazuli",
        count: 41
      }
    ],
    xp: 264,
    complete: "任务完成！"
  },
  {
    id: "038",
    reward: rewards.l_tasks_038,
    lore: "Ao Ch Gx",
    title: "黑市交易单",
    text: "提交31溪流石，44青金石。奖励：3-8灵魂烈焰棒，612点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:stream_stone",
        count: 31
      },
      {
        slot: "",
        item: "minecraft:lapis_lazuli",
        count: 44
      }
    ],
    xp: 612,
    complete: "任务完成！"
  },
  {
    id: "039",
    reward: rewards.l_tasks_039,
    lore: "Ao Ch Xe",
    title: "黑市交易单",
    text: "提交71溪流石，42青金石。奖励：3-7凋零物质，951点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:stream_stone",
        count: 71
      },
      {
        slot: "",
        item: "minecraft:lapis_lazuli",
        count: 42
      }
    ],
    xp: 951,
    complete: "任务完成！"
  },
  {
    id: "040",
    reward: rewards.l_tasks_040,
    lore: "Ao Om Ao",
    title: "黑市交易单",
    text: "提交31溪流石。奖励：2灵魂，541点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:stream_stone",
        count: 31
      }
    ],
    xp: 541,
    complete: "任务完成！"
  },
  {
    id: "041",
    reward: rewards.l_tasks_041,
    lore: "Ao Om Jf",
    title: "黑市交易单",
    text: "提交72溪流石。奖励：1血腥肉块，845点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:stream_stone",
        count: 72
      }
    ],
    xp: 845,
    complete: "任务完成！"
  },
  {
    id: "042",
    reward: rewards.l_tasks_042,
    lore: "Ao Om Sk",
    title: "木材收购",
    text: "提交64白桦木原木。奖励：3绿宝石，421点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:birch_log",
        count: 64
      }
    ],
    xp: 421,
    complete: "任务完成！"
  },
  {
    id: "043",
    reward: rewards.l_tasks_043,
    lore: "Ao Om Ch",
    title: "木材收购",
    text: "提交73橡木原木。奖励：1蓝宝石，562点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:oak_log",
        count: 73
      }
    ],
    xp: 562,
    complete: "任务完成！"
  },
  {
    id: "044",
    reward: rewards.l_tasks_044,
    lore: "Ao Om Om",
    title: "木材收购",
    text: "提交134橡木原木。奖励：1红宝石，741点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:oak_log",
        count: 134
      }
    ],
    xp: 741,
    complete: "任务完成！"
  },
  {
    id: "045",
    reward: rewards.l_tasks_045,
    lore: "Ao Om Bs",
    title: "农田大亨",
    text: "提交85大米。奖励：854点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:rice",
        count: 85
      }
    ],
    xp: 854,
    complete: "任务完成！"
  },
  {
    id: "046",
    reward: rewards.l_tasks_046,
    lore: "Ao Om Hd",
    title: "农田大亨",
    text: "提交75大豆。奖励：951点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:soybean",
        count: 75
      }
    ],
    xp: 951,
    complete: "任务完成！"
  },
  {
    id: "047",
    reward: rewards.l_tasks_047,
    lore: "Ao Om Oa",
    title: "农田大亨",
    text: "提交76韭菜。奖励：1034点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:leek",
        count: 76
      }
    ],
    xp: 1034,
    complete: "任务完成！"
  },
  {
    id: "048",
    reward: rewards.l_tasks_048,
    lore: "Ao Om Gx",
    title: "农田大亨",
    text: "提交73蕨菜。奖励：1045点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:bracken",
        count: 73
      }
    ],
    xp: 1045,
    complete: "任务完成！"
  },
  {
    id: "049",
    reward: rewards.l_tasks_049,
    lore: "Ao Om Xe",
    title: "农田大亨",
    text: "提交93折耳根。奖励：1641点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:houttuynia",
        count: 93
      }
    ],
    xp: 1641,
    complete: "任务完成！"
  },
  {
    id: "050",
    reward: rewards.l_tasks_050,
    lore: "Ao Bs Ao",
    title: "农田大亨",
    text: "提交64贝母。奖励：1241点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:fritillary",
        count: 64
      }
    ],
    xp: 1241,
    complete: "任务完成！"
  },
  {
    id: "051",
    reward: rewards.l_tasks_051,
    lore: "Ao Bs Jf",
    title: "农田大亨",
    text: "提交95奇异椒。奖励：1541点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:bizarre_chilli",
        count: 95
      }
    ],
    xp: 1541,
    complete: "任务完成！"
  },
  {
    id: "052",
    reward: rewards.l_tasks_052,
    lore: "Ao Bs Sk",
    title: "食物订单",
    text: "提交4一碗饭。奖励：375点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:a_bowl_of_rice",
        count: 4
      }
    ],
    xp: 375,
    complete: "任务完成！"
  },
  {
    id: "053",
    reward: rewards.l_tasks_053,
    lore: "Ao Bs Ch",
    title: "食物订单",
    text: "提交4土豆焖饭。奖励：498点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:potato_rice",
        count: 4
      }
    ],
    xp: 498,
    complete: "任务完成！"
  },
  {
    id: "054",
    reward: rewards.l_tasks_054,
    lore: "Ao Bs Om",
    title: "食物订单",
    text: "提交17米酒。奖励：783点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:rice_wine",
        count: 17
      }
    ],
    xp: 783,
    complete: "任务完成！"
  },
  {
    id: "055",
    reward: rewards.l_tasks_055,
    lore: "Ao Bs Bs",
    title: "食物订单",
    text: "提交27煮熟的大脑。奖励：273点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:cooked_brain",
        count: 27
      }
    ],
    xp: 273,
    complete: "任务完成！"
  },
  {
    id: "056",
    reward: rewards.l_tasks_056,
    lore: "Ao Bs Hd",
    title: "食物订单",
    text: "提交4海胆。奖励：751点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:sea_urchin",
        count: 4
      }
    ],
    xp: 751,
    complete: "任务完成！"
  },
  {
    id: "057",
    reward: rewards.l_tasks_057,
    lore: "Ao Bs Oa",
    title: "食物订单",
    text: "提交3贝壳。奖励：482点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:shell",
        count: 3
      }
    ],
    xp: 482,
    complete: "任务完成！"
  },
  {
    id: "058",
    reward: rewards.l_tasks_058,
    lore: "Ao Bs Gx",
    title: "食物订单",
    text: "提交78西瓜片。奖励：754点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:melon_piece",
        count: 78
      }
    ],
    xp: 754,
    complete: "任务完成！"
  },
  {
    id: "059",
    reward: rewards.l_tasks_059,
    lore: "Ao Bs Xe",
    title: "食物订单",
    text: "提交64炒瓜子。奖励：751点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:fried_melon_seed",
        count: 64
      }
    ],
    xp: 751,
    complete: "任务完成！"
  },
  {
    id: "060",
    reward: rewards.l_tasks_060,
    lore: "Ao Hd Ao",
    title: "食物订单",
    text: "提交74苹果派。奖励：1752点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:apple_pie",
        count: 74
      }
    ],
    xp: 1752,
    complete: "任务完成！"
  },
  {
    id: "061",
    reward: rewards.l_tasks_061,
    lore: "Ao Hd Jf",
    title: "食物订单",
    text: "提交32巧克力饼干。奖励：1342点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:chocolate_cookie",
        count: 32
      }
    ],
    xp: 1342,
    complete: "任务完成！"
  },
  {
    id: "062",
    reward: rewards.l_tasks_062,
    lore: "Ao Hd Sk",
    title: "食物订单",
    text: "提交18煎蛋。奖励：754点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:fried_egg",
        count: 18
      }
    ],
    xp: 754,
    complete: "任务完成！"
  },
  {
    id: "063",
    reward: rewards.l_tasks_063,
    lore: "Ao Hd Ch",
    title: "食物订单",
    text: "提交6末影鱼。奖励：571点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:ender_fish",
        count: 6
      }
    ],
    xp: 571,
    complete: "任务完成！"
  },
  {
    id: "064",
    reward: rewards.l_tasks_064,
    lore: "Ao Hd Om",
    title: "食物订单",
    text: "提交16狮子鱼。奖励：751点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:snailfish",
        count: 16
      }
    ],
    xp: 751,
    complete: "任务完成！"
  },
  {
    id: "065",
    reward: rewards.l_tasks_065,
    lore: "Ao Hd Bs",
    title: "食物订单",
    text: "提交7螺蛳。奖励：1375点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:spiral_shell",
        count: 7
      }
    ],
    xp: 1375,
    complete: "任务完成！"
  },
  {
    id: "066",
    reward: rewards.l_tasks_066,
    lore: "Ao Hd Hd",
    title: "食物订单",
    text: "提交2剑鱼。奖励：1243点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:sword_fish",
        count: 2
      }
    ],
    xp: 1243,
    complete: "任务完成！"
  },
  {
    id: "067",
    reward: rewards.l_tasks_067,
    lore: "Ao Hd Oa",
    title: "食物订单",
    text: "提交72热带鱼。奖励：1243点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:tropical_fish",
        count: 72
      }
    ],
    xp: 1243,
    complete: "任务完成！"
  },
  {
    id: "068",
    reward: rewards.l_tasks_068,
    lore: "Ao Hd Gx",
    title: "食物订单",
    text: "提交76烤熟的热带鱼。奖励：1471点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:tropical_fish_cooked",
        count: 76
      }
    ],
    xp: 1471,
    complete: "任务完成！"
  },
  {
    id: "069",
    reward: rewards.l_tasks_069,
    lore: "Ao Hd Xe",
    title: "食物订单",
    text: "提交75糖果。奖励：1471点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:candy",
        count: 75
      }
    ],
    xp: 1471,
    complete: "任务完成！"
  },
  {
    id: "070",
    reward: rewards.l_tasks_070,
    lore: "Ao Oa Ao",
    title: "食物订单",
    text: "提交14棒棒糖。奖励：1672点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:lollipop",
        count: 14
      }
    ],
    xp: 1672,
    complete: "任务完成！"
  },
  {
    id: "071",
    reward: rewards.l_tasks_071,
    lore: "Ao Oa Jf",
    title: "食物订单",
    text: "提交17硬化棒棒糖。奖励：1851点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:hard_lollipop",
        count: 17
      }
    ],
    xp: 1851,
    complete: "任务完成！"
  },
  {
    id: "072",
    reward: rewards.l_tasks_072,
    lore: "Ao Oa Sk",
    title: "食物订单",
    text: "提交1长面包。奖励：214点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:long_bread",
        count: 1
      }
    ],
    xp: 214,
    complete: "任务完成！"
  },
  {
    id: "073",
    reward: rewards.l_tasks_073,
    lore: "Ao Oa Ch",
    title: "食物订单",
    text: "提交64豆腐。奖励：985点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:tofu",
        count: 64
      }
    ],
    xp: 985,
    complete: "任务完成！"
  },
  {
    id: "074",
    reward: rewards.l_tasks_074,
    lore: "Ao Oa Om",
    title: "食物订单",
    text: "提交1苹果汁。奖励：276点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:apple_juice",
        count: 1
      }
    ],
    xp: 276,
    complete: "任务完成！"
  },
  {
    id: "075",
    reward: rewards.l_tasks_075,
    lore: "Ao Oa Bs",
    title: "食物订单",
    text: "提交6螃蟹腿。奖励：276点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:crab_leg",
        count: 6
      }
    ],
    xp: 276,
    complete: "任务完成！"
  },
  {
    id: "076",
    reward: rewards.l_tasks_076,
    lore: "Ao Oa Hd",
    title: "食物订单",
    text: "提交6烤熟的螃蟹腿。奖励：457点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:crab_leg_cooked",
        count: 6
      }
    ],
    xp: 457,
    complete: "任务完成！"
  },
  {
    id: "077",
    reward: rewards.l_tasks_077,
    lore: "Ao Oa Oa",
    title: "食物订单",
    text: "提交1松果。奖励：384点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:pine_cone",
        count: 1
      }
    ],
    xp: 384,
    complete: "任务完成！"
  },
  {
    id: "078",
    reward: rewards.l_tasks_078,
    lore: "Ao Oa Gx",
    title: "食物订单",
    text: "提交15熟牛肉（原包缺少人造肉）。奖励：572点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:cooked_beef",
        count: 15
      }
    ],
    xp: 572,
    complete: "任务完成！"
  },
  {
    id: "079",
    reward: rewards.l_tasks_079,
    lore: "Ao Oa Xe",
    title: "食物订单",
    text: "提交1活的鹦鹉螺。奖励：427点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:nautilus_alive",
        count: 1
      }
    ],
    xp: 427,
    complete: "任务完成！"
  },
  {
    id: "080",
    reward: rewards.l_tasks_080,
    lore: "Ao Gx Ao",
    title: "食物订单",
    text: "提交16三文鱼片。奖励：432点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:a_piece_of_salmon",
        count: 16
      }
    ],
    xp: 432,
    complete: "任务完成！"
  },
  {
    id: "081",
    reward: rewards.l_tasks_081,
    lore: "Ao Gx Jf",
    title: "食物订单",
    text: "提交16七鳃鳗。奖励：1864点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:lamprey",
        count: 16
      }
    ],
    xp: 1864,
    complete: "任务完成！"
  },
  {
    id: "082",
    reward: rewards.l_tasks_082,
    lore: "Ao Gx Sk",
    title: "食物订单",
    text: "提交16鲈鱼。奖励：675点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:perch",
        count: 16
      }
    ],
    xp: 675,
    complete: "任务完成！"
  },
  {
    id: "083",
    reward: rewards.l_tasks_083,
    lore: "Ao Gx Ch",
    title: "食物订单",
    text: "提交17烤鲈鱼。奖励：791点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:perch_cooked",
        count: 17
      }
    ],
    xp: 791,
    complete: "任务完成！"
  },
  {
    id: "084",
    reward: rewards.l_tasks_084,
    lore: "Ao Gx Om",
    title: "食物订单",
    text: "提交1蓝水母。奖励：754点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:blue_jellyfish",
        count: 1
      }
    ],
    xp: 754,
    complete: "任务完成！"
  },
  {
    id: "085",
    reward: rewards.l_tasks_085,
    lore: "Ao Gx Bs",
    title: "食物订单",
    text: "提交1粉水母。奖励：473点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:pink_jellyfish",
        count: 1
      }
    ],
    xp: 473,
    complete: "任务完成！"
  },
  {
    id: "086",
    reward: rewards.l_tasks_086,
    lore: "Ao Gx Hd",
    title: "食物订单",
    text: "提交1黄水母。奖励：521点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:yellow_jellyfish",
        count: 1
      }
    ],
    xp: 521,
    complete: "任务完成！"
  },
  {
    id: "087",
    reward: rewards.l_tasks_087,
    lore: "Ao Gx Oa",
    title: "食物订单",
    text: "提交64巧克力。奖励：1427点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:chocolates",
        count: 64
      }
    ],
    xp: 1427,
    complete: "任务完成！"
  },
  {
    id: "088",
    reward: rewards.l_tasks_088,
    lore: "Ao Gx Gx",
    title: "食物订单",
    text: "提交16姜饼人。奖励：1213点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:gingerbread_man",
        count: 16
      }
    ],
    xp: 1213,
    complete: "任务完成！"
  },
  {
    id: "089",
    reward: rewards.l_tasks_089,
    lore: "Ao Gx Xe",
    title: "食物订单",
    text: "提交1姜饼剑。奖励：746点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:gingerbread_sword",
        count: 1
      }
    ],
    xp: 746,
    complete: "任务完成！"
  },
  {
    id: "090",
    reward: rewards.l_tasks_090,
    lore: "Ao Xe Ao",
    title: "食物订单",
    text: "提交1拐棍糖。奖励：754点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:candy_cane",
        count: 1
      }
    ],
    xp: 754,
    complete: "任务完成！"
  },
  {
    id: "091",
    reward: rewards.l_tasks_091,
    lore: "Ao Xe Jf",
    title: "食物订单",
    text: "提交1姜饼图腾。奖励：781点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:gingerbread_totem",
        count: 1
      }
    ],
    xp: 781,
    complete: "任务完成！"
  },
  {
    id: "092",
    reward: rewards.l_tasks_092,
    lore: "Ao Xe Sk",
    title: "食物订单",
    text: "提交15沙丁鱼。奖励：542点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:sardine",
        count: 15
      }
    ],
    xp: 542,
    complete: "任务完成！"
  },
  {
    id: "093",
    reward: rewards.l_tasks_093,
    lore: "Ao Xe Ch",
    title: "食物订单",
    text: "提交81熟韭菜。奖励：1312点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:leek_cooked",
        count: 81
      }
    ],
    xp: 1312,
    complete: "任务完成！"
  },
  {
    id: "094",
    reward: rewards.l_tasks_094,
    lore: "Ao Xe Om",
    title: "食物订单",
    text: "提交3冰淇淋。奖励：572点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:ice_cream",
        count: 3
      }
    ],
    xp: 572,
    complete: "任务完成！"
  },
  {
    id: "095",
    reward: rewards.l_tasks_095,
    lore: "Ao Xe Bs",
    title: "食物订单",
    text: "提交1魔法冰淇淋。奖励：711点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "dec:magic_ice_cream",
        count: 1
      }
    ],
    xp: 711,
    complete: "任务完成！"
  },
  {
    id: "096",
    reward: rewards.l_tasks_096,
    lore: "Ao Xe Hd",
    title: "食物订单",
    text: "提交1烤马铃薯。奖励：157点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:baked_potato",
        count: 1
      }
    ],
    xp: 157,
    complete: "任务完成！"
  },
  {
    id: "097",
    reward: rewards.l_tasks_097,
    lore: "Ao Xe Oa",
    title: "食物订单",
    text: "提交77甜菜根。奖励：1170点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:beetroot",
        count: 77
      }
    ],
    xp: 1170,
    complete: "任务完成！"
  },
  {
    id: "098",
    reward: rewards.l_tasks_098,
    lore: "Ao Xe Gx",
    title: "食物订单",
    text: "提交18面包。奖励：312点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:bread",
        count: 18
      }
    ],
    xp: 312,
    complete: "任务完成！"
  },
  {
    id: "099",
    reward: rewards.l_tasks_099,
    lore: "Ao Xe Xe",
    title: "食物订单",
    text: "提交1蛋糕。奖励：127点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:cake",
        count: 1
      }
    ],
    xp: 127,
    complete: "任务完成！"
  },
  {
    id: "100",
    reward: rewards.l_tasks_100,
    lore: "Jf Ao Ao",
    title: "食物订单",
    text: "提交72胡萝卜。奖励：1210点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:carrot",
        count: 72
      }
    ],
    xp: 1210,
    complete: "任务完成！"
  },
  {
    id: "101",
    reward: rewards.l_tasks_101,
    lore: "Jf Ao Jf",
    title: "食物订单",
    text: "提交251紫颂果。奖励：1241点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:chorus_fruit",
        count: 251
      }
    ],
    xp: 1241,
    complete: "任务完成！"
  },
  {
    id: "102",
    reward: rewards.l_tasks_102,
    lore: "Jf Ao Sk",
    title: "食物订单",
    text: "提交73熟鸡肉。奖励：1512点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:cooked_chicken",
        count: 73
      }
    ],
    xp: 1512,
    complete: "任务完成！"
  },
  {
    id: "103",
    reward: rewards.l_tasks_103,
    lore: "Jf Ao Ch",
    title: "食物订单",
    text: "提交72熟鲑鱼。奖励：1572点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:cooked_salmon",
        count: 72
      }
    ],
    xp: 1572,
    complete: "任务完成！"
  },
  {
    id: "104",
    reward: rewards.l_tasks_104,
    lore: "Jf Ao Om",
    title: "食物订单",
    text: "提交72熟鳕鱼。奖励：1542点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:cooked_cod",
        count: 72
      }
    ],
    xp: 1542,
    complete: "任务完成！"
  },
  {
    id: "105",
    reward: rewards.l_tasks_105,
    lore: "Jf Ao Bs",
    title: "食物订单",
    text: "提交71熟猪排。奖励：1542点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:cooked_porkchop",
        count: 71
      }
    ],
    xp: 1542,
    complete: "任务完成！"
  },
  {
    id: "106",
    reward: rewards.l_tasks_106,
    lore: "Jf Ao Hd",
    title: "食物订单",
    text: "提交71生兔肉。奖励：741点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:rabbit",
        count: 71
      }
    ],
    xp: 741,
    complete: "任务完成！"
  },
  {
    id: "107",
    reward: rewards.l_tasks_107,
    lore: "Jf Ao Oa",
    title: "食物订单",
    text: "提交217熟鲑鱼 。奖励：1513点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:cooked_salmon",
        count: 217
      }
    ],
    xp: 1513,
    complete: "任务完成！"
  },
  {
    id: "108",
    reward: rewards.l_tasks_108,
    lore: "Jf Ao Gx",
    title: "食物订单",
    text: "提交71曲奇。奖励：774点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:cookie",
        count: 71
      }
    ],
    xp: 774,
    complete: "任务完成！"
  },
  {
    id: "109",
    reward: rewards.l_tasks_109,
    lore: "Jf Ao Xe",
    title: "食物订单",
    text: "提交81干海带。奖励：794点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:dried_kelp",
        count: 81
      }
    ],
    xp: 794,
    complete: "任务完成！"
  },
  {
    id: "110",
    reward: rewards.l_tasks_110,
    lore: "Jf Jf Ao",
    title: "食物订单",
    text: "提交21南瓜派。奖励：721点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:pumpkin_pie",
        count: 21
      }
    ],
    xp: 721,
    complete: "任务完成！"
  },
  {
    id: "111",
    reward: rewards.l_tasks_111,
    lore: "Jf Jf Jf",
    title: "食物订单",
    text: "提交417甜浆果。奖励：711点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:sweet_berries",
        count: 417
      }
    ],
    xp: 711,
    complete: "任务完成！"
  },
  {
    id: "112",
    reward: rewards.l_tasks_112,
    lore: "Jf Jf Sk",
    title: "食物订单",
    text: "提交423发光浆果。奖励：320点经验。",
    level: 0,
    needs: [
      {
        slot: "",
        item: "minecraft:glow_berries",
        count: 423
      }
    ],
    xp: 320,
    complete: "任务完成！"
  },
  {
    id: "113",
    reward: rewards.l_tasks_113,
    lore: "Jf Jf Ch",
    title: "来自地府的经验收割货单",
    text: "玩家经验等级达到40级。奖励：300点经验。",
    level: 40,
    needs: [],
    xp: 300,
    complete: "任务完成！"
  }
];
