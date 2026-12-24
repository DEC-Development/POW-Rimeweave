import { defineEntity } from "@dec-development/rimeweave/entity";
import * as loot from "../../loot/index.mts";
import * as lifecycle from "../lifecycle.mts";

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
