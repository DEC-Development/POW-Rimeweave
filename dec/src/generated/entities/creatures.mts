import {
  projectile_ash_energy,
  projectile_bullet_by_flintlock_pro,
  projectile_bullet_by_short_flintlock,
  projectile_concentrated_ice,
  projectile_concentrated_soul_bullet,
  projectile_ender_breath,
  projectile_ender_snake_ball,
  projectile_energy_ball,
  projectile_flame_ball,
  projectile_frozen_ball,
  projectile_frozen_ball_inaccurated,
  projectile_golden_energy_ball,
  projectile_iron_dart,
  projectile_saucer_ray,
  projectile_soul_fireball,
  projectile_stream_energy_ball,
  projectile_sun_energy,
  projectile_wave_energy,
} from "../../content.mts";
// 从 DecIsland 导入，现直接维护声明。
import * as skills from "../../entity-skills.mts";
import { defineEntity } from "@dec-development/rimeweave/entity";
import * as loot from "../../loot/index.mts";
import * as lifecycle from "../../entity-life.mts";

// entities/abyssal_shadow.json
export const entity_abyssal_shadow = defineEntity({
  "id": "abyssal_shadow",
  "health": 10,
  "size": {
    "width": 1,
    "height": 1
  },
  "followRange": 64,
  "gravity": false,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.head",
    "texture": "textures/entity/abyssal_shadow"
  },
  "behaviors": [
    {
      "kind": "rangedAttack",
      "priority": 0,
      "projectile": projectile_wave_energy,
      "maxInterval": 20,
      "interval": 20,
      "distance": 64
    },
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "lookAtPlayer",
      "priority": 6,
      "distance": 8
    }
  ]
});

// entities/angry_chicken.json
export const entity_angry_chicken = defineEntity({
  "id": "angry_chicken",
  "health": 4,
  "size": {
    "width": 0.6,
    "height": 0.8
  },
  "movement": 0.4,
  "attackDamage": 2,
  "followRange": 20,
  "canClimb": true,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "CHICKEN",
    "texture": "dec:textures/entity/angry_chicken.png"
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "panic",
      "priority": 1,
      "speedMultiplier": 1.5
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "monster"
      ]
    },
    {
      "kind": "meleeAttack",
      "priority": 3,
      "speedMultiplier": 1,
      "trackTarget": true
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
});

// entities/archer.json
export const entity_archer = defineEntity({
  "id": "archer",
  "health": 24,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.35,
  "followRange": 64,
  "canClimb": false,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "PILLAGER",
    "texture": "dec:textures/entity/archer.png"
  },
  "experience": [
    5,
    5
  ],
  "equipment": {
    table: loot.l_entities_archer_gear,
    "drops": {}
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
        "monster"
      ],
      "mustSee": true
    },
    {
      "kind": "rangedAttack",
      "priority": 4,
      "projectile": "minecraft:arrow",
      "maxInterval": 20,
      "interval": 20,
      "distance": 16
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

// entities/bat_charger.json
export const entity_bat_charger = defineEntity({
  "id": "bat_charger",
  "health": 20,
  "size": {
    "width": 0.8,
    "height": 1.44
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
    "model": "layer",
    "layer": "BAT",
    "texture": "dec:textures/entity/bat_charger.png"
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

// entities/blood_zombie.json
export const entity_blood_zombie = defineEntity({
  "id": "blood_zombie",
  "health": 28,
  "size": {
    "width": 0.6,
    "height": 1.6
  },
  "movement": 0.15,
  "attackDamage": 2,
  "followRange": 64,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "HUSK",
    "texture": "dec:textures/entity/zombie/blood_zombie.png"
  },
  "spawnRanges": {
    "health": [
      28,
      50
    ],
    "movement": [
      0.15,
      0.4
    ]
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
      "kind": "leapAtTarget",
      "priority": 4
    },
    {
      "kind": "meleeAttack",
      "priority": 5,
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
  loot: loot.l_entities_blood_zombie
});

// entities/bomber.json
export const entity_bomber = defineEntity({
  "id": "bomber",
  "health": 18,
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
    "layer": "ZOMBIE",
    "texture": "dec:textures/entity/bomber.png"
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
        "tag": "dec:spawn_bomber_0_bomber",
        "weight": 1,
        "min": 1,
        "max": 2,
        "medium": "land",
        "density": {
          "surface": 4,
          "underground": 3
        },
        "exposure": "underground",
        "peaceful": false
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
      "kind": "rangedAttack",
      "priority": 0,
      "projectile": "minecraft:fireball",
      "maxInterval": 100,
      "interval": 100,
      "distance": 64
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "wander",
      "priority": 6,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 7,
      "distance": 8
    },
    {
      "kind": "randomLook",
      "priority": 8
    }
  ],
  loot: loot.l_entities_bomber
});

// entities/brown_bear.json
export const entity_brown_bear = defineEntity({
  "id": "brown_bear",
  "health": 30,
  "size": {
    "width": 1.3,
    "height": 1.4
  },
  "movement": 0.28,
  "followRange": 32,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "POLAR_BEAR",
    "texture": "dec:textures/entity/brown_bear/brown_bear.png"
  },
  "variants": [
    [
      {
        "weight": 9
      },
      {
        "weight": 1,
        "scale": 0.5,
        "damage": 8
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
        "tag": "dec:spawn_brown_bear_0_brown_bear",
        "weight": 5,
        "min": 1,
        "max": 2,
        "light": [
          7,
          15
        ],
        "medium": "land",
        "density": {
          "surface": 4,
          "underground": 0
        },
        "exposure": "surface"
      }
    ]
  },
  "spawnRanges": {
    "health": [
      30,
      40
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
      1.4,
      0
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
      "priority": 1
    },
    {
      "kind": "wander",
      "priority": 5
    },
    {
      "kind": "lookAtPlayer",
      "priority": 6,
      "probability": 0.02
    },
    {
      "kind": "randomLook",
      "priority": 7
    }
  ],
  loot: loot.l_entities_brown_bear
});

// entities/carnager.json
export const entity_carnager = defineEntity({
  "id": "carnager",
  "health": 25,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.29,
  "attackDamage": 2,
  "followRange": 64,
  "canClimb": false,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "VINDICATOR",
    "texture": "dec:textures/entity/illager/carnager.png"
  },
  "equipment": {
    table: loot.l_entities_carnager_gear,
    "drops": {}
  },
  "spawn": {
    "category": "creature",
    "groups": [
      {
        "tag": "dec:spawn_carnager_0_carnager",
        "weight": 1,
        "min": 1,
        "max": 1,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 1,
          "underground": 0
        },
        "exposure": "surface"
      }
    ]
  },
  "spawnRanges": {
    "health": [
      25,
      35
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
      "mustSee": true
    },
    {
      "kind": "retaliate",
      "priority": 2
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
  loot: loot.l_entities_carnager
});

// entities/chest_monster.json
export const entity_chest_monster = defineEntity({
  "id": "chest_monster",
  "health": 30,
  "size": {
    "width": 1,
    "height": 1
  },
  "movement": 0.4,
  "followRange": 64,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_chest_monster_0_chest_monster",
        "weight": 1,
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
          "surface": 1,
          "underground": 4
        },
        "exposure": "underground"
      }
    ]
  },
  "spawnRanges": {
    "health": [
      30,
      50
    ]
  },
  "client": {
    "geometry": "geometry.chester",
    "texture": "textures/entity/chest_monster"
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    }
  ]
});

// entities/chester.json
export const entity_chester = defineEntity({
  "id": "chester",
  "health": 20,
  "size": {
    "width": 0.56,
    "height": 0.56
  },
  "movement": 0.3,
  "attackDamage": 3,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.chester",
    "texture": "textures/entity/chester"
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    }
  ]
});

// entities/clam.json
export const entity_clam = defineEntity({
  "id": "clam",
  "health": 30,
  "size": {
    "width": 0.2,
    "height": 0.1
  },
  "movement": 0.005,
  "attackDamage": 1,
  "followRange": 25,
  "gravity": true,
  "canClimb": false,
  "spawnable": true,
  "navigation": "amphibious",
  "appearance": {
    "model": "geometry"
  },
  "variants": [
    [
      {
        "weight": 90,
        "scale": 1,
        "health": [
          30,
          30
        ],
        "damage": 1
      },
      {
        "weight": 50,
        "scale": 2,
        "health": [
          40,
          40
        ],
        "damage": 3
      },
      {
        "weight": 10,
        "scale": 3,
        "health": [
          50,
          50
        ],
        "damage": 7
      },
      {
        "weight": 1,
        "scale": 5,
        "health": [
          70,
          70
        ],
        "damage": 11
      }
    ]
  ],
  "experience": [
    5,
    5
  ],
  "spawn": {
    "category": "creature",
    "groups": [
      {
        "tag": "dec:spawn_clam_0_clam",
        "weight": 100,
        "min": 1,
        "max": 3,
        "medium": "water",
        "density": {
          "surface": 3,
          "underground": 3
        }
      }
    ]
  },
  "client": {
    "geometry": "geometry.clam",
    "texture": "textures/entity/clam"
  },
  "behaviors": [
    {
      "kind": "meleeAttack",
      "priority": 2,
      "speedMultiplier": 1,
      "trackTarget": false
    },
    {
      "kind": "nearestTarget",
      "priority": 3,
      "targets": [
        "player",
        "villager",
        "monster"
      ],
      "mustSee": true
    }
  ],
  loot: loot.l_entities_clam
});

// entities/crab.json
export const entity_crab = defineEntity({
  "id": "crab",
  "health": 10,
  "size": {
    "width": 0.2,
    "height": 0.1
  },
  "movement": 0.15,
  "attackDamage": 1,
  "followRange": 25,
  "gravity": true,
  "canClimb": false,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "variants": [
    [
      {
        "weight": 90,
        "scale": 1,
        "health": [
          10,
          10
        ],
        "damage": 1
      },
      {
        "weight": 50,
        "scale": 2,
        "health": [
          20,
          20
        ],
        "damage": 3
      },
      {
        "weight": 10,
        "scale": 3,
        "health": [
          30,
          30
        ],
        "damage": 7
      },
      {
        "weight": 1,
        "scale": 5,
        "health": [
          50,
          50
        ],
        "damage": 11
      }
    ]
  ],
  "experience": [
    5,
    5
  ],
  "spawn": {
    "category": "creature",
    "groups": [
      {
        "tag": "dec:spawn_crab_0_crab",
        "weight": 40,
        "min": 1,
        "max": 2,
        "medium": "water",
        "density": {
          "surface": 4,
          "underground": 4
        },
        "peaceful": false
      },
      {
        "tag": "dec:spawn_crab_1_crab",
        "weight": 60,
        "min": 1,
        "max": 2,
        "medium": "water",
        "peaceful": false
      }
    ]
  },
  "client": {
    "geometry": "geometry.crab",
    "texture": "textures/entity/crab"
  },
  "behaviors": [
    {
      "kind": "meleeAttack",
      "priority": 2,
      "speedMultiplier": 1,
      "trackTarget": false
    },
    {
      "kind": "nearestTarget",
      "priority": 3,
      "targets": [
        "player",
        "villager",
        "monster"
      ],
      "mustSee": true
    }
  ],
  loot: loot.l_empty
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

// entities/doctor.json
export const entity_doctor = defineEntity({
  "id": "doctor",
  "health": 20,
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
    "model": "layer",
    "layer": "VILLAGER",
    "texture": "dec:textures/entity/doctor.png"
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "avoid",
      "priority": 5,
      "targets": [
        "monster"
      ],
      "distance": 16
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

// entities/dragon_head.json
export const entity_dragon_head = defineEntity({
  "id": "dragon_head",
  "health": 48,
  "size": {
    "width": 0.6,
    "height": 0.6
  },
  "followRange": 64,
  "gravity": false,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    10,
    10
  ],
  "equipmentExperience": [
    1,
    3
  ],
  "fuse": {
    "ticks": 400,
    "explosion": {
      "power": 0,
      "fire": false,
      "breaksBlocks": true,
      "mobGriefing": false
    }
  },
  "client": {
    "geometry": "geometry.dragon_small_head",
    "texture": "textures/entity/baby_ender_dragon"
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
      "projectile": projectile_ender_breath,
      "burstShots": 2,
      "burstInterval": 2,
      "maxInterval": 20,
      "interval": 20,
      "distance": 64
    },
    {
      "kind": "lookAtPlayer",
      "priority": 6,
      "distance": 8
    }
  ]
});

// entities/elf_of_ash.json
export const entity_elf_of_ash = defineEntity({
  "id": "elf_of_ash",
  "health": 20,
  "size": {
    "width": 0.4,
    "height": 0.8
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
    "layer": "VEX",
    "texture": "dec:textures/entity/elf_of_ash.png"
  },
  "experience": [
    5,
    5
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
      "kind": "fleeSun",
      "priority": 1,
      "speedMultiplier": 1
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
      "kind": "rangedAttack",
      "priority": 4,
      "projectile": projectile_ash_energy,
      "burstShots": 4,
      "burstInterval": 20,
      "maxInterval": 60,
      "interval": 40,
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
  ]
});

// entities/elf_of_chaos.json
export const entity_elf_of_chaos = defineEntity({
  "id": "elf_of_chaos",
  "health": 100,
  "size": {
    "width": 0.6,
    "height": 2
  },
  "movement": 0.25,
  "followRange": 256,
  "canClimb": false,
  "knockbackResistance": 1,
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
    "geometry": "geometry.irongolem",
    "texture": "textures/entity/elf_of_chaos"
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

// entities/elf_of_deep.json
export const entity_elf_of_deep = defineEntity({
  "id": "elf_of_deep",
  "health": 10,
  "size": {
    "width": 0.4,
    "height": 0.8
  },
  "movement": 1,
  "attackDamage": 1,
  "followRange": 70,
  "gravity": false,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "VEX",
    "texture": "dec:textures/entity/elf_of_deep.png"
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
      "priority": 3,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 6,
      "probability": 0.02
    }
  ],
  loot: loot.l_entities_elf_of_deep
});

// entities/elf_of_dust.json
export const entity_elf_of_dust = defineEntity({
  "id": "elf_of_dust",
  "health": 20,
  "size": {
    "width": 0.4,
    "height": 0.8
  },
  "movement": 0.005,
  "followRange": 64,
  "gravity": false,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "fly",
  "appearance": {
    "model": "layer",
    "layer": "VEX",
    "texture": "dec:textures/entity/elf_of_dust.png"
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
      "kind": "fleeSun",
      "priority": 1,
      "speedMultiplier": 1
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "nearestTarget",
      "priority": 3,
      "targets": [
        "monster"
      ],
      "mustSee": false
    },
    {
      "kind": "rangedAttack",
      "priority": 4,
      "projectile": projectile_ash_energy,
      "burstShots": 2,
      "burstInterval": 20,
      "maxInterval": 40,
      "interval": 20,
      "distance": 16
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

// entities/elf_of_leaves.json
export const entity_elf_of_leaves = defineEntity({
  "id": "elf_of_leaves",
  on: { load(self, scope) { lifecycle.dive(self, scope, 4, 100, 100); } },
  "health": 5,
  "size": {
    "width": 0.4,
    "height": 0.8
  },
  "movement": 2,
  "attackDamage": 4,
  "followRange": 64,
  "gravity": false,
  "canClimb": false,
  "spawnable": true,
  "navigation": "fly",
  "appearance": {
    "model": "layer",
    "layer": "VEX",
    "texture": "dec:textures/entity/elf_of_leaves.png"
  },
  "experience": [
    5,
    5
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

// entities/enchant_armor.json
export const entity_enchant_armor = defineEntity({
  "id": "enchant_armor",
  "health": 50,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.1,
  "attackDamage": 6,
  "followRange": 25,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "HUSK",
    "texture": "dec:textures/entity/enchant_armor.png"
  },
  "variants": [
    [
      {
        "weight": 9500,
        "movement": 0.1,
        "scale": 1.0625
      },
      {
        "weight": 425,
        "movement": 0.1,
        "scale": 0.53125
      },
      {
        "weight": 75,
        "movement": 0.1,
        "scale": 0.53125
      }
    ]
  ],
  "experience": [
    10,
    10
  ],
  "equipment": {
    table: loot.l_entities_enchant_armor_gear,
    "drops": {
      "head": 0,
      "chest": 0,
      "legs": 0,
      "feet": 0
    }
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
  loot: loot.l_empty
});

// entities/enchant_armor_by_boss.json
export const entity_enchant_armor_by_boss = defineEntity({
  "id": "enchant_armor_by_boss",
  "health": 50,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.1,
  "attackDamage": 6,
  "followRange": 25,
  "canClimb": true,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "HUSK",
    "texture": "dec:textures/entity/enchant_armor.png"
  },
  "experience": [
    10,
    10
  ],
  "equipment": {
    table: loot.l_entities_enchant_armor_gear,
    "drops": {
      "head": 0,
      "chest": 0,
      "legs": 0,
      "feet": 0
    }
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

// entities/enchant_diamond_armor.json
export const entity_enchant_diamond_armor = defineEntity({
  "id": "enchant_diamond_armor",
  "health": 60,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.1,
  "attackDamage": 8,
  "followRange": 25,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "HUSK",
    "texture": "dec:textures/entity/enchant_armor.png"
  },
  "experience": [
    10,
    10
  ],
  "equipment": {
    table: loot.l_entities_enchant_diamond_armor_gear,
    "drops": {
      "head": 0,
      "chest": 0,
      "legs": 0,
      "feet": 0
    }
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

// entities/ender_witch_puppet.json
export const entity_ender_witch_puppet = defineEntity({
  "id": "ender_witch_puppet",
  "health": 2,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.25,
  "attackDamage": 4,
  "followRange": 64,
  "canClimb": true,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "WITCH",
    "texture": "dec:textures/entity/ender_witch_puppet.png"
  },
  "fuse": {
    "ticks": 100,
    "explosion": {
      "power": 0,
      "fire": false,
      "breaksBlocks": true,
      "mobGriefing": false
    }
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
      "kind": "meleeAttack",
      "priority": 3,
      "speedMultiplier": 1,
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
  ]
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

// entities/fire_storm.json
export const entity_fire_storm = defineEntity({
  "id": "fire_storm",
  "health": 20,
  "size": {
    "width": 0.25,
    "height": 0.9
  },
  "movement": 0.23,
  "followRange": 64,
  "canClimb": true,
  "spawnable": false,
  "navigation": "fly",
  "appearance": {
    "model": "layer",
    "layer": "BLAZE",
    "texture": "dec:textures/entity/fire_storm.png"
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
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "monster"
      ],
      "mustSee": true
    },
    {
      "kind": "rangedAttack",
      "priority": 4,
      "projectile": "minecraft:small_fireball",
      "burstShots": 2,
      "burstInterval": 6,
      "maxInterval": 40,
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
    }
  ]
});

// entities/friendly_little_soul.json
export const entity_friendly_little_soul = defineEntity({
  "id": "friendly_little_soul",
  "health": 8,
  "size": {
    "width": 0.6,
    "height": 1.5
  },
  "movement": 0.2,
  "attackDamage": 4,
  "followRange": 64,
  "canClimb": true,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.little_soul",
    "texture": "textures/entity/little_soul"
  },
  "behaviors": [
    {
      "kind": "nearestTarget",
      "priority": 2,
      "targets": [
        "monster"
      ],
      "mustSee": true
    },
    {
      "kind": "meleeAttack",
      "priority": 3,
      "speedMultiplier": 1.1,
      "trackTarget": true
    },
    {
      "kind": "leapAtTarget",
      "priority": 4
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

// entities/friendly_spider.json
export const entity_friendly_spider = defineEntity({
  "id": "friendly_spider",
  "health": 15,
  "size": {
    "width": 0.7,
    "height": 0.45
  },
  "movement": 0.3,
  "attackDamage": 2,
  "followRange": 16,
  "canClimb": true,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SPIDER",
    "texture": "dec:textures/entity/friendly_spider.png"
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
        "monster"
      ],
      "mustSee": true
    },
    {
      "kind": "meleeAttack",
      "priority": 4,
      "speedMultiplier": 1,
      "trackTarget": true
    },
    {
      "kind": "leapAtTarget",
      "priority": 5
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
  ]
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

// entities/gargoyle.json
export const entity_gargoyle = defineEntity({
  "id": "gargoyle",
  on: { load(self, scope) { lifecycle.dive(self, scope, 2, 40, 40); } },
  "health": 23,
  "size": {
    "width": 1,
    "height": 1.8
  },
  "movement": 2,
  "attackDamage": 2,
  "followRange": 64,
  "gravity": false,
  "canClimb": false,
  "spawnable": true,
  "navigation": "fly",
  "appearance": {
    "model": "layer",
    "layer": "BAT",
    "texture": "dec:textures/entity/gargoyle.png"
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
        "player",
        "villager"
      ],
      "mustSee": false
    }
  ],
  loot: loot.l_entities_gargoyle
});

// entities/ghost_diamond_axe.json
export const entity_ghost_diamond_axe = defineEntity({
  "id": "ghost_diamond_axe",
  "health": 30,
  "size": {
    "width": 0.4,
    "height": 1.8
  },
  "movement": 0.2,
  "attackDamage": 6,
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
  "spawnRanges": {
    "health": [
      30,
      40
    ]
  },
  "client": {
    "geometry": "geometry.ghost_axe",
    "texture": "textures/entity/ghost_diamond_axe"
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
  ]
});

// entities/ghost_diamond_staff.json
export const entity_ghost_diamond_staff = defineEntity({
  "id": "ghost_diamond_staff",
  "health": 40,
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
    "model": "geometry"
  },
  "experience": [
    10,
    10
  ],
  "client": {
    "geometry": "geometry.diamond_staff",
    "texture": "textures/entity/ghost_diamond_staff"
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
      "projectile": projectile_stream_energy_ball,
      "burstShots": 2,
      "burstInterval": 4,
      "maxInterval": 40,
      "interval": 40,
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
  ]
});

// entities/ghost_diamond_sword.json
export const entity_ghost_diamond_sword = defineEntity({
  "id": "ghost_diamond_sword",
  on: { load(self, scope) { lifecycle.dive(self, scope, 7, 10, 10); } },
  "health": 40,
  "size": {
    "width": 1,
    "height": 1
  },
  "movement": 1.4,
  "attackDamage": 7,
  "followRange": 64,
  "gravity": false,
  "canClimb": false,
  "spawnable": true,
  "navigation": "fly",
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    5,
    5
  ],
  "client": {
    "geometry": "geometry.sword",
    "texture": "textures/entity/ghost_diamond_sword"
  },
  "damageResistance": {
    "fire": 1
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

// entities/ghost_iron_axe.json
export const entity_ghost_iron_axe = defineEntity({
  "id": "ghost_iron_axe",
  "health": 15,
  "size": {
    "width": 0.4,
    "height": 1.8
  },
  "movement": 0.2,
  "attackDamage": 5,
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
  "spawnRanges": {
    "health": [
      15,
      20
    ]
  },
  "client": {
    "geometry": "geometry.ghost_axe",
    "texture": "textures/entity/ghost_iron_axe"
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
  ]
});

// entities/ghost_iron_sword.json
export const entity_ghost_iron_sword = defineEntity({
  "id": "ghost_iron_sword",
  on: { load(self, scope) { lifecycle.dive(self, scope, 6, 10, 10); } },
  "health": 20,
  "size": {
    "width": 1,
    "height": 1
  },
  "movement": 1.8,
  "attackDamage": 6,
  "followRange": 64,
  "gravity": false,
  "canClimb": false,
  "spawnable": true,
  "navigation": "fly",
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    5,
    5
  ],
  "client": {
    "geometry": "geometry.sword",
    "texture": "textures/entity/ghost_iron_sword"
  },
  "damageResistance": {
    "fire": 1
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

// entities/ghost_wooden_staff.json
export const entity_ghost_wooden_staff = defineEntity({
  "id": "ghost_wooden_staff",
  "health": 20,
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
    "model": "geometry"
  },
  "experience": [
    10,
    10
  ],
  "client": {
    "geometry": "geometry.wooden_staff",
    "texture": "textures/entity/ghost_wooden_staff"
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "rangedAttack",
      "priority": 1,
      "projectile": projectile_energy_ball,
      "maxInterval": 20,
      "interval": 20,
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
  ]
});

// entities/ghost_wooden_sword.json
export const entity_ghost_wooden_sword = defineEntity({
  "id": "ghost_wooden_sword",
  on: { load(self, scope) { lifecycle.dive(self, scope, 4, 10, 10); } },
  "health": 10,
  "size": {
    "width": 1,
    "height": 1
  },
  "movement": 1.8,
  "attackDamage": 4,
  "followRange": 64,
  "gravity": false,
  "canClimb": false,
  "spawnable": false,
  "navigation": "fly",
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.sword",
    "texture": "textures/entity/ghost_wooden_sword"
  },
  "damageResistance": {
    "fire": 1
  },
  "behaviors": [
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "monster"
      ],
      "mustSee": false
    }
  ]
});

// entities/gingerbread_man_by_totem.json
export const entity_gingerbread_man_by_totem = defineEntity({
  "id": "gingerbread_man_by_totem",
  "health": 3,
  "size": {
    "width": 0.18,
    "height": 0.54
  },
  "movement": 0.25,
  "attackDamage": 1,
  "followRange": 64,
  "canClimb": true,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "equipment": {
    table: loot.l_entities_gingerbread_man,
    "drops": {
      "head": 0,
      "mainhand": 0
    }
  },
  "fuse": {
    "ticks": 140,
    "explosion": {
      "power": 0,
      "fire": true,
      "breaksBlocks": true,
      "mobGriefing": true
    }
  },
  "client": {
    "geometry": "geometry.gingerbread_man",
    "texture": "textures/entity/gingerbread_man_by_totem"
  },
  "behaviors": [
    {
      "kind": "meleeAttack",
      "priority": 1,
      "trackTarget": true
    },
    {
      "kind": "moveTowardsTarget",
      "priority": 2,
      "speedMultiplier": 0.9
    },
    {
      "kind": "nearestTarget",
      "priority": 3,
      "targets": [
        "monster"
      ],
      "mustSee": true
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
});

// entities/goblin.json
export const entity_goblin = defineEntity({
  "id": "goblin",
  "health": 18,
  "size": {
    "width": 0.8,
    "height": 1.3
  },
  "movement": 0.35,
  "attackDamage": 2,
  "followRange": 12,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    12,
    12
  ],
  "equipmentExperience": [
    1,
    3
  ],
  "equipment": {
    table: loot.l_entities_goblin_gear,
    "drops": {}
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_goblin_0_goblin",
        "weight": 2,
        "min": 5,
        "max": 10,
        "chance": 0.625,
        "light": [
          0,
          7
        ],
        "height": [
          -64,
          62
        ],
        "medium": "land",
        "density": {
          "surface": 1,
          "underground": 9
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
  "client": {
    "geometry": "geometry.goblin",
    "texture": "textures/entity/goblin"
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
        "monster"
      ],
      "mustSee": true
    },
    {
      "kind": "meleeAttack",
      "priority": 3
    },
    {
      "kind": "wander",
      "priority": 7,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 8,
      "distance": 6,
      "probability": 0.02
    },
    {
      "kind": "randomLook",
      "priority": 9
    }
  ],
  loot: loot.l_entities_goblin
});

// entities/goblin_sniper.json
export const entity_goblin_sniper = defineEntity({
  "id": "goblin_sniper",
  "health": 12,
  "size": {
    "width": 0.8,
    "height": 1.3
  },
  "movement": 0.2,
  "attackDamage": 3,
  "followRange": 64,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    40,
    40
  ],
  "equipmentExperience": [
    1,
    3
  ],
  "equipment": {
    table: loot.l_entities_goblin_sniper_gear,
    "drops": {}
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_goblin_0_goblin_sniper",
        "weight": 1,
        "min": 5,
        "max": 10,
        "chance": 0.25,
        "light": [
          0,
          7
        ],
        "height": [
          -64,
          62
        ],
        "medium": "land",
        "density": {
          "surface": 1,
          "underground": 9
        },
        "exposure": "underground"
      }
    ]
  },
  "spawnRanges": {
    "health": [
      12,
      20
    ]
  },
  "client": {
    "geometry": "geometry.goblin_wizard",
    "texture": "textures/entity/goblin_sniper"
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
        "monster"
      ],
      "mustSee": true
    },
    {
      "kind": "rangedAttack",
      "priority": 4,
      "projectile": projectile_bullet_by_flintlock_pro,
      "maxInterval": 60,
      "interval": 40,
      "distance": 64
    },
    {
      "kind": "wander",
      "priority": 7,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 8,
      "distance": 6,
      "probability": 0.02
    },
    {
      "kind": "randomLook",
      "priority": 9
    }
  ],
  loot: loot.l_entities_goblin_sniper
});

// entities/goblin_wizard.json
export const entity_goblin_wizard = defineEntity({
  "id": "goblin_wizard",
  "health": 12,
  "size": {
    "width": 0.8,
    "height": 1.3
  },
  "movement": 0.25,
  "attackDamage": 3,
  "followRange": 12,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    12,
    12
  ],
  "equipmentExperience": [
    1,
    3
  ],
  "equipment": {
    table: loot.l_entities_goblin_wizard_gear,
    "drops": {}
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_goblin_0_goblin_wizard",
        "weight": 1,
        "min": 5,
        "max": 10,
        "chance": 0.5,
        "light": [
          0,
          7
        ],
        "height": [
          -64,
          62
        ],
        "medium": "land",
        "density": {
          "surface": 1,
          "underground": 9
        },
        "exposure": "underground"
      }
    ]
  },
  "spawnRanges": {
    "health": [
      12,
      20
    ]
  },
  "client": {
    "geometry": "geometry.goblin_wizard",
    "texture": "textures/entity/goblin_wizard"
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
        "monster"
      ],
      "mustSee": true
    },
    {
      "kind": "rangedAttack",
      "priority": 4,
      "projectile": projectile_golden_energy_ball,
      "burstShots": 5,
      "burstInterval": 14,
      "maxInterval": 60,
      "interval": 20,
      "distance": 16
    },
    {
      "kind": "wander",
      "priority": 7,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 8,
      "distance": 6,
      "probability": 0.02
    },
    {
      "kind": "randomLook",
      "priority": 9
    }
  ],
  loot: loot.l_entities_goblin_wizard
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

// entities/illusion_zombie.json
export const entity_illusion_zombie = defineEntity({
  "id": "illusion_zombie",
  "health": 20,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.25,
  "attackDamage": 3,
  "followRange": 64,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "HUSK",
    "texture": "dec:textures/entity/zombie/illusion_zombie.png"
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

// entities/illusioner.json
export const entity_illusioner = defineEntity({
  "id": "illusioner",
  "health": 32,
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
  "equipment": {
    table: loot.l_entities_illusioner_gear,
    "drops": {}
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_illusioner_0_illusioner",
        "weight": 1,
        "min": 1,
        "max": 1,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 5,
          "underground": 3
        },
        "peaceful": false
      }
    ]
  },
  on: { load: skills.attach, tick: skills.tick, unload: skills.detach },
  "client": {
    "geometry": "geometry.illusioner",
    "texture": "textures/entity/illager/illusioner"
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
      "priority": 3,
      "projectile": "minecraft:arrow",
      "maxInterval": 60,
      "interval": 20,
      "distance": 15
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

// entities/illusioner_puppet.json
export const entity_illusioner_puppet = defineEntity({
  "id": "illusioner_puppet",
  "health": 20,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.25,
  "followRange": 16,
  "canClimb": true,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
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
    table: loot.l_entities_illusioner_gear,
    "drops": {
      "mainhand": 0
    }
  },
  "client": {
    "geometry": "geometry.illusioner",
    "texture": "textures/entity/illager/illusioner"
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "rangedAttack",
      "priority": 1,
      "projectile": "minecraft:arrow",
      "maxInterval": 60,
      "interval": 20,
      "distance": 15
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
      "priority": 6,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 7,
      "distance": 8
    },
    {
      "kind": "randomLook",
      "priority": 8
    }
  ]
});

// entities/jungle_spider.json
export const entity_jungle_spider = defineEntity({
  "id": "jungle_spider",
  "health": 8,
  "size": {
    "width": 0.4,
    "height": 0.2
  },
  "movement": 0.33,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SPIDER",
    "texture": "dec:textures/entity/jungle_spider.png"
  },
  "experience": [
    5,
    5
  ],
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_jungle_spider_0_jungle_spider",
        "weight": 200,
        "min": 4,
        "max": 6,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 10,
          "underground": 12
        },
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
      0.3,
      0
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
  loot: loot.l_entities_jungle_spider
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

// entities/little_bat.json
export const entity_little_bat = defineEntity({
  "id": "little_bat",
  on: { load(self, scope) { lifecycle.dive(self, scope, 6, 60, 60); } },
  "health": 5,
  "size": {
    "width": 0.4,
    "height": 0.72
  },
  "movement": 6,
  "attackDamage": 6,
  "followRange": 64,
  "gravity": false,
  "canClimb": false,
  "spawnable": false,
  "navigation": "fly",
  "appearance": {
    "model": "layer",
    "layer": "BAT",
    "texture": "dec:textures/entity/little_bat.png"
  },
  "behaviors": [
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "monster"
      ],
      "mustSee": false
    }
  ]
});

// entities/little_soul.json
export const entity_little_soul = defineEntity({
  "id": "little_soul",
  "health": 3,
  "size": {
    "width": 0.6,
    "height": 1.5
  },
  "movement": 0.2,
  "attackDamage": 6,
  "followRange": 64,
  "canClimb": true,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.little_soul",
    "texture": "textures/entity/little_soul"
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
      "kind": "meleeAttack",
      "priority": 3,
      "speedMultiplier": 1.1,
      "trackTarget": true
    },
    {
      "kind": "leapAtTarget",
      "priority": 4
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

// entities/lurk_skeleton.json
export const entity_lurk_skeleton = defineEntity({
  "id": "lurk_skeleton",
  "health": 60,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.2,
  "attackDamage": 2,
  "canClimb": true,
  "knockbackResistance": 0.3,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SKELETON",
    "texture": "dec:textures/entity/skeleton/lurk_skeleton.png"
  },
  "experience": [
    7,
    7
  ],
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "meleeAttack",
      "priority": 4,
      "speedMultiplier": 1.1
    },
    {
      "kind": "wander",
      "priority": 9,
      "speedMultiplier": 0.5
    },
    {
      "kind": "randomLook",
      "priority": 11
    }
  ]
});

// entities/lurk_zombie.json
export const entity_lurk_zombie = defineEntity({
  "id": "lurk_zombie",
  "health": 70,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.3,
  "attackDamage": 5,
  "canClimb": true,
  "knockbackResistance": 0.5,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "HUSK",
    "texture": "dec:textures/entity/zombie/lurk_zombie.png"
  },
  "experience": [
    7,
    7
  ],
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "meleeAttack",
      "priority": 4,
      "speedMultiplier": 1.1
    },
    {
      "kind": "wander",
      "priority": 9,
      "speedMultiplier": 0.5
    },
    {
      "kind": "randomLook",
      "priority": 11
    }
  ],
  loot: loot.l_entities_lurk_zombie
});

// entities/mummy.json
export const entity_mummy = defineEntity({
  "id": "mummy",
  "health": 28,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.1,
  "attackDamage": 4,
  "followRange": 25,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "HUSK",
    "texture": "dec:textures/entity/mummy.png"
  },
  "variants": [
    [
      {
        "weight": 9500,
        "movement": 0.1,
        "scale": 1.0625
      },
      {
        "weight": 425,
        "movement": 0.16,
        "scale": 0.53125
      },
      {
        "weight": 75,
        "movement": 0.16,
        "scale": 0.53125
      }
    ]
  ],
  "experience": [
    5,
    5
  ],
  "equipmentExperience": [
    2,
    4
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
        "tag": "dec:spawn_mummy_0_mummy",
        "weight": 180,
        "min": 1,
        "max": 2,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 5,
          "underground": 0
        },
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
  loot: loot.l_entities_mummy
});

// entities/mummy_skeleton.json
export const entity_mummy_skeleton = defineEntity({
  "id": "mummy_skeleton",
  "health": 18,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.23,
  "followRange": 16,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SKELETON",
    "texture": "dec:textures/entity/skeleton/mummy_skeleton.png"
  },
  "experience": [
    5,
    5
  ],
  "equipmentExperience": [
    2,
    4
  ],
  "equipment": {
    table: loot.l_entities_skeleton_gear,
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
        "tag": "dec:spawn_mummy_skeleton_0_mummy_skeleton",
        "weight": 80,
        "min": 1,
        "max": 1,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 5,
          "underground": 0
        },
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      18,
      30
    ]
  },
  "behaviors": [
    {
      "kind": "rangedAttack",
      "priority": 0,
      "projectile": "minecraft:arrow",
      "maxInterval": 60,
      "interval": 20,
      "distance": 30
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "fleeSun",
      "priority": 2,
      "speedMultiplier": 1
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
  loot: loot.l_entities_mummy_skeleton
});

// entities/murloc.json
export const entity_murloc = defineEntity({
  "id": "murloc",
  "health": 8,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.12,
  "attackDamage": 5,
  "followRange": 16,
  "canClimb": true,
  "spawnable": true,
  "navigation": "amphibious",
  "appearance": {
    "model": "geometry"
  },
  "variants": [
    [
      {
        "weight": 70,
        "movement": 0.12
      },
      {
        "weight": 25,
        "movement": 0.18,
        "scale": 0.5
      }
    ]
  ],
  "experience": [
    10,
    10
  ],
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_murloc_0_murloc",
        "weight": 1,
        "min": 1,
        "max": 2,
        "chance": 0.95,
        "medium": "water",
        "density": {
          "surface": 3,
          "underground": 0
        },
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      8,
      11
    ]
  },
  "client": {
    "geometry": "geometry.murloc",
    "texture": "textures/entity/murloc"
  },
  "behaviors": [
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "player"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 7,
      "speedMultiplier": 1,
      "interval": 80
    },
    {
      "kind": "lookAtPlayer",
      "priority": 8,
      "distance": 12,
      "probability": 0.01
    },
    {
      "kind": "randomLook",
      "priority": 9
    }
  ],
  loot: loot.l_entities_murloc
});

// entities/murloc_wizard.json
export const entity_murloc_wizard = defineEntity({
  "id": "murloc_wizard",
  "health": 8,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.12,
  "attackDamage": 5,
  "followRange": 16,
  "canClimb": true,
  "spawnable": true,
  "navigation": "amphibious",
  "appearance": {
    "model": "geometry"
  },
  "variants": [
    [
      {
        "weight": 70,
        "movement": 0.12
      },
      {
        "weight": 25,
        "movement": 0.18,
        "scale": 0.5
      }
    ]
  ],
  "experience": [
    10,
    10
  ],
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_murloc_0_murloc_wizard",
        "weight": 1,
        "min": 1,
        "max": 2,
        "chance": 0.05,
        "medium": "water",
        "density": {
          "surface": 3,
          "underground": 0
        },
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      8,
      11
    ]
  },
  "client": {
    "geometry": "geometry.murloc",
    "texture": "textures/entity/murloc_wizard"
  },
  "behaviors": [
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "player"
      ],
      "mustSee": true
    },
    {
      "kind": "rangedAttack",
      "priority": 3,
      "projectile": projectile_wave_energy,
      "maxInterval": 80,
      "interval": 80,
      "distance": 4
    },
    {
      "kind": "wander",
      "priority": 7,
      "speedMultiplier": 1,
      "interval": 80
    },
    {
      "kind": "lookAtPlayer",
      "priority": 8,
      "distance": 12,
      "probability": 0.01
    },
    {
      "kind": "randomLook",
      "priority": 9
    }
  ],
  loot: loot.l_entities_murloc
});

// entities/mushroom_monster.json
export const entity_mushroom_monster = defineEntity({
  "id": "mushroom_monster",
  "health": 2,
  "size": {
    "width": 0.2,
    "height": 0.2
  },
  "movement": 0.25,
  "attackDamage": 1,
  "followRange": 25,
  "gravity": true,
  "canClimb": false,
  "spawnable": true,
  "navigation": "amphibious",
  "appearance": {
    "model": "geometry"
  },
  "variants": [
    [
      {
        "weight": 90,
        "scale": 1,
        "health": [
          2,
          2
        ],
        "damage": 1
      },
      {
        "weight": 50,
        "scale": 1.5,
        "health": [
          5,
          5
        ],
        "damage": 3
      },
      {
        "weight": 10,
        "scale": 2,
        "health": [
          7,
          7
        ],
        "damage": 4
      },
      {
        "weight": 1,
        "scale": 2.5,
        "health": [
          10,
          10
        ],
        "damage": 7
      }
    ]
  ],
  "experience": [
    5,
    5
  ],
  "spawn": {
    "category": "creature",
    "groups": [
      {
        "tag": "dec:spawn_mushroom_zombie_0_mushroom_monster",
        "weight": 2,
        "min": 4,
        "max": 8,
        "light": [
          9,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 5,
          "underground": 0
        },
        "exposure": "surface"
      }
    ]
  },
  "client": {
    "geometry": "geometry.mushroom_monster",
    "texture": "textures/entity/mushroom_monster"
  },
  "behaviors": [
    {
      "kind": "meleeAttack",
      "priority": 2,
      "speedMultiplier": 1,
      "trackTarget": false
    },
    {
      "kind": "nearestTarget",
      "priority": 3,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    }
  ]
});

// entities/mushroom_zombie.json
export const entity_mushroom_zombie = defineEntity({
  "id": "mushroom_zombie",
  "health": 18,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.23,
  "attackDamage": 3,
  "followRange": 25,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "variants": [
    [
      {
        "weight": 70,
        "movement": 0.23
      },
      {
        "weight": 25,
        "movement": 0.35,
        "scale": 0.5
      },
      {
        "weight": 5,
        "movement": 0.35,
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
    "category": "creature",
    "groups": [
      {
        "tag": "dec:spawn_mushroom_zombie_0_mushroom_zombie",
        "weight": 1,
        "min": 4,
        "max": 8,
        "light": [
          9,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 5,
          "underground": 0
        },
        "exposure": "surface"
      }
    ]
  },
  "spawnRanges": {
    "health": [
      18,
      30
    ]
  },
  "client": {
    "geometry": "geometry.zombie.mushroom",
    "texture": "textures/entity/zombie/mushroom_zombie"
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
      "priority": 3
    },
    {
      "kind": "wander",
      "priority": 7,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 8,
      "distance": 6,
      "probability": 0.02
    },
    {
      "kind": "randomLook",
      "priority": 9
    }
  ],
  loot: loot.l_entities_zombie
});

// entities/mystical_skeleton.json
export const entity_mystical_skeleton = defineEntity({
  "id": "mystical_skeleton",
  "health": 22,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.23,
  "followRange": 16,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "STRAY",
    "texture": "dec:textures/entity/skeleton/mystical_skeleton_overlay.png"
  },
  "experience": [
    5,
    5
  ],
  "equipmentExperience": [
    2,
    4
  ],
  "equipment": {
    table: loot.l_entities_skeleton_gear,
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
        "tag": "dec:spawn_mystical_skeleton_0_mystical_skeleton",
        "weight": 10,
        "min": 1,
        "max": 2,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 4,
          "underground": 2
        },
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      22,
      30
    ]
  },
  "behaviors": [
    {
      "kind": "rangedAttack",
      "priority": 0,
      "projectile": "minecraft:arrow",
      "maxInterval": 60,
      "interval": 20,
      "distance": 30
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "fleeSun",
      "priority": 2,
      "speedMultiplier": 1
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
  loot: loot.l_entities_mystical_skeleton
});

// entities/nautilus.json
export const entity_nautilus = defineEntity({
  "id": "nautilus",
  "health": 10,
  "size": {
    "width": 0.3,
    "height": 0.3
  },
  "movement": 0.05,
  "gravity": true,
  "canClimb": false,
  "spawnable": true,
  "navigation": "swim",
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    1,
    3
  ],
  "spawn": {
    "category": "creature",
    "groups": [
      {
        "tag": "dec:spawn_nautilus_0_nautilus",
        "weight": 2,
        "min": 1,
        "max": 2,
        "medium": "water",
        "density": {
          "surface": 2,
          "underground": 2
        }
      }
    ]
  },
  "client": {
    "geometry": "geometry.nautilus",
    "texture": "textures/entity/nautilus"
  },
  "behaviors": [
    {
      "kind": "avoid",
      "priority": 1,
      "targets": [
        "player"
      ],
      "distance": 6
    },
    {
      "kind": "wander",
      "priority": 3,
      "speedMultiplier": 1
    }
  ],
  loot: loot.l_entities_nautilus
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

// entities/pillager_by_boss.json
export const entity_pillager_by_boss = defineEntity({
  "id": "pillager_by_boss",
  "health": 24,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.35,
  "followRange": 64,
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "PILLAGER",
    "texture": "dec:textures/entity/pillager.png"
  },
  "experience": [
    5,
    5
  ],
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
      "kind": "rangedAttack",
      "priority": 4,
      "projectile": "minecraft:arrow",
      "maxInterval": 20,
      "interval": 20,
      "distance": 8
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

// entities/pirate.json
export const entity_pirate = defineEntity({
  "id": "pirate",
  "health": 28,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.37,
  "followRange": 32,
  "canClimb": false,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "PILLAGER",
    "texture": "dec:textures/entity/pirate.png"
  },
  "experience": [
    5,
    5
  ],
  "equipment": {
    table: loot.l_entities_pirate_ranged_gear,
    "drops": {}
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "rangedAttack",
      "priority": 1,
      "projectile": projectile_bullet_by_short_flintlock,
      "maxInterval": 60,
      "interval": 20,
      "distance": 32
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
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 32
    },
    {
      "kind": "randomLook",
      "priority": 10
    }
  ],
  loot: loot.l_entities_pirate
});

// entities/player_ghost.json
export const entity_player_ghost = defineEntity({
  "id": "player_ghost",
  "health": 20,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.27,
  "attackDamage": 4,
  "followRange": 16,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "ZOMBIE",
    "texture": "dec:textures/entity/player_ghost.png"
  },
  "spawnRanges": {
    "health": [
      20,
      30
    ]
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

// entities/pumpkin_bomb.json
export const entity_pumpkin_bomb = defineEntity({
  "id": "pumpkin_bomb",
  "health": 1,
  "size": {
    "width": 0.5,
    "height": 0.5
  },
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "fuse": {
    "ticks": 60,
    "explosion": {
      "power": 2,
      "fire": true,
      "breaksBlocks": true,
      "mobGriefing": true
    }
  },
  "client": {
    "geometry": "geometry.block",
    "texture": "textures/entity/pumpkin_slime"
  },
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    }
  ]
});

// entities/pumpkin_slime.json
export const entity_pumpkin_slime = defineEntity({
  "id": "pumpkin_slime",
  "health": 20,
  "size": {
    "width": 0.5,
    "height": 0.5
  },
  "movement": 0.3,
  "attackDamage": 6,
  "followRange": 16,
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
        "tag": "dec:spawn_pumpkin_slime_0_pumpkin_slime",
        "weight": 2,
        "min": 1,
        "max": 1,
        "medium": "land",
        "density": {
          "surface": 2,
          "underground": 2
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
  "client": {
    "geometry": "geometry.block",
    "texture": "textures/entity/pumpkin_slime"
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
      "priority": 3,
      "speedMultiplier": 1,
      "trackTarget": false
    }
  ]
});

// entities/radiate_creeper.json
export const entity_radiate_creeper = defineEntity({
  "id": "radiate_creeper",
  on: { load(self, scope) { lifecycle.arm(self, scope, 2.5, 6, 20, () => self.explode({ power: 3, fire: true, mobGriefing: true })); } },
  "health": 20,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.2,
  "attackDamage": 3,
  "followRange": 16,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "CREEPER",
    "texture": "dec:textures/entity/creeper/radiate_creeper.png"
  },
  "experience": [
    10,
    10
  ],
  "spawnRanges": {
    "health": [
      20,
      30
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
  loot: loot.l_entities_radiate_creeper
});

// entities/radiate_enderman.json
export const entity_radiate_enderman = defineEntity({
  "id": "radiate_enderman",
  "health": 40,
  "size": {
    "width": 0.6,
    "height": 2.9
  },
  "movement": 0.32,
  "attackDamage": 7,
  "followRange": 64,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "ENDERMAN",
    "texture": "dec:textures/entity/enderman/radiate_enderman.png"
  },
  "experience": [
    7,
    7
  ],
  "spawnRanges": {
    "health": [
      40,
      50
    ]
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
      "distance": 8,
      "probability": 1
    }
  ],
  loot: loot.l_entities_radiate_enderman
});

// entities/radiate_skeleton.json
export const entity_radiate_skeleton = defineEntity({
  "id": "radiate_skeleton",
  "health": 28,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.2,
  "attackDamage": 2,
  "followRange": 25,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SKELETON",
    "texture": "dec:textures/entity/skeleton/radiate_skeleton.png"
  },
  "variants": [
    [
      {
        "weight": 70,
        "movement": 0.2,
        "health": [
          28,
          35
        ]
      },
      {
        "weight": 25,
        "movement": 0.23,
        "scale": 0.5,
        "health": [
          20,
          25
        ]
      },
      {
        "weight": 5,
        "movement": 0.23,
        "scale": 0.5,
        "health": [
          20,
          25
        ]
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
  "spawnRanges": {
    "health": [
      28,
      35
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
  loot: loot.l_entities_radiate_skeleton
});

// entities/radiate_spider.json
export const entity_radiate_spider = defineEntity({
  "id": "radiate_spider",
  "health": 32,
  "size": {
    "width": 1.68,
    "height": 1.08
  },
  "movement": 0.3,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SPIDER",
    "texture": "dec:textures/entity/radiate_spider.png"
  },
  "experience": [
    5,
    5
  ],
  "spawnRanges": {
    "health": [
      32,
      40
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
      0.3,
      0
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
  loot: loot.l_entities_radiate_spider
});

// entities/real_soul.json
export const entity_real_soul = defineEntity({
  "id": "real_soul",
  "health": 150,
  "size": {
    "width": 1.2,
    "height": 3
  },
  "movement": 0.12,
  "attackDamage": 17,
  "followRange": 25,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.little_soul",
    "texture": "textures/entity/real_soul"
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

// entities/rumorer.json
export const entity_rumorer = defineEntity({
  "id": "rumorer",
  "health": 28,
  "size": {
    "width": 0.7,
    "height": 1.2
  },
  "movement": 0.31,
  "attackDamage": 7,
  "followRange": 64,
  "canClimb": true,
  "knockbackResistance": 0.6,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "COW",
    "texture": "dec:textures/entity/rumorer.png"
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_rumorer_0_rumorer",
        "weight": 2,
        "min": 1,
        "max": 1,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 2,
          "underground": 2
        },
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
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "meleeAttack",
      "priority": 1,
      "speedMultiplier": 1.1,
      "trackTarget": true
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "nearestTarget",
      "priority": 3,
      "targets": [
        "villager",
        "player"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 4,
      "speedMultiplier": 0.6
    },
    {
      "kind": "randomLook",
      "priority": 5
    }
  ],
  loot: loot.l_entities_rumorer
});

// entities/sardine.json
export const entity_sardine = defineEntity({
  "id": "sardine",
  "health": 6,
  "size": {
    "width": 0.6,
    "height": 0.3
  },
  "movement": 0.1,
  "attackDamage": 3,
  "followRange": 8,
  "gravity": true,
  "canClimb": false,
  "spawnable": true,
  "navigation": "swim",
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    1,
    3
  ],
  "spawn": {
    "category": "water_creature",
    "groups": [
      {
        "tag": "dec:spawn_sardine_0_sardine",
        "weight": 2,
        "min": 2,
        "max": 3,
        "medium": "water",
        "distance": [
          12,
          32
        ],
        "density": {
          "surface": 20
        }
      },
      {
        "tag": "dec:spawn_sardine_1_sardine",
        "weight": 2,
        "min": 2,
        "max": 3,
        "medium": "water",
        "distance": [
          12,
          32
        ],
        "density": {
          "surface": 20
        }
      }
    ]
  },
  "client": {
    "geometry": "geometry.sardine",
    "texture": "textures/entity/fish/sardine"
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
      "priority": 4,
      "speedMultiplier": 1
    }
  ],
  loot: loot.l_entities_sardine
});

// entities/saucer.json
export const entity_saucer = defineEntity({
  "id": "saucer",
  "health": 5,
  "size": {
    "width": 1,
    "height": 1
  },
  "movement": 0.015,
  "followRange": 32,
  "canClimb": false,
  "spawnable": true,
  "navigation": "fly",
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    3,
    3
  ],
  "equipmentExperience": [
    1,
    3
  ],
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_saucer_0_saucer",
        "weight": 5,
        "min": 1,
        "max": 1,
        "light": [
          1,
          10
        ],
        "medium": "land",
        "density": {
          "surface": 2,
          "underground": 0
        },
        "exposure": "surface"
      }
    ]
  },
  "spawnRanges": {
    "health": [
      5,
      9
    ]
  },
  "client": {
    "geometry": "geometry.saucer",
    "texture": "textures/entity/saucer"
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
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "rangedAttack",
      "priority": 2,
      "projectile": projectile_saucer_ray,
      "interval": 20,
      "distance": 32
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
  loot: loot.l_entities_saucer
});

// entities/sea_urchin.json
export const entity_sea_urchin = defineEntity({
  "id": "sea_urchin",
  "health": 6,
  "size": {
    "width": 0.8,
    "height": 0.8
  },
  "movement": 0.01,
  "attackDamage": 4,
  "followRange": 25,
  "gravity": true,
  "canClimb": false,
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
    "category": "creature",
    "groups": [
      {
        "tag": "dec:spawn_sea_urchin_0_sea_urchin",
        "weight": 50,
        "min": 1,
        "max": 2,
        "medium": "water",
        "density": {
          "surface": 5,
          "underground": 0
        }
      }
    ]
  },
  "client": {
    "geometry": "geometry.sea_urchin",
    "texture": "textures/entity/sea_urchin"
  },
  "behaviors": [
    {
      "kind": "meleeAttack",
      "priority": 2,
      "speedMultiplier": 1,
      "trackTarget": false
    },
    {
      "kind": "nearestTarget",
      "priority": 3,
      "targets": [
        "player",
        "villager",
        "monster"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 4,
      "speedMultiplier": 1
    }
  ],
  loot: loot.l_entities_sea_urchin
});

// entities/shadow_archer.json
export const entity_shadow_archer = defineEntity({
  "id": "shadow_archer",
  "health": 23,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.3,
  "followRange": 16,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "equipment": {
    table: loot.l_entities_shadow_archer_gear,
    "drops": {
      "mainhand": 0
    }
  },
  "client": {
    "geometry": "geometry.cuteboi",
    "texture": "textures/entity/shadow_archer"
  },
  "behaviors": [
    {
      "kind": "rangedAttack",
      "priority": 0,
      "projectile": "minecraft:arrow",
      "maxInterval": 80,
      "interval": 40,
      "distance": 64
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "fleeSun",
      "priority": 2,
      "speedMultiplier": 1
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
      "distance": 64
    }
  ],
  loot: loot.l_empty
});

// entities/shadow_creeper.json
export const entity_shadow_creeper = defineEntity({
  "id": "shadow_creeper",
  "health": 30,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.3,
  "attackDamage": 12,
  "followRange": 64,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "CREEPER",
    "texture": "dec:textures/entity/creeper/shadow_creeper.png"
  },
  "experience": [
    5,
    5
  ],
  "equipmentExperience": [
    1,
    3
  ],
  "spawnRanges": {
    "health": [
      30,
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

// entities/shadow_of_deep.json
export const entity_shadow_of_deep = defineEntity({
  "id": "shadow_of_deep",
  "health": 40,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.3,
  "followRange": 64,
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
  "equipmentExperience": [
    1,
    3
  ],
  "client": {
    "geometry": "geometry.host_of_deep",
    "texture": "textures/entity/illager/host_of_deep"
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
      "priority": 6,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 7,
      "distance": 8
    },
    {
      "kind": "randomLook",
      "priority": 8
    }
  ],
  loot: loot.l_entities_shadow_of_deep
});

// entities/shadow_of_sea.json
export const entity_shadow_of_sea = defineEntity({
  "id": "shadow_of_sea",
  "health": 8,
  "size": {
    "width": 0.9,
    "height": 0.5
  },
  "movement": 0.15,
  "attackDamage": 5,
  "followRange": 64,
  "canClimb": true,
  "spawnable": true,
  "navigation": "swim",
  "appearance": {
    "model": "layer",
    "layer": "PHANTOM",
    "texture": "dec:textures/entity/shadow_of_sea.png"
  },
  "experience": [
    5,
    10
  ],
  "spawn": {
    "category": "water_creature",
    "groups": [
      {
        "tag": "dec:spawn_shadow_of_sea_0_shadow_of_sea",
        "weight": 1,
        "min": 1,
        "max": 2,
        "medium": "water",
        "density": {
          "surface": 2,
          "underground": 2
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
  "behaviors": [
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "meleeAttack",
      "priority": 2,
      "trackTarget": true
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
      "priority": 4,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 7
    },
    {
      "kind": "lookAtPlayer",
      "priority": 8,
      "distance": 6
    }
  ]
});

// entities/shadow_skeleton.json
export const entity_shadow_skeleton = defineEntity({
  "id": "shadow_skeleton",
  "health": 22,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 1.8,
  "followRange": 64,
  "gravity": false,
  "canClimb": false,
  "spawnable": true,
  "navigation": "fly",
  "appearance": {
    "model": "layer",
    "layer": "SKELETON",
    "texture": "dec:textures/entity/skeleton/shadow_skeleton.png"
  },
  "experience": [
    10,
    10
  ],
  "equipmentExperience": [
    4,
    9
  ],
  "spawnRanges": {
    "health": [
      22,
      30
    ]
  },
  "behaviors": [
    {
      "kind": "lookAtPlayer",
      "priority": 0,
      "distance": 64
    },
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "randomLook",
      "priority": 6
    }
  ],
  loot: loot.l_entities_shadow_skeleton
});

// entities/shadow_skeleton_puppet.json
export const entity_shadow_skeleton_puppet = defineEntity({
  "id": "shadow_skeleton_puppet",
  "health": 10,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "followRange": 64,
  "gravity": false,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SKELETON",
    "texture": "dec:textures/entity/skeleton/shadow_skeleton_puppet.png"
  },
  "experience": [
    5,
    5
  ],
  "equipmentExperience": [
    1,
    3
  ],
  "behaviors": [
    {
      "kind": "rangedAttack",
      "priority": 0,
      "projectile": projectile_ender_breath,
      "maxInterval": 60,
      "interval": 60,
      "distance": 64
    },
    {
      "kind": "nearestTarget",
      "priority": 1,
      "targets": [
        "player",
        "villager"
      ],
      "mustSee": true
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "lookAtPlayer",
      "priority": 6,
      "distance": 8
    }
  ]
});

// entities/shadow_zombie.json
export const entity_shadow_zombie = defineEntity({
  "id": "shadow_zombie",
  "health": 48,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.3,
  "followRange": 64,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "HUSK",
    "texture": "dec:textures/entity/zombie/shadow_zombie.png"
  },
  "spawnRanges": {
    "health": [
      48,
      55
    ]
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
      "kind": "avoid",
      "priority": 4,
      "targets": [
        "player",
        "villager"
      ],
      "distance": 64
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
  loot: loot.l_entities_shadow_zombie
});

// entities/shadow_zombie_puppet.json
export const entity_shadow_zombie_puppet = defineEntity({
  "id": "shadow_zombie_puppet",
  "health": 30,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.25,
  "attackDamage": 5,
  "followRange": 64,
  "canClimb": true,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "ZOMBIE",
    "texture": "dec:textures/entity/zombie/shadow_zombie_puppet.png"
  },
  "fuse": {
    "ticks": 200,
    "explosion": {
      "power": 0,
      "fire": false,
      "breaksBlocks": true,
      "mobGriefing": false
    }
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
      "kind": "meleeAttack",
      "priority": 3,
      "speedMultiplier": 1,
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
  ]
});

// entities/simple_car.json
export const entity_simple_car = defineEntity({
  "id": "simple_car",
  "health": 40,
  "size": {
    "width": 0.98,
    "height": 0.7
  },
  "movement": 0.2,
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.simple_car",
    "texture": "textures/entity/simple_car"
  },
  "rideable": {
    "seat": [
      0,
      0.1,
      -0.2
    ],
    "control": true
  },
  "behaviors": [],
  loot: loot.l_entities_simple_car
});

// entities/simple_glider.json
export const entity_simple_glider = defineEntity({
  "id": "simple_glider",
  "health": 20,
  "size": {
    "width": 0.98,
    "height": 0.7
  },
  "movement": 0.2,
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.simple_glider",
    "texture": "textures/entity/simple_glider"
  },
  "rideable": {
    "seat": [
      0,
      0.1,
      -0.2
    ],
    "control": true
  },
  "behaviors": [],
  loot: loot.l_entities_simple_glider
});

// entities/skeleton_assassin.json
export const entity_skeleton_assassin = defineEntity({
  "id": "skeleton_assassin",
  "health": 38,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.35,
  "followRange": 64,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "STRAY",
    "texture": "dec:textures/entity/skeleton/skeleton_assassin.png"
  },
  "variants": [
    [
      {
        "weight": 70,
        "movement": 0.35,
        "health": [
          38,
          45
        ]
      },
      {
        "weight": 25,
        "movement": 0.4,
        "scale": 0.5,
        "health": [
          28,
          35
        ]
      },
      {
        "weight": 5,
        "movement": 0.4,
        "scale": 0.5,
        "health": [
          28,
          35
        ]
      },
      {
        "weight": 70,
        "movement": 0.35,
        "health": [
          38,
          45
        ]
      },
      {
        "weight": 25,
        "movement": 0.4,
        "scale": 0.5,
        "health": [
          28,
          35
        ]
      },
      {
        "weight": 5,
        "movement": 0.4,
        "scale": 0.5,
        "health": [
          28,
          35
        ]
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
    table: loot.l_entities_skeleton_assassin_iron_dart_gear,
    "drops": {
      "mainhand": 0.1,
      "head": 0.0005,
      "chest": 0.0005,
      "legs": 0.0005,
      "feet": 0.0005
    }
  },
  "spawnRanges": {
    "health": [
      38,
      45
    ]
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
      1.6,
      -0.35
    ],
    "control": false
  },
  "behaviors": [
    {
      "kind": "rangedAttack",
      "priority": 0,
      "projectile": projectile_iron_dart,
      "maxInterval": 60,
      "interval": 20,
      "distance": 63
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "fleeSun",
      "priority": 2,
      "speedMultiplier": 1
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
      "distance": 64
    }
  ],
  loot: loot.l_entities_skeleton_assassin_iron_dart_
});

// entities/skeleton_knight.json
export const entity_skeleton_knight = defineEntity({
  "id": "skeleton_knight",
  "health": 22,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.27,
  "followRange": 32,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SKELETON",
    "texture": "dec:textures/entity/skeleton/skeleton_knight.png"
  },
  "experience": [
    10,
    10
  ],
  "equipment": {
    table: loot.l_entities_skeleton_gear,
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
        "tag": "dec:spawn_skeleton_0_skeleton_knight",
        "weight": 16,
        "min": 1,
        "max": 2,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 10,
          "underground": 0
        },
        "peaceful": false,
        "excludedFloor": [
          "minecraft:nether_wart_block",
          "minecraft:shroomlight"
        ]
      }
    ]
  },
  "spawnRanges": {
    "health": [
      22,
      30
    ]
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

// entities/skeleton_warrior.json
export const entity_skeleton_warrior = defineEntity({
  "id": "skeleton_warrior",
  "health": 22,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.25,
  "attackDamage": 2,
  "followRange": 25,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SKELETON",
    "texture": "dec:textures/entity/skeleton/skeleton_warrior.png"
  },
  "experience": [
    12,
    12
  ],
  "equipmentExperience": [
    1,
    3
  ],
  "equipment": {
    table: loot.l_entities_skeleton_warrior_gear,
    "drops": {
      "mainhand": 0.07,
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
        "tag": "dec:spawn_skeleton_0_skeleton_warrior",
        "weight": 16,
        "min": 1,
        "max": 2,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 10,
          "underground": 0
        },
        "peaceful": false,
        "excludedFloor": [
          "minecraft:nether_wart_block",
          "minecraft:shroomlight"
        ]
      }
    ]
  },
  "spawnRanges": {
    "health": [
      22,
      30
    ]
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

// entities/skeleton_wizard.json
export const entity_skeleton_wizard = defineEntity({
  "id": "skeleton_wizard",
  "health": 22,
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
    "texture": "dec:textures/entity/skeleton/skeleton_wizard.png"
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
    table: loot.l_entities_skeleton_wizard_gear,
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
        "tag": "dec:spawn_skeleton_0_skeleton_wizard",
        "weight": 8,
        "min": 1,
        "max": 2,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 10,
          "underground": 0
        },
        "peaceful": false,
        "excludedFloor": [
          "minecraft:nether_wart_block",
          "minecraft:shroomlight"
        ]
      }
    ]
  },
  "spawnRanges": {
    "health": [
      22,
      30
    ]
  },
  "behaviors": [
    {
      "kind": "rangedAttack",
      "priority": 0,
      "projectile": projectile_energy_ball,
      "maxInterval": 20,
      "interval": 20,
      "distance": 32
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "fleeSun",
      "priority": 2,
      "speedMultiplier": 1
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
  loot: loot.l_entities_skeleton_wizard
});

// entities/soldier.json
export const entity_soldier = defineEntity({
  "id": "soldier",
  "health": 18,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.3,
  "attackDamage": 2,
  "followRange": 64,
  "canClimb": false,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "VINDICATOR",
    "texture": "dec:textures/entity/soldier.png"
  },
  "experience": [
    5,
    5
  ],
  "equipment": {
    table: loot.l_entities_soldier_gear,
    "drops": {
      "mainhand": 0.06
    }
  },
  "spawnRanges": {
    "health": [
      18,
      30
    ]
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
        "monster"
      ],
      "mustSee": true
    },
    {
      "kind": "meleeAttack",
      "priority": 3,
      "speedMultiplier": 1.2,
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
  ]
});

// entities/son_of_chaos.json
export const entity_son_of_chaos = defineEntity({
  "id": "son_of_chaos",
  "health": 40,
  "size": {
    "width": 0.7,
    "height": 1.45
  },
  "movement": 0.22,
  "attackDamage": 4,
  "followRange": 64,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "spawnRanges": {
    "attackDamage": [
      4,
      8
    ]
  },
  "client": {
    "geometry": "geometry.irongolem",
    "texture": "textures/entity/elf_of_chaos"
  },
  "behaviors": [
    {
      "kind": "meleeAttack",
      "priority": 1,
      "trackTarget": true
    },
    {
      "kind": "moveTowardsTarget",
      "priority": 2,
      "speedMultiplier": 0.9
    },
    {
      "kind": "nearestTarget",
      "priority": 3,
      "targets": [
        "monster"
      ],
      "mustSee": true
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
});

// entities/son_of_nature.json
export const entity_son_of_nature = defineEntity({
  "id": "son_of_nature",
  "health": 20,
  "size": {
    "width": 0.7,
    "height": 1.45
  },
  "movement": 0.2,
  "attackDamage": 1,
  "followRange": 64,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "spawnRanges": {
    "attackDamage": [
      1,
      5
    ]
  },
  "client": {
    "geometry": "geometry.irongolem",
    "texture": "textures/entity/son_of_nature"
  },
  "behaviors": [
    {
      "kind": "meleeAttack",
      "priority": 1,
      "trackTarget": true
    },
    {
      "kind": "moveTowardsTarget",
      "priority": 2,
      "speedMultiplier": 0.9
    },
    {
      "kind": "nearestTarget",
      "priority": 3,
      "targets": [
        "monster"
      ],
      "mustSee": true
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
});

// entities/soul.json
export const entity_soul = defineEntity({
  "id": "soul",
  on: { load(self, scope) { lifecycle.watchSoul(self, scope); } },
  "health": 15,
  "size": {
    "width": 0.35,
    "height": 0.6
  },
  "movement": 3,
  "attackDamage": 4,
  "followRange": 70,
  "gravity": false,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "ALLAY",
    "texture": "dec:textures/entity/soul.png"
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
      "kind": "retaliate",
      "priority": 1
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
      "kind": "meleeAttack",
      "priority": 4
    },
    {
      "kind": "lookAtPlayer",
      "priority": 9,
      "distance": 6,
      "probability": 0.02
    }
  ]
});

// entities/soul_blaze.json
export const entity_soul_blaze = defineEntity({
  "id": "soul_blaze",
  "health": 18,
  "size": {
    "width": 0.5,
    "height": 1.8
  },
  "movement": 0.25,
  "attackDamage": 8,
  "followRange": 64,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "BLAZE",
    "texture": "dec:textures/entity/soul_blaze.png"
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_soul_blaze_0_soul_blaze",
        "weight": 2,
        "min": 1,
        "max": 2,
        "medium": "land",
        "density": {
          "surface": 3,
          "underground": 2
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
      "kind": "meleeAttack",
      "priority": 3,
      "trackTarget": true
    },
    {
      "kind": "rangedAttack",
      "priority": 4,
      "projectile": projectile_soul_fireball,
      "burstShots": 2,
      "burstInterval": 2,
      "maxInterval": 60,
      "interval": 40,
      "distance": 16
    },
    {
      "kind": "wander",
      "priority": 5,
      "speedMultiplier": 1
    },
    {
      "kind": "randomLook",
      "priority": 6
    }
  ]
});

// entities/soul_insect.json
export const entity_soul_insect = defineEntity({
  "id": "soul_insect",
  "health": 38,
  "size": {
    "width": 0.8,
    "height": 0.6
  },
  "movement": 0.4,
  "attackDamage": 9,
  "followRange": 8,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "SILVERFISH",
    "texture": "dec:textures/entity/soul_insect.png"
  },
  "experience": [
    7,
    7
  ],
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_soul_insect_0_soul_insect",
        "weight": 10,
        "min": 1,
        "max": 1,
        "medium": "land",
        "density": {
          "surface": 3,
          "underground": 2
        },
        "exposure": "underground"
      }
    ]
  },
  "spawnRanges": {
    "health": [
      38,
      45
    ]
  },
  "damageResistance": {
    "fire": 1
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
    }
  ],
  loot: loot.l_entities_soul_insect
});

// entities/soul_skeleton.json
export const entity_soul_skeleton = defineEntity({
  "id": "soul_skeleton",
  "health": 22,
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
    "texture": "dec:textures/entity/skeleton/soul_skeleton.png"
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
    table: loot.l_entities_soul_skeleton_gear,
    "drops": {
      "mainhand": 0.03
    }
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_soul_skeleton_0_soul_skeleton",
        "weight": 5,
        "min": 1,
        "max": 2,
        "medium": "land",
        "density": {
          "surface": 7,
          "underground": 0
        },
        "exposure": "underground"
      }
    ]
  },
  "spawnRanges": {
    "health": [
      22,
      30
    ]
  },
  "behaviors": [
    {
      "kind": "rangedAttack",
      "priority": 0,
      "projectile": projectile_concentrated_soul_bullet,
      "maxInterval": 60,
      "interval": 40,
      "distance": 32
    },
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "fleeSun",
      "priority": 2,
      "speedMultiplier": 1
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

// entities/soul_soldier.json
export const entity_soul_soldier = defineEntity({
  "id": "soul_soldier",
  "health": 40,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.25,
  "attackDamage": 3,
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
        "weight": 1,
        "movement": 0.2,
        "damage": 7
      },
      {
        "weight": 4,
        "movement": 0.25,
        "damage": 3
      },
      {
        "weight": 1,
        "movement": 0.3
      },
      {
        "weight": 1,
        "movement": 0.27
      }
    ]
  ],
  "equipment": {
    table: loot.l_entities_soul_soldier_sickle_or_sword_equipment,
    "drops": {
      "mainhand": 0
    }
  },
  "spawnRanges": {
    "health": [
      40,
      50
    ]
  },
  "client": {
    "geometry": "geometry.soul_soldier",
    "texture": "textures/entity/soul_soldier/soul_soldier_entity"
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
      "priority": 3
    },
    {
      "kind": "wander",
      "priority": 7,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 8,
      "distance": 6,
      "probability": 0.02
    },
    {
      "kind": "randomLook",
      "priority": 9
    }
  ],
  loot: loot.l_entities_soul_soldier
});

// entities/soul_zombie.json
export const entity_soul_zombie = defineEntity({
  "id": "soul_zombie",
  "health": 18,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.25,
  "attackDamage": 5,
  "followRange": 64,
  "canClimb": true,
  "knockbackResistance": 0,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "HUSK",
    "texture": "dec:textures/entity/zombie/soul_zombie.png"
  },
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_soul_zombie_0_soul_zombie",
        "weight": 40,
        "min": 1,
        "max": 3,
        "medium": "land",
        "density": {
          "surface": 7,
          "underground": 0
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
  "behaviors": [
    {
      "kind": "float",
      "priority": 0
    },
    {
      "kind": "meleeAttack",
      "priority": 1,
      "speedMultiplier": 1.1,
      "trackTarget": true
    },
    {
      "kind": "retaliate",
      "priority": 2
    },
    {
      "kind": "nearestTarget",
      "priority": 3,
      "targets": [
        "villager",
        "player"
      ],
      "mustSee": true
    },
    {
      "kind": "wander",
      "priority": 4,
      "speedMultiplier": 0.6
    },
    {
      "kind": "randomLook",
      "priority": 5
    }
  ]
});

// entities/stone_golem.json
export const entity_stone_golem = defineEntity({
  "id": "stone_golem",
  "health": 60,
  "size": {
    "width": 1.4,
    "height": 2.9
  },
  "movement": 0.28,
  "attackDamage": 3,
  "followRange": 64,
  "canClimb": true,
  "knockbackResistance": 1,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "experience": [
    20,
    20
  ],
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_stone_golem_0_stone_golem",
        "weight": 15,
        "min": 1,
        "max": 1,
        "light": [
          0,
          7
        ],
        "height": [
          -64,
          62
        ],
        "medium": "land",
        "density": {
          "surface": 2,
          "underground": 0
        },
        "exposure": "underground"
      }
    ]
  },
  "spawnRanges": {
    "health": [
      60,
      70
    ],
    "attackDamage": [
      3,
      6
    ]
  },
  "client": {
    "geometry": "geometry.irongolem",
    "texture": "textures/entity/stone_golem"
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
  loot: loot.l_entities_stone_golem
});

// entities/swamp_drowned.json
export const entity_swamp_drowned = defineEntity({
  "id": "swamp_drowned",
  "health": 18,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.2,
  "followRange": 12,
  "canClimb": true,
  "spawnable": true,
  "navigation": "amphibious",
  "appearance": {
    "model": "layer",
    "layer": "DROWNED",
    "texture": "dec:textures/entity/zombie/swamp_drowned.png"
  },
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
        "tag": "dec:spawn_swamp_drowned_0_swamp_drowned",
        "weight": 10,
        "min": 1,
        "max": 1,
        "light": [
          0,
          7
        ],
        "medium": "water",
        "density": {
          "surface": 7,
          "underground": 0
        },
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      18,
      30
    ]
  },
  "behaviors": [
    {
      "kind": "retaliate",
      "priority": 1
    },
    {
      "kind": "fleeSun",
      "priority": 2,
      "speedMultiplier": 1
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
      "priority": 7,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 8,
      "distance": 6,
      "probability": 0.02
    },
    {
      "kind": "randomLook",
      "priority": 9
    }
  ]
});

// entities/tnt_creeper.json
export const entity_tnt_creeper = defineEntity({
  "id": "tnt_creeper",
  "health": 28,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "movement": 0.5,
  "followRange": 64,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "CREEPER",
    "texture": "dec:textures/entity/creeper/tnt_creeper.png"
  },
  "experience": [
    10,
    10
  ],
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_nether_creeper_0_tnt_creeper",
        "weight": 4,
        "min": 1,
        "max": 3,
        "chance": 0.8333333333333334,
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
      28,
      35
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
      "projectile": "minecraft:tnt",
      "maxInterval": 60,
      "interval": 40,
      "distance": 15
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
  loot: loot.l_entities_tnt_creeper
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

// entities/vampire_bat.json
export const entity_vampire_bat = defineEntity({
  "id": "vampire_bat",
  on: { load(self, scope) { lifecycle.dive(self, scope, 1, 60, 60); } },
  "health": 1,
  "size": {
    "width": 0.4,
    "height": 0.72
  },
  "movement": 2.7,
  "attackDamage": 1,
  "followRange": 32,
  "gravity": false,
  "canClimb": false,
  "spawnable": true,
  "navigation": "fly",
  "appearance": {
    "model": "layer",
    "layer": "BAT",
    "texture": "dec:textures/entity/vampire_bat.png"
  },
  "experience": [
    10,
    10
  ],
  "spawn": {
    "category": "ambient",
    "groups": [
      {
        "tag": "dec:spawn_vampire_bat_0_vampire_bat",
        "weight": 1,
        "min": 1,
        "max": 1,
        "light": [
          0,
          7
        ],
        "height": [
          -64,
          32
        ],
        "medium": "land",
        "density": {
          "surface": 1,
          "underground": 5
        },
        "exposure": "underground"
      }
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
  loot: loot.l_entities_vampire_bat
});

// entities/vampire_bat_by_boss.json
export const entity_vampire_bat_by_boss = defineEntity({
  "id": "vampire_bat_by_boss",
  on: { load(self, scope) { lifecycle.dive(self, scope, 2, 60, 60); } },
  "health": 3,
  "size": {
    "width": 0.4,
    "height": 0.72
  },
  "movement": 1.2,
  "attackDamage": 2,
  "followRange": 64,
  "gravity": false,
  "canClimb": false,
  "spawnable": false,
  "navigation": "fly",
  "appearance": {
    "model": "layer",
    "layer": "BAT",
    "texture": "dec:textures/entity/vampire_bat.png"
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

// entities/vindicator_by_boss.json
export const entity_vindicator_by_boss = defineEntity({
  "id": "vindicator_by_boss",
  "health": 24,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.35,
  "attackDamage": 4,
  "followRange": 64,
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "VINDICATOR",
    "texture": "dec:textures/entity/vindicator.png"
  },
  "equipment": {
    table: loot.l_entities_vindicator_gear,
    "drops": {}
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
  ]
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

// entities/watcher.json
export const entity_watcher = defineEntity({
  "id": "watcher",
  "health": 40,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.23,
  "attackDamage": 3,
  "followRange": 25,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "ZOMBIE",
    "texture": "dec:textures/entity/zombie/watcher.png"
  },
  "variants": [
    [
      {
        "weight": 70,
        "movement": 0.23,
        "health": [
          40,
          50
        ]
      },
      {
        "weight": 25,
        "movement": 0.35,
        "scale": 0.5,
        "health": [
          40,
          50
        ]
      },
      {
        "weight": 60,
        "movement": 0.23,
        "health": [
          60,
          70
        ]
      },
      {
        "weight": 10,
        "movement": 0.35,
        "scale": 0.5,
        "health": [
          60,
          70
        ]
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
    table: loot.l_entities_watcher_attack_equipment,
    "drops": {
      "mainhand": 0.0005,
      "head": 0.0005,
      "chest": 0.0005,
      "legs": 0.0005,
      "feet": 0.0005
    }
  },
  "spawnRanges": {
    "health": [
      40,
      50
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
      "priority": 3
    },
    {
      "kind": "wander",
      "priority": 7,
      "speedMultiplier": 1
    },
    {
      "kind": "lookAtPlayer",
      "priority": 8,
      "distance": 6,
      "probability": 0.02
    },
    {
      "kind": "randomLook",
      "priority": 9
    }
  ],
  loot: loot.l_entities_zombie
});

// entities/werewolf.json
export const entity_werewolf = defineEntity({
  "id": "werewolf",
  "health": 50,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.23,
  "attackDamage": 5,
  "followRange": 25,
  "canClimb": true,
  "knockbackResistance": 0.75,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "variants": [
    [
      {
        "weight": 380,
        "movement": 0.23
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
  "spawn": {
    "category": "monster",
    "groups": [
      {
        "tag": "dec:spawn_werewolf_0_werewolf",
        "weight": 10,
        "min": 1,
        "max": 2,
        "chance": 0.9800000000000001,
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
  "spawnRanges": {
    "health": [
      50,
      60
    ]
  },
  "client": {
    "geometry": "geometry.werewolf",
    "texture": "textures/entity/werewolf"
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

// entities/zombie_fish.json
export const entity_zombie_fish = defineEntity({
  "id": "zombie_fish",
  "health": 6,
  "size": {
    "width": 0.5,
    "height": 0.5
  },
  "movement": 0.12,
  "gravity": true,
  "canClimb": false,
  "spawnable": true,
  "navigation": "swim",
  "appearance": {
    "model": "layer",
    "layer": "SALMON",
    "texture": "dec:textures/entity/fish/zombie_fish.png"
  },
  "variants": [
    [
      {
        "weight": 30,
        "scale": 0.5,
        "health": [
          6,
          6
        ]
      },
      {
        "weight": 50,
        "scale": 1,
        "health": [
          6,
          6
        ]
      },
      {
        "weight": 15,
        "scale": 1.5,
        "health": [
          6,
          6
        ]
      }
    ]
  ],
  "experience": [
    1,
    3
  ],
  "spawn": {
    "category": "water_creature",
    "groups": [
      {
        "tag": "dec:spawn_zombie_fish_0_zombie_fish",
        "weight": 3,
        "min": 1,
        "max": 2,
        "medium": "water",
        "distance": [
          12,
          32
        ],
        "density": {
          "surface": 3,
          "underground": 4
        }
      }
    ]
  },
  "behaviors": [
    {
      "kind": "avoid",
      "priority": 1,
      "targets": [
        "player"
      ],
      "distance": 3
    },
    {
      "kind": "wander",
      "priority": 3,
      "speedMultiplier": 1
    }
  ],
  loot: loot.l_entities_zombie_fish_normal
});

// entities/zombie_summoner.json
export const entity_zombie_summoner = defineEntity({
  "id": "zombie_summoner",
  "health": 18,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "movement": 0.2,
  "followRange": 32,
  "canClimb": true,
  "spawnable": true,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "HUSK",
    "texture": "dec:textures/entity/zombie/zombie_summoner.png"
  },
  "experience": [
    10,
    10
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
        "tag": "dec:spawn_zombie_0_zombie_summoner",
        "weight": 1,
        "min": 2,
        "max": 4,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 7,
          "underground": 5
        },
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      18,
      30
    ]
  },
  on: { load: skills.attach, tick: skills.tick, unload: skills.detach },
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
  ],
  loot: loot.l_entities_zombie
});

// entities/zombie_warrior.json
export const entity_zombie_warrior = defineEntity({
  "id": "zombie_warrior",
  "health": 18,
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
    "texture": "dec:textures/entity/zombie/zombie_warrior.png"
  },
  "equipment": {
    table: loot.l_entities_zombie_warrior_gear,
    "drops": {
      "mainhand": 0.02,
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
        "tag": "dec:spawn_zombie_0_zombie_warrior",
        "weight": 20,
        "min": 2,
        "max": 4,
        "light": [
          0,
          7
        ],
        "medium": "land",
        "density": {
          "surface": 7,
          "underground": 5
        },
        "peaceful": false
      }
    ]
  },
  "spawnRanges": {
    "health": [
      18,
      30
    ]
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
      "priority": 5,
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
  loot: loot.l_entities_zombie
});
