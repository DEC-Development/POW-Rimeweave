import {
  projectile_ender_breath,
  projectile_energy_ball,
  projectile_stream_energy_ball,
} from "../../content.mts";
import { defineEntity } from "@dec-development/rimeweave/entity";
import * as loot from "../../loot/index.mts";
import * as lifecycle from "../lifecycle.mts";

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
