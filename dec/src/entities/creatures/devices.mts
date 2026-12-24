import { projectile_ender_breath, projectile_saucer_ray } from "../../content.mts";
import { defineEntity } from "@dec-development/rimeweave/entity";
import * as loot from "../../loot/index.mts";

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
