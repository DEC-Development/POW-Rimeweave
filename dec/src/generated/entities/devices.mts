// 从 DecIsland 导入，现直接维护声明。
import { defineEntity } from "@dec-development/rimeweave/entity";
import * as nuke from "../../nuke.mts";

// entities/blackstone_thorn.json
export const entity_blackstone_thorn = defineEntity({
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
  "appearance": {
    "model": "geometry",
    "texture": "minecraft:textures/block/blackstone.png"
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
  "client": {
    "geometry": "geometry.ice_thorn",
    "texture": "textures/blocks/blackstone"
  },
  "behaviors": []
});

// entities/empty.json
export const entity_empty = defineEntity({
  "id": "empty",
  "health": 20,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "invisible"
  },
  "fuse": {
    "ticks": 1,
    "explosion": {
      "power": 0,
      "fire": false,
      "breaksBlocks": true,
      "mobGriefing": false
    }
  },
  "behaviors": []
});

// entities/everlasting_winter_crystal.json
export const entity_everlasting_winter_crystal = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "fuse": {
    "ticks": 3600,
    "explosion": {
      "power": 0,
      "fire": false,
      "breaksBlocks": true,
      "mobGriefing": false
    }
  },
  "client": {
    "geometry": "geometry.radiate_crystal",
    "texture": "textures/entity/everlasting_winter_crystal"
  },
  "behaviors": []
});

// entities/frozen_laser_small.json
export const entity_frozen_laser_small = defineEntity({
  "id": "frozen_laser_small",
  "health": 100000,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/gravestone.json
export const entity_gravestone = defineEntity({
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
  "appearance": {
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
export const entity_group = defineEntity({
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
  "appearance": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/height_judge.json
export const entity_height_judge = defineEntity({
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
  "appearance": {
    "model": "layer",
    "layer": "invisible"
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
  "behaviors": []
});

// entities/ice_thorn.json
export const entity_ice_thorn = defineEntity({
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
  "appearance": {
    "model": "geometry",
    "texture": "minecraft:textures/block/ice.png"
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
  "client": {
    "geometry": "geometry.ice_thorn",
    "texture": "textures/blocks/ice"
  },
  "behaviors": []
});

// entities/illusioner_blindness.json
export const entity_illusioner_blindness = defineEntity({
  "id": "illusioner_blindness",
  "health": 1,
  "size": {
    "width": 0.6,
    "height": 1.9
  },
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/mine.json
export const entity_mine = defineEntity({
  "id": "mine",
  // 踩中地雷时立即引爆。
  "health": 20,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "invisible"
  },
  "fuse": {
    "ticks": 0,
    "explosion": {
      "power": 3,
      "fire": true,
      "breaksBlocks": true,
      "mobGriefing": false
    }
  },
  "behaviors": []
});

// entities/nuke.json
export const entity_nuke = defineEntity({
  "id": "nuke",
  "health": 20,
  "size": {
    "width": 0.98,
    "height": 0.98
  },
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "geometry"
  },
  "fuse": {
    "ticks": 300,
    "explosion": {
      "power": 1,
      "fire": true,
      "breaksBlocks": true,
      "mobGriefing": true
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
export const entity_scarecrow = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.scarecrow",
    "texture": "textures/entity/scarecrow"
  },
  "behaviors": []
});

// entities/shadow_fuse.json
export const entity_shadow_fuse = defineEntity({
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
  "appearance": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/shadow_portal.json
export const entity_shadow_portal = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.portal",
    "texture": "textures/entity/shadow_portal"
  },
  "behaviors": []
});

// entities/snow_energy_fuse.json
export const entity_snow_energy_fuse = defineEntity({
  "id": "snow_energy_fuse",
  "health": 20,
  "size": {
    "width": 0.01,
    "height": 0.01
  },
  "canClimb": false,
  "spawnable": false,
  "navigation": "walk",
  "appearance": {
    "model": "layer",
    "layer": "invisible"
  },
  "behaviors": []
});

// entities/village_portal.json
export const entity_village_portal = defineEntity({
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
  "appearance": {
    "model": "geometry"
  },
  "client": {
    "geometry": "geometry.portal",
    "texture": "textures/entity/village_portal"
  },
  "behaviors": []
});
