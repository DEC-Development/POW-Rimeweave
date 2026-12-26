import { item_old_book, item_pollution_algae, item_soul, item_waste } from "../items/references.mts";
import { block_ash } from "../blocks/references.mts";
import { item_steel_ingot } from "../items/supplies/ingots.mts";
import {
  item_dark_pearl,
  item_entity_soul,
  item_frozen_power,
  item_mysterious_key,
  item_nature_essence,
} from "../items/supplies/summon-items.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";

export const pages = {
  "1": {
    lines: [
      "大自然的愤怒…"
    ],
    rewards: []
  },
  "2": {
    lines: [
      "在掠夺者之王的土地不断的扩张之下，他们砍伐了众多的树木。"
    ],
    rewards: [
      {
        item: vanillaItems.oak_log,
        count: 2
      }
    ]
  },
  "3": {
    lines: [
      "就像大多数被欺压已久的人民一样，绿叶们也开始了反抗。"
    ],
    rewards: [
      {
        item: vanillaItems.oak_leaves,
        count: 4
      }
    ]
  },
  "4": {
    lines: [
      "他们学着村民，制造了绿叶精华。虽然是植物做的，但是仍然拥有着不比钢差的强度。"
    ],
    rewards: []
  },
  "5": {
    lines: [
      "这难道不是大自然的奇迹吗？"
    ],
    rewards: [
      {
        item: item_nature_essence,
        count: 1
      }
    ]
  },
  "6": {
    lines: [
      "一位暴君和他最忠诚的伙伴。"
    ],
    rewards: []
  },
  "7": {
    lines: [
      "很久以前村庄里面出生了一个绿衣服的村民。"
    ],
    rewards: [
      {
        item: vanillaItems.green_wool,
        count: 1
      }
    ]
  },
  "8": {
    lines: [
      "小时候只是因为衣服颜色与众不同，被其他村民孩子排挤。"
    ],
    rewards: []
  },
  "9": {
    lines: [
      "长大以后，所有村民都学会的经商，他也没有学会，只是天天在摆弄那些古籍。"
    ],
    rewards: [
      {
        item: item_old_book,
        count: 1
      }
    ]
  },
  "10": {
    lines: [
      "大家都亲切的称呼他为“傻子村民”。"
    ],
    rewards: []
  },
  "11": {
    lines: [
      "没人愿意给他传授知识"
    ],
    rewards: []
  },
  "12": {
    lines: [
      "他没有学会经商，所以只能在村里面混饭吃。"
    ],
    rewards: []
  },
  "13": {
    lines: [
      "村长觉得这样下去也不是办法，于是就想了个方法解决。"
    ],
    rewards: []
  },
  "14": {
    lines: [
      "傻子村民迷恋着村里的一个故事，一个关于另一个世界的故事。"
    ],
    rewards: []
  },
  "15": {
    lines: [
      "他经常研究古籍，就是为了，更了解那个世界；去到那个世界；得到力量。"
    ],
    rewards: []
  },
  "16": {
    lines: [
      "在一次外出之中他被苦力怕迫害了，但他没有死，而且还发现了一个黑曜石组成的破损遗迹。"
    ],
    rewards: [
      {
        item: vanillaItems.gunpowder,
        count: 1
      }
    ]
  },
  "17": {
    lines: [
      "他高兴的都跪下来了，双手颤抖着，他知道那是什么东西，那是村长家祖传的古典上提到过的传送门，可以把他送到梦中的传送门。"
    ],
    rewards: [
      {
        item: vanillaItems.flint_and_steel,
        count: 1
      }
    ]
  },
  "18": {
    lines: [
      "他偷走了全村仅有的几个黑曜石去修复那个梦的传送门。?"
    ],
    rewards: [
      {
        item: vanillaItems.obsidian,
        count: 1
      }
    ]
  },
  "19": {
    lines: [
      "可是总感觉背后凉飕飕的，回头一看，却没有人。"
    ],
    rewards: []
  },
  "20": {
    lines: [
      "到了那个遗迹之后，他按照记忆中的样子熟练地把传送门复原了，就快要完成时，他的背后中了一箭，箭里有毒。"
    ],
    rewards: []
  },
  "21": {
    lines: [
      "他依靠着顽强的意志力，接着复原出了整个传送门，并用打火石开启了传送门。"
    ],
    rewards: []
  },
  "22": {
    lines: [
      "他昏倒了，就在他马上就可以完成他的梦想时。"
    ],
    rewards: []
  },
  "23": {
    lines: [
      "古老的传送门开启之时，往往预示着灾难降临之时。"
    ],
    rewards: [
      {
        item: item_waste,
        count: 2
      }
    ]
  },
  "24": {
    lines: [
      "以前傻瓜村民曾经养过一头小牛。"
    ],
    rewards: [
      {
        item: vanillaItems.beef,
        count: 3
      }
    ]
  },
  "25": {
    lines: [
      "那头牛是他从山洞里救出来的，当时这只牛都快饿死了。"
    ],
    rewards: [
      {
        item: vanillaItems.wheat_seeds,
        count: 4
      }
    ]
  },
  "26": {
    lines: [
      "其他村民不和傻子玩，所以孤独他常常找这只牛来玩，喂它吃东西，和它一起追逐打闹，和它说心里话。"
    ],
    rewards: [
      {
        item: vanillaItems.wheat,
        count: 2
      }
    ]
  },
  "27": {
    lines: [
      "可是其他村民的孩子看他和一头牛玩的这么高兴，于是就把牛棚的栅栏打开了。"
    ],
    rewards: []
  },
  "28": {
    lines: [
      "牛跑了，傻子村民没找到牛。"
    ],
    rewards: []
  },
  "29": {
    lines: [
      "这只牛误入了传送门，处于鼎盛状态的灰烬骑士大军发现了这只牛，但灰烬骑士并没有像平常一样杀死这些外来生物，而是给它吃了一些玄武岩提取出来的“玩具”。"
    ],
    rewards: []
  },
  "30": {
    lines: [
      "这灰灰的东西源于生命的残骸"
    ],
    rewards: [
      {
        item: block_ash,
        count: 2
      }
    ]
  },
  "31": {
    lines: [
      "这只牛渐膨胀，变大变灰，直到和骑马的灰烬骑士差不多高位为止。"
    ],
    rewards: []
  },
  "32": {
    lines: [
      "它的眼睛也变红了，似乎会碾碎一切阻挡它的人。"
    ],
    rewards: []
  },
  "33": {
    lines: [
      "后来灰烬骑士关闭了传送门，走了，留下了这头猛兽在这里。"
    ],
    rewards: []
  },
  "34": {
    lines: [
      "这头猛兽把这里当做家，每当外面有倒霉蛋开启传送门时，它就会冲出去让他们感受这只庞然巨兽的狂躁。"
    ],
    rewards: []
  },
  "35": {
    lines: [
      "傻瓜村民醒了，他以为他在天堂。"
    ],
    rewards: []
  },
  "36": {
    lines: [
      "因为这个地方和他做梦梦到的地方是一样的。"
    ],
    rewards: []
  },
  "37": {
    lines: [
      "很快地狱千万恶灵的压抑和燥热使他意识到这不是在天堂，而是现实。"
    ],
    rewards: [
      {
        item: item_soul,
        count: 1
      }
    ]
  },
  "38": {
    lines: [
      "他回忆了半天，也只是隐约的记得，晕倒之后先是很吵，后来经历了像骑马一样的晃动。"
    ],
    rewards: [
      {
        item: vanillaItems.saddle,
        count: 1
      }
    ]
  },
  "39": {
    lines: [
      "他发现自己坐在一只庞然巨兽身上，附近是左右两排整整齐齐的亡灵，正前方有个身披铠甲的亡灵。"
    ],
    rewards: []
  },
  "40": {
    lines: [
      "看情况，好像是这只巨兽把他带到了这里，并且救了他。"
    ],
    rewards: [
      {
        item: vanillaItems.emerald,
        count: 1
      }
    ]
  },
  "41": {
    lines: [
      "骑士走到他跟前，傻瓜村民感觉压迫感更沉重了。"
    ],
    rewards: []
  },
  "42": {
    lines: [
      "我……我这是在……做梦吗？"
    ],
    rewards: []
  },
  "43": {
    lines: [
      "骑士开口说：“想要报仇吗？那就把这个东西喝下去”骑士不知从哪里拿出了一瓶灰色的药水。"
    ],
    rewards: []
  },
  "44": {
    lines: [
      "傻瓜村民喝了下去，发现自己变灰了也变强了。"
    ],
    rewards: []
  },
  "45": {
    lines: [
      "骑士嘴角微微一笑，教了他一些东西之后就放他们回去了。"
    ],
    rewards: [
      {
        item: vanillaItems.arrow,
        count: 3
      }
    ]
  },
  "46": {
    lines: [
      "回去之后真正的灾难降临了。"
    ],
    rewards: []
  },
  "47": {
    lines: [
      "傻瓜村民和这只巨兽对村庄进行了报复。"
    ],
    rewards: []
  },
  "48": {
    lines: [
      "但这似乎还不够，他想灭绝村民。"
    ],
    rewards: []
  },
  "49": {
    lines: [
      "他逼村民们喝下自己的血，而产生更多同类。"
    ],
    rewards: [
      {
        item: vanillaItems.glass_bottle,
        count: 1
      }
    ]
  },
  "51": {
    lines: [
      "他一步步扩大自己的力量与领土。"
    ],
    rewards: [
      {
        item: vanillaItems.bread,
        count: 2
      }
    ]
  },
  "52": {
    lines: [
      "还用魔法隐藏了自己的基地。"
    ],
    rewards: [
      {
        item: vanillaItems.stone,
        count: 3
      }
    ]
  },
  "53": {
    lines: [
      "修建了无数的掠夺者哨所，以更好的达到自己的目的。"
    ],
    rewards: [
      {
        item: vanillaItems.dark_oak_planks,
        count: 2
      }
    ]
  },
  "54": {
    lines: [
      "傻子村民被称作掠夺者之王，那种庞然巨兽也被称为掠夺兽。"
    ],
    rewards: []
  },
  "55": {
    lines: [
      "掠夺之王战不胜，更可怕的是他的下一个目标就是你！"
    ],
    rewards: [
      {
        item: item_mysterious_key,
        count: 1
      }
    ]
  },
  "56": {
    lines: [
      "爱情？只不过是个名字罢了"
    ],
    rewards: []
  },
  "57": {
    lines: [
      "一对恩爱的情侣被掠夺之王丢到了下界。"
    ],
    rewards: [
      {
        item: vanillaItems.netherrack,
        count: 6
      }
    ]
  },
  "58": {
    lines: [
      "一群恶魂不知道从何处冒了出来，那个男人把女人丢下跑了。"
    ],
    rewards: [
      {
        item: vanillaItems.ghast_tear,
        count: 2
      }
    ]
  },
  "59": {
    lines: [
      "女人被火球的爆炸炸晕了，男人逃过了一劫，可是后来到岩浆里面游泳被烧成焦炭了。"
    ],
    rewards: [
      {
        item: vanillaItems.fire_charge,
        count: 1
      }
    ]
  },
  "60": {
    lines: [
      "下界不少生物死亡之后便会化成不可见，几乎毫无威胁的灵魂。"
    ],
    rewards: []
  },
  "61": {
    lines: [
      "灵魂并非无所事事，他们会侵入意识薄弱的躯体， 比如说一具尸体或一具骷髅。"
    ],
    rewards: [
      {
        item: vanillaItems.bone,
        count: 1
      }
    ]
  },
  "62": {
    lines: [
      "这个男人早上还说要爱她，保护她一辈子。"
    ],
    rewards: []
  },
  "63": {
    lines: [
      "而晚上她就被抛弃在这个地方，她正在处于人生的低谷之中。"
    ],
    rewards: []
  },
  "64": {
    lines: [
      "地狱的亡灵并不会放过这个机会，大量的恶魂侵入了躯体当中。"
    ],
    rewards: []
  },
  "65": {
    lines: [
      "在那个女孩想通之后，她变得相当坚强，心也变得冰冷了。"
    ],
    rewards: []
  },
  "66": {
    lines: [
      "可是恶魂们出不去了，发现自己被困在一个冰冷的容器之中。"
    ],
    rewards: []
  },
  "67": {
    lines: [
      "那个女孩也发现了异样，发现了自己获得了力量。"
    ],
    rewards: []
  },
  "68": {
    lines: [
      "她将这份力量带了回去，并且还这个世界带来了一份大礼——魔力与魔法。"
    ],
    rewards: [
      {
        item: vanillaItems.amethyst_cluster,
        count: 1
      }
    ]
  },
  "69": {
    lines: [
      "这都是他回去之后对这种力量的研究成果。"
    ],
    rewards: []
  },
  "70": {
    lines: [
      "可她的内心早已变得冰冷而丑陋"
    ],
    rewards: []
  },
  "71": {
    lines: [
      "她不喜欢被人打扰，特别是男性。"
    ],
    rewards: []
  },
  "72": {
    lines: [
      "如果你敢靠打扰她的研究，你的下场就会像那些她的追求者一样，成为他美丽冰库的一个新冰雕，这很棒不是吗？"
    ],
    rewards: [
      {
        item: item_frozen_power,
        count: 1
      }
    ]
  },
  "74": {
    lines: [
      "掠夺者之王手下的平凡工匠"
    ],
    rewards: [
      {
        item: vanillaItems.iron_ingot,
        count: 1
      }
    ]
  },
  "75": {
    lines: [
      "附魔师德莱斯这是一个尊敬力量的人，"
    ],
    rewards: []
  },
  "76": {
    lines: [
      "他的掠夺者之王那强大的力量所深深着迷，于是他找到了值得他奉献一生的王。"
    ],
    rewards: [
      {
        item: vanillaItems.gold_ingot,
        count: 1
      }
    ]
  },
  "77": {
    lines: [
      "他一生中最值得自己自豪的是他做出了“绝望长剑”，并且把这把剑献给了自己的王。"
    ],
    rewards: [
      {
        item: item_steel_ingot,
        count: 1
      }
    ]
  },
  "78": {
    lines: [
      "他相信这把剑的灵魂有王才配得上，其他人用都是糟蹋东西。"
    ],
    rewards: []
  },
  "79": {
    lines: [
      "为什么他制造出来的剑有灵魂呢？因为他以前曾经在地牢里面参加过一个神秘项目，"
    ],
    rewards: []
  },
  "80": {
    lines: [
      "去往另一个世界又回来了，当时那个世界则无穷的黑暗，"
    ],
    rewards: [
      {
        item: vanillaItems.end_stone,
        count: 5
      }
    ]
  },
  "81": {
    lines: [
      "只有少部分人逃回来了但是这并不代表他们就安全了，他们也被黑暗感染了。"
    ],
    rewards: []
  },
  "82": {
    lines: [
      "刚开始人们只是皮肤有点异样，慢慢发现都获得了瞬移的能力，然后变得越来越黑， 越来越高，不过最后都失去了理智。"
    ],
    rewards: [
      {
        item: vanillaItems.ender_eye,
        count: 1
      }
    ]
  },
  "83": {
    lines: [
      "但也不是全都是这样，有一个人保持着理智，那就是我们的附魔师德莱斯。"
    ],
    rewards: []
  },
  "84": {
    lines: [
      "他也有特殊能力，以至于可以涛制剑的灵魂。"
    ],
    rewards: []
  },
  "85": {
    lines: [
      "但是德莱斯之所以能保持理智，是靠着吸收之前的黑暗能量。"
    ],
    rewards: []
  },
  "86": {
    lines: [
      "传送门关闭了，那哪来的黑暗能量呢？"
    ],
    rewards: [
      {
        item: vanillaItems.crying_obsidian,
        count: 2
      }
    ]
  },
  "87": {
    lines: [
      "之前的同伴们身上不是有吗，杀了他们不就有了，"
    ],
    rewards: []
  },
  "88": {
    lines: [
      "他的想法和行动都十分“干脆利落”。"
    ],
    rewards: []
  },
  "89": {
    lines: [
      "虽然这种活性嗨呀物质似乎会逐渐繁殖扩散感染，但还是十分稀少。"
    ],
    rewards: [
      {
        item: item_pollution_algae,
        count: 2
      },
      {
        item: item_dark_pearl,
        count: 2
      }
    ]
  },
  "90": {
    lines: [
      "如果你身上也携带着类似这种东西走在他隐居的神秘森林里面被他发现，估计他也会“干脆利落”的得到得到他想要的东西。"
    ],
    rewards: []
  },
  "91": {
    lines: [
      "真希望你能知道它的真正能力，并且活着回来呢！"
    ],
    rewards: []
  },
  "93": {
    lines: [
      "最具野心和威胁性的东西。"
    ],
    rewards: []
  },
  "94": {
    lines: [
      "实体灵魂生前是掠夺者之王手下最强大战士之一，实力远超掠夺者之王。"
    ],
    rewards: []
  },
  "95": {
    lines: [
      "但在挑战掠夺者之王时，由于掠夺者之王耍阴招而亡。"
    ],
    rewards: []
  },
  "96": {
    lines: [
      "他们之中有一个规矩，只有强者才配当王。"
    ],
    rewards: []
  },
  "97": {
    lines: [
      "他的灵魂本来是不足以化作实体的，但是由于它吞噬了太多的灵魂，逐渐出现了实体。"
    ],
    rewards: []
  },
  "98": {
    lines: [
      "而且还创造了暗影射手和真实之魂来帮助他消除潜在的威胁。"
    ],
    rewards: [
      {
        item: vanillaItems.bow,
        count: 1
      }
    ]
  },
  "99": {
    lines: [
      "或许有一天他会吞噬整个地狱的灵魂，但那时他将强大到无法被阻挡！"
    ],
    rewards: [
      {
        item: item_entity_soul,
        count: 1
      }
    ]
  }
};
