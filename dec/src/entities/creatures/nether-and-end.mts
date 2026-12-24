import {
  projectile_ender_snake_ball,
  projectile_flame_ball,
  projectile_sun_energy,
} from "../../content.mts";
import * as skills from "../skills.mts";
import { defineEntity } from "@dec-development/rimeweave/entity";
import * as loot from "../../loot/index.mts";
import * as lifecycle from "../lifecycle.mts";

// entities/ash_blaze.json
export const entity_ash_blaze = defineEntity({
  "id": "ash_blaze",
  "health": 30,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.005,
  "followRange": 32,
  "gravity": false,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "fly",
  "appearance": {
    "model": "layer",
    "layer": "BLAZE",
    "texture": "dec:textures/entity/ash_blaze.png"
  },
  "experience": [
    10,
    10
  ],
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_ash_blaze_0_ash_blaze",
        "weight": 10,
        "min": 1,
        "max": 1,
        "light": [
          0,
          15
        ],
        "medium": "land",
        "density": {
          "surface": 5,
          "underground": 0
        },
        "exposure": "underground",
        "peaceful": false
      }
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
      "kind": "rangedAttack",
      "priority": 1,
      "projectile": "minecraft:fireball",
      "maxInterval": 60,
      "interval": 60,
      "distance": 16
    },
    {
      "kind": "fleeSun",
      "priority": 2,
      "speedMultiplier": 1
    },
    {
      "kind": "retaliate",
      "priority": 3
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
  loot: loot.l_entities_ash_blaze
});

// entities/ash_bomb.json
export const entity_ash_bomb = defineEntity({
  "id": "ash_bomb",
  "health": 10,
  "size": {
    "width": 1,
    "height": 0.5
  },
  "followRange": 64,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  on: { load: skills.attach, tick: skills.tick, unload: skills.detach },
  "client": {
    "geometry": "geometry.half_block",
    "texture": "textures/entity/ash_bomb"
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
      "mustSee": false
    }
  ]
});

// entities/ash_pufferfish.json
export const entity_ash_pufferfish = defineEntity({
  "id": "ash_pufferfish",
  "health": 6,
  "size": {
    "width": 0.8,
    "height": 0.8
  },
  "movement": 0.13,
  "gravity": false,
  "canClimb": false,
  "spawnable": true,
  "navigation": "swim",
  "appearance": {
    "model": "layer",
    "layer": "PUFFERFISH_SMALL",
    "texture": "dec:textures/entity/fish/ash_pufferfish.png"
  },
  "experience": [
    1,
    3
  ],
  "spawn": {
    "category": "water_creature",
    "groups": [
      {
        "tag": "dec:spawn_ash_pufferfish_0_ash_pufferfish",
        "weight": 2,
        "min": 2,
        "max": 4,
        "medium": "water",
        "density": {
          "surface": 1,
          "underground": 7
        }
      }
    ]
  },
  "behaviors": [
    {
      "kind": "wander",
      "priority": 3,
      "speedMultiplier": 1
    },
    {
      "kind": "tempt",
      "priority": 5,
      "items": [
        "dec:crab_leg"
      ],
      "speedMultiplier": 1.2
    }
  ]
});

// entities/ash_sword_phantom.json
export const entity_ash_sword_phantom = defineEntity({
  "id": "ash_sword_phantom",
  "health": 8,
  "size": {
    "width": 1,
    "height": 1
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
    "geometry": "geometry.ash_sword",
    "texture": "textures/entity/ash_sword_phantom"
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

// entities/crimson_slime.json
export const entity_crimson_slime = defineEntity({
  "id": "crimson_slime",
  "health": 4,
  "size": {
    "width": 1.04,
    "height": 1.04
  },
  "movement": 0.4,
  "attackDamage": 4,
  "followRange": 16,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SLIME",
    "texture": "dec:textures/entity/crimson_slime.png"
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_crimson_slime_0_crimson_slime",
        "weight": 6,
        "min": 1,
        "max": 4,
        "medium": "land",
        "density": {
          "surface": 3,
          "underground": 0
        },
        "exposure": "underground",
        "peaceful": false
      }
    ]
  },
  "behaviors": [
    {
      "kind": "float",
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
      "priority": 3
    }
  ]
});

// entities/end_stone_golem.json
export const entity_end_stone_golem = defineEntity({
  "id": "end_stone_golem",
  "health": 60,
  "size": {
    "width": 1.4,
    "height": 2.9
  },
  "movement": 0.21,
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
    90,
    90
  ],
  "spawnRanges": {
    "attackDamage": [
      6,
      15
    ]
  },
  "client": {
    "geometry": "geometry.irongolem",
    "texture": "textures/entity/end_stone_golem"
  },
  "damageResistance": {
    "fire": 1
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
  loot: loot.l_entities_end_stone_golem
});

// entities/ender_snail.json
export const entity_ender_snail = defineEntity({
  "id": "ender_snail",
  "health": 30,
  "size": {
    "width": 0.8,
    "height": 0.8
  },
  "movement": 0.2,
  "attackDamage": 5,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_ender_snail_0_ender_snail",
        "weight": 1,
        "min": 1,
        "max": 1,
        "chance": 0.2,
        "medium": "land",
        "density": {
          "surface": 6,
          "underground": 0
        },
        "exposure": "surface"
      }
    ]
  },
  "client": {
    "geometry": "geometry.snail",
    "texture": "textures/entity/snail/ender_snail"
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
      "kind": "meleeAttack",
      "priority": 5
    },
    {
      "kind": "lookAtPlayer",
      "priority": 6,
      "probability": 0.02
    },
    {
      "kind": "wander",
      "priority": 8,
      "speedMultiplier": 1
    }
  ]
});

// entities/ender_snake.json
export const entity_ender_snake = defineEntity({
  "id": "ender_snake",
  "health": 30,
  "size": {
    "width": 1,
    "height": 0.6
  },
  "movement": 0.02,
  "followRange": 64,
  "canClimb": true,
  "spawnable": true,
  "navigation": "fly",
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
        "tag": "dec:spawn_ender_snake_0_ender_snake",
        "weight": 1,
        "min": 1,
        "max": 1,
        "chance": 0.2,
        "medium": "land",
        "density": {
          "surface": 6,
          "underground": 0
        },
        "exposure": "surface"
      }
    ]
  },
  "client": {
    "geometry": "geometry.ender_snake",
    "texture": "textures/entity/ender_snake"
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
      "kind": "rangedAttack",
      "priority": 1,
      "projectile": projectile_ender_snake_ball,
      "burstShots": 3,
      "burstInterval": 10,
      "maxInterval": 60,
      "interval": 20,
      "distance": 64
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "tempt",
      "priority": 3,
      "items": [
        "minecraft:chorus_fruit",
        "minecraft:bone",
        "minecraft:dragon_breath"
      ],
      "speedMultiplier": 1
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
      "distance": 8
    }
  ],
  loot: loot.l_entities_ender_snake
});

// entities/ender_witch.json
export const entity_ender_witch = defineEntity({
  "id": "ender_witch",
  "health": 10,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.25,
  "followRange": 64,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "WITCH",
    "texture": "dec:textures/entity/ender_witch.png"
  },
  "experience": [
    78,
    78
  ],
  on: { load: skills.attach, tick: skills.tick, unload: skills.detach },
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
    },
    {
      "kind": "float",
      "priority": 20
    }
  ]
});

// entities/lava_lizard.json
export const entity_lava_lizard = defineEntity({
  "id": "lava_lizard",
  "health": 8,
  "size": {
    "width": 1.2,
    "height": 0.6
  },
  "movement": 0.16,
  "followRange": 12,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "spawn": {
    "category": "creature",
    "groups": [
      {
        "tag": "dec:spawn_lava_lizard_0_lava_lizard",
        "weight": 2,
        "min": 1,
        "max": 3,
        "medium": "lava",
        "density": {
          "surface": 3
        }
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
    "geometry": "geometry.lava_lizard",
    "texture": "textures/entity/lava_lizard"
  },
  "damageResistance": {
    "fire": 1
  },
  "behaviors": [
    {
      "kind": "rangedAttack",
      "priority": 0,
      "projectile": projectile_flame_ball,
      "maxInterval": 340,
      "interval": 240,
      "distance": 10
    },
    {
      "kind": "retaliate",
      "priority": 3
    },
    {
      "kind": "wander",
      "priority": 8,
      "speedMultiplier": 0.8
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 6,
      "probability": 0.02
    },
    {
      "kind": "randomLook",
      "priority": 10
    }
  ],
  loot: loot.l_entities_lava_lizard
});

// entities/nether_creeper.json
export const entity_nether_creeper = defineEntity({
  "id": "nether_creeper",
  on: { load(self, scope) { lifecycle.arm(self, scope, 2.5, 6, 60, () => self.explode({ power: 7, fire: true, mobGriefing: true })); } },
  "health": 30,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.25,
  "attackDamage": 7,
  "followRange": 16,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "CREEPER",
    "texture": "dec:textures/entity/creeper/nether_creeper.png"
  },
  "experience": [
    7,
    7
  ],
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_nether_creeper_0_nether_creeper",
        "weight": 17,
        "min": 1,
        "max": 3,
        "chance": 0.9803921568627452,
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
  ],
  loot: loot.l_entities_nether_creeper
});

// entities/nether_phantom.json
export const entity_nether_phantom = defineEntity({
  "id": "nether_phantom",
  on: { load(self, scope) { lifecycle.dive(self, scope, 8, 600, 600); } },
  "health": 18,
  "size": {
    "width": 1.2,
    "height": 0.75
  },
  "movement": 1.25,
  "attackDamage": 8,
  "followRange": 64,
  "gravity": false,
  "canClimb": false,
  "spawnable": true,
  "navigation": "fly",
  "appearance": {
    "model": "layer",
    "layer": "PHANTOM",
    "texture": "dec:textures/entity/nether_phantom.png"
  },
  "experience": [
    10,
    10
  ],
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_nether_phantom_0_nether_phantom",
        "weight": 1,
        "min": 1,
        "max": 1,
        "medium": "land",
        "density": {
          "surface": 3,
          "underground": 0
        },
        "exposure": "underground",
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      18,
      25
    ]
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
  loot: loot.l_entities_nether_phantom
});

// entities/nether_skeleton.json
export const entity_nether_skeleton = defineEntity({
  "id": "nether_skeleton",
  "health": 38,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.3,
  "attackDamage": 2,
  "followRange": 25,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SKELETON",
    "texture": "dec:textures/entity/skeleton/nether_skeleton.png"
  },
  "variants": [
    [
      {
        "weight": 380,
        "movement": 0.3
      },
      {
        "weight": 17,
        "movement": 0.42,
        "scale": 0.5
      },
      {
        "weight": 3,
        "movement": 0.42,
        "scale": 0.5
      }
    ]
  ],
  "experience": [
    5,
    5
  ],
  "equipmentExperience": [
    1,
    3
  ],
  "equipment": {
    table: loot.l_entities_nether_skeleton_gear,
    "drops": {
      "mainhand": 0.05,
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
        "tag": "dec:spawn_nether_skeleton_0_nether_skeleton",
        "weight": 9,
        "min": 1,
        "max": 2,
        "chance": 0.925925925925926,
        "medium": "land",
        "density": {
          "surface": 6,
          "underground": 3
        },
        "exposure": "underground",
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      38,
      50
    ]
  },
  "damageResistance": {
    "fire": 1
  },
  "rideable": {
    "passengers": [
      "minecraft:skeleton",
      "dec:lurk_skeleton",
      "dec:mummy_skeleton",
      "dec:mystical_skeleton",
      "dec:nether_skeleton",
      "dec:nether_skeleton_wizard",
      "dec:radiate_skeleton",
      "dec:shadow_skeleton",
      "dec:shadow_skeleton_puppet",
      "dec:skeleton_assassin",
      "dec:skeleton_knight",
      "dec:skeleton_knight_commander",
      "dec:skeleton_warrior",
      "dec:skeleton_wizard",
      "dec:soul_skeleton",
      "dec:warped_skeleton"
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
  loot: loot.l_entities_nether_skeleton
});

// entities/nether_skeleton_wizard.json
export const entity_nether_skeleton_wizard = defineEntity({
  "id": "nether_skeleton_wizard",
  "health": 28,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.25,
  "followRange": 16,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SKELETON",
    "texture": "dec:textures/entity/skeleton/nether_skeleton_wizard.png"
  },
  "experience": [
    5,
    5
  ],
  "equipmentExperience": [
    1,
    3
  ],
  "equipment": {
    table: loot.l_entities_nether_skeleton_wizard_gear,
    "drops": {
      "mainhand": 0.05,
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
        "tag": "dec:spawn_nether_skeleton_0_nether_skeleton_wizard",
        "weight": 2,
        "min": 1,
        "max": 2,
        "chance": 0.8333333333333334,
        "medium": "land",
        "density": {
          "surface": 6,
          "underground": 3
        },
        "exposure": "underground",
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      28,
      40
    ]
  },
  "behaviors": [
    {
      "kind": "rangedAttack",
      "priority": 0,
      "projectile": projectile_sun_energy,
      "maxInterval": 60,
      "interval": 40,
      "distance": 16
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
      "kind": "avoid",
      "priority": 4,
      "targets": [
        "wolf"
      ],
      "distance": 6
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
  loot: loot.l_entities_nether_skeleton_wizard
});

// entities/warped_skeleton.json
export const entity_warped_skeleton = defineEntity({
  "id": "warped_skeleton",
  "health": 18,
  "size": {
    "width": 0.63,
    "height": 1.98
  },
  "movement": 0.28,
  "attackDamage": 2,
  "followRange": 32,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "WITHER_SKELETON",
    "texture": "dec:textures/entity/skeleton/warped_skeleton.png"
  },
  "experience": [
    5,
    5
  ],
  "equipmentExperience": [
    1,
    6
  ],
  "equipment": {
    table: loot.l_entities_warped_skeleton_gear,
    "drops": {}
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_warped_skeleton_0_warped_skeleton",
        "weight": 1,
        "min": 1,
        "max": 1,
        "light": [
          0,
          15
        ],
        "medium": "land",
        "density": {
          "surface": 3,
          "underground": 4
        },
        "exposure": "underground"
      }
    ]
  },
  "spawnRanges": {
    "health": [
      18,
      30
    ]
  },
  "damageResistance": {
    "fire": 1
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
  loot: loot.l_entities_warped_skeleton
});
