import { defineParticle } from "@dec-development/rimeweave/particles";

export const amethystEnergyBallWakeParticle = defineParticle("dec:amethyst_energy_ball_wake_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "sphere", radius: 0.3, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 2,
    motion: { acceleration: [0, 1.6, 0], drag: 1.6 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
      color: {
        interpolant: ({ particle }) => particle.age / particle.lifetime,
        gradient: { "0.0": "#FFA95DD0", "1.0": "#FFFFFFFF" },
      },
      uv: {
        textureSize: [128, 128],
        origin: [
          ({ particle }) => particle.random[2] < 0.5 ? Math.round(particle.random[1] * 14) * 8 + 8 : Math.round(particle.random[1] * 10) * 8,
          ({ particle }) => particle.random[2] < 0.5 ? 112 : 120,
        ],
        size: [8, 8],
      },
    },
  },
});

export const amethystEnergyWakeParticle = defineParticle("dec:amethyst_energy_wake_particle", {}, {
  texture: "textures/particle/amethyst_energy_wake",
  material: "additive",
  emitter: { rate: { kind: "instant", count: 5 } },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const ashEnergyWakeParticle = defineParticle("dec:ash_energy_wake_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "sphere", radius: 0.3, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 1.5,
    speed: 1.3,
    motion: { acceleration: [0, 1.6, 0], drag: 1.6 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
      color: {
        interpolant: ({ particle }) => particle.age / particle.lifetime,
        gradient: { "0.0": "#FF7D3E34", "1.0": "#FFFFFFFF" },
      },
      uv: {
        textureSize: [128, 128],
        origin: [
          ({ particle }) => particle.random[2] < 0.5 ? Math.round(particle.random[1] * 14) * 8 + 8 : Math.round(particle.random[1] * 10) * 8,
          ({ particle }) => particle.random[2] < 0.5 ? 112 : 120,
        ],
        size: [8, 8],
      },
    },
  },
});

export const blizzardBigWakeParticle = defineParticle("dec:blizzard_big_wake_particle", {}, {
  texture: "textures/particle/blizzard_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 10 },
    shape: {
      kind: "box",
      offset: [0, 1, 0],
      halfDimensions: [1.5, 2.5, 1.5],
      direction: [0, -1, 0],
    },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    motion: { acceleration: [0, ({ particle }) => - Math.exp(particle.lifetime * 0.5) + 1, 0] },
    appearance: {
      size: [
        ({ particle }) => (0.07 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.07 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const blizzardWakeParticle = defineParticle("dec:blizzard_wake_particle", {}, {
  texture: "textures/particle/blizzard_wake",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 }, shape: { kind: "sphere", radius: 0.2 } },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const concentratedSoulBulletWakeParticle = defineParticle("dec:concentrated_soul_bullet_wake_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "sphere", radius: 0.3, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 2,
    motion: { acceleration: [0, 1.6, 0], drag: 1.6 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
      color: {
        interpolant: ({ particle }) => particle.age / particle.lifetime,
        gradient: { "0.0": "#FFA3A3A3", "1.0": "#FFFFFFFF" },
      },
      uv: {
        textureSize: [128, 128],
        origin: [
          ({ particle }) => particle.random[2] < 0.5 ? Math.round(particle.random[1] * 14) * 8 + 8 : Math.round(particle.random[1] * 10) * 8,
          ({ particle }) => particle.random[2] < 0.5 ? 112 : 120,
        ],
        size: [8, 8],
      },
    },
  },
});

export const deadWoodWakeParticle = defineParticle("dec:dead_wood_wake_particle", {}, {
  texture: "textures/particle/dead_wood_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 5 },
    shape: { kind: "sphere", radius: 0.6, direction: [0, 1, 0] },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 8,
    motion: { acceleration: [0, -5, 0], drag: 2 },
    appearance: {
      size: [
        ({ particle }) => (0.1 + particle.random[0] * 0.5 - particle.age * 0.1),
        ({ particle }) => (0.1 + particle.random[0] * 0.5 - particle.age * 0.1),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const deepEnergyWakeParticle = defineParticle("dec:deep_energy_wake_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "sphere", radius: 0.3, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 2,
    motion: { acceleration: [0, 1.6, 0], drag: 1.6 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
      color: {
        interpolant: ({ particle }) => particle.age / particle.lifetime,
        gradient: { "0.0": "#FF781B1B", "1.0": "#FFFFFFFF" },
      },
      uv: {
        textureSize: [128, 128],
        origin: [
          ({ particle }) => particle.random[2] < 0.5 ? Math.round(particle.random[1] * 14) * 8 + 8 : Math.round(particle.random[1] * 10) * 8,
          ({ particle }) => particle.random[2] < 0.5 ? 112 : 120,
        ],
        size: [8, 8],
      },
    },
  },
});

export const deepWakeParticle = defineParticle("dec:deep_wake_particle", {}, {
  texture: "textures/particle/deep_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "sphere", radius: 0.9, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const enderWakeParticle = defineParticle("dec:ender_wake_particle", {}, {
  texture: "textures/particle/ender_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "sphere", radius: 1.3, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const energyBallWakeParticle = defineParticle("dec:energy_ball_wake_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "sphere", radius: 0.3, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 2,
    motion: { acceleration: [0, 1.6, 0], drag: 1.6 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
      color: {
        interpolant: ({ particle }) => particle.age / particle.lifetime,
        gradient: { "0.0": "#FF967441", "1.0": "#FFFFFFFF" },
      },
      uv: {
        textureSize: [128, 128],
        origin: [
          ({ particle }) => particle.random[2] < 0.5 ? Math.round(particle.random[1] * 14) * 8 + 8 : Math.round(particle.random[1] * 10) * 8,
          ({ particle }) => particle.random[2] < 0.5 ? 112 : 120,
        ],
        size: [8, 8],
      },
    },
  },
});

export const energyWakeParticle = defineParticle("dec:energy_wake_particle", {}, {
  texture: "textures/particle/energy_wake",
  material: "additive",
  emitter: { rate: { kind: "instant", count: 5 } },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const everlastingWinterBigWakeParticle = defineParticle("dec:everlasting_winter_big_wake_particle", {}, {
  texture: "textures/particle/everlasting_winter_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "box", offset: [0, 0.5, 0], halfDimensions: [1.2, 2, 1.2], direction: [0, 1, 0] },
  },
  particle: {
    lifetime: 1,
    speed: 10,
    spin: { speed: () => (-1 + Math.floor(Math.random() * 3)) * 180 },
    motion: { drag: 5, angularDrag: 0.8 },
    appearance: {
      size: [0.5, 0.5],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 128],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 8, frames: 8, stretchToLifetime: true },
      },
    },
  },
});

export const everlastingWinterSeepParticle = defineParticle("dec:everlasting_winter_seep_particle", {}, {
  texture: "textures/particle/everlasting_winter_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 3 }, shape: { kind: "point", offset: [0, 1, 0] } },
  particle: {
    lifetime: 1,
    speed: 30,
    motion: { drag: 10 },
    appearance: {
      size: [0.5, 0.5],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 128],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 8, frames: 8, stretchToLifetime: true },
      },
    },
  },
});

export const everlastingWinterWakeParticle = defineParticle("dec:everlasting_winter_wake_particle", {}, {
  texture: "textures/particle/everlasting_winter_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 } },
  particle: {
    lifetime: 1,
    speed: 0,
    appearance: {
      size: [0.5, 0.5],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 128],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 8, frames: 8, stretchToLifetime: true },
      },
    },
  },
});

export const fireWakeParticle = defineParticle("dec:fire_wake_particle", {}, {
  texture: "textures/particle/fire_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 2 },
    shape: { kind: "sphere", offset: [0, 0, 0], radius: 1, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const frozenWakeParticle = defineParticle("dec:frozen_wake_particle", {}, {
  texture: "textures/particle/frozen_wake",
  material: "additive",
  emitter: { rate: { kind: "instant", count: 5 }, shape: { kind: "sphere", radius: 1, direction: "outwards" } },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const goldenEnergyBallWakeParticle = defineParticle("dec:golden_energy_ball_wake_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "sphere", radius: 0.3, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 2,
    motion: { acceleration: [0, 1.6, 0], drag: 1.6 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
      color: {
        interpolant: ({ particle }) => particle.age / particle.lifetime,
        gradient: { "0.0": "#FFFFCC00", "1.0": "#FFFFFFFF" },
      },
      uv: {
        textureSize: [128, 128],
        origin: [
          ({ particle }) => particle.random[2] < 0.5 ? Math.round(particle.random[1] * 14) * 8 + 8 : Math.round(particle.random[1] * 10) * 8,
          ({ particle }) => particle.random[2] < 0.5 ? 112 : 120,
        ],
        size: [8, 8],
      },
    },
  },
});

export const pureEnergyBallWakeParticle = defineParticle("dec:pure_energy_ball_wake_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "sphere", radius: 0.3, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 2,
    motion: { acceleration: [0, 1.6, 0], drag: 1.6 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
      color: {
        interpolant: ({ particle }) => particle.age / particle.lifetime,
        gradient: { "0.0": "#FF82F6AD", "1.0": "#FFFFFFFF" },
      },
      uv: {
        textureSize: [128, 128],
        origin: [
          ({ particle }) => particle.random[2] < 0.5 ? Math.round(particle.random[1] * 14) * 8 + 8 : Math.round(particle.random[1] * 10) * 8,
          ({ particle }) => particle.random[2] < 0.5 ? 112 : 120,
        ],
        size: [8, 8],
      },
    },
  },
});

export const radiateWakeParticle = defineParticle("dec:radiate_wake_particle", {}, {
  texture: "textures/particle/radiate_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 5 },
    shape: { kind: "sphere", radius: 0.4, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const radiateWakeBigParticle = defineParticle("dec:radiate_wake_big_particle", {}, {
  texture: "textures/particle/radiate_wake",
  material: "additive",
  emitter: {
    rate: { kind: "instant", count: 5 },
    shape: { kind: "sphere", radius: 0.7, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const saucerRayWakeParticle = defineParticle("dec:saucer_ray_wake_particle", {}, {
  texture: "textures/particle/saucer_ray_wake",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 5 } },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const smallFireWakeParticle = defineParticle("dec:small_fire_wake_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 } },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.5 + 0.05,
        ({ particle }) => particle.random[0] * 0.5 + 0.05,
      ],
      uv: { textureSize: [128, 128], origin: [0, 24], size: [8, 8] },
    },
  },
});

export const streamEnergyBallWakeParticle = defineParticle("dec:stream_energy_ball_wake_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "sphere", radius: 0.3, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 2,
    motion: { acceleration: [0, 1.6, 0], drag: 1.6 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
      color: {
        interpolant: ({ particle }) => particle.age / particle.lifetime,
        gradient: { "0.0": "#FF70FBF0", "1.0": "#FFFFFFFF" },
      },
      uv: {
        textureSize: [128, 128],
        origin: [
          ({ particle }) => particle.random[2] < 0.5 ? Math.round(particle.random[1] * 14) * 8 + 8 : Math.round(particle.random[1] * 10) * 8,
          ({ particle }) => particle.random[2] < 0.5 ? 112 : 120,
        ],
        size: [8, 8],
      },
    },
  },
});

export const thunderWakeParticle = defineParticle("dec:thunder_wake_particle", {}, {
  texture: "textures/particle/thunder_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 5 },
    shape: { kind: "sphere", radius: 0.6, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const villagePortalSeepParticle = defineParticle("dec:village_portal_seep_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 4 },
    shape: {
      kind: "point",
      offset: [0, 1, 0],
      direction: [
        () => (-1 + Math.random() * 2),
        () => (-1 + Math.random() * 0.9),
        () => (-1 + Math.random() * 2),
      ],
    },
  },
  particle: {
    lifetime: () => (1 + Math.random() * 4),
    speed: 4,
    motion: { acceleration: [0, 1, 0], drag: 3 },
    appearance: {
      size: [0.14, 0.14],
      lit: true,
      uv: { textureSize: [128, 128], origin: [16, 40], size: [8, 8] },
    },
  },
});

export const waveWakeParticle = defineParticle("dec:wave_wake_particle", {}, {
  texture: "textures/particle/wave_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "sphere", radius: 1, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const witherCloudWakeParticle = defineParticle("dec:wither_cloud_wake_particle", {}, {
  texture: "textures/particle/ash_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "sphere", radius: 0.6, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    motion: { acceleration: [0, 0.15, 0] },
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      lit: true,
      uv: {
        textureSize: [8, 16],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 4, frames: 2, loop: true },
      },
    },
  },
});

export const witherWakeBallParticle = defineParticle("dec:wither_wake_ball_particle", {}, {
  texture: "textures/particle/deep_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: { kind: "sphere", radius: 4, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.2 + Math.random() * 0.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.05),
      ],
      facing: "rotate_xyz",
      uv: { textureSize: [8, 8], origin: [1, 1], size: [8, 8] },
    },
  },
});
