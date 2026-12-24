// 此文件由 tools/import.mjs 从 Dec 生成。修改转换规则后重新生成。
import { defineEntity } from "@dec-development/rimeweave/entity";
import * as loot from "../loot.mts";
import * as nuke from "../../nuke.mts";

// entities/blackstone_thorn.json
defineEntity({
  "id": "blackstone_thorn",
  "health": 27,
  "size": {
    "width": 1,
    "height": 2
  },
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "texture": "minecraft:textures/block/blackstone.png",
    "fuse": {
      "ticks": 100,
      "explosion": {
        "power": 0,
        "fire": false,
        "breaksBlocks": true,
        "mobGriefing": false
      }
    }
  },
  "client": {
    "geometry": "geometry.ice_thorn",
    "texture": "textures/blocks/blackstone"
  },
  "behaviors": []
});

// entities/empty.json
defineEntity({
  "id": "empty",
  "health": 20,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "invisible",
    "fuse": {
      "ticks": 1,
      "explosion": {
        "power": 0,
        "fire": false,
        "breaksBlocks": true,
        "mobGriefing": false
      }
    }
  },
  "behaviors": []
});

// entities/everlasting_winter_crystal.json
defineEntity({
  "id": "everlasting_winter_crystal",
  "health": 100,
  "size": {
    "width": 1,
    "height": 2
  },
  "gravity": true,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "fuse": {
      "ticks": 3600,
      "explosion": {
        "power": 0,
        "fire": false,
        "breaksBlocks": true,
        "mobGriefing": false
      }
    }
  },
  "client": {
    "geometry": "geometry.radiate_crystal",
    "texture": "textures/entity/everlasting_winter_crystal"
  },
  "behaviors": []
});

// entities/frozen_laser_small.json
defineEntity({
  "id": "frozen_laser_small",
  "health": 100000,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/gravestone.json
defineEntity({
  "id": "gravestone",
  "health": 2,
  "size": {
    "width": 0.6875,
    "height": 1
  },
  "gravity": false,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.gravestone",
    "texture": "textures/entity/gravestone"
  },
  "damageResistance": {
    "fire": 1
  },
  "behaviors": []
});

// entities/group.json
defineEntity({
  "id": "group",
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
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/height_judge.json
defineEntity({
  "id": "height_judge",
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
    "fuse": {
      "ticks": 600,
      "explosion": {
        "power": 0,
        "fire": false,
        "breaksBlocks": true,
        "mobGriefing": false
      }
    }
  },
  "behaviors": []
});

// entities/ice_thorn.json
defineEntity({
  "id": "ice_thorn",
  "health": 6,
  "size": {
    "width": 1,
    "height": 2
  },
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "texture": "minecraft:textures/block/ice.png",
    "fuse": {
      "ticks": 100,
      "explosion": {
        "power": 0,
        "fire": false,
        "breaksBlocks": true,
        "mobGriefing": false
      }
    }
  },
  "client": {
    "geometry": "geometry.ice_thorn",
    "texture": "textures/blocks/ice"
  },
  "behaviors": []
});

// entities/illusioner_blindness.json
defineEntity({
  "id": "illusioner_blindness",
  "health": 1,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/mine.json
defineEntity({
  "id": "mine",
  // 踩中地雷后生成的瞬发爆炸体；尺寸为零，不参与生物 AI。
  bedrockExplosiveDevice: {
    family: ["tnt", "inanimate"], collision: { width: 0, height: 0 },
    fuseSeconds: 0, power: 3, causesFire: true, pushable: false, pushableByPiston: true,
  },
  "health": 20,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "invisible",
    "fuse": {
      "ticks": 1,
      "explosion": {
        "power": 3,
        "fire": true,
        "breaksBlocks": true,
        "mobGriefing": false
      }
    }
  },
  "behaviors": []
});

// entities/nuke.json
defineEntity({
  "id": "nuke",
  "health": 20,
  "size": {
    "width": 0.98,
    "height": 0.98
  },
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry",
    "fuse": {
      "ticks": 300,
      "explosion": {
        "power": 1,
        "fire": true,
        "breaksBlocks": true,
        "mobGriefing": true
      }
    }
  },
  "client": {
    "geometry": "geometry.block",
    "texture": "textures/entity/nuke"
  },
  "behaviors": [],
  on: { load(self, resources) { nuke.schedule(self, resources); } }
});

// entities/scarecrow.json
defineEntity({
  "id": "scarecrow",
  "health": 100000,
  "size": {
    "width": 0.6,
    "height": 1.8
  },
  "gravity": true,
  "canClimb": false,
  "knockbackResistance": 1,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.scarecrow",
    "texture": "textures/entity/scarecrow"
  },
  "behaviors": []
});

// entities/shadow_fuse.json
defineEntity({
  "id": "shadow_fuse",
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
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/shadow_portal.json
defineEntity({
  "id": "shadow_portal",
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
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.portal",
    "texture": "textures/entity/shadow_portal"
  },
  "behaviors": []
});

// entities/snow_energy_fuse.json
defineEntity({
  "id": "snow_energy_fuse",
  "health": 20,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "java": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/village_portal.json
defineEntity({
  "id": "village_portal",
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
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.portal",
    "texture": "textures/entity/village_portal"
  },
  "behaviors": []
});
