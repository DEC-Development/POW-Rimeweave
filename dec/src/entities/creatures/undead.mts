import {
  projectile_concentrated_soul_bullet,
  projectile_energy_ball,
  projectile_iron_dart,
} from "../../content.mts";
import * as skills from "../skills.mts";
import { defineEntity } from "@dec-development/rimeweave/entity";
import * as loot from "../../loot/index.mts";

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
