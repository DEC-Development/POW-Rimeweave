import { defineParticle } from "@dec-development/rimeweave/particles";

export const absoluteZeroParticle = defineParticle("dec:absolute_zero_particle", {}, {
  texture: "textures/particle/absolute_zero_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1, 1],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const bambooKatanaParticle = defineParticle("dec:bamboo_katana_particle", {}, {
  texture: "textures/particle/bamboo_katana_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1, 1],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const bloodMareParticle = defineParticle("dec:blood_mare_particle", {}, {
  texture: "textures/particle/blood_mare_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1, 1],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const bloodSickleParticle = defineParticle("dec:blood_sickle_particle", {}, {
  texture: "textures/particle/blood_sickle_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1.2, 1.2],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const copperSickleParticle = defineParticle("dec:copper_sickle_particle", {}, {
  texture: "textures/particle/copper_sickle_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1.2, 1.2],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const diamondSickleParticle = defineParticle("dec:diamond_sickle_particle", {}, {
  texture: "textures/particle/diamond_sickle_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1.2, 1.2],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const everlastingWinterSickleParticle = defineParticle("dec:everlasting_winter_sickle_particle", {}, {
  texture: "textures/particle/everlasting_winter_sickle_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1.2, 1.2],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const ghostSickleParticle = defineParticle("dec:ghost_sickle_particle", {}, {
  texture: "textures/particle/ghost_sickle_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1.2, 1.2],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const goldSickleParticle = defineParticle("dec:gold_sickle_particle", {}, {
  texture: "textures/particle/gold_sickle_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1.2, 1.2],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const hardBambooKatanaParticle = defineParticle("dec:hard_bamboo_katana_particle", {}, {
  texture: "textures/particle/hard_bamboo_katana_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1, 1],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const illagerSwordParticle = defineParticle("dec:illager_sword_particle", {}, {
  texture: "textures/particle/illager_sword_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1, 1],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const ironSickleParticle = defineParticle("dec:iron_sickle_particle", {}, {
  texture: "textures/particle/iron_sickle_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1.2, 1.2],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const netheriteSickleParticle = defineParticle("dec:netherite_sickle_particle", {}, {
  texture: "textures/particle/netherite_sickle_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1.2, 1.2],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const steelSickleParticle = defineParticle("dec:steel_sickle_particle", {}, {
  texture: "textures/particle/steel_sickle_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1.2, 1.2],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});

export const theBladeParticle = defineParticle("dec:the_blade_particle", {}, {
  texture: "textures/particle/the_blade_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "point", offset: [0, 1.7, 0] } },
  particle: {
    lifetime: 0.3,
    speed: 0,
    appearance: {
      size: [1, 1],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 160],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 10, frames: 10, stretchToLifetime: true },
      },
    },
  },
});
