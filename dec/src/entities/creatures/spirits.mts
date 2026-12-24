import {
  projectile_ash_energy,
  projectile_soul_fireball,
  projectile_wave_energy,
} from "../../content.mts";
import { defineEntity } from "@dec-development/rimeweave/entity";
import * as loot from "../../loot/index.mts";
import * as lifecycle from "../lifecycle.mts";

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
