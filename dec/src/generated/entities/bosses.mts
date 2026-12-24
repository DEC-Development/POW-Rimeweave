import {
  projectile_ash_energy,
  projectile_deep_cloud,
  projectile_frozen_ball,
  projectile_spots,
  projectile_wave_energy,
  projectile_wave_energy_inaccurated,
} from "../../content.mts";
// 从 DecIsland 导入，现直接维护声明。
import * as skills from "../../entity-skills.mts";
import { defineEntity } from "@dec-development/rimeweave/entity";
import * as loot from "../../loot/index.mts";
import * as lifecycle from "../../entity-life.mts";

// entities/abyssal_controller.json
export const entity_abyssal_controller = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    200,
    200
  ],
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
      "projectile": projectile_wave_energy_inaccurated,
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
          "projectile": projectile_wave_energy_inaccurated,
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
          "projectile": projectile_wave_energy,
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
export const entity_ash_horse = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    50,
    50
  ],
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
export const entity_ash_horse_head = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    300,
    300
  ],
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
      "projectile": projectile_ash_energy,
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
export const entity_ash_horse_head_tp_anchor = defineEntity({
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
  "appearance": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/ash_knight.json
export const entity_ash_knight = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    70,
    70
  ],
  "equipment": {
    table: loot.l_entities_ash_knight_gear,
    "drops": {}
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
export const entity_ash_knight_head = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    300,
    300
  ],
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
export const entity_ash_knight_head_tp_anchor = defineEntity({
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
  "appearance": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/ash_sword.json
export const entity_ash_sword = defineEntity({
  "id": "ash_sword",
  on: { load(self, scope) { lifecycle.dive(self, scope, 10, 4, 10); } },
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
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    200,
    200
  ],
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
export const entity_baby_ender_dragon = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    200,
    200
  ],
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
export const entity_dark_werewolf = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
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

// entities/enchant_illager_2.json
export const entity_enchant_illager_2 = defineEntity({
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
  "appearance": {
    "model": "layer",
    "layer": "VINDICATOR",
    "texture": "dec:textures/entity/illager/enchant_illager_2.png"
  },
  "experience": [
    300,
    300
  ],
  "equipment": {
    table: loot.l_entities_enchant_illager_gear,
    "drops": {
      "mainhand": 0.1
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

// entities/enchant_illager_1.json
export const entity_enchant_illager_1 = defineEntity({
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
  "appearance": {
    "model": "layer",
    "layer": "EVOKER",
    "texture": "dec:textures/entity/illager/enchant_illager.png"
  },
  "transform": {
    "on": "fatalDamage",
    "into": entity_enchant_illager_2
  },
  on: { load: skills.attach, tick: skills.tick, unload: skills.detach },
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

// entities/enchant_illager.json
export const entity_enchant_illager = defineEntity({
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
  "appearance": {
    "model": "layer",
    "layer": "EVOKER",
    "texture": "dec:textures/entity/illager/enchant_illager.png"
  },
  "transform": {
    "on": "fatalDamage",
    "into": entity_enchant_illager_1
  },
  on: { load: skills.attach, tick: skills.tick, unload: skills.detach },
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

// entities/entity_soul.json
export const entity_entity_soul = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  on: { load: skills.attach, tick: skills.tick, unload: skills.detach },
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
export const entity_entity_soul_1 = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  on: { load: skills.attach, tick: skills.tick, unload: skills.detach },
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

// entities/escaped_soul_3.json
export const entity_escaped_soul_3 = defineEntity({
  "id": "escaped_soul_3",
  on: { load(self) { lifecycle.arrive(self, entity_escaped_soul_entity); } },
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
  "appearance": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": [],
  loot: loot.l_entities_escaped_soul
});

// entities/escaped_soul_2.json
export const entity_escaped_soul_2 = defineEntity({
  "id": "escaped_soul_2",
  on: { load(self) { lifecycle.arrive(self, entity_entity_soul_1, entity_shadow_soul_1, entity_shadow_soul_2); } },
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
  "appearance": {
    "model": "geometry"
  },
  "transform": {
    "on": "fatalDamage",
    "into": entity_escaped_soul_3,
    "delayTicks": 60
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

// entities/escaped_soul_1.json
export const entity_escaped_soul_1 = defineEntity({
  "id": "escaped_soul_1",
  on: { load(self) { lifecycle.arrive(self, entity_entity_soul); } },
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
  "appearance": {
    "model": "geometry"
  },
  "transform": {
    "on": "fatalDamage",
    "into": entity_escaped_soul_2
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

// entities/escaped_soul.json
export const entity_escaped_soul = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "transform": {
    "on": "fatalDamage",
    "into": entity_escaped_soul_1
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

// entities/escaped_soul_entity.json
export const entity_escaped_soul_entity = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    400,
    400
  ],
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
export const entity_everlasting_winter_ghast = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "equipment": {
    table: loot.l_entities_everlasting_winter_ghast_staff_gear,
    "drops": {
      "mainhand": 0
    }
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
export const entity_everlasting_winter_ghast_1 = defineEntity({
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
  "appearance": {
    "model": "layer",
    "layer": "GHAST",
    "texture": "dec:textures/entity/ghast/everlasting_winter_ghast_1.png"
  },
  "experience": [
    500,
    500
  ],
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
      "projectile": projectile_frozen_ball,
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
export const entity_everlasting_winter_ghast_anchor = defineEntity({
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
  "appearance": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/frozen_heart.json
export const entity_frozen_heart = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    100,
    100
  ],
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

// entities/host_of_deep_2.json
export const entity_host_of_deep_2 = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    500,
    500
  ],
  "equipment": {
    table: loot.l_entities_host_of_deep_gear,
    "drops": {
      "mainhand": 0
    }
  },
  on: { load: skills.attach, tick: skills.tick, unload: skills.detach },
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
          "projectile": projectile_deep_cloud,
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

// entities/host_of_deep_1.json
export const entity_host_of_deep_1 = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "equipment": {
    table: loot.l_entities_host_of_deep_gear,
    "drops": {
      "mainhand": 0
    }
  },
  "transform": {
    "on": "fatalDamage",
    "into": entity_host_of_deep_2
  },
  on: { load: skills.attach, tick: skills.tick, unload: skills.detach },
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
          "projectile": projectile_deep_cloud,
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

// entities/host_of_deep.json
export const entity_host_of_deep = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "transform": {
    "on": "fatalDamage",
    "into": entity_host_of_deep_1
  },
  on: { load: skills.attach, tick: skills.tick, unload: skills.detach },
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
          "projectile": projectile_deep_cloud,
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

// entities/king_of_pillager.json
export const entity_king_of_pillager = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    110,
    110
  ],
  "equipment": {
    table: loot.l_entities_king_of_pillager_gear,
    "drops": {
      "mainhand": 0
    }
  },
  on: { load: skills.attach, tick: skills.tick, unload: skills.detach },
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
      async run(self) { await skills.pillager(self, "idle", 100); }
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
      async run(self) { await skills.pillager(self, "summon", 100); }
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
      async run(self) { await skills.pillager(self, "attack", 300); }
    }
  },
  loot: loot.l_entities_king_of_pillager
});

// entities/leaves_golem.json
export const entity_leaves_golem = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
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
  on: { load: skills.attach, tick: skills.tick, unload: skills.detach },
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
      run: skills.roar,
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
export const entity_life_insect = defineEntity({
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
  "appearance": {
    "model": "layer",
    "layer": "SILVERFISH",
    "texture": "dec:textures/entity/life_insect.png"
  },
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
export const entity_nether_golem = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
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
export const entity_obsidian_golem = defineEntity({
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
  "appearance": {
    "model": "geometry"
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
export const entity_predators = defineEntity({
  "id": "predators",
  on: { load(self, scope) { lifecycle.dive(self, scope, 12, 100, 100, "attack"); } },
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
  "appearance": {
    "model": "layer",
    "layer": "BAT",
    "texture": "dec:textures/entity/predators.png"
  },
  "experience": [
    200,
    200
  ],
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
      async run(self) { await skills.predator(self, "idle", 100); }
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
      async run(self) { await skills.predator(self, "summon", 100); }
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
      async run(self) { await skills.predator(self, "attack", 400); }
    }
  },
  loot: loot.l_entities_predators
});

// entities/radiate_crystal.json
export const entity_radiate_crystal = defineEntity({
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
  "appearance": {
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
export const entity_shadow_crystal = defineEntity({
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
  "appearance": {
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
export const entity_shadow_soul_1 = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    100,
    100
  ],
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
export const entity_shadow_soul_2 = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    100,
    100
  ],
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
export const entity_skeleton_knight_commander = defineEntity({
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
  "appearance": {
    "model": "layer",
    "layer": "SKELETON",
    "texture": "dec:textures/entity/skeleton/skeleton_knight_commander.png"
  },
  "experience": [
    10,
    10
  ],
  "equipment": {
    table: loot.l_entities_skeleton_knight_commander_gear,
    "drops": {
      "mainhand": 0,
      "head": 0.01,
      "chest": 0.01,
      "legs": 0.01,
      "feet": 0.01
    }
  },
  "spawnRanges": {
    "health": [
      100,
      150
    ]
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
export const entity_star = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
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
      "projectile": projectile_spots,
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
export const entity_swamp_golem = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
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
export const entity_vengeful_ghost = defineEntity({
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
  "appearance": {
    "model": "layer",
    "layer": "ZOMBIE",
    "texture": "dec:textures/entity/vengeful_ghost.png"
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
