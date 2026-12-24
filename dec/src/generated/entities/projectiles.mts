// 此文件由 tools/import.mjs 从 Dec 生成。修改转换规则后重新生成。
import { defineProjectile } from "@dec-development/rimeweave/item";
import * as impacts from "../../impacts.mts";

// entities/amethyst_dart.json
defineProjectile({
  "id": "amethyst_dart",
  "texture": "textures/items/amethyst_dart",
  "damage": 5.5,
  "speed": 2.5,
  "gravity": 0.022,
  "inertia": 1.23,
  "java": {}
});

// entities/amethyst_energy_ball.json
defineProjectile({
  "id": "amethyst_energy_ball",
  "texture": "textures/entity/amethyst_energy_ball",
  "damage": 7,
  "speed": 1.2,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "java": {}
});

// entities/amethyst_energy_ray.json
defineProjectile({
  "id": "amethyst_energy_ray",
  "texture": "textures/entity/empty",
  "damage": 9,
  "speed": 1.4,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "java": {}
});

// entities/angel_purification_ray.json
defineProjectile({
  "id": "angel_purification_blade",
  "texture": "textures/items/ice_ingot",
  "damage": 7,
  "speed": 10,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 1,
  "java": {}
});

// entities/ash_energy.json
defineProjectile({
  "id": "ash_energy",
  "texture": "textures/entity/ash_energy",
  "damage": 5,
  "speed": 0.02,
  "gravity": 0,
  "inertia": 1.2,
  "liquidInertia": 1.2,
  "lifetimeTicks": 200,
  "java": {
    "hitEffect": {
      "id": "minecraft:wither",
      "duration": [
        0,
        100,
        100
      ],
      "amplifier": 1
    },
    "damageMax": 8
  }
});

// entities/bamboo_yataghan.json
defineProjectile({
  "id": "bamboo_yataghan",
  "texture": "textures/items/bamboo_yataghan",
  "damage": 7,
  "speed": 3,
  "gravity": 0.1,
  "java": {}
});

// entities/blizzard_by_laser.json
defineProjectile({
  "id": "blizzard_by_laser",
  "texture": "textures/entity/empty",
  "damage": 9,
  "speed": 0.1,
  "gravity": 0.002,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 200,
  "java": {
    "hitEffect": {
      "id": "minecraft:slowness",
      "duration": [
        200,
        200,
        200
      ],
      "amplifier": 0
    }
  }
});

// entities/blizzard_energy.json
defineProjectile({
  "id": "blizzard_energy",
  "texture": "textures/entity/empty",
  "damage": 9,
  "speed": 0.05,
  "gravity": 0,
  "inertia": 1.3,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "java": {
    "hitEffect": {
      "id": "minecraft:slowness",
      "duration": [
        200,
        200,
        200
      ],
      "amplifier": 0
    }
  }
});

// entities/bullet_by_catapult_explode.json
defineProjectile({
  "id": "bullet_by_catapult_explode",
  "texture": "textures/entity/bullet_by_flintlock",
  "damage": 7,
  "speed": 2.1,
  "gravity": 0.02,
  "inertia": 1.1,
  "liquidInertia": 0.95,
  "java": {
    "onImpact": {
      "power": 1,
      "fire": false,
      "breaksBlocks": true,
      "mobGriefing": true
    }
  }
});

// entities/bullet_by_catapult_normal.json
defineProjectile({
  "id": "bullet_by_catapult_normal",
  "texture": "textures/entity/bullet_by_flintlock",
  "damage": 7,
  "speed": 2.1,
  "gravity": 0.02,
  "inertia": 1.1,
  "liquidInertia": 0.95,
  "java": {}
});

// entities/bullet_by_echo_of_deep.json
defineProjectile({
  "id": "bullet_by_echo_of_deep",
  "texture": "textures/entity/bullet_by_echo_of_deep",
  "damage": 18,
  "speed": 0.8,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 100,
  "java": {}
});

// entities/bullet_by_everlasting_winter_flintlock.json
defineProjectile({
  "id": "bullet_by_everlasting_winter_flintlock",
  "texture": "textures/entity/bullet_by_everlasting_winter_flintlock",
  "damage": 16,
  "speed": 2.78,
  "gravity": 0.03,
  "inertia": 1,
  "liquidInertia": 1,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.snowBullet(event); },
  onHitBlock(event) { impacts.snowBullet(event); }
});

// entities/bullet_by_flintlock.json
defineProjectile({
  "id": "bullet_by_flintlock",
  "texture": "textures/entity/bullet_by_flintlock",
  "damage": 13,
  "speed": 2.5,
  "gravity": 0.02,
  "inertia": 1.1,
  "liquidInertia": 0.95,
  "java": {}
});

// entities/bullet_by_flintlock_pro.json
defineProjectile({
  "id": "bullet_by_flintlock_pro",
  "texture": "textures/entity/bullet_by_flintlock",
  "damage": 15,
  "speed": 2.7,
  "gravity": 0.02,
  "inertia": 1.15,
  "liquidInertia": 0.95,
  "java": {}
});

// entities/bullet_by_ghost_flintlock.json
defineProjectile({
  "id": "bullet_by_ghost_flintlock",
  "texture": "textures/entity/bullet_by_ghost_flintlock",
  "damage": 19,
  "speed": 3.6,
  "gravity": 0.01,
  "inertia": 1,
  "liquidInertia": 0.9,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.ghostBullet(event); },
  onHitBlock(event) { impacts.ghostBullet(event); }
});

// entities/bullet_by_lava_flintlock.json
defineProjectile({
  "id": "bullet_by_lava_flintlock",
  "texture": "textures/entity/bullet_by_lava_flintlock",
  "damage": 10,
  "speed": 2.4,
  "gravity": 0.07,
  "inertia": 1.05,
  "liquidInertia": 0.9,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.lavaBullet(event); },
  onHitBlock(event) { impacts.lavaBullet(event); }
});

// entities/bullet_by_short_flintlock.json
defineProjectile({
  "id": "bullet_by_short_flintlock",
  "texture": "textures/entity/bullet_by_flintlock",
  "damage": 9,
  "speed": 2.4,
  "gravity": 0.018,
  "inertia": 1.08,
  "liquidInertia": 0.95,
  "java": {}
});

// entities/bullet_by_star_flintlock.json
defineProjectile({
  "id": "bullet_by_star_flintlock",
  "texture": "textures/entity/bullet_by_star_flintlock",
  "damage": 12,
  "speed": 2.5,
  "gravity": 0.05,
  "inertia": 1.1,
  "liquidInertia": 0.8,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.starBullet(event); },
  onHitBlock(event) { impacts.starBullet(event); }
});

// entities/bullet_by_storm_flintlock.json
defineProjectile({
  "id": "bullet_by_storm_flintlock",
  "texture": "textures/entity/bullet_by_storm_flintlock",
  "damage": 15,
  "speed": 2.1,
  "gravity": 0.01,
  "inertia": 1,
  "liquidInertia": 1.1,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.stormBullet(event); },
  onHitBlock(event) { impacts.stormBullet(event); }
});

// entities/concentrated_ice.json
defineProjectile({
  "id": "concentrated_ice",
  "texture": "textures/entity/concentrated_ice",
  "damage": 6,
  "speed": 0.3,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 200,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.ice(event); },
  onHitBlock(event) { impacts.ice(event); }
});

// entities/concentrated_ice_big.json
defineProjectile({
  "id": "concentrated_ice_big",
  "texture": "textures/entity/concentrated_ice",
  "damage": 14,
  "speed": 0.25,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 200,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.largeIce(event); },
  onHitBlock(event) { impacts.largeIce(event); }
});

// entities/concentrated_soul_bullet.json
defineProjectile({
  "id": "concentrated_soul_bullet",
  "texture": "textures/entity/concentrated_soul_bullet",
  "damage": 8,
  "speed": 0.9,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 140,
  "java": {
    "hitEffect": {
      "id": "minecraft:blindness",
      "duration": [
        40,
        40,
        40
      ],
      "amplifier": 1
    }
  }
});

// entities/copper_dart.json
defineProjectile({
  "id": "copper_dart",
  "texture": "textures/items/copper_dart",
  "damage": 5.5,
  "speed": 2.05,
  "gravity": 0.032,
  "inertia": 1.05,
  "java": {}
});

// entities/coral_dart.json
defineProjectile({
  "id": "coral_dart",
  "texture": "textures/items/coral_dart",
  "damage": 5,
  "speed": 2.1,
  "gravity": 0.03,
  "inertia": 1.1,
  "liquidInertia": 1.1,
  "java": {}
});

// entities/deep_cloud.json
defineProjectile({
  "id": "deep_cloud",
  "texture": "textures/entity/empty",
  "damage": 46,
  "speed": 0.22,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 100,
  "java": {
    "hitEffect": {
      "id": "minecraft:blindness",
      "duration": [
        50,
        50,
        50
      ],
      "amplifier": 1
    }
  }
});

// entities/deep_energy.json
defineProjectile({
  "id": "deep_energy",
  "texture": "textures/entity/deep_energy",
  "damage": 10,
  "speed": 1.9,
  "gravity": 0,
  "inertia": 1.1,
  "lifetimeTicks": 60,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.deepCloud(event); },
  onHitBlock(event) { impacts.deepCloud(event); }
});

// entities/diamond_dart.json
defineProjectile({
  "id": "diamond_dart",
  "texture": "textures/items/diamond_dart",
  "damage": 7,
  "speed": 2.1,
  "gravity": 0.03,
  "inertia": 1.1,
  "java": {}
});

// entities/dragon_fireball_by_player.json
defineProjectile({
  "id": "dragon_fireball_by_player",
  "texture": "textures/items/dragon_fireball_by_player",
  "damage": 0,
  "speed": 1.3,
  "gravity": 0,
  "inertia": 1,
  "lifetimeTicks": 60,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.dragonBreath(event); },
  onHitBlock(event) { impacts.dragonBreath(event); }
});

// entities/emerald_dart.json
defineProjectile({
  "id": "emerald_dart",
  "texture": "textures/items/emerald_dart",
  "damage": 6.5,
  "speed": 2.51,
  "gravity": 0.021,
  "inertia": 1.24,
  "java": {}
});

// entities/ender_breath.json
defineProjectile({
  "id": "ender_breath",
  "texture": "textures/entity/empty",
  "damage": 28,
  "speed": 0.2,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 100,
  "java": {}
});

// entities/ender_snake_ball.json
defineProjectile({
  "id": "ender_snake_ball",
  "texture": "textures/entity/ender_snake_ball",
  "damage": 0,
  "speed": 0.5,
  "gravity": 0.05,
  "inertia": 1,
  "liquidInertia": 1,
  "java": {
    "onImpact": {
      "power": 1,
      "fire": false,
      "breaksBlocks": true,
      "mobGriefing": false
    }
  }
});

// entities/energy_ball.json
defineProjectile({
  "id": "energy_ball",
  "texture": "textures/entity/energy_ball",
  "damage": 5,
  "speed": 0.9,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "java": {}
});

// entities/energy_ray.json
defineProjectile({
  "id": "energy_ray",
  "texture": "textures/entity/empty",
  "damage": 7,
  "speed": 1.4,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "java": {}
});

// entities/everlasting_winter_dart.json
defineProjectile({
  "id": "everlasting_winter_dart",
  "texture": "textures/items/everlasting_winter_dart",
  "damage": 7,
  "speed": 2.1,
  "gravity": 0.03,
  "inertia": 1.1,
  "java": {
    "hitEffect": {
      "id": "minecraft:slowness",
      "duration": [
        200,
        200,
        200
      ],
      "amplifier": 1
    }
  },
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.winterDart(event); },
  onHitBlock(event) { impacts.winterDart(event); }
});

// entities/fake_fireball.json
defineProjectile({
  "id": "fake_fireball",
  "texture": "textures/items/ice_ingot",
  "damage": 0,
  "speed": 1.6,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "java": {
    "onImpact": {
      "power": 1,
      "fire": true,
      "breaksBlocks": true,
      "mobGriefing": true
    }
  }
});

// entities/firefly_bottle.json
defineProjectile({
  "id": "firefly_bottle",
  "texture": "textures/items/firefly_bottle",
  "damage": 1,
  "speed": 0.5,
  "gravity": 0.05,
  "java": {
    "impactExperience": [
      6,
      18
    ]
  }
});

// entities/flame_ball.json
defineProjectile({
  "id": "flame_ball",
  "texture": "textures/entity/empty",
  "damage": 3,
  "speed": 1.3,
  "gravity": 0.035,
  "inertia": 1.01,
  "liquidInertia": 1,
  "igniteTicks": 100,
  "java": {}
});

// entities/frozen_ball.json
defineProjectile({
  "id": "frozen_ball",
  "texture": "textures/items/frozen_ball",
  "damage": 5,
  "speed": 1.9,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "java": {}
});

// entities/frozen_ball_inaccurated.json
defineProjectile({
  "id": "frozen_ball_inaccurated",
  "texture": "textures/items/frozen_ball",
  "damage": 5,
  "speed": 1.8,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "java": {}
});

// entities/frozen_dart.json
defineProjectile({
  "id": "frozen_dart",
  "texture": "textures/items/frozen_dart",
  "damage": 6,
  "speed": 2.1,
  "gravity": 0.03,
  "inertia": 1.1,
  "java": {
    "hitEffect": {
      "id": "minecraft:slowness",
      "duration": [
        100,
        100,
        100
      ],
      "amplifier": 0
    }
  }
});

// entities/frozen_energy_ball.json
defineProjectile({
  "id": "frozen_energy_ball",
  "texture": "textures/entity/frozen_energy_ball",
  "damage": 3,
  "speed": 0.8,
  "gravity": 0.04,
  "inertia": 1.3,
  "liquidInertia": 1,
  "java": {
    "hitEffect": {
      "id": "minecraft:slowness",
      "duration": [
        200,
        200,
        200
      ],
      "amplifier": 1
    }
  }
});

// entities/frozen_ray.json
defineProjectile({
  "id": "frozen_ray",
  "texture": "textures/entity/empty",
  "damage": 8,
  "speed": 0.3,
  "gravity": 0,
  "inertia": 1.3,
  "liquidInertia": 0.7,
  "lifetimeTicks": 60,
  "java": {
    "hitEffect": {
      "id": "minecraft:slowness",
      "duration": [
        200,
        200,
        200
      ],
      "amplifier": 0
    }
  }
});

// entities/gas_bomb.json
defineProjectile({
  "id": "gas_bomb",
  "texture": "textures/items/gas_bomb",
  "damage": 6,
  "speed": 1.1,
  "gravity": 0.05,
  "inertia": 1.1,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.gas(event); },
  onHitBlock(event) { impacts.gas(event); }
});

// entities/gold_dart.json
defineProjectile({
  "id": "gold_dart",
  "texture": "textures/items/gold_dart",
  "damage": 5,
  "speed": 2.4,
  "gravity": 0.025,
  "inertia": 1.2,
  "java": {}
});

// entities/golden_energy_ball.json
defineProjectile({
  "id": "golden_energy_ball",
  "texture": "textures/entity/golden_energy_ball",
  "damage": 8,
  "speed": 1.3,
  "gravity": 0,
  "inertia": 1.01,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "java": {}
});

// entities/growing_energy_ray.json
defineProjectile({
  "id": "growing_energy_ray",
  "texture": "textures/entity/empty",
  "damage": 6,
  "speed": 0.6,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.blossom(event); },
  onHitBlock(event) { impacts.blossom(event); }
});

// entities/hard_bubble.json
defineProjectile({
  "id": "hard_bubble",
  "texture": "textures/entity/hard_bubble",
  "damage": 4,
  "speed": 0.3,
  "gravity": 0,
  "inertia": 1.01,
  "liquidInertia": 1.01,
  "lifetimeTicks": 100,
  "java": {}
});

// entities/hook_rope.json
defineProjectile({
  "id": "hook_rope",
  "texture": "textures/items/hook_rope",
  "damage": 8,
  "speed": 1.8,
  "gravity": 0.035,
  "inertia": 1,
  "java": {}
});

// entities/ice_block.json
defineProjectile({
  "id": "ice_block",
  "texture": "textures/items/ice_ingot",
  "damage": 15,
  "speed": 1,
  "gravity": 0.05,
  "inertia": 1,
  "lifetimeTicks": 240,
  "java": {
    "onExpiry": {
      "power": 4,
      "fire": true,
      "breaksBlocks": true,
      "mobGriefing": true
    }
  }
});

// entities/ice_fallblock.json
defineProjectile({
  "id": "ice_fallblock",
  "texture": "textures/entity/ice_snow",
  "damage": 0,
  "speed": 0.8,
  "gravity": 0.05,
  "inertia": 1,
  "lifetimeTicks": 240,
  "java": {
    "onImpact": {
      "power": 6,
      "fire": true,
      "breaksBlocks": false,
      "mobGriefing": true
    },
    "onExpiry": {
      "power": 3,
      "fire": true,
      "breaksBlocks": true,
      "mobGriefing": true
    }
  }
});

// entities/ice_hook_rope.json
defineProjectile({
  "id": "ice_hook_rope",
  "texture": "textures/items/ice_hook_rope",
  "damage": 8,
  "speed": 1.8,
  "gravity": 0.035,
  "inertia": 1,
  "java": {
    "hitEffect": {
      "id": "minecraft:slowness",
      "duration": [
        200,
        200,
        200
      ],
      "amplifier": 1
    }
  }
});

// entities/iron_dart.json
defineProjectile({
  "id": "iron_dart",
  "texture": "textures/items/iron_dart",
  "damage": 6,
  "speed": 2.1,
  "gravity": 0.03,
  "inertia": 1.1,
  "java": {}
});

// entities/jellyfish_by_jellyfish_staff.json
defineProjectile({
  "id": "jellyfish_by_jellyfish_staff",
  "texture": "textures/entity/jellyfish_by_jellyfish_staff",
  "damage": 12,
  "speed": 0.6,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1.1,
  "lifetimeTicks": 60,
  "java": {}
});

// entities/lapis_bullet.json
defineProjectile({
  "id": "lapis_bullet",
  "texture": "textures/entity/lapis_bullet",
  "damage": 5,
  "speed": 0.3,
  "gravity": 0,
  "inertia": 1.1,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.lapisBullet(event); },
  onHitBlock(event) { impacts.lapisBullet(event); }
});

// entities/lava_dart.json
defineProjectile({
  "id": "lava_dart",
  "texture": "textures/items/lava_dart",
  "damage": 8,
  "speed": 2.1,
  "gravity": 0.03,
  "inertia": 1.1,
  "igniteTicks": 100,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.lavaDart(event); },
  onHitBlock(event) { impacts.lavaDart(event); }
});

// entities/leaves_knife.json
defineProjectile({
  "id": "leaves_knife",
  "texture": "textures/items/leaves_knife",
  "damage": 6,
  "speed": 1.9,
  "gravity": 0.03,
  "inertia": 1.1,
  "java": {}
});

// entities/levitation_cloud.json
defineProjectile({
  "id": "levitation_cloud",
  "texture": "textures/items/levitation_cloud",
  "damage": 4,
  "speed": 0.75,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "java": {
    "hitEffect": {
      "id": "minecraft:levitation",
      "duration": [
        100,
        100,
        100
      ],
      "amplifier": 1
    }
  }
});

// entities/levitation_dirt_wall.json
defineProjectile({
  "id": "levitation_dirt_wall",
  "texture": "textures/items/levitation_dirt_wall",
  "damage": 4,
  "speed": 0.07,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 200,
  "java": {}
});

// entities/mind_controller.json
defineProjectile({
  "id": "mind_controller",
  "texture": "textures/items/mind_controller",
  "damage": 3,
  "speed": 2,
  "gravity": 0.03,
  "inertia": 1.2,
  "java": {
    "hitEffect": {
      "id": "minecraft:blindness",
      "duration": [
        24,
        24,
        24
      ],
      "amplifier": 0
    }
  }
});

// entities/muddy_ball.json
defineProjectile({
  "id": "muddy_ball",
  "texture": "textures/items/muddy_ball",
  "damage": 2,
  "speed": 1.6,
  "gravity": 0.04,
  "java": {
    "hitEffect": {
      "id": "minecraft:blindness",
      "duration": [
        150,
        150,
        150
      ],
      "amplifier": 0
    }
  }
});

// entities/netherite_dart.json
defineProjectile({
  "id": "netherite_dart",
  "texture": "textures/items/netherite_dart",
  "damage": 8,
  "speed": 2.1,
  "gravity": 0.03,
  "inertia": 1.1,
  "java": {}
});

// entities/nightmare_ray.json
defineProjectile({
  "id": "nightmare_ray",
  "texture": "textures/entity/empty",
  "damage": 15,
  "speed": 0.7,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "igniteTicks": 100,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.nightmareRay(event); },
  onHitBlock(event) { impacts.nightmareRay(event); }
});

// entities/nightmare_spore.json
defineProjectile({
  "id": "nightmare_spore",
  "texture": "textures/entity/empty",
  "damage": 13,
  "speed": 4,
  "gravity": 0,
  "inertia": 0.15,
  "liquidInertia": 0.1,
  "lifetimeTicks": 160,
  "igniteTicks": 100,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.nightmareSpore(event); },
  onHitBlock(event) { impacts.nightmareSpore(event); }
});

// entities/poison_dart.json
defineProjectile({
  "id": "poison_dart",
  "texture": "textures/items/poison_dart",
  "damage": 6,
  "speed": 2.1,
  "gravity": 0.03,
  "inertia": 1.1,
  "java": {
    "hitEffect": {
      "id": "minecraft:poison",
      "duration": [
        200,
        200,
        200
      ],
      "amplifier": 0
    }
  }
});

// entities/poison_powder.json
defineProjectile({
  "id": "poison_powder",
  "texture": "textures/entity/empty",
  "damage": 3,
  "speed": 0.9,
  "gravity": 0.1,
  "inertia": 1.01,
  "java": {
    "hitEffect": {
      "id": "minecraft:poison",
      "duration": [
        100,
        100,
        100
      ],
      "amplifier": 0
    }
  }
});

// entities/poison_spit.json
defineProjectile({
  "id": "poison_spit",
  "texture": "textures/entity/poison_spit",
  "damage": 3,
  "speed": 0.8,
  "gravity": 0.06,
  "inertia": 1.1,
  "liquidInertia": 1.1,
  "java": {
    "hitEffect": {
      "id": "minecraft:poison",
      "duration": [
        100,
        100,
        100
      ],
      "amplifier": 0
    }
  }
});

// entities/pure_energy_ball.json
defineProjectile({
  "id": "pure_energy_ball",
  "texture": "textures/entity/pure_energy_ball",
  "damage": 9,
  "speed": 1.7,
  "gravity": 0,
  "inertia": 1.02,
  "liquidInertia": 1,
  "lifetimeTicks": 40,
  "java": {}
});

// entities/radiate_cloud.json
defineProjectile({
  "id": "radiate_cloud",
  "texture": "textures/entity/empty",
  "damage": 19,
  "speed": 0.4,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 100,
  "java": {
    "hitEffect": {
      "id": "minecraft:poison",
      "duration": [
        200,
        200,
        200
      ],
      "amplifier": 2
    }
  }
});

// entities/radiate_fog.json
defineProjectile({
  "id": "radiate_fog",
  "texture": "textures/entity/empty",
  "damage": 1,
  "speed": 0.4,
  "gravity": 0,
  "inertia": 1.1,
  "liquidInertia": 1.1,
  "lifetimeTicks": 20,
  "java": {
    "hitEffect": {
      "id": "minecraft:poison",
      "duration": [
        100,
        100,
        100
      ],
      "amplifier": 2
    }
  }
});

// entities/saucer_ray.json
defineProjectile({
  "id": "saucer_ray",
  "texture": "textures/entity/empty",
  "damage": 16,
  "speed": 0.1,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 160,
  "java": {}
});

// entities/smoke_bomb.json
defineProjectile({
  "id": "smoke_bomb",
  "texture": "textures/items/smoke_bomb",
  "damage": 4,
  "speed": 1.1,
  "gravity": 0.05,
  "inertia": 1.1,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.smoke(event); },
  onHitBlock(event) { impacts.smoke(event); }
});

// entities/snow_energy.json
defineProjectile({
  "id": "snow_energy",
  "texture": "textures/items/ice_ingot",
  "damage": 4,
  "speed": 0,
  "gravity": 0.03,
  "inertia": 1.01,
  "liquidInertia": 1.01,
  "java": {
    "hitEffect": {
      "id": "minecraft:slowness",
      "duration": [
        200,
        200,
        200
      ],
      "amplifier": 1
    }
  }
});

// entities/soul_fireball.json
defineProjectile({
  "id": "soul_fireball",
  "texture": "textures/items/soul_fireball",
  "damage": 6,
  "speed": 1.3,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "igniteTicks": 100,
  "java": {
    "igniteBlocks": true,
    "respectMobGriefing": true,
    "onExpiry": {
      "power": 2,
      "fire": false,
      "breaksBlocks": true,
      "mobGriefing": true
    }
  }
});

// entities/soul_wake_bullet.json
defineProjectile({
  "id": "soul_wake_bullet",
  "texture": "textures/entity/soul_wake_bullet",
  "damage": 0,
  "speed": 0,
  "gravity": 0,
  "inertia": 1.1,
  "liquidInertia": 1,
  "lifetimeTicks": 100,
  "java": {
    "hitEffect": {
      "id": "minecraft:blindness",
      "duration": [
        40,
        40,
        40
      ],
      "amplifier": 0
    }
  }
});

// entities/spots.json
defineProjectile({
  "id": "spots",
  "texture": "textures/entity/spots",
  "damage": 8,
  "speed": 1.8,
  "gravity": 0,
  "inertia": 1.05,
  "liquidInertia": 0.5,
  "lifetimeTicks": 60,
  "igniteTicks": 100,
  "java": {
    "igniteBlocks": true,
    "respectMobGriefing": true
  }
});

// entities/spots_by_book.json
defineProjectile({
  "id": "spots_by_book",
  "texture": "textures/entity/spots",
  "damage": 10,
  "speed": 1.5,
  "gravity": 0,
  "inertia": 1.05,
  "liquidInertia": 0.95,
  "lifetimeTicks": 60,
  "igniteTicks": 100,
  "java": {
    "igniteBlocks": true,
    "respectMobGriefing": true
  }
});

// entities/spots_by_sword.json
defineProjectile({
  "id": "spots_by_sword",
  "texture": "textures/entity/spots",
  "damage": 14,
  "speed": 1.5,
  "gravity": 0,
  "inertia": 1.05,
  "liquidInertia": 0.95,
  "lifetimeTicks": 60,
  "igniteTicks": 100,
  "java": {
    "igniteBlocks": true,
    "respectMobGriefing": true
  }
});

// entities/spots_overflow.json
defineProjectile({
  "id": "spots_overflow",
  "texture": "textures/entity/empty",
  "damage": 5,
  "speed": 0.7,
  "gravity": 0,
  "inertia": 0.95,
  "liquidInertia": 0.8,
  "lifetimeTicks": 80,
  "igniteTicks": 100,
  "java": {}
});

// entities/steel_dart.json
defineProjectile({
  "id": "steel_dart",
  "texture": "textures/items/steel_dart",
  "damage": 6.5,
  "speed": 2.1,
  "gravity": 0.03,
  "inertia": 1.1,
  "java": {}
});

// entities/sticky_ash.json
defineProjectile({
  "id": "sticky_ash",
  "texture": "textures/items/sticky_ash",
  "damage": 6,
  "speed": 1.5,
  "gravity": 0.03,
  "inertia": 1.1,
  "igniteTicks": 100,
  "java": {
    "hitEffect": {
      "id": "minecraft:wither",
      "duration": [
        200,
        200,
        200
      ],
      "amplifier": 1
    }
  },
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.stickyAsh(event); },
  onHitBlock(event) { impacts.stickyAsh(event); }
});

// entities/stone_dart.json
defineProjectile({
  "id": "stone_dart",
  "texture": "textures/items/stone_dart",
  "damage": 5,
  "speed": 2,
  "gravity": 0.035,
  "inertia": 1.1,
  "java": {}
});

// entities/storm_energy.json
defineProjectile({
  "id": "storm_energy",
  "texture": "textures/entity/bullet_by_storm_flintlock",
  "damage": 4,
  "speed": 0.2,
  "gravity": 0.01,
  "inertia": 1,
  "liquidInertia": 1.3,
  "lifetimeTicks": 100,
  "java": {}
});

// entities/storm_fuse.json
defineProjectile({
  "id": "storm_fuse",
  "texture": "textures/items/ice_ingot",
  "damage": 12,
  "speed": 3,
  "gravity": 0,
  "inertia": 0.9,
  "liquidInertia": 1.4,
  "lifetimeTicks": 10,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.stormFuse(event); },
  onHitBlock(event) { impacts.stormFuse(event); }
});

// entities/stream_dart.json
defineProjectile({
  "id": "stream_dart",
  "texture": "textures/items/stream_dart",
  "damage": 10,
  "speed": 2.3,
  "gravity": 0.03,
  "inertia": 1.1,
  "java": {
    "hitEffect": {
      "id": "minecraft:invisibility",
      "duration": [
        200,
        200,
        200
      ],
      "amplifier": 0
    }
  }
});

// entities/stream_energy_ball.json
defineProjectile({
  "id": "stream_energy_ball",
  "texture": "textures/entity/stream_energy_ball",
  "damage": 8,
  "speed": 1.45,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 60,
  "java": {}
});

// entities/sun_energy.json
defineProjectile({
  "id": "sun_energy",
  "texture": "textures/entity/sun_energy",
  "damage": 8,
  "speed": 1,
  "gravity": 0,
  "inertia": 0.95,
  "liquidInertia": 0.8,
  "lifetimeTicks": 100,
  "igniteTicks": 100,
  "java": {
    "onImpact": {
      "power": 1,
      "fire": false,
      "breaksBlocks": true,
      "mobGriefing": true
    },
    "onExpiry": {
      "power": 1,
      "fire": false,
      "breaksBlocks": true,
      "mobGriefing": true
    }
  }
});

// entities/throwing_stone.json
defineProjectile({
  "id": "throwing_stone",
  "texture": "textures/items/small_stone_block",
  "damage": 4,
  "speed": 1.5,
  "gravity": 0.035,
  "java": {}
});

// entities/thrown_ash_pufferfish.json
defineProjectile({
  "id": "thrown_ash_pufferfish",
  "texture": "textures/items/ash_pufferfish",
  "damage": 4,
  "speed": 0.9,
  "gravity": 0.04,
  "inertia": 0.99,
  "liquidInertia": 0.99,
  "java": {
    "onImpact": {
      "power": 2,
      "fire": true,
      "breaksBlocks": true,
      "mobGriefing": true
    }
  }
});

// entities/thrown_bomb.json
defineProjectile({
  "id": "thrown_bomb",
  "texture": "textures/items/throwable_bomb",
  "damage": 7,
  "speed": 0.7,
  "gravity": 0.05,
  "inertia": 1.2,
  "liquidInertia": 1,
  "java": {
    "onImpact": {
      "power": 2,
      "fire": true,
      "breaksBlocks": true,
      "mobGriefing": true
    }
  }
});

// entities/thunder_ball.json
defineProjectile({
  "id": "thunder_ball",
  "texture": "textures/entity/thunder_ball",
  "damage": 12,
  "speed": 1.2,
  "gravity": 0,
  "inertia": 0.8,
  "liquidInertia": 0.5,
  "lifetimeTicks": 60,
  "igniteTicks": 100,
  "java": {
    "onExpiry": {
      "power": 1,
      "fire": true,
      "breaksBlocks": true,
      "mobGriefing": true
    }
  },
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.thunderBall(event); },
  onHitBlock(event) { impacts.thunderBall(event); }
});

// entities/void_whispering_dagger.json
defineProjectile({
  "id": "void_whispering_dagger",
  "texture": "textures/items/void_whispering_dagger",
  "damage": 10,
  "speed": 1.5,
  "gravity": 0.035,
  "igniteTicks": 100,
  "java": {
    "onImpact": {
      "power": 1,
      "fire": false,
      "breaksBlocks": false,
      "mobGriefing": true
    }
  }
});

// entities/wave_energy.json
defineProjectile({
  "id": "wave_energy",
  "texture": "textures/entity/empty",
  "damage": 14,
  "speed": 0.6,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1.2,
  "lifetimeTicks": 100,
  "java": {}
});

// entities/wave_energy_inaccurated.json
defineProjectile({
  "id": "wave_energy_inaccurated",
  "texture": "textures/entity/empty",
  "damage": 14,
  "speed": 0.2,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1.2,
  "lifetimeTicks": 100,
  "java": {}
});

// entities/winter_energy.json
defineProjectile({
  "id": "winter_energy",
  "texture": "textures/entity/winter_energy",
  "damage": 12,
  "speed": 1.6,
  "gravity": 0.03,
  "inertia": 1.01,
  "liquidInertia": 1,
  "java": {},
  "bedrock": {
    "nativeImpact": true
  },
  onHitEntity(event) { impacts.winterEnergy(event); },
  onHitBlock(event) { impacts.winterEnergy(event); }
});

// entities/wither_cloud.json
defineProjectile({
  "id": "wither_cloud",
  "texture": "textures/entity/empty",
  "damage": 2,
  "speed": 0,
  "gravity": 0,
  "inertia": 1,
  "liquidInertia": 1,
  "lifetimeTicks": 100,
  "java": {
    "hitEffect": {
      "id": "minecraft:wither",
      "duration": [
        200,
        200,
        200
      ],
      "amplifier": 2
    }
  }
});

// entities/wood_dart.json
defineProjectile({
  "id": "wood_dart",
  "texture": "textures/items/wood_dart",
  "damage": 4,
  "speed": 1.8,
  "gravity": 0.035,
  "inertia": 1,
  "java": {}
});

// entities/storm_energy_a.json
defineProjectile({
  "id": "storm_energy_a",
  "texture": "textures/entity/bullet_by_storm_flintlock",
  "damage": 4,
  "speed": 0.08,
  "gravity": 0.01,
  "inertia": 1.01,
  "liquidInertia": 1.3,
  "lifetimeTicks": 100,
  "java": {}
});

// entities/storm_energy_b.json
defineProjectile({
  "id": "storm_energy_b",
  "texture": "textures/entity/bullet_by_storm_flintlock",
  "damage": 4,
  "speed": 0.1,
  "gravity": 0.01,
  "inertia": 1,
  "liquidInertia": 1.3,
  "lifetimeTicks": 100,
  "java": {}
});

// entities/storm_energy_d.json
defineProjectile({
  "id": "storm_energy_d",
  "texture": "textures/entity/bullet_by_storm_flintlock",
  "damage": 4,
  "speed": 0.3,
  "gravity": 0.01,
  "inertia": 1,
  "liquidInertia": 1.3,
  "lifetimeTicks": 100,
  "java": {}
});

// entities/storm_energy_e.json
defineProjectile({
  "id": "storm_energy_e",
  "texture": "textures/entity/bullet_by_storm_flintlock",
  "damage": 4,
  "speed": 0.4,
  "gravity": 0.01,
  "inertia": 1,
  "liquidInertia": 1.3,
  "lifetimeTicks": 100,
  "java": {}
});
