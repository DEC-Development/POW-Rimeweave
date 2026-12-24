import {
  projectile_concentrated_ice,
  projectile_frozen_ball,
  projectile_frozen_ball_inaccurated,
} from "../../content.mts";
import { defineEntity } from "@dec-development/rimeweave/entity";
import * as loot from "../../loot/index.mts";
import * as lifecycle from "../lifecycle.mts";

// entities/dark_snow_man.json
export const entity_dark_snow_man = defineEntity({
  "id": "dark_snow_man",
  "health": 8,
  "size": {
    "width": 0.4,
    "height": 1.8
  },
  "movement": 0.2,
  "attackDamage": 4,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SNOW_GOLEM",
    "texture": "dec:textures/entity/dark_snow_man.png"
  },
  "experience": [
    5,
    5
  ],
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_dark_snow_man_0_dark_snow_man",
        "weight": 1,
        "min": 1,
        "max": 3,
        "chance": 0.4166666666666667,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 4,
          "underground": 3
        },
        "peaceful": false
      },
      {
        "tag": "dec:spawn_dark_snow_man_1_dark_snow_man",
        "weight": 1,
        "min": 1,
        "max": 3,
        "chance": 0.9090909090909091,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      8,
      15
    ]
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": false
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "meleeAttack",
      "priority": 4,
      "speedMultiplier": 1.25,
      "trackTarget": true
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
  loot: loot.l_entities_dark_snow_man
});

// entities/everlasting_winter_shadow.json
export const entity_everlasting_winter_shadow = defineEntity({
  "id": "everlasting_winter_shadow",
  "health": 50,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.everlasting_winter_ghast",
    "texture": "textures/entity/everlasting_winter_shadow"
  },
  "damageResistance": {
    "fire": 1
  },
  "behaviors": []
});

// entities/evil_snow_man.json
export const entity_evil_snow_man = defineEntity({
  "id": "evil_snow_man",
  "health": 10,
  "size": {
    "width": 0.4,
    "height": 1.8
  },
  "movement": 0.2,
  "attackDamage": 2,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SNOW_GOLEM",
    "texture": "dec:textures/entity/evil_snow_man.png"
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_dark_snow_man_0_evil_snow_man",
        "weight": 1,
        "min": 1,
        "max": 3,
        "chance": 0.4166666666666667,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 4,
          "underground": 3
        },
        "peaceful": false
      },
      {
        "tag": "dec:spawn_dark_snow_man_1_evil_snow_man",
        "weight": 1,
        "min": 1,
        "max": 3,
        "chance": 0.9090909090909091,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "peaceful": false
      }
    ]
  },
  "behaviors": [
    {
      "kind": "rangedAttack",
      "priority": 1,
      "speedMultiplier": 1.25,
      "projectile": "minecraft:snowball",
      "interval": 20,
      "distance": 16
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
      "priority": 3,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 4,
      "distance": 6
    },
    {
      "kind": "randomLook",
      "priority": 5
    }
  ],
  loot: loot.l_entities_evil_snow_man
});

// entities/frozen_ghast.json
export const entity_frozen_ghast = defineEntity({
  "id": "frozen_ghast",
  on: { load(self) { lifecycle.chooseGhastAttack(self); } },
  "health": 15,
  "size": {
    "width": 2,
    "height": 2
  },
  "movement": 0.02,
  "followRange": 64,
  "canClimb": false,
  "spawnable": true,
  "navigation": "fly",
  "appearance": {
    "model": "layer",
    "layer": "GHAST",
    "texture": "dec:textures/entity/ghast/frozen_ghast.png"
  },
  "experience": [
    5,
    5
  ],
  "equipmentExperience": [
    1,
    3
  ],
  "damageResistance": {
    "fire": 1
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
          "projectile": projectile_frozen_ball_inaccurated,
          "burstShots": 4,
          "burstInterval": 1,
          "maxInterval": 40,
          "interval": 40,
          "distance": 64
        }
      ],
      "duration": 100,
      "next": "single"
    },
    "single": {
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
          "kind": "rangedAttack",
          "priority": 2,
          "projectile": projectile_frozen_ball,
          "interval": 20,
          "distance": 64
        },
        {
          "kind": "nearestTarget",
          "priority": 3,
          "targets": [
            "player"
          ],
          "mustSee": true
        },
        {
          "kind": "wander",
          "priority": 4
        }
      ],
      "duration": 100,
      "next": "idle"
    }
  }
});

// entities/frozen_heart_sleeping.json
export const entity_frozen_heart_sleeping = defineEntity({
  "id": "frozen_heart_sleeping",
  "health": 1000000,
  "size": {
    "width": 1,
    "height": 1
  },
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  on: { hurt: lifecycle.awakenHeart },
  "client": {
    "geometry": "geometry.block",
    "texture": "textures/entity/frozen_heart_sleeping"
  },
  "behaviors": []
});

// entities/frozen_man.json
export const entity_frozen_man = defineEntity({
  "id": "frozen_man",
  "health": 20,
  "size": {
    "width": 0.4,
    "height": 1.8
  },
  "movement": 0.12,
  "attackDamage": 6,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SNOW_GOLEM",
    "texture": "dec:textures/entity/frozen_man.png"
  },
  "experience": [
    5,
    5
  ],
  "spawnRanges": {
    "health": [
      20,
      40
    ]
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": false
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "meleeAttack",
      "priority": 4,
      "speedMultiplier": 1.2,
      "trackTarget": true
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

// entities/frozen_shadow.json
export const entity_frozen_shadow = defineEntity({
  "id": "frozen_shadow",
  "health": 24,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 4,
  "attackDamage": 10,
  "followRange": 64,
  "gravity": false,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "fuse": {
    "ticks": 600,
    "explosion": {
      "power": 0,
      "fire": false,
      "breaksBlocks": true,
      "mobGriefing": false
    }
  },
  "client": {
    "geometry": "geometry.cuteboi",
    "texture": "textures/entity/frozen_shadow"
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
  ]
});

// entities/frozen_spider.json
export const entity_frozen_spider = defineEntity({
  "id": "frozen_spider",
  "health": 20,
  "size": {
    "width": 1.4,
    "height": 0.9
  },
  "movement": 0.3,
  "attackDamage": 3,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SPIDER",
    "texture": "dec:textures/entity/frozen_spider.png"
  },
  "experience": [
    5,
    5
  ],
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_frozen_spider_0_frozen_spider",
        "weight": 1,
        "min": 1,
        "max": 1,
        "chance": 0.16666666666666666,
        "light": [
          0,
          5
        ],
        "medium": "land",
        "density": {
          "surface": 2,
          "underground": 4
        },
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      20,
      30
    ]
  },
  "rideable": {
    "passengers": [
      "minecraft:zombie",
      "dec:blood_zombie",
      "dec:ice_zombie",
      "dec:illusion_zombie",
      "dec:lurk_zombie",
      "dec:mummy",
      "dec:mushroom_zombie",
      "dec:shadow_zombie",
      "dec:shadow_zombie_puppet",
      "dec:skeleton_knight",
      "dec:skeleton_knight_commander",
      "dec:soul_zombie",
      "dec:swamp_drowned",
      "dec:watcher",
      "dec:zombie_fish",
      "dec:zombie_summoner",
      "dec:zombie_warrior"
    ],
    "seat": [
      0,
      0.54,
      -0.1
    ],
    "control": false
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
      "kind": "wander",
      "priority": 6,
      "speedMultiplier": 0.8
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
  ],
  loot: loot.l_entities_frozen_spider
});

// entities/ice_bat.json
export const entity_ice_bat = defineEntity({
  "id": "ice_bat",
  on: { load(self, scope) { lifecycle.dive(self, scope, 2, 60, 60); } },
  "health": 10,
  "size": {
    "width": 0.5,
    "height": 0.9
  },
  "movement": 2.7,
  "attackDamage": 2,
  "followRange": 32,
  "gravity": false,
  "canClimb": false,
  "spawnable": true,
  "navigation": "fly",
  "appearance": {
    "model": "layer",
    "layer": "BAT",
    "texture": "dec:textures/entity/ice_bat.png"
  },
  "experience": [
    10,
    10
  ],
  "behaviors": [
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "player"
      ],
      "mustSee": false
    }
  ]
});

// entities/ice_blaze.json
export const entity_ice_blaze = defineEntity({
  "id": "ice_blaze",
  "health": 28,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.005,
  "followRange": 64,
  "gravity": false,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "fly",
  "appearance": {
    "model": "layer",
    "layer": "BLAZE",
    "texture": "dec:textures/entity/ice_blaze.png"
  },
  "experience": [
    10,
    10
  ],
  "spawnRanges": {
    "health": [
      28,
      35
    ]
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
      "projectile": projectile_concentrated_ice,
      "burstShots": 3,
      "burstInterval": 10,
      "maxInterval": 80,
      "interval": 20,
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
  loot: loot.l_entities_ice_blaze
});

// entities/ice_creeper.json
export const entity_ice_creeper = defineEntity({
  "id": "ice_creeper",
  on: { load(self, scope) { lifecycle.arm(self, scope, 2.5, 6, 66, lifecycle.freeze); } },
  "health": 30,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.2,
  "attackDamage": 7,
  "followRange": 16,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "CREEPER",
    "texture": "dec:textures/entity/creeper/ice_creeper.png"
  },
  "experience": [
    9,
    9
  ],
  "spawnRanges": {
    "health": [
      30,
      40
    ]
  },
  "damageResistance": {
    "fire": 1
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "player"
      ],
      "mustSee": true
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "meleeAttack",
      "priority": 4,
      "speedMultiplier": 1.25,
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
  ]
});

// entities/ice_monster.json
export const entity_ice_monster = defineEntity({
  "id": "ice_monster",
  "health": 100,
  "size": {
    "width": 1.2,
    "height": 2.9
  },
  "movement": 0.25,
  "attackDamage": 15,
  "followRange": 24,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.ice_monster",
    "texture": "textures/entity/ice_monster"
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
      "speedMultiplier": 1.2,
      "trackTarget": true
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
  ],
  loot: loot.l_entities_ice_monster
});

// entities/ice_spirit.json
export const entity_ice_spirit = defineEntity({
  "id": "ice_spirit",
  "health": 20,
  "size": {
    "width": 0.6,
    "height": 0.6
  },
  "movement": 0.3,
  "attackDamage": 6,
  "followRange": 24,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.ice_spirit",
    "texture": "textures/entity/ice_spirit"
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
      "speedMultiplier": 1.2,
      "trackTarget": true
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
  ],
  loot: loot.l_entities_ice_spirit
});

// entities/ice_wizard.json
export const entity_ice_wizard = defineEntity({
  "id": "ice_wizard",
  "health": 120,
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
  "experience": [
    10,
    10
  ],
  "client": {
    "geometry": "geometry.ice_wizard",
    "texture": "textures/entity/ice_wizard"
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
  loot: loot.l_entities_ice_wizard
});

// entities/ice_zombie.json
export const entity_ice_zombie = defineEntity({
  "id": "ice_zombie",
  "health": 30,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.23,
  "attackDamage": 3,
  "followRange": 25,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "HUSK",
    "texture": "dec:textures/entity/zombie/ice_zombie.png"
  },
  "variants": [
    [
      {
        "weight": 9500,
        "movement": 0.23,
        "scale": 1.0625
      },
      {
        "weight": 425,
        "movement": 0.35,
        "scale": 0.53125
      },
      {
        "weight": 75,
        "movement": 0.35,
        "scale": 0.53125
      }
    ]
  ],
  "experience": [
    7,
    7
  ],
  "equipmentExperience": [
    1,
    3
  ],
  "equipment": {
    table: loot.l_entities_zombie_equipment,
    "drops": {
      "mainhand": 0.0005,
      "head": 0.0005,
      "chest": 0.0005,
      "legs": 0.0005,
      "feet": 0.0005
    }
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_ice_zombie_0_ice_zombie",
        "weight": 150,
        "min": 2,
        "max": 4,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 5,
          "underground": 5
        },
        "exposure": "surface",
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      30,
      38
    ]
  },
  "rideable": {
    "passengers": [
      "minecraft:zombie",
      "dec:blood_zombie",
      "dec:ice_zombie",
      "dec:illusion_zombie",
      "dec:lurk_zombie",
      "dec:mummy",
      "dec:mushroom_zombie",
      "dec:shadow_zombie",
      "dec:shadow_zombie_puppet",
      "dec:skeleton_knight",
      "dec:skeleton_knight_commander",
      "dec:soul_zombie",
      "dec:swamp_drowned",
      "dec:watcher",
      "dec:zombie_fish",
      "dec:zombie_summoner",
      "dec:zombie_warrior"
    ],
    "seat": [
      0,
      1.1,
      -0.35
    ],
    "control": false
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
  ],
  loot: loot.l_entities_ice_zombie
});

// entities/polar_wolf.json
export const entity_polar_wolf = defineEntity({
  "id": "polar_wolf",
  "health": 30,
  "size": {
    "width": 0.9,
    "height": 1.2
  },
  "movement": 0.35,
  "attackDamage": 7,
  "followRange": 16,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "WOLF",
    "texture": "dec:textures/entity/wolf/polar_wolf.png"
  },
  "variants": [
    [
      {
        "weight": 9
      },
      {
        "weight": 1,
        "scale": 0.7
      }
    ]
  ],
  "experience": [
    1,
    3
  ],
  "spawn": {
    "category": "creature",
    "groups": [
      {
        "tag": "dec:spawn_polar_wolf_0_polar_wolf",
        "weight": 2,
        "min": 1,
        "max": 3,
        "light": [
          7,
          15
        ],
        "medium": "land",
        "density": {
          "surface": 3,
          "underground": 0
        },
        "exposure": "surface"
      }
    ]
  },
  "rideable": {
    "passengers": [
      "minecraft:zombie",
      "dec:blood_zombie",
      "dec:ice_zombie",
      "dec:illusion_zombie",
      "dec:lurk_zombie",
      "dec:mummy",
      "dec:mushroom_zombie",
      "dec:shadow_zombie",
      "dec:shadow_zombie_puppet",
      "dec:skeleton_knight",
      "dec:skeleton_knight_commander",
      "dec:soul_zombie",
      "dec:swamp_drowned",
      "dec:watcher",
      "dec:zombie_fish",
      "dec:zombie_summoner",
      "dec:zombie_warrior"
    ],
    "seat": [
      0,
      0.675,
      -0.1
    ],
    "control": false
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "retaliate",
      "priority": 3
    },
    {
      "kind": "nearestTarget",
      "priority": 4,
      "targets": [
        "skeleton",
        "rabbit"
      ],
      "mustSee": true
    },
    {
      "kind": "leapAtTarget",
      "priority": 5
    },
    {
      "kind": "meleeAttack",
      "priority": 6,
      "trackTarget": true
    },
    {
      "kind": "lookAtPlayer",
      "priority": 7,
      "probability": 0.02
    },
    {
      "kind": "wander",
      "priority": 8,
      "speedMultiplier": 1
    }
  ]
});

// entities/tnt_snow_man.json
export const entity_tnt_snow_man = defineEntity({
  "id": "tnt_snow_man",
  on: { load(self, scope) { lifecycle.arm(self, scope, 1.5, 6, 30, () => self.explode({ power: 3, fire: true, mobGriefing: true })); } },
  "health": 8,
  "size": {
    "width": 0.4,
    "height": 1.8
  },
  "movement": 0.2,
  "attackDamage": 4,
  "followRange": 16,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    5,
    5
  ],
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_dark_snow_man_0_tnt_snow_man",
        "weight": 1,
        "min": 1,
        "max": 3,
        "chance": 0.16666666666666666,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 4,
          "underground": 3
        },
        "peaceful": false
      },
      {
        "tag": "dec:spawn_dark_snow_man_1_tnt_snow_man",
        "weight": 1,
        "min": 1,
        "max": 3,
        "chance": 0.18181818181818182,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      8,
      15
    ]
  },
  "client": {
    "geometry": "geometry.snowgolem_have_block",
    "texture": "textures/entity/tnt_snow_man"
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "player"
      ],
      "mustSee": true
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "meleeAttack",
      "priority": 4,
      "speedMultiplier": 1.25,
      "trackTarget": true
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
  loot: loot.l_entities_tnt_snow_man
});
