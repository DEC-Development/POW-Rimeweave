// 此文件由 tools/import.mjs 从 Dec 生成。修改转换规则后重新生成。
import { defineEntity } from "@dec-development/rimeweave/entity";
import * as loot from "../loot.mts";

// entities/abyssal_controller.json
defineEntity({
  "id": "abyssal_controller",
  "health": 150,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.005,
  "followRange": 256,
  "gravity": false,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "fly",
  "java": {
    "model": "geometry",
    "experience": [
      200,
      200
    ]
  },
  "client": {
    "geometry": "geometry.abyssal_controller",
    "texture": "textures/entity/abyssal_controller"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "深海牢笼",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": false
    },
    {
      "kind": "rangedAttack",
      "priority": 4,
      "projectile": "dec:wave_energy_inaccurated",
      "burstShots": 10,
      "burstInterval": 1,
      "maxInterval": 20,
      "interval": 20,
      "distance": 64
    },
    {
      "kind": "wander",
      "priority": 5,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 7,
      "distance": 8
    }
  ],
  "actions": {
    "idle": {
      "behaviors": [
        {
          "kind": "float",
          "priority": 0
        },
        {
          "kind": "retaliate",
          "priority": 1
        },
        {
          "kind": "nearestTarget",
          "priority": 2,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": false
        },
        {
          "kind": "rangedAttack",
          "priority": 4,
          "projectile": "dec:wave_energy_inaccurated",
          "burstShots": 10,
          "burstInterval": 1,
          "maxInterval": 20,
          "interval": 20,
          "distance": 64
        },
        {
          "kind": "wander",
          "priority": 5,
          "speedMultiplier": 1
        },
        {
          "kind": "randomLook",
          "priority": 6
        },
        {
          "kind": "lookAtPlayer",
          "priority": 7,
          "distance": 8
        }
      ],
      "duration": 140,
      "next": "accurate_shoot"
    },
    "accurate_shoot": {
      "behaviors": [
        {
          "kind": "float",
          "priority": 0
        },
        {
          "kind": "rangedAttack",
          "priority": 1,
          "projectile": "dec:wave_energy",
          "maxInterval": 20,
          "interval": 20,
          "distance": 64
        },
        {
          "kind": "retaliate",
          "priority": 2
        },
        {
          "kind": "nearestTarget",
          "priority": 3,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": false
        },
        {
          "kind": "wander",
          "priority": 5,
          "speedMultiplier": 1
        },
        {
          "kind": "randomLook",
          "priority": 6
        },
        {
          "kind": "lookAtPlayer",
          "priority": 7,
          "distance": 8
        }
      ],
      "duration": 140,
      "next": "idle"
    }
  },
  loot: loot.l_entities_abyssal_controller
});

// entities/ash_horse.json
defineEntity({
  "id": "ash_horse",
  "health": 300,
  "size": {
    "width": 1.4,
    "height": 1.6
  },
  "movement": 0.25,
  "followRange": 256,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "experience": [
      50,
      50
    ],
    "deathSpawns": [
      "dec:ash_horse_head"
    ]
  },
  "client": {
    "geometry": "geometry.ash_horse",
    "texture": "textures/entity/ash_horse"
  },
  "damageResistance": {
    "fire": 1
  },
  "rideable": {
    "passengers": [
      "dec:ash_knight"
    ],
    "seat": [
      0,
      1.1,
      -0.2
    ],
    "control": false
  },
  "bossBar": {
    "name": "灰烬马",
    "range": 32,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 7,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 8
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 8
    }
  ]
});

// entities/ash_horse_head.json
defineEntity({
  "id": "ash_horse_head",
  "health": 150,
  "size": {
    "width": 1,
    "height": 1
  },
  "movement": 0.01,
  "followRange": 64,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "fly",
  "java": {
    "model": "geometry",
    "experience": [
      300,
      300
    ]
  },
  "client": {
    "geometry": "geometry.ash_horse_head",
    "texture": "textures/entity/ash_horse"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "灰烬马的头",
    "range": 32,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 3
    },
    {
      "kind": "rangedAttack",
      "priority": 4,
      "projectile": "dec:ash_energy",
      "burstShots": 7,
      "burstInterval": 10,
      "maxInterval": 40,
      "interval": 20,
      "distance": 64
    }
  ],
  loot: loot.l_entities_ash_horse_head
});

// entities/ash_horse_head_tp_anchor.json
defineEntity({
  "id": "ash_horse_head_tp_anchor",
  "health": 100000,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "gravity": false,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/ash_knight.json
defineEntity({
  "id": "ash_knight",
  "health": 400,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.2,
  "followRange": 256,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "experience": [
      70,
      70
    ],
    "equipment": {
      "table": "dec:rimeweave/l_entities_ash_knight_gear",
      "drops": {}
    },
    "deathSpawns": [
      "dec:ash_knight_head",
      "dec:ash_sword"
    ]
  },
  "client": {
    "geometry": "geometry.ash_knight",
    "texture": "textures/entity/ash_knight"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "灰烬骑士",
    "range": 32,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": false
    },
    {
      "kind": "wander",
      "priority": 7,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 8
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 8
    }
  ]
});

// entities/ash_knight_head.json
defineEntity({
  "id": "ash_knight_head",
  "health": 300,
  "size": {
    "width": 0.8,
    "height": 0.8
  },
  "attackDamage": 14,
  "followRange": 64,
  "gravity": false,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "experience": [
      300,
      300
    ]
  },
  "client": {
    "geometry": "geometry.ash_knight_head",
    "texture": "textures/entity/ash_knight"
  },
  "bossBar": {
    "name": "灰烬之首",
    "range": 32,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "lookAtPlayer",
      "priority": 8,
      "distance": 8
    }
  ],
  loot: loot.l_entities_ash_knight_head
});

// entities/ash_knight_head_tp_anchor.json
defineEntity({
  "id": "ash_knight_head_tp_anchor",
  "health": 100000,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "gravity": false,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/ash_sword.json
defineEntity({
  "id": "ash_sword",
  "health": 100,
  "size": {
    "width": 1,
    "height": 0.5
  },
  "movement": 1.7,
  "attackDamage": 10,
  "followRange": 64,
  "gravity": false,
  "canClimb": false,
  "spawnable": false,
  "navigation": "fly",
  "java": {
    "model": "geometry",
    "swoop": [
      4,
      10
    ],
    "experience": [
      200,
      200
    ]
  },
  "client": {
    "geometry": "geometry.ash_sword",
    "texture": "textures/items/dust_destroyer"
  },
  "bossBar": {
    "name": "灰烬之刃",
    "range": 32,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "player"
      ],
      "mustSee": false
    }
  ],
  loot: loot.l_entities_ash_sword
});

// entities/baby_ender_dragon.json
defineEntity({
  "id": "baby_ender_dragon",
  "health": 300,
  "size": {
    "width": 3,
    "height": 1.5
  },
  "movement": 0.8,
  "attackDamage": 12,
  "followRange": 256,
  "gravity": false,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "fly",
  "java": {
    "model": "geometry",
    "experience": [
      200,
      200
    ]
  },
  "client": {
    "geometry": "geometry.dragon_small",
    "texture": "textures/entity/baby_ender_dragon"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "末影幼龙",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "nearestTarget",
      "priority": 0,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    }
  ]
});

// entities/dark_werewolf.json
defineEntity({
  "id": "dark_werewolf",
  "health": 100,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.23,
  "attackDamage": 7,
  "followRange": 25,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "variants": [
      [
        {
          "weight": 380,
          "movement": 0.23,
          "scale": 1.2
        },
        {
          "weight": 17,
          "movement": 0.35,
          "scale": 0.8
        },
        {
          "weight": 3,
          "movement": 0.35,
          "scale": 0.8
        }
      ]
    ],
    "experience": [
      50,
      50
    ],
    "nightDespawn": true,
    "spawn": {
      "category": "monster",
      "groups": [
        {
          "tag": "dec:spawn_werewolf_0_dark_werewolf",
          "weight": 1,
          "min": 1,
          "max": 2,
          "chance": 0.2,
          "light": [
            0,
            7
          ],
          "medium": "land",
          "density": {
            "surface": 2,
            "underground": 1
          },
          "peaceful": false
        }
      ]
    }
  },
  "client": {
    "geometry": "geometry.werewolf",
    "texture": "textures/entity/dark_werewolf"
  },
  "rideable": {
    "passengers": [
      "minecraft:werewolf",
      "dec:dark_werewolf",
      "dec:werewolf"
    ],
    "seat": [
      0,
      1.1,
      -0.35
    ],
    "control": false
  },
  "bossBar": {
    "name": "暗狼人",
    "range": 16,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "meleeAttack",
      "priority": 3,
      "speedMultiplier": 1,
      "trackTarget": false
    },
    {
      "kind": "wander",
      "priority": 6,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 7
    },
    {
      "kind": "lookAtPlayer",
      "priority": 8,
      "distance": 6,
      "probability": 0.02
    }
  ]
});

// entities/enchant_illager.json
defineEntity({
  "id": "enchant_illager",
  "health": 700,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.55,
  "followRange": 64,
  "canClimb": true,
  "knockbackResistance": 0.5,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "EVOKER",
    "texture": "dec:textures/entity/illager/enchant_illager.png",
    "summons": [
      {
        "entity": "dec:ghost_iron_sword",
        "weight": 1,
        "count": 2,
        "cooldown": 100,
        "cast": 40,
        "delay": 20,
        "interval": 20,
        "min": 3,
        "max": 64,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 2,
        "lifetime": 400,
        "shape": "line",
        "target": false
      },
      {
        "entity": "dec:ghost_wooden_staff",
        "weight": 2,
        "count": 4,
        "cooldown": 100,
        "cast": 100,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 8,
        "capRadius": 16,
        "size": 2,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      },
      {
        "entity": "dec:enchant_armor_by_boss",
        "weight": 1,
        "count": 3,
        "cooldown": 100,
        "cast": 100,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 8,
        "capRadius": 16,
        "size": 2,
        "lifetime": 800,
        "shape": "circle",
        "target": false
      },
      {
        "entity": "dec:ghost_iron_axe",
        "weight": 1,
        "count": 20,
        "cooldown": 100,
        "cast": 100,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 30,
        "capRadius": 6,
        "size": 6,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      }
    ],
    "fatalReplacement": "dec:enchant_illager_1",
    "spawnProtection": 100
  },
  "bossBar": {
    "name": "附魔师",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "avoid",
      "priority": 5,
      "targets": [
        "player"
      ],
      "distance": 8
    },
    {
      "kind": "wander",
      "priority": 8,
      "speedMultiplier": 0.6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 3,
      "probability": 1
    }
  ]
});

// entities/enchant_illager_1.json
defineEntity({
  "id": "enchant_illager_1",
  "health": 700,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.55,
  "followRange": 64,
  "canClimb": true,
  "knockbackResistance": 0.5,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "EVOKER",
    "texture": "dec:textures/entity/illager/enchant_illager.png",
    "summons": [
      {
        "entity": "dec:ghost_diamond_sword",
        "weight": 1,
        "count": 2,
        "cooldown": 60,
        "cast": 40,
        "delay": 20,
        "interval": 20,
        "min": 3,
        "max": 64,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 2,
        "lifetime": 400,
        "shape": "line",
        "target": false
      },
      {
        "entity": "dec:ghost_diamond_staff",
        "weight": 2,
        "count": 3,
        "cooldown": 60,
        "cast": 40,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 8,
        "capRadius": 16,
        "size": 2,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      },
      {
        "entity": "dec:enchant_diamond_armor",
        "weight": 1,
        "count": 3,
        "cooldown": 60,
        "cast": 40,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 8,
        "capRadius": 16,
        "size": 2,
        "lifetime": 800,
        "shape": "circle",
        "target": false
      },
      {
        "entity": "dec:ghost_diamond_axe",
        "followUp": [
          {
            "count": 3,
            "size": 2,
            "lifetime": 600,
            "delay": 0,
            "interval": 0,
            "shape": "circle",
            "target": false
          }
        ],
        "weight": 1,
        "count": 20,
        "cooldown": 100,
        "cast": 100,
        "delay": 6,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 30,
        "capRadius": 6,
        "size": 6,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      }
    ],
    "fatalReplacement": "dec:enchant_illager_2"
  },
  "bossBar": {
    "name": "附魔师",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "avoid",
      "priority": 5,
      "targets": [
        "player"
      ],
      "distance": 8
    },
    {
      "kind": "wander",
      "priority": 8,
      "speedMultiplier": 0.6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 3,
      "probability": 1
    }
  ]
});

// entities/enchant_illager_2.json
defineEntity({
  "id": "enchant_illager_2",
  "health": 400,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.3,
  "attackDamage": 1,
  "followRange": 256,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "VINDICATOR",
    "texture": "dec:textures/entity/illager/enchant_illager_2.png",
    "experience": [
      300,
      300
    ],
    "equipment": {
      "table": "dec:rimeweave/l_entities_enchant_illager_gear",
      "drops": {
        "mainhand": 0.1
      }
    }
  },
  "bossBar": {
    "name": "附魔师",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "meleeAttack",
      "priority": 3,
      "speedMultiplier": 1,
      "trackTarget": false
    },
    {
      "kind": "wander",
      "priority": 9,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 10,
      "distance": 8,
      "probability": 0.02
    }
  ],
  loot: loot.l_entities_enchant_illager
});

// entities/entity_soul.json
defineEntity({
  "id": "entity_soul",
  "health": 170,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.5,
  "followRange": 256,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "summons": [
      {
        "entity": "dec:real_soul",
        "weight": 5,
        "count": 2,
        "cooldown": 40,
        "cast": 20,
        "delay": 40,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 8,
        "lifetime": 800,
        "shape": "circle",
        "target": false
      },
      {
        "entity": "dec:soul_soldier",
        "weight": 3,
        "count": 4,
        "cooldown": 20,
        "cast": 20,
        "delay": 20,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 3,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      },
      {
        "entity": "dec:soul",
        "weight": 3,
        "count": 3,
        "cooldown": 0,
        "cast": 10,
        "delay": 40,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 2,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      }
    ]
  },
  "client": {
    "geometry": "geometry.escaped_soul",
    "texture": "textures/entity/entity_soul"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "实体灵魂",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 8,
      "speedMultiplier": 0.6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 3,
      "probability": 1
    },
    {
      "kind": "float",
      "priority": 20
    }
  ]
});

// entities/entity_soul_1.json
defineEntity({
  "id": "entity_soul_1",
  "health": 100,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.5,
  "followRange": 256,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "summons": [
      {
        "entity": "dec:real_soul",
        "weight": 5,
        "count": 2,
        "cooldown": 40,
        "cast": 20,
        "delay": 40,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 8,
        "lifetime": 800,
        "shape": "circle",
        "target": false
      },
      {
        "entity": "dec:soul_soldier",
        "weight": 3,
        "count": 4,
        "cooldown": 20,
        "cast": 20,
        "delay": 20,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 3,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      },
      {
        "entity": "dec:soul",
        "weight": 3,
        "count": 3,
        "cooldown": 0,
        "cast": 10,
        "delay": 40,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 2,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      }
    ]
  },
  "client": {
    "geometry": "geometry.escaped_soul",
    "texture": "textures/entity/entity_soul"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "实体灵魂",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 8,
      "speedMultiplier": 0.6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 3,
      "probability": 1
    },
    {
      "kind": "float",
      "priority": 20
    }
  ]
});

// entities/escaped_soul.json
defineEntity({
  "id": "escaped_soul",
  "health": 100000,
  "size": {
    "width": 1.8,
    "height": 0.7
  },
  "gravity": false,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "fatalReplacement": "dec:escaped_soul_1"
  },
  "client": {
    "geometry": "geometry.escaped_soul",
    "texture": "textures/entity/escaped_soul/escaped_soul_soul"
  },
  "bossBar": {
    "name": "逃逸之魂",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": []
});

// entities/escaped_soul_1.json
defineEntity({
  "id": "escaped_soul_1",
  "health": 250,
  "size": {
    "width": 1.8,
    "height": 0.7
  },
  "gravity": false,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "fatalReplacement": "dec:escaped_soul_2",
    "arrivalSpawns": [
      "dec:entity_soul"
    ]
  },
  "client": {
    "geometry": "geometry.escaped_soul",
    "texture": "textures/entity/escaped_soul/escaped_soul_entity"
  },
  "bossBar": {
    "name": "逃逸之魂",
    "range": 2,
    "darkenSky": false
  },
  "behaviors": []
});

// entities/escaped_soul_2.json
defineEntity({
  "id": "escaped_soul_2",
  "health": 150,
  "size": {
    "width": 1.8,
    "height": 0.7
  },
  "gravity": false,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "fatalReplacement": "dec:escaped_soul_3",
    "transitionDelay": 60,
    "arrivalSpawns": [
      "dec:entity_soul_1",
      "dec:shadow_soul_1",
      "dec:shadow_soul_2"
    ]
  },
  "client": {
    "geometry": "geometry.escaped_soul",
    "texture": "textures/entity/escaped_soul/escaped_soul_entity"
  },
  "bossBar": {
    "name": "逃逸之魂",
    "range": 2,
    "darkenSky": false
  },
  "behaviors": []
});

// entities/escaped_soul_3.json
defineEntity({
  "id": "escaped_soul_3",
  "health": 100000,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "gravity": false,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "invisible",
    "arrivalSpawns": [
      "dec:escaped_soul_entity"
    ]
  },
  "behaviors": [],
  loot: loot.l_entities_escaped_soul
});

// entities/escaped_soul_entity.json
defineEntity({
  "id": "escaped_soul_entity",
  "health": 400,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.32,
  "attackDamage": 20,
  "followRange": 16,
  "canClimb": true,
  "knockbackResistance": 0.7,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "meleeEffect": {
      "id": "minecraft:blindness",
      "ticks": 20,
      "amplifier": 0
    },
    "experience": [
      400,
      400
    ],
    "removeOnDeath": {
      "id": "dec:escaped_soul_3",
      "range": 64
    }
  },
  "client": {
    "geometry": "geometry.escaped_soul",
    "texture": "textures/entity/escaped_soul/escaped_soul_entity"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "逃逸之魂",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player"
      ],
      "mustSee": true
    },
    {
      "kind": "meleeAttack",
      "priority": 3,
      "speedMultiplier": 1,
      "trackTarget": false
    },
    {
      "kind": "wander",
      "priority": 5,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 7,
      "distance": 8
    }
  ],
  loot: loot.l_entities_escaped_soul
});

// entities/everlasting_winter_ghast.json
defineEntity({
  "id": "everlasting_winter_ghast",
  "health": 300,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.35,
  "attackDamage": 2,
  "followRange": 64,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "equipment": {
      "table": "dec:rimeweave/l_entities_everlasting_winter_ghast_staff_gear",
      "drops": {
        "mainhand": 0
      }
    },
    "deathSpawns": [
      "dec:everlasting_winter_ghast_1",
      "dec:ice_spirit",
      "dec:ice_spirit",
      "dec:ice_spirit"
    ]
  },
  "client": {
    "geometry": "geometry.everlasting_winter_ghast",
    "texture": "textures/entity/everlasting_winter_ghast"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "永冬恶魂",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player"
      ],
      "mustSee": true
    },
    {
      "kind": "lookAtTarget",
      "priority": 5
    },
    {
      "kind": "wander",
      "priority": 8,
      "speedMultiplier": 0.6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 64,
      "probability": 1
    },
    {
      "kind": "float",
      "priority": 20
    }
  ]
});

// entities/everlasting_winter_ghast_1.json
defineEntity({
  "id": "everlasting_winter_ghast_1",
  "health": 350,
  "size": {
    "width": 5,
    "height": 5
  },
  "followRange": 64,
  "gravity": false,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "GHAST",
    "texture": "dec:textures/entity/ghast/everlasting_winter_ghast_1.png",
    "experience": [
      500,
      500
    ]
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "永冬恶魂",
    "range": 64,
    "darkenSky": true
  },
  "behaviors": [
    {
      "kind": "nearestTarget",
      "priority": 0,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "rangedAttack",
      "priority": 4,
      "projectile": "dec:frozen_ball",
      "burstShots": 10,
      "burstInterval": 8,
      "maxInterval": 40,
      "interval": 40,
      "distance": 64
    },
    {
      "kind": "lookAtPlayer",
      "priority": 6,
      "distance": 8
    }
  ]
});

// entities/everlasting_winter_ghast_anchor.json
defineEntity({
  "id": "everlasting_winter_ghast_anchor",
  "health": 100000,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "gravity": false,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/frozen_heart.json
defineEntity({
  "id": "frozen_heart",
  "health": 150,
  "size": {
    "width": 1,
    "height": 1
  },
  "movement": 0.01,
  "followRange": 64,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "fly",
  "java": {
    "model": "geometry",
    "experience": [
      100,
      100
    ],
    "nightDespawn": true,
    "successorProfiles": [
      {
        "from": "dec:frozen_heart_sleeping",
        "despawnAtDay": true
      }
    ]
  },
  "client": {
    "geometry": "geometry.frozen_heart",
    "texture": "textures/entity/frozen_heart"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "冰冻之心",
    "range": 32,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 3
    }
  ],
  loot: loot.l_entities_frozen_heart
});

// entities/host_of_deep.json
defineEntity({
  "id": "host_of_deep",
  "health": 400,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.5,
  "followRange": 64,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "summons": [
      {
        "entity": "minecraft:evoker_fangs",
        "followUp": [
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 0,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 3,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 4,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 19,
            "size": 5,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 6,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 7,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 8,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 9,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 10,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 9,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 8,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 7,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 6,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 19,
            "size": 5,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 4,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 3,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          }
        ],
        "weight": 2,
        "count": 15,
        "cooldown": 20,
        "cast": 40,
        "delay": 10,
        "interval": 2,
        "min": 0,
        "max": 10,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 15,
        "lifetime": 22,
        "shape": "line",
        "target": false
      },
      {
        "entity": "dec:elf_of_deep",
        "weight": 1,
        "count": 1,
        "cooldown": 20,
        "cast": 80,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 6,
        "capRadius": 16,
        "size": 4,
        "lifetime": 600,
        "shape": "circle",
        "target": true
      }
    ],
    "summonState": "idle",
    "fatalReplacement": "dec:host_of_deep_1"
  },
  "client": {
    "geometry": "geometry.host_of_deep",
    "texture": "textures/entity/illager/host_of_deep"
  },
  "bossBar": {
    "name": "深渊之主",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "avoid",
      "priority": 5,
      "targets": [
        "player"
      ],
      "distance": 8
    },
    {
      "kind": "wander",
      "priority": 8,
      "speedMultiplier": 0.6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 3,
      "probability": 1
    }
  ],
  "actions": {
    "idle": {
      "behaviors": [
        {
          "kind": "float",
          "priority": 0
        },
        {
          "kind": "retaliate",
          "priority": 1
        },
        {
          "kind": "nearestTarget",
          "priority": 2,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": true
        },
        {
          "kind": "avoid",
          "priority": 5,
          "targets": [
            "player"
          ],
          "distance": 8
        },
        {
          "kind": "wander",
          "priority": 8,
          "speedMultiplier": 0.6
        },
        {
          "kind": "lookAtPlayer",
          "priority": 9,
          "distance": 3,
          "probability": 1
        }
      ],
      "duration": 120,
      "next": "ranged_mode"
    },
    "ranged_mode": {
      "behaviors": [
        {
          "kind": "float",
          "priority": 0
        },
        {
          "kind": "rangedAttack",
          "priority": 1,
          "projectile": "dec:deep_cloud",
          "burstShots": 20,
          "burstInterval": 6,
          "maxInterval": 20,
          "interval": 20,
          "distance": 64
        },
        {
          "kind": "retaliate",
          "priority": 2
        },
        {
          "kind": "nearestTarget",
          "priority": 3,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": true
        },
        {
          "kind": "avoid",
          "priority": 5,
          "targets": [
            "player"
          ],
          "distance": 8
        },
        {
          "kind": "wander",
          "priority": 8,
          "speedMultiplier": 0.6
        },
        {
          "kind": "lookAtPlayer",
          "priority": 9,
          "distance": 3,
          "probability": 1
        }
      ],
      "duration": 160,
      "next": "idle"
    }
  }
});

// entities/host_of_deep_1.json
defineEntity({
  "id": "host_of_deep_1",
  "health": 400,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.4,
  "followRange": 64,
  "canClimb": true,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "summons": [
      {
        "entity": "minecraft:evoker_fangs",
        "followUp": [
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 0,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 3,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 4,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 19,
            "size": 5,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 6,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 7,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 8,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 9,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 10,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 9,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 8,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 7,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 6,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 19,
            "size": 5,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 4,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 3,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          }
        ],
        "weight": 2,
        "count": 15,
        "cooldown": 20,
        "cast": 40,
        "delay": 10,
        "interval": 2,
        "min": 0,
        "max": 10,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 15,
        "lifetime": 22,
        "shape": "line",
        "target": false
      },
      {
        "entity": "dec:shadow_of_deep",
        "weight": 1,
        "count": 1,
        "cooldown": 20,
        "cast": 80,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 8,
        "capRadius": 16,
        "size": 1,
        "lifetime": 1200,
        "shape": "circle",
        "target": true
      }
    ],
    "equipment": {
      "table": "dec:rimeweave/l_entities_host_of_deep_gear",
      "drops": {
        "mainhand": 0
      }
    },
    "summonState": "idle",
    "fatalReplacement": "dec:host_of_deep_2"
  },
  "client": {
    "geometry": "geometry.host_of_deep",
    "texture": "textures/entity/illager/host_of_deep"
  },
  "bossBar": {
    "name": "深渊之主",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 8,
      "speedMultiplier": 0.6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 3,
      "probability": 1
    }
  ],
  "actions": {
    "idle": {
      "behaviors": [
        {
          "kind": "float",
          "priority": 0
        },
        {
          "kind": "retaliate",
          "priority": 1
        },
        {
          "kind": "nearestTarget",
          "priority": 2,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": true
        },
        {
          "kind": "wander",
          "priority": 8,
          "speedMultiplier": 0.6
        },
        {
          "kind": "lookAtPlayer",
          "priority": 9,
          "distance": 3,
          "probability": 1
        }
      ],
      "duration": 120,
      "next": "ranged_mode"
    },
    "ranged_mode": {
      "behaviors": [
        {
          "kind": "float",
          "priority": 0
        },
        {
          "kind": "rangedAttack",
          "priority": 1,
          "projectile": "dec:deep_cloud",
          "burstShots": 20,
          "burstInterval": 6,
          "maxInterval": 20,
          "interval": 20,
          "distance": 64
        },
        {
          "kind": "retaliate",
          "priority": 2
        },
        {
          "kind": "nearestTarget",
          "priority": 3,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": true
        },
        {
          "kind": "wander",
          "priority": 8,
          "speedMultiplier": 0.6
        },
        {
          "kind": "lookAtPlayer",
          "priority": 9,
          "distance": 3,
          "probability": 1
        }
      ],
      "duration": 160,
      "next": "idle"
    }
  }
});

// entities/host_of_deep_2.json
defineEntity({
  "id": "host_of_deep_2",
  "health": 100,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.4,
  "followRange": 64,
  "canClimb": true,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "summons": [
      {
        "entity": "minecraft:evoker_fangs",
        "followUp": [
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 0,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 3,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 4,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 19,
            "size": 5,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 6,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 7,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 8,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 9,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 10,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 9,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 8,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 7,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 23,
            "size": 6,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 19,
            "size": 5,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 4,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 3,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 4,
            "interval": 0,
            "shape": "circle",
            "target": false
          }
        ],
        "weight": 2,
        "count": 15,
        "cooldown": 20,
        "cast": 40,
        "delay": 10,
        "interval": 2,
        "min": 0,
        "max": 10,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 15,
        "lifetime": 22,
        "shape": "line",
        "target": false
      },
      {
        "entity": "dec:shadow_of_deep",
        "weight": 1,
        "count": 1,
        "cooldown": 20,
        "cast": 80,
        "delay": 0,
        "interval": 0,
        "min": 0,
        "max": 64,
        "cap": 8,
        "capRadius": 16,
        "size": 5,
        "lifetime": 1200,
        "shape": "circle",
        "target": true
      }
    ],
    "experience": [
      500,
      500
    ],
    "equipment": {
      "table": "dec:rimeweave/l_entities_host_of_deep_gear",
      "drops": {
        "mainhand": 0
      }
    },
    "summonState": "idle"
  },
  "client": {
    "geometry": "geometry.host_of_deep",
    "texture": "textures/entity/illager/host_of_deep"
  },
  "bossBar": {
    "name": "深渊之主",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 8,
      "speedMultiplier": 0.6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 3,
      "probability": 1
    }
  ],
  "actions": {
    "idle": {
      "behaviors": [
        {
          "kind": "float",
          "priority": 0
        },
        {
          "kind": "retaliate",
          "priority": 1
        },
        {
          "kind": "nearestTarget",
          "priority": 2,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": true
        },
        {
          "kind": "wander",
          "priority": 8,
          "speedMultiplier": 0.6
        },
        {
          "kind": "lookAtPlayer",
          "priority": 9,
          "distance": 3,
          "probability": 1
        }
      ],
      "duration": 120,
      "next": "ranged_mode"
    },
    "ranged_mode": {
      "behaviors": [
        {
          "kind": "float",
          "priority": 0
        },
        {
          "kind": "rangedAttack",
          "priority": 1,
          "projectile": "dec:deep_cloud",
          "burstShots": 20,
          "burstInterval": 6,
          "maxInterval": 20,
          "interval": 20,
          "distance": 64
        },
        {
          "kind": "retaliate",
          "priority": 2
        },
        {
          "kind": "nearestTarget",
          "priority": 3,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": true
        },
        {
          "kind": "wander",
          "priority": 8,
          "speedMultiplier": 0.6
        },
        {
          "kind": "lookAtPlayer",
          "priority": 9,
          "distance": 3,
          "probability": 1
        }
      ],
      "duration": 160,
      "next": "idle"
    }
  },
  loot: loot.l_entities_host_of_deep
});

// entities/king_of_pillager.json
defineEntity({
  "id": "king_of_pillager",
  "health": 200,
  "size": {
    "width": 0.6,
    "height": 2
  },
  "movement": 0.37,
  "followRange": 256,
  "canClimb": false,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "summons": [
      {
        "entity": "minecraft:evoker_fangs",
        "followUp": [
          {
            "count": 7,
            "size": 2,
            "lifetime": 22,
            "delay": 3,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 9,
            "size": 3,
            "lifetime": 22,
            "delay": 3,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 11,
            "size": 4,
            "lifetime": 22,
            "delay": 3,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 13,
            "size": 5,
            "lifetime": 22,
            "delay": 3,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 15,
            "size": 6,
            "lifetime": 22,
            "delay": 3,
            "interval": 0,
            "shape": "circle",
            "target": false
          },
          {
            "count": 17,
            "size": 7,
            "lifetime": 22,
            "delay": 3,
            "interval": 0,
            "shape": "circle",
            "target": false
          }
        ],
        "weight": 4,
        "count": 5,
        "cooldown": 0,
        "cast": 40,
        "delay": 20,
        "interval": 0,
        "min": 0,
        "max": 3,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 1,
        "lifetime": 22,
        "shape": "circle",
        "target": false
      },
      {
        "entity": "minecraft:evoker_fangs",
        "weight": 5,
        "count": 40,
        "cooldown": 0,
        "cast": 40,
        "delay": 20,
        "interval": 1,
        "min": 3,
        "max": 256,
        "cap": 2147483647,
        "capRadius": 16,
        "size": 40,
        "lifetime": 22,
        "shape": "line",
        "target": false
      },
      {
        "entity": "dec:pillager_by_boss",
        "weight": 2,
        "count": 3,
        "cooldown": 200,
        "cast": 40,
        "delay": 40,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 10,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      },
      {
        "entity": "dec:vindicator_by_boss",
        "weight": 2,
        "count": 2,
        "cooldown": 200,
        "cast": 40,
        "delay": 40,
        "interval": 0,
        "min": 0,
        "max": 256,
        "cap": 8,
        "capRadius": 16,
        "size": 10,
        "lifetime": 400,
        "shape": "circle",
        "target": false
      }
    ],
    "experience": [
      110,
      110
    ],
    "equipment": {
      "table": "dec:rimeweave/l_entities_king_of_pillager_gear",
      "drops": {
        "mainhand": 0
      }
    },
    "randomPhases": [
      {
        "state": "summon",
        "weight": 5
      },
      {
        "state": "attack",
        "weight": 3
      }
    ],
    "summonState": "summon",
    "spawnProtection": 100,
    "spawnSlowness": 100
  },
  "client": {
    "geometry": "geometry.king_of_pillager",
    "texture": "textures/entity/king_of_pillager"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "掠夺者之王",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 7,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 8
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 8
    }
  ],
  "actions": {
    "idle": {
      "behaviors": [
        {
          "kind": "float",
          "priority": 0
        },
        {
          "kind": "retaliate",
          "priority": 1
        },
        {
          "kind": "nearestTarget",
          "priority": 2,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": true
        },
        {
          "kind": "wander",
          "priority": 7,
          "speedMultiplier": 1
        },
        {
          "kind": "randomLook",
          "priority": 8
        },
        {
          "kind": "lookAtPlayer",
          "priority": 9,
          "distance": 8
        }
      ],
      "duration": 100,
      "next": "summon"
    },
    "summon": {
      "behaviors": [
        {
          "kind": "float",
          "priority": 0
        },
        {
          "kind": "retaliate",
          "priority": 1
        },
        {
          "kind": "nearestTarget",
          "priority": 2,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": true
        },
        {
          "kind": "wander",
          "priority": 7,
          "speedMultiplier": 1
        },
        {
          "kind": "randomLook",
          "priority": 8
        },
        {
          "kind": "lookAtPlayer",
          "priority": 9,
          "distance": 8
        }
      ],
      "duration": 100,
      "next": "attack"
    },
    "attack": {
      "behaviors": [
        {
          "kind": "float",
          "priority": 0
        },
        {
          "kind": "retaliate",
          "priority": 1
        },
        {
          "kind": "nearestTarget",
          "priority": 2,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": true
        },
        {
          "kind": "wander",
          "priority": 7,
          "speedMultiplier": 1
        },
        {
          "kind": "randomLook",
          "priority": 8
        },
        {
          "kind": "lookAtPlayer",
          "priority": 9,
          "distance": 8
        }
      ],
      "duration": 300,
      "next": "summon"
    }
  },
  loot: loot.l_entities_king_of_pillager
});

// entities/leaves_golem.json
defineEntity({
  "id": "leaves_golem",
  "health": 200,
  "size": {
    "width": 1.4,
    "height": 2.9
  },
  "movement": 0.3,
  "attackDamage": 5,
  "followRange": 64,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "experience": [
      100,
      100
    ],
    "spawnRanges": {
      "attackDamage": [
        5,
        9
      ]
    },
    "spawnProtection": 100,
    "spawnSlowness": 100,
    "phaseRoar": {
      "state": "roar",
      "next": "normal",
      "duration": 24,
      "attackAt": 10,
      "radius": 4,
      "damage": 6,
      "knockback": 3,
      "excluded": [
        "dec:abyssal_controller",
        "dec:abyssal_shadow",
        "dec:ash_blaze",
        "dec:ash_bomb",
        "dec:ash_horse",
        "dec:ash_horse_head",
        "dec:ash_knight",
        "dec:ash_knight_head",
        "dec:ash_sword",
        "dec:ash_sword_phantom",
        "dec:baby_ender_dragon",
        "dec:bat_charger",
        "dec:blood_zombie",
        "dec:bomber",
        "dec:carnager",
        "dec:chest_monster",
        "dec:crimson_slime",
        "dec:dark_snow_man",
        "dec:dark_werewolf",
        "dec:dragon_head",
        "dec:elf_of_ash",
        "dec:elf_of_chaos",
        "dec:elf_of_deep",
        "dec:elf_of_leaves",
        "dec:enchant_armor",
        "dec:enchant_armor_by_boss",
        "dec:enchant_diamond_armor",
        "dec:enchant_illager",
        "dec:enchant_illager_1",
        "dec:enchant_illager_2",
        "dec:end_stone_golem",
        "dec:ender_snake",
        "dec:ender_witch",
        "dec:ender_witch_puppet",
        "dec:entity_soul",
        "dec:entity_soul_1",
        "dec:escaped_soul",
        "dec:escaped_soul_1",
        "dec:escaped_soul_2",
        "dec:escaped_soul_3",
        "dec:escaped_soul_entity",
        "dec:everlasting_winter_ghast",
        "dec:everlasting_winter_ghast_1",
        "dec:everlasting_winter_shadow",
        "dec:evil_snow_man",
        "dec:frozen_ghast",
        "dec:frozen_heart",
        "dec:frozen_heart_sleeping",
        "dec:frozen_man",
        "dec:frozen_shadow",
        "dec:frozen_spider",
        "dec:gargoyle",
        "dec:ghost_diamond_axe",
        "dec:ghost_diamond_staff",
        "dec:ghost_diamond_sword",
        "dec:ghost_iron_axe",
        "dec:ghost_iron_sword",
        "dec:ghost_wooden_staff",
        "dec:goblin",
        "dec:goblin_sniper",
        "dec:goblin_wizard",
        "dec:host_of_deep",
        "dec:host_of_deep_1",
        "dec:host_of_deep_2",
        "dec:ice_bat",
        "dec:ice_blaze",
        "dec:ice_creeper",
        "dec:ice_monster",
        "dec:ice_spirit",
        "dec:ice_wizard",
        "dec:ice_zombie",
        "dec:illusion_zombie",
        "dec:illusioner",
        "dec:illusioner_puppet",
        "dec:jungle_spider",
        "dec:king_of_pillager",
        "dec:lava_lizard",
        "dec:leaves_golem",
        "dec:life_insect",
        "dec:little_soul",
        "dec:lurk_skeleton",
        "dec:lurk_zombie",
        "dec:mummy",
        "dec:mummy_skeleton",
        "dec:murloc",
        "dec:murloc_wizard",
        "dec:mushroom_monster",
        "dec:mushroom_zombie",
        "dec:mystical_skeleton",
        "dec:nether_creeper",
        "dec:nether_golem",
        "dec:nether_phantom",
        "dec:nether_skeleton",
        "dec:nether_skeleton_wizard",
        "dec:obsidian_golem",
        "dec:pillager_by_boss",
        "dec:pirate",
        "dec:predators",
        "dec:pumpkin_slime",
        "dec:radiate_creeper",
        "dec:radiate_enderman",
        "dec:radiate_skeleton",
        "dec:radiate_spider",
        "dec:real_soul",
        "dec:rumorer",
        "dec:saucer",
        "dec:shadow_archer",
        "dec:shadow_creeper",
        "dec:shadow_of_deep",
        "dec:shadow_of_sea",
        "dec:shadow_skeleton",
        "dec:shadow_skeleton_puppet",
        "dec:shadow_soul_1",
        "dec:shadow_soul_2",
        "dec:shadow_zombie",
        "dec:shadow_zombie_puppet",
        "dec:skeleton_assassin",
        "dec:skeleton_knight",
        "dec:skeleton_knight_commander",
        "dec:skeleton_warrior",
        "dec:skeleton_wizard",
        "dec:soul",
        "dec:soul_blaze",
        "dec:soul_insect",
        "dec:soul_skeleton",
        "dec:soul_soldier",
        "dec:soul_zombie",
        "dec:star",
        "dec:stone_golem",
        "dec:swamp_drowned",
        "dec:swamp_golem",
        "dec:tnt_creeper",
        "dec:tnt_snow_man",
        "dec:vampire_bat",
        "dec:vampire_bat_by_boss",
        "dec:vindicator_by_boss",
        "dec:warped_skeleton",
        "dec:watcher",
        "dec:werewolf",
        "dec:zombie_fish",
        "dec:zombie_summoner",
        "dec:zombie_warrior"
      ]
    }
  },
  "client": {
    "geometry": "geometry.leaves_golem",
    "texture": "textures/entity/leaves_golem"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "绿叶精华",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "moveTowardsTarget",
      "priority": 3,
      "speedMultiplier": 0.9
    },
    {
      "kind": "wander",
      "priority": 6,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 7,
      "distance": 6,
      "probability": 0.02
    },
    {
      "kind": "randomLook",
      "priority": 8
    }
  ],
  "actions": {
    "idle": {
      "behaviors": [
        {
          "kind": "nearestTarget",
          "priority": 2,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": true
        },
        {
          "kind": "moveTowardsTarget",
          "priority": 3,
          "speedMultiplier": 0.9
        },
        {
          "kind": "wander",
          "priority": 6,
          "speedMultiplier": 1
        },
        {
          "kind": "lookAtPlayer",
          "priority": 7,
          "distance": 6,
          "probability": 0.02
        },
        {
          "kind": "randomLook",
          "priority": 8
        }
      ],
      "duration": 100,
      "next": "normal"
    },
    "normal": {
      "behaviors": [
        {
          "kind": "meleeAttack",
          "priority": 1,
          "trackTarget": true
        },
        {
          "kind": "nearestTarget",
          "priority": 2,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": true
        },
        {
          "kind": "moveTowardsTarget",
          "priority": 3,
          "speedMultiplier": 0.9
        },
        {
          "kind": "wander",
          "priority": 6,
          "speedMultiplier": 1
        },
        {
          "kind": "lookAtPlayer",
          "priority": 7,
          "distance": 6,
          "probability": 0.02
        },
        {
          "kind": "randomLook",
          "priority": 8
        }
      ],
      "duration": 200,
      "next": "roar"
    },
    "roar": {
      "behaviors": [
        {
          "kind": "nearestTarget",
          "priority": 2,
          "targets": [
            "player",
            "villager"
          ],
          "mustSee": true
        },
        {
          "kind": "moveTowardsTarget",
          "priority": 3,
          "speedMultiplier": 0.9
        },
        {
          "kind": "wander",
          "priority": 6,
          "speedMultiplier": 1
        },
        {
          "kind": "lookAtPlayer",
          "priority": 7,
          "distance": 6,
          "probability": 0.02
        },
        {
          "kind": "randomLook",
          "priority": 8
        }
      ]
    }
  },
  loot: loot.l_entities_leaves_golem
});

// entities/life_insect.json
defineEntity({
  "id": "life_insect",
  "health": 40,
  "size": {
    "width": 0.4,
    "height": 0.3
  },
  "movement": 0.3,
  "attackDamage": 7,
  "followRange": 8,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "SILVERFISH",
    "texture": "dec:textures/entity/life_insect.png",
    "experience": [
      20,
      20
    ],
    "spawn": {
      "category": "monster",
      "groups": [
        {
          "tag": "dec:spawn_life_insect_0_life_insect",
          "weight": 3,
          "min": 1,
          "max": 1,
          "medium": "land",
          "density": {
            "surface": 1,
            "underground": 1
          },
          "exposure": "underground",
          "peaceful": false
        },
        {
          "tag": "dec:spawn_life_insect_1_life_insect",
          "weight": 5,
          "min": 1,
          "max": 1,
          "medium": "land",
          "density": {
            "surface": 2,
            "underground": 1
          },
          "exposure": "underground",
          "peaceful": false
        }
      ]
    }
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "生命虫",
    "range": 16,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 1
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "nearestTarget",
      "priority": 3,
      "targets": [
        "player"
      ]
    },
    {
      "kind": "meleeAttack",
      "priority": 4,
      "speedMultiplier": 1,
      "trackTarget": true
    }
  ],
  loot: loot.l_entities_life_insect
});

// entities/nether_golem.json
defineEntity({
  "id": "nether_golem",
  "health": 50,
  "size": {
    "width": 0.6,
    "height": 2
  },
  "movement": 0.25,
  "followRange": 64,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "experience": [
      50,
      50
    ],
    "spawn": {
      "category": "monster",
      "groups": [
        {
          "tag": "dec:spawn_nether_golem_0_nether_golem",
          "weight": 2,
          "min": 1,
          "max": 1,
          "medium": "land",
          "density": {
            "surface": 3,
            "underground": 3
          },
          "exposure": "underground",
          "peaceful": false
        }
      ]
    }
  },
  "client": {
    "geometry": "geometry.irongolem",
    "texture": "textures/entity/nether_golem"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "地狱傀儡",
    "range": 16,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 7,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 8
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 8
    }
  ]
});

// entities/obsidian_golem.json
defineEntity({
  "id": "obsidian_golem",
  "health": 250,
  "size": {
    "width": 1.4,
    "height": 2.9
  },
  "movement": 0.2,
  "attackDamage": 6,
  "followRange": 64,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "meleeEffect": {
      "id": "minecraft:slowness",
      "ticks": 40,
      "amplifier": 0
    },
    "experience": [
      60,
      60
    ],
    "spawn": {
      "category": "monster",
      "groups": [
        {
          "tag": "dec:spawn_obsidian_golem_0_obsidian_golem",
          "weight": 5,
          "min": 1,
          "max": 1,
          "light": [
            0,
            7
          ],
          "height": [
            -64,
            16
          ],
          "medium": "land",
          "density": {
            "surface": 0,
            "underground": 1
          },
          "exposure": "underground"
        }
      ]
    },
    "spawnRanges": {
      "attackDamage": [
        6,
        15
      ]
    }
  },
  "client": {
    "geometry": "geometry.irongolem",
    "texture": "textures/entity/obsidian_golem"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "黑曜石傀儡",
    "range": 16,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "meleeAttack",
      "priority": 1,
      "trackTarget": true
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "moveTowardsTarget",
      "priority": 3,
      "speedMultiplier": 0.9
    },
    {
      "kind": "wander",
      "priority": 6,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 7,
      "distance": 6,
      "probability": 0.02
    },
    {
      "kind": "randomLook",
      "priority": 8
    }
  ],
  loot: loot.l_entities_obsidian_golem
});

// entities/predators.json
defineEntity({
  "id": "predators",
  "health": 300,
  "size": {
    "width": 2.5,
    "height": 4.5
  },
  "movement": 1,
  "attackDamage": 12,
  "followRange": 256,
  "gravity": false,
  "canClimb": false,
  "spawnable": true,
  "navigation": "fly",
  "java": {
    "model": "layer",
    "layer": "BAT",
    "texture": "dec:textures/entity/predators.png",
    "experience": [
      200,
      200
    ],
    "randomPhases": [
      {
        "state": "summon",
        "weight": 1
      },
      {
        "state": "attack",
        "weight": 1
      }
    ],
    "swoop": [
      100,
      100
    ],
    "swoopState": "attack",
    "phaseSummons": [
      {
        "state": "summon",
        "period": 100,
        "cues": [
          {
            "tick": 40,
            "entity": "dec:vampire_bat_by_boss"
          },
          {
            "tick": 70,
            "entity": "dec:vampire_bat_by_boss"
          },
          {
            "tick": 86,
            "entity": "dec:vampire_bat_by_boss"
          },
          {
            "tick": 98,
            "entity": "dec:vampire_bat_by_boss"
          }
        ]
      },
      {
        "state": "attack",
        "period": 100,
        "cues": [
          {
            "tick": 20,
            "entity": "dec:bat_charger"
          }
        ]
      }
    ]
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "扑食者",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "player"
      ],
      "mustSee": false
    }
  ],
  "actions": {
    "idle": {
      "behaviors": [
        {
          "kind": "nearestTarget",
          "priority": 1,
          "targets": [
            "player"
          ],
          "mustSee": false
        }
      ],
      "duration": 100,
      "next": "summon"
    },
    "summon": {
      "behaviors": [
        {
          "kind": "nearestTarget",
          "priority": 1,
          "targets": [
            "player"
          ],
          "mustSee": false
        }
      ],
      "duration": 100,
      "next": "attack"
    },
    "attack": {
      "behaviors": [
        {
          "kind": "nearestTarget",
          "priority": 1,
          "targets": [
            "player"
          ],
          "mustSee": false
        }
      ],
      "duration": 400,
      "next": "summon"
    }
  },
  loot: loot.l_entities_predators
});

// entities/radiate_crystal.json
defineEntity({
  "id": "radiate_crystal",
  "health": 100000,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "gravity": false,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.radiate_crystal",
    "texture": "textures/entity/radiate_crystal"
  },
  "bossBar": {
    "name": "污染",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": []
});

// entities/shadow_crystal.json
defineEntity({
  "id": "shadow_crystal",
  "health": 100000,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "gravity": false,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.radiate_crystal",
    "texture": "textures/entity/shadow_crystal"
  },
  "bossBar": {
    "name": "暗影侵袭",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": []
});

// entities/shadow_soul_1.json
defineEntity({
  "id": "shadow_soul_1",
  "health": 200,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.15,
  "followRange": 16,
  "canClimb": true,
  "knockbackResistance": 0.7,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "experience": [
      100,
      100
    ]
  },
  "client": {
    "geometry": "geometry.escaped_soul",
    "texture": "textures/entity/shadow_soul/shadow_soul_1_entity"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "暗影之魂",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 5,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 7,
      "distance": 8
    }
  ]
});

// entities/shadow_soul_2.json
defineEntity({
  "id": "shadow_soul_2",
  "health": 200,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.15,
  "followRange": 16,
  "canClimb": true,
  "knockbackResistance": 0.7,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "experience": [
      100,
      100
    ]
  },
  "client": {
    "geometry": "geometry.escaped_soul",
    "texture": "textures/entity/shadow_soul/shadow_soul_2_entity"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "暗影之魂",
    "range": 64,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 5,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 7,
      "distance": 8
    }
  ]
});

// entities/skeleton_knight_commander.json
defineEntity({
  "id": "skeleton_knight_commander",
  "health": 100,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.3,
  "followRange": 32,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "SKELETON",
    "texture": "dec:textures/entity/skeleton/skeleton_knight_commander.png",
    "experience": [
      10,
      10
    ],
    "equipment": {
      "table": "dec:rimeweave/l_entities_skeleton_knight_commander_gear",
      "drops": {
        "mainhand": 0,
        "head": 0.01,
        "chest": 0.01,
        "legs": 0.01,
        "feet": 0.01
      }
    },
    "nightDespawn": true,
    "spawnRanges": {
      "health": [
        100,
        150
      ]
    }
  },
  "bossBar": {
    "name": "骷髅骑士长",
    "range": 16,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "nearestTarget",
      "priority": 3,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 5,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 7,
      "distance": 8
    }
  ]
});

// entities/star.json
defineEntity({
  "id": "star",
  "health": 45,
  "size": {
    "width": 1,
    "height": 1
  },
  "movement": 0.005,
  "followRange": 64,
  "gravity": false,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "fly",
  "java": {
    "model": "geometry",
    "experience": [
      15,
      15
    ],
    "spawn": {
      "category": "monster",
      "groups": [
        {
          "tag": "dec:spawn_star_0_star",
          "weight": 2,
          "min": 1,
          "max": 1,
          "light": [
            0,
            15
          ],
          "medium": "land",
          "density": {
            "surface": 2,
            "underground": 2
          },
          "exposure": "underground",
          "peaceful": false
        }
      ]
    },
    "spawnRanges": {
      "health": [
        45,
        55
      ]
    }
  },
  "client": {
    "geometry": "geometry.star",
    "texture": "textures/entity/star"
  },
  "bossBar": {
    "name": "星星",
    "range": 16,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "fleeSun",
      "priority": 1,
      "speedMultiplier": 1
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "rangedAttack",
      "priority": 3,
      "projectile": "dec:spots",
      "burstShots": 30,
      "burstInterval": 6,
      "maxInterval": 60,
      "interval": 60,
      "distance": 64
    },
    {
      "kind": "nearestTarget",
      "priority": 4,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": false
    },
    {
      "kind": "wander",
      "priority": 5,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 6
    },
    {
      "kind": "lookAtPlayer",
      "priority": 7,
      "distance": 8
    }
  ],
  loot: loot.l_entities_star
});

// entities/swamp_golem.json
defineEntity({
  "id": "swamp_golem",
  "health": 110,
  "size": {
    "width": 0.6,
    "height": 2
  },
  "movement": 0.25,
  "followRange": 64,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "amphibious",
  "java": {
    "model": "geometry",
    "experience": [
      40,
      40
    ],
    "spawn": {
      "category": "monster",
      "groups": [
        {
          "tag": "dec:spawn_swamp_golem_0_swamp_golem",
          "weight": 2,
          "min": 1,
          "max": 1,
          "light": [
            0,
            7
          ],
          "medium": "water",
          "density": {
            "surface": 2
          },
          "peaceful": false
        }
      ]
    }
  },
  "client": {
    "geometry": "geometry.irongolem",
    "texture": "textures/entity/swamp_golem"
  },
  "damageResistance": {
    "fire": 1
  },
  "bossBar": {
    "name": "沼泽巨怪",
    "range": 16,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 7,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 8
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 8
    }
  ],
  loot: loot.l_entities_swamp_golem
});

// entities/vengeful_ghost.json
defineEntity({
  "id": "vengeful_ghost",
  "health": 30,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.3,
  "attackDamage": 6,
  "followRange": 64,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "ZOMBIE",
    "texture": "dec:textures/entity/vengeful_ghost.png",
    "meleeEffect": {
      "id": "minecraft:blindness",
      "ticks": 100,
      "amplifier": 0
    },
    "nightDespawn": true
  },
  "bossBar": {
    "name": "怨魂",
    "range": 16,
    "darkenSky": false
  },
  "behaviors": [
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player"
      ],
      "mustSee": true
    },
    {
      "kind": "meleeAttack",
      "priority": 3
    },
    {
      "kind": "lookAtPlayer",
      "priority": 8,
      "distance": 6,
      "probability": 0.02
    }
  ]
});
