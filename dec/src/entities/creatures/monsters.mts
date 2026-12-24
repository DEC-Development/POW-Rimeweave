import { defineEntity } from "@dec-development/rimeweave/entity";
import * as loot from "../../loot/index.mts";
import * as lifecycle from "../lifecycle.mts";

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
