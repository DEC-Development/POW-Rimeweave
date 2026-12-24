// 此文件由 tools/import.mjs 从 Dec 生成。修改转换规则后重新生成。
import { defineEntity } from "@dec-development/rimeweave/entity";
import * as loot from "../loot.mts";

// entities/event_cold_wave.json
defineEntity({
  "id": "event_cold_wave",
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
  "java": {
    "model": "layer",
    "layer": "invisible",
    "wave": {
      "delay": 40,
      "choices": [
        {
          "weight": 4,
          "ids": [
            "minecraft:stray"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 4,
          "ids": [
            "dec:ice_zombie"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:ice_blaze"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 10,
          "ids": [
            "dec:frozen_spider"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:frozen_heart_sleeping"
          ],
          "blockedBy": [
            "dec:frozen_heart",
            "dec:frozen_heart_sleeping"
          ],
          "range": 64,
          "fallback": "dec:frozen_ghast",
          "untilDay": true
        },
        {
          "weight": 60,
          "ids": [
            "dec:tnt_snow_man"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 60,
          "ids": [
            "dec:evil_snow_man"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 60,
          "ids": [
            "dec:dark_snow_man"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        }
      ]
    }
  },
  "behaviors": []
});

// entities/event_halloween.json
defineEntity({
  "id": "event_halloween",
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
  "java": {
    "model": "layer",
    "layer": "invisible",
    "wave": {
      "delay": 40,
      "choices": [
        {
          "weight": 3,
          "ids": [
            "dec:zombie_summoner"
          ],
          "blockedBy": [],
          "range": 0,
          "helmet": "minecraft:carved_pumpkin",
          "hands": [
            {
              "weight": 1,
              "item": "dec:sword_of_halloween",
              "count": 1
            },
            {
              "weight": 1,
              "item": "dec:pumpkin_candy",
              "count": 3
            },
            {
              "weight": 3,
              "count": 1
            }
          ],
          "untilDay": false
        },
        {
          "weight": 10,
          "ids": [
            "dec:zombie_warrior"
          ],
          "blockedBy": [],
          "range": 0,
          "helmet": "minecraft:carved_pumpkin",
          "hands": [
            {
              "weight": 1,
              "item": "dec:sword_of_halloween",
              "count": 1
            },
            {
              "weight": 1,
              "item": "dec:pumpkin_candy",
              "count": 3
            },
            {
              "weight": 3,
              "count": 1
            }
          ],
          "untilDay": false
        },
        {
          "weight": 10,
          "ids": [
            "minecraft:zombie"
          ],
          "blockedBy": [],
          "range": 0,
          "helmet": "minecraft:carved_pumpkin",
          "hands": [
            {
              "weight": 1,
              "item": "dec:sword_of_halloween",
              "count": 1
            },
            {
              "weight": 1,
              "item": "dec:pumpkin_candy",
              "count": 3
            },
            {
              "weight": 3,
              "count": 1
            }
          ],
          "untilDay": false
        },
        {
          "weight": 10,
          "ids": [
            "dec:skeleton_knight"
          ],
          "blockedBy": [],
          "range": 0,
          "helmet": "minecraft:carved_pumpkin",
          "untilDay": false
        },
        {
          "weight": 5,
          "ids": [
            "dec:skeleton_warrior"
          ],
          "blockedBy": [],
          "range": 0,
          "helmet": "minecraft:carved_pumpkin",
          "hands": [
            {
              "weight": 1,
              "item": "dec:sword_of_halloween",
              "count": 1
            },
            {
              "weight": 1,
              "item": "dec:pumpkin_candy",
              "count": 3
            },
            {
              "weight": 3,
              "count": 1
            }
          ],
          "untilDay": false
        },
        {
          "weight": 5,
          "ids": [
            "dec:skeleton_wizard"
          ],
          "blockedBy": [],
          "range": 0,
          "helmet": "minecraft:carved_pumpkin",
          "untilDay": false
        },
        {
          "weight": 10,
          "ids": [
            "minecraft:skeleton"
          ],
          "blockedBy": [],
          "range": 0,
          "helmet": "minecraft:carved_pumpkin",
          "untilDay": false
        },
        {
          "weight": 10,
          "ids": [
            "dec:pumpkin_slime"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 20,
          "ids": [
            "dec:player_ghost"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 2,
          "ids": [
            "dec:vengeful_ghost"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 20,
          "ids": [
            "dec:rumorer"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 3,
          "ids": [
            "dec:werewolf"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:dark_werewolf"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        }
      ]
    }
  },
  "behaviors": []
});

// entities/event_shadow_night.json
defineEntity({
  "id": "event_shadow_night",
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
  "java": {
    "model": "layer",
    "layer": "invisible",
    "wave": {
      "delay": 40,
      "choices": [
        {
          "weight": 1,
          "ids": [
            "dec:shadow_archer"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:shadow_creeper"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:shadow_skeleton"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:shadow_zombie"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        }
      ]
    }
  },
  "behaviors": []
});

// entities/event_silent_night.json
defineEntity({
  "id": "event_silent_night",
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
  "java": {
    "model": "layer",
    "layer": "invisible",
    "wave": {
      "delay": 40,
      "choices": [
        {
          "weight": 1,
          "ids": [
            "dec:lurk_skeleton"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:lurk_zombie"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        }
      ]
    }
  },
  "behaviors": []
});

// entities/event_skeleton_wave.json
defineEntity({
  "id": "event_skeleton_wave",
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
  "java": {
    "model": "layer",
    "layer": "invisible",
    "wave": {
      "delay": 40,
      "choices": [
        {
          "weight": 40,
          "ids": [
            "minecraft:skeleton"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 40,
          "ids": [
            "dec:skeleton_warrior"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 10,
          "ids": [
            "dec:mystical_skeleton"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 20,
          "ids": [
            "dec:skeleton_wizard"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 30,
          "ids": [
            "dec:skeleton_knight"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 2,
          "ids": [
            "dec:skeleton_knight",
            "minecraft:skeleton_horse"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 1,
          "ids": [
            "dec:soul_skeleton"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:mummy_skeleton"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "minecraft:wither_skeleton"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:skeleton_assassin"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:nether_skeleton_wizard"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:nether_skeleton"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:warped_skeleton"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:radiate_skeleton"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "dec:skeleton_knight_commander",
            "minecraft:skeleton_horse"
          ],
          "blockedBy": [
            "dec:skeleton_knight_commander"
          ],
          "range": 32,
          "fallback": "dec:skeleton_knight",
          "untilDay": true
        }
      ]
    }
  },
  "behaviors": []
});

// entities/event_zombie_wave.json
defineEntity({
  "id": "event_zombie_wave",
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
  "java": {
    "model": "layer",
    "layer": "invisible",
    "wave": {
      "delay": 40,
      "choices": [
        {
          "weight": 60,
          "ids": [
            "dec:blood_zombie"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 30,
          "ids": [
            "minecraft:zombie"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 1,
          "ids": [
            "dec:zombie_summoner"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 3,
          "ids": [
            "dec:zombie_warrior"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 1,
          "ids": [
            "dec:shadow_zombie"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 2,
          "ids": [
            "dec:soul_zombie"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 3,
          "ids": [
            "dec:mushroom_zombie"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 2,
          "ids": [
            "dec:ice_zombie"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 2,
          "ids": [
            "dec:watcher"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 3,
          "ids": [
            "dec:swamp_drowned"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 1,
          "ids": [
            "minecraft:drowned"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        },
        {
          "weight": 3,
          "ids": [
            "dec:mummy"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": true
        },
        {
          "weight": 1,
          "ids": [
            "minecraft:husk"
          ],
          "blockedBy": [],
          "range": 0,
          "untilDay": false
        }
      ]
    }
  },
  "behaviors": []
});
