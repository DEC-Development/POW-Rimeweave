import { defineParticle } from "@dec-development/rimeweave/particles";

export const absoluteZeroSmokeParticle = defineParticle("dec:absolute_zero_smoke_particle", {}, {
  texture: "textures/particle/blizzard_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 30 },
    shape: {
      kind: "sphere",
      offset: [0, 1, 0],
      radius: 5,
      direction: [() => (-1 + Math.random() * 2), 5, () => (-1 + Math.random() * 2)],
    },
  },
  particle: {
    lifetime: 3,
    speed: 0.1,
    spin: { angle: () => Math.random() * 360, speed: () => (-30 + Math.random() * 60) },
    motion: { acceleration: [0, -0.2, 0] },
    collision: { radius: 0.01 },
    appearance: {
      size: [
        ({ particle }) => 0.3 * (((4.25 * (particle.age / particle.lifetime) - 10.62) * (particle.age / particle.lifetime) + 6.42) * (particle.age / particle.lifetime) - 0.05),
        ({ particle }) => 0.3 * (((4.25 * (particle.age / particle.lifetime) - 10.62) * (particle.age / particle.lifetime) + 6.42) * (particle.age / particle.lifetime) - 0.05),
      ],
      facing: "rotate_xyz",
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const absoluteZeroSmokeSmallParticle = defineParticle("dec:absolute_zero_smoke_small_particle", {}, {
  texture: "textures/particle/blizzard_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 10 },
    shape: {
      kind: "sphere",
      offset: [0, 1, 0],
      radius: 3,
      direction: [() => (-1 + Math.random() * 2), 5, () => (-1 + Math.random() * 2)],
    },
  },
  particle: {
    lifetime: 3,
    speed: 0.1,
    spin: { angle: () => Math.random() * 360, speed: () => (-30 + Math.random() * 60) },
    motion: { acceleration: [0, -0.2, 0] },
    collision: { radius: 0.01 },
    appearance: {
      size: [
        ({ particle }) => 0.3 * (((4.25 * (particle.age / particle.lifetime) - 10.62) * (particle.age / particle.lifetime) + 6.42) * (particle.age / particle.lifetime) - 0.05),
        ({ particle }) => 0.3 * (((4.25 * (particle.age / particle.lifetime) - 10.62) * (particle.age / particle.lifetime) + 6.42) * (particle.age / particle.lifetime) - 0.05),
      ],
      facing: "rotate_xyz",
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const abyssalControllerSpawnParticle = defineParticle("dec:abyssal_controller_spawn_particle", {}, {
  texture: "textures/particle/wave_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 50 },
    shape: {
      kind: "box",
      offset: [0, 2, 0],
      halfDimensions: [1.5, 2.5, 1.5],
      direction: [
        () => (-180 + Math.random() * 360),
        () => (-5 + Math.random() * 180),
        () => (-180 + Math.random() * 360),
      ],
    },
  },
  particle: {
    lifetime: 2,
    speed: () => (3 + Math.random() * 9),
    motion: { drag: 1.5 },
    appearance: {
      size: [
        ({ particle }) => (0.07 + particle.random[0] * 0.05 - particle.age * 0.07),
        ({ particle }) => (0.07 + particle.random[0] * 0.05 - particle.age * 0.07),
      ],
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const abyssalShadowDisappearParticle = defineParticle("dec:abyssal_shadow_disappear_particle", {}, {
  texture: "textures/particle/bubble",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 10 },
    shape: { kind: "sphere", radius: 0.1, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 1,
    speed: 15,
    motion: { drag: 7 },
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.1),
        ({ particle }) => (0.05 + particle.random[0] * 0.1),
      ],
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const amethystArmorMagicIncreaseParticle = defineParticle("dec:amethyst_armor_magic_increase_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 50 },
    shape: { kind: "sphere", offset: [0, 0.7, 0], radius: 3, surface: true, direction: "inwards" },
  },
  particle: {
    lifetime: 1,
    speed: 0.5,
    motion: { drag: -2.4 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
      color: [0.70196, 0.55686, 0.95294, 1],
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

export const amethystEnergyBallHitParticle = defineParticle("dec:amethyst_energy_ball_hit_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: { kind: "box", halfDimensions: [0.3, 0.3, 0.3], surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 15,
    motion: { drag: 12 },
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

export const ashEnergyHitParticle = defineParticle("dec:ash_energy_hit_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: { kind: "box", halfDimensions: [0.3, 0.3, 0.3], surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 1.5,
    speed: 10,
    motion: { drag: 12 },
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

export const ashHorseHeadTeleportParticle = defineParticle("dec:ash_horse_head_teleport_particle", {}, {
  texture: "textures/particle/ash_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 30 },
    duration: 10,
    shape: { kind: "sphere", offset: [0, 0.3, 0], radius: 7, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    motion: { acceleration: [0, 1.5, 0] },
    collision: { radius: 0.1 },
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
        flipbook: { step: [0, 8], framesPerSecond: 2, frames: 2, loop: true },
      },
    },
  },
});

export const ashHorseHeadTpSuccessParticle = defineParticle("dec:ash_horse_head_tp_success_particle", {}, {
  texture: "textures/particle/ash_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 200 },
    duration: 10,
    shape: { kind: "sphere", offset: [0, 0.3, 0], radius: 3, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 15,
    motion: { acceleration: [0, 1.5, 0], drag: 5 },
    collision: { radius: 0.1 },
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
        flipbook: { step: [0, 8], framesPerSecond: 2, frames: 2, loop: true },
      },
    },
  },
});

export const ashKnightHeadTeleportParticle = defineParticle("dec:ash_knight_head_teleport_particle", {}, {
  texture: "textures/particle/ash_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    duration: 10,
    shape: {
      kind: "box",
      offset: [0, 0.3, 0],
      halfDimensions: [0.5, 0.5, 0.5],
      surface: true,
      direction: "outwards",
    },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    motion: { acceleration: [0, 1.5, 0] },
    collision: { radius: 0.1 },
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
        flipbook: { step: [0, 8], framesPerSecond: 2, frames: 2, loop: true },
      },
    },
  },
});

export const ashSpawnParticle = defineParticle("dec:ash_spawn_particle", {}, {
  texture: "textures/particle/ash_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 400 },
    duration: 10,
    shape: {
      kind: "box",
      offset: [0, 2, 0],
      halfDimensions: [3, 3, 3],
      surface: true,
      direction: "outwards",
    },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    motion: { acceleration: [0, 1.5, 0] },
    collision: { radius: 0.1 },
    appearance: {
      size: [
        ({ particle }) => (0.07 + particle.random[0] * 0.06 - particle.age * 0.06),
        ({ particle }) => (0.07 + particle.random[0] * 0.06 - particle.age * 0.06),
      ],
      lit: true,
      uv: {
        textureSize: [8, 16],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 2, frames: 2, loop: true },
      },
    },
  },
});

export const ashSwordPhantomParticle = defineParticle("dec:ash_sword_phantom_particle", {}, {
  texture: "textures/particle/ash_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 30 },
    duration: 10,
    shape: { kind: "box", halfDimensions: [0.75, 0.75, 0.75], surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    motion: { acceleration: [0, 1.5, 0] },
    collision: { radius: 0.1 },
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
        flipbook: { step: [0, 8], framesPerSecond: 2, frames: 2, loop: true },
      },
    },
  },
});

export const batDustRisingParticle = defineParticle("dec:bat_dust_rising_particle", {}, {
  texture: "textures/particle/bat_dust_spurt_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: {
      kind: "box",
      offset: [0, 5, 0],
      halfDimensions: [0, 5, 0],
      direction: [() => (-0.1 + Math.random() * 0.2), 1, () => (-0.1 + Math.random() * 0.2)],
    },
  },
  particle: {
    lifetime: 1,
    speed: () => (0.3 + Math.random() * 1.7),
    appearance: {
      size: [0.2, 0.2],
      facing: "rotate_xyz",
      uv: {
        textureSize: [8, 64],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 8, frames: 8 },
      },
    },
  },
});

export const batDustSpurtParticle = defineParticle("dec:bat_dust_spurt_particle", {}, {
  texture: "textures/particle/bat_dust_spurt_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 30 } },
  particle: {
    lifetime: ({ particle }) => particle.random[2] * 3 + 1,
    speed: ({ particle }) => particle.random[1] * 30,
    motion: { acceleration: [0, -3, 0], drag: 5 },
    collision: { radius: 0.5, drag: 0.5, restitution: 2 },
    appearance: {
      size: [
        ({ particle }) => particle.random[1] * 0.5 + 0.2,
        ({ particle }) => particle.random[1] * 0.5 + 0.2,
      ],
      facing: "rotate_xyz",
      uv: {
        textureSize: [8, 64],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 8, frames: 8 },
      },
    },
  },
});

export const batDustSpurtBigParticle = defineParticle("dec:bat_dust_spurt_big_particle", {}, {
  texture: "textures/particle/bat_dust_spurt_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 50 } },
  particle: {
    lifetime: ({ particle }) => particle.random[2] * 3 + 1,
    speed: ({ particle }) => particle.random[1] * 40,
    motion: { acceleration: [0, -3, 0], drag: 5 },
    collision: { radius: 0.5, drag: 0.5, restitution: 2 },
    appearance: {
      size: [
        ({ particle }) => particle.random[1] * 0.5 + 0.2,
        ({ particle }) => particle.random[1] * 0.5 + 0.2,
      ],
      facing: "rotate_xyz",
      uv: {
        textureSize: [8, 64],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 8, frames: 8 },
      },
    },
  },
});

export const batSpurtParticle = defineParticle("dec:bat_spurt_particle", {}, {
  texture: "textures/particle/bat_spurt_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 5 },
    shape: {
      kind: "point",
      direction: [
        () => (-1 + Math.random() * 2),
        () => (-0.5 + Math.random() * 0.5),
        () => (-1 + Math.random() * 2),
      ],
    },
  },
  particle: {
    lifetime: () => (1 + Math.random() * 2),
    speed: () => (1 + Math.random() * 3),
    motion: { acceleration: [0, 2, 0], drag: 1 },
    appearance: {
      size: [
        ({ particle }) => ((particle.age / particle.lifetime) < 0.18 ? ((-0.92 * (((particle.age / particle.lifetime) - 0) / 0.18) + 1.38) * (((particle.age / particle.lifetime) - 0) / 0.18) + 0) * (((particle.age / particle.lifetime) - 0) / 0.18) + 0 : (particle.age / particle.lifetime) < 0.54 ? ((0 * (((particle.age / particle.lifetime) - 0.18) / 0.36) + 0) * (((particle.age / particle.lifetime) - 0.18) / 0.36) + 0) * (((particle.age / particle.lifetime) - 0.18) / 0.36) + 0.46 : (particle.age / particle.lifetime) < 1 ? ((0.92 * (((particle.age / particle.lifetime) - 0.54) / 0.46) - 1.38) * (((particle.age / particle.lifetime) - 0.54) / 0.46) + 0) * (((particle.age / particle.lifetime) - 0.54) / 0.46) + 0.46 : 0),
        ({ particle }) => ((particle.age / particle.lifetime) < 0.18 ? ((-0.92 * (((particle.age / particle.lifetime) - 0) / 0.18) + 1.38) * (((particle.age / particle.lifetime) - 0) / 0.18) + 0) * (((particle.age / particle.lifetime) - 0) / 0.18) + 0 : (particle.age / particle.lifetime) < 0.54 ? ((0 * (((particle.age / particle.lifetime) - 0.18) / 0.36) + 0) * (((particle.age / particle.lifetime) - 0.18) / 0.36) + 0) * (((particle.age / particle.lifetime) - 0.18) / 0.36) + 0.46 : (particle.age / particle.lifetime) < 1 ? ((0.92 * (((particle.age / particle.lifetime) - 0.54) / 0.46) - 1.38) * (((particle.age / particle.lifetime) - 0.54) / 0.46) + 0) * (((particle.age / particle.lifetime) - 0.54) / 0.46) + 0.46 : 0),
      ],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 32],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 2, frames: 2, loop: true },
      },
    },
  },
});

export const bloodSporeParasiticParticle = defineParticle("dec:blood_spore_parasitic_particle", {}, {
  texture: "textures/particle/blood_spore_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 10 },
    shape: { kind: "sphere", offset: [0, 1, 0], radius: 1, direction: [0, -1, 0] },
  },
  particle: {
    lifetime: 1,
    speed: () => (1 + Math.random() * 4),
    appearance: {
      size: [0.2, 0.2],
      facing: "rotate_xyz",
      uv: {
        textureSize: [8, 40],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 5, frames: 5 },
      },
    },
  },
});

export const bloodSporeSweepParticle = defineParticle("dec:blood_spore_sweep_particle", {}, {
  texture: "textures/particle/blood_spore_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: {
      kind: "disc",
      offset: [0, 1, 0],
      radius: 2,
      direction: [
        () => (-1 + Math.random() * 2),
        () => (-0.1 + Math.random() * 1.1),
        () => (-1 + Math.random() * 2),
      ],
    },
  },
  particle: {
    lifetime: 1,
    speed: 5,
    motion: { drag: 1 },
    appearance: {
      size: [0.2, 0.2],
      facing: "rotate_xyz",
      uv: {
        textureSize: [8, 40],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 5, frames: 5 },
      },
    },
  },
});

export const bossBarrier = defineParticle("wb:boss_barrier", {}, {
  texture: "textures/wb_par/meltdown_par",
  material: "translucent",
  emitter: {
    rate: { kind: "instant", count: 64 },
    duration: 0.25,
    shape: {
      kind: "point",
      offset: [
        ({ particle }) => (Math.floor(particle.random[1] * 6)) == 0?((32)):((Math.floor(particle.random[1] * 6)) == 1?(-(32)):(Math.floor((particle.random[0] - 0.5) * (32)/(1) * 2) * (1) + (1))),
        ({ particle }) => (Math.floor(particle.random[1] * 6)) == 2?((32)):((Math.floor(particle.random[1] * 6)) == 3?(-(32)):(Math.floor((particle.random[2] - 0.5) * (32)/(1) * 2) * (1) + (1))),
        ({ particle }) => (Math.floor(particle.random[1] * 6)) == 4?((32)):((Math.floor(particle.random[1] * 6)) == 5?(-(32)):(Math.floor((particle.random[3] - 0.5) * (32)/(1) * 2) * (1) + (1))),
      ],
      direction: [
        ({ particle }) => (Math.floor(particle.random[1] * 6)) == 0?((32)):((Math.floor(particle.random[1] * 6)) == 1?(-(32)):0),
        ({ particle }) => (Math.floor(particle.random[1] * 6)) == 3?((32)):((Math.floor(particle.random[1] * 6)) == 2?(-(32)):0),
        ({ particle }) => (Math.floor(particle.random[1] * 6)) == 4?((32)):((Math.floor(particle.random[1] * 6)) == 5?(-(32)):0),
      ],
    },
  },
  particle: {
    lifetime: 6,
    speed: -0.1,
    spin: {
      angle: ({ particle }) => particle.random[0] * 180,
      speed: ({ particle }) => particle.random[1] * 60,
    },
    motion: { angularAcceleration: ({ particle }) => particle.random[2] * 30, angularDrag: 0.5 },
    appearance: {
      size: [0.5, 0.5],
      facing: "direction_z",
      color: [0.92941, 0.92941, 0.92941, 0.34902],
      uv: {
        textureSize: [64, 8],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [8, 0], framesPerSecond: 16, frames: 16, stretchToLifetime: true },
      },
    },
  },
});

export const bubbleSpurtMiddleParticle = defineParticle("dec:bubble_spurt_middle_particle", {}, {
  texture: "textures/particle/bubble",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 7 } },
  particle: {
    lifetime: ({ particle }) => 2 + particle.random[0] * 2,
    speed: 15,
    motion: { drag: 5 },
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.1),
        ({ particle }) => (0.05 + particle.random[0] * 0.1),
      ],
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const bubbleSpurtParticle = defineParticle("dec:bubble_spurt_particle", {}, {
  texture: "textures/particle/bubble",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 15 },
    shape: {
      kind: "box",
      halfDimensions: [2, 0, 2],
      direction: [() => (-1 + Math.random() * 2), 7, () => (-1 + Math.random() * 2)],
    },
  },
  particle: {
    lifetime: 3,
    speed: () => (12 + Math.random() * 3),
    motion: { acceleration: [0, -18, 0] },
    collision: { radius: 0.1, drag: 9, restitution: 0.5 },
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.3) * (1.0 - (particle.age / particle.lifetime)),
        ({ particle }) => (0.05 + particle.random[0] * 0.3) * (1.0 - (particle.age / particle.lifetime)),
      ],
      facing: "rotate_xyz",
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const bubbleSpurtSmallParticle = defineParticle("dec:bubble_spurt_small_particle", {}, {
  texture: "textures/particle/bubble",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 4 } },
  particle: {
    lifetime: ({ particle }) => 2 + particle.random[0] * 2,
    speed: 12,
    motion: { drag: 5 },
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.1),
        ({ particle }) => (0.05 + particle.random[0] * 0.1),
      ],
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const concentratedSoulBulletHitParticle = defineParticle("dec:concentrated_soul_bullet_hit_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: { kind: "box", halfDimensions: [0.3, 0.3, 0.3], surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 15,
    motion: { drag: 12 },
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

export const dampExplosionParticle = defineParticle("dec:damp_explosion_particle", {}, {
  texture: "textures/particle/damp_explosion_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 10 },
    shape: { kind: "box", offset: [0, 1, 0], halfDimensions: [1.5, 3, 1.5], direction: "outwards" },
  },
  particle: {
    lifetime: 1,
    speed: 3,
    motion: { drag: 3 },
    appearance: {
      size: [({ particle }) => 0.2 - particle.age * 0.2, ({ particle }) => 0.2 - particle.age * 0.2],
      facing: "rotate_xyz",
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const deepEnergyHitParticle = defineParticle("dec:deep_energy_hit_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: { kind: "box", halfDimensions: [0.3, 0.3, 0.3], surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 15,
    motion: { drag: 12 },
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

export const deepRangeParticle = defineParticle("dec:deep_range_particle", {}, {
  texture: "textures/particle/deep_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 50 },
    shape: { kind: "sphere", radius: 4, surface: true, direction: "outwards" },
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

export const enchantSpurtParticle = defineParticle("dec:enchant_spurt_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 50 } },
  particle: {
    lifetime: () => 20 / (1 + Math.random() * 4) + 0.1,
    speed: [
      () => 15 * (-1 + Math.random() * 2),
      () => 15 * (-1 + Math.random() * 2),
      () => 15 * (-1 + Math.random() * 2),
    ],
    motion: { acceleration: [0, 2, 0], drag: 1 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.1 + 0.04,
        ({ particle }) => particle.random[0] * 0.1 + 0.04,
      ],
      lit: true,
      color: [
        ({ particle }) => particle.random[2] * 0.54 + 0.36,
        ({ particle }) => particle.random[2] * 0.54 + 0.36,
        ({ particle }) => particle.random[2] * 0.6 + 0.4,
        1,
      ],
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

export const enderBombParticle = defineParticle("dec:ender_bomb_particle", {}, {
  texture: "textures/particle/ender_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 60 },
    shape: { kind: "sphere", offset: [0, 1, 0], radius: 2, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 14,
    spin: { speed: ({ particle }) => (particle.random[0] - 0.5) * 90 },
    motion: { drag: 5, angularAcceleration: 11 },
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.1 - particle.age * 0.04),
        ({ particle }) => (0.05 + particle.random[0] * 0.1 - particle.age * 0.04),
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const enderFuseParticle = defineParticle("dec:ender_fuse_particle", {}, {
  texture: "textures/particle/ender_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: { kind: "box", offset: [0, 1, 0], halfDimensions: [1, 2, 1], direction: "outwards" },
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

export const enderSpotParticle = defineParticle("dec:ender_spot_particle", {}, {
  texture: "textures/particle/ender_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 50 },
    shape: { kind: "box", offset: [0, 1.2, 0], halfDimensions: [2, 2.5, 2], direction: "outwards" },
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

export const enderSpurtParticle = defineParticle("dec:ender_spurt_particle", {}, {
  texture: "textures/particle/ender_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 40 },
    shape: { kind: "box", offset: [0, 1, 0], halfDimensions: [1, 2, 1], direction: "outwards" },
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

export const energyBallHitParticle = defineParticle("dec:energy_ball_hit_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: { kind: "box", halfDimensions: [0.3, 0.3, 0.3], surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 15,
    motion: { drag: 12 },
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

export const everlastingWinterBoxParticle = defineParticle("dec:everlasting_winter_box_particle", {}, {
  texture: "textures/particle/everlasting_winter_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 100 },
    shape: { kind: "box", halfDimensions: [6, 6, 6], surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 1,
    speed: 0,
    appearance: {
      size: [0.2, 0.2],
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

export const everlastingWinterExplodeParticle = defineParticle("dec:everlasting_winter_explode_particle", {}, {
  texture: "textures/particle/everlasting_winter_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 20 } },
  particle: {
    lifetime: 1,
    speed: 20,
    motion: { drag: 5 },
    appearance: {
      size: [0.2, 0.2],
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

export const everlastingWinterGatherParticle = defineParticle("dec:everlasting_winter_gather_particle", {}, {
  texture: "textures/particle/everlasting_winter_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: { kind: "sphere", offset: [0, 1, 0], radius: 3, surface: true, direction: "inwards" },
  },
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

export const everlastingWinterSpurtParticle = defineParticle("dec:everlasting_winter_spurt_particle", {}, {
  texture: "textures/particle/everlasting_winter_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 20 }, shape: { kind: "point", offset: [0, 1, 0] } },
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

export const eyeOfNatureWatchingParticle = defineParticle("dec:eye_of_nature_watching_particle", {}, {
  texture: "textures/particle/eye_of_nature_watching",
  material: "translucent",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: { kind: "sphere", radius: 6, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: () => (5 + Math.random() * 2),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.3 + particle.random[0] * 0.05 - particle.age * 0.02),
        ({ particle }) => (0.3 + particle.random[0] * 0.05 - particle.age * 0.02),
      ],
      facing: "rotate_xyz",
      uv: { textureSize: [8, 8], origin: [1, 1], size: [8, 8] },
    },
  },
});

export const firePoweringParticle = defineParticle("dec:fire_powering_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 10 },
    shape: { kind: "sphere", offset: [0, 0.5, 0], radius: 3, surface: true, direction: "inwards" },
  },
  particle: {
    lifetime: 1,
    speed: 0.001,
    motion: { drag: -11.3 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.5 + 0.05,
        ({ particle }) => particle.random[0] * 0.5 + 0.05,
      ],
      uv: { textureSize: [128, 128], origin: [0, 24], size: [8, 8] },
    },
  },
});

export const fireSpurtParticle = defineParticle("dec:fire_spurt_particle", {}, {
  texture: "textures/particle/fire_wake",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 40 } },
  particle: {
    lifetime: () => 4 / (1 + Math.random() * 4) + 0.1,
    speed: [
      () => 15 * (-1 + Math.random() * 2),
      () => 15 * (-1 + Math.random() * 2),
      () => 15 * (-1 + Math.random() * 2),
    ],
    motion: { acceleration: [0, 2, 0], drag: 4 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * particle.random[1] * 0.6 + 0.1,
        ({ particle }) => particle.random[0] * particle.random[1] * 0.6 + 0.1,
      ],
      lit: true,
      color: [
        ({ particle }) => particle.random[0] * 0.3 + 0.7,
        ({ particle }) => particle.random[0] * 0.3 + 0.7,
        ({ particle }) => particle.random[0] * 0.3 + 0.7,
        0,
      ],
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const fireSpurtSmallParticle = defineParticle("dec:fire_spurt_small_particle", {}, {
  texture: "textures/particle/fire_wake",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 10 } },
  particle: {
    lifetime: () => 3 / (1 + Math.random() * 2) + 0.1,
    speed: [
      () => 15 * (-1 + Math.random() * 2),
      () => 15 * (-1 + Math.random() * 2),
      () => 15 * (-1 + Math.random() * 2),
    ],
    motion: { acceleration: [0, 2, 0], drag: 7 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * particle.random[1] * 0.3 + 0.1,
        ({ particle }) => particle.random[0] * particle.random[1] * 0.3 + 0.1,
      ],
      lit: true,
      color: [
        ({ particle }) => particle.random[0] * 0.3 + 0.7,
        ({ particle }) => particle.random[0] * 0.3 + 0.7,
        ({ particle }) => particle.random[0] * 0.3 + 0.7,
        0,
      ],
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const flintlockSmokeParticle = defineParticle("dec:flintlock_smoke_particle", {}, {
  texture: "textures/particle/flintlock_smoke_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 15 },
    shape: { kind: "sphere", radius: 0.5, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: ({ particle }) => 1 + particle.random[0],
    motion: { acceleration: [0, 2, 0], drag: 2 },
    collision: { radius: 0.1 },
    appearance: {
      size: [0.2, 0.2],
      facing: "rotate_xyz",
      uv: {
        textureSize: [8, 64],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 8, frames: 8, stretchToLifetime: true },
      },
    },
  },
});

export const flowerGhostBlockParticle = defineParticle("dec:flower_ghost_block_particle", {}, {
  texture: "textures/particle/flower_ghost_block",
  material: "translucent",
  emitter: { rate: { kind: "instant", count: 5 } },
  particle: {
    lifetime: 3,
    motion: { drag: 2 },
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.017),
        ({ particle }) => (0.05 + particle.random[0] * 0.05 - particle.age * 0.017),
      ],
      facing: "rotate_xyz",
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const frozenAttackParticle = defineParticle("dec:frozen_attack_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 25 },
    duration: 0.15,
    shape: { kind: "sphere", offset: [0, 1, 0], radius: 3, surface: true, direction: "inwards" },
  },
  particle: {
    lifetime: () => 4.0 + (Math.random() * 0.6),
    speed: () => (35 + Math.random() * 10),
    motion: { drag: 10 },
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05),
      ],
      lit: true,
      color: {
        interpolant: ({ particle }) => particle.random[1],
        gradient: {
          "0.0": "#ff40803b",
          "0.25": "#ff459999",
          "0.5": "#ff6ebab5",
          "0.75": "#ffa8fafc",
          "1.0": "#ffa8e3fc",
        },
      },
      uv: {
        textureSize: [128, 128],
        origin: [0, 88],
        size: [8, 8],
        flipbook: { step: [8, 0], framesPerSecond: 8, frames: 8, stretchToLifetime: true },
      },
    },
  },
});

export const frozenLaserSmallParticle = defineParticle("dec:frozen_laser_small_particle", {}, {
  texture: "textures/particle/frozen_laser_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    duration: 3,
    shape: { kind: "point", offset: [0, ({ emitter }) => -3 + emitter.age * 10, 0] },
  },
  particle: {
    lifetime: 0.5,
    speed: 0,
    appearance: {
      size: [0.7, 800],
      facing: "rotate_y",
      uv: {
        textureSize: [16, 48],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 3, frames: 3, stretchToLifetime: true },
      },
    },
  },
});

export const frozenShieldParticle = defineParticle("dec:frozen_shield_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 48 },
    duration: 0.15,
    shape: {
      kind: "point",
      offset: [0, 1, 0],
      direction: [
        () => (-1 + Math.random() * 2),
        () => (-1 + Math.random() * 2),
        () => (-1 + Math.random() * 2),
      ],
    },
  },
  particle: {
    lifetime: () => 4.0 + (Math.random() * 0.6),
    speed: () => (10 + Math.random() * 25),
    motion: { drag: 10 },
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] * 0.05),
        ({ particle }) => (0.05 + particle.random[0] * 0.05),
      ],
      lit: true,
      color: {
        interpolant: ({ particle }) => particle.random[1],
        gradient: {
          "0": [0.25, 0.5, 0.23, 1],
          "1": [0.66, 0.89, 0.99, 1],
          "0.25": [0.27, 0.6, 0.6, 1],
          "0.5": [0.43, 0.73, 0.71, 1],
          "0.75": [0.66, 0.98, 0.99, 1],
        },
      },
      uv: {
        textureSize: [128, 128],
        origin: [0, 88],
        size: [8, 8],
        flipbook: { step: [8, 0], framesPerSecond: 8, frames: 8, stretchToLifetime: true },
      },
    },
  },
});

export const gasBombParticle = defineParticle("dec:gas_bomb_particle", {}, {
  texture: "textures/particle/gas_bomb_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 250 },
    shape: { kind: "sphere", offset: [0, 0.5, 0], radius: 2, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: ({ particle }) => 10 + particle.random[3] * 7,
    speed: ({ particle }) => particle.random[2] * 6,
    motion: { acceleration: [0, 0.1, 0], drag: 2.2 },
    collision: { radius: 0.5, restitution: 0.1 },
    appearance: {
      size: [
        ({ particle }) => 0.7 + particle.random[0] * 0.5,
        ({ particle }) => 0.7 + particle.random[0] * 0.5,
      ],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 256],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 1, frames: 16, stretchToLifetime: true },
      },
    },
  },
});

export const ghostSpurtSlowParticle = defineParticle("dec:ghost_spurt_slow_particle", {}, {
  texture: "textures/particle/ghost",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: {
      kind: "point",
      offset: [0, 0.5, 0],
      direction: [
        () => (-1 + Math.random() * 2),
        () => (-1 + Math.random() * 2),
        () => (-1 + Math.random() * 2),
      ],
    },
  },
  particle: {
    lifetime: ({ particle }) => particle.random[1] * 5,
    motion: { acceleration: [0, 0.2, 0], drag: 1 },
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] *0.05) * (particle.lifetime - 0.5 * particle.age),
        ({ particle }) => (0.05 + particle.random[0] *0.05) * (particle.lifetime - 0.5 * particle.age),
      ],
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

export const ghostSpurtParticle = defineParticle("dec:ghost_spurt_particle", {}, {
  texture: "textures/particle/ghost",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 10 },
    shape: {
      kind: "point",
      offset: [0, 0.5, 0],
      direction: [
        () => (-1 + Math.random() * 2),
        () => (-1 + Math.random() * 2),
        () => (-1 + Math.random() * 2),
      ],
    },
  },
  particle: {
    lifetime: ({ particle }) => particle.random[1] * 5,
    motion: { acceleration: [0, 0.2, 0], drag: 1 },
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] *0.05) * (particle.lifetime - 0.5 * particle.age),
        ({ particle }) => (0.05 + particle.random[0] *0.05) * (particle.lifetime - 0.5 * particle.age),
      ],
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

export const ghostSpurtBigParticle = defineParticle("dec:ghost_spurt_big_particle", {}, {
  texture: "textures/particle/ghost",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 40 },
    shape: {
      kind: "point",
      offset: [0, 0.5, 0],
      direction: [
        () => (-1 + Math.random() * 2),
        () => (-1 + Math.random() * 2),
        () => (-1 + Math.random() * 2),
      ],
    },
  },
  particle: {
    lifetime: ({ particle }) => particle.random[1] * 5,
    speed: 1.5,
    motion: { acceleration: [0, 0.2, 0], drag: 1 },
    appearance: {
      size: [
        ({ particle }) => (0.05 + particle.random[0] *0.05) * (particle.lifetime - 0.5 * particle.age),
        ({ particle }) => (0.05 + particle.random[0] *0.05) * (particle.lifetime - 0.5 * particle.age),
      ],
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

export const goldenEnergyBallHitParticle = defineParticle("dec:golden_energy_ball_hit_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: { kind: "box", halfDimensions: [0.3, 0.3, 0.3], surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 15,
    motion: { drag: 12 },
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

export const hostOfDeepSpawnParticle = defineParticle("dec:host_of_deep_spawn_particle", {}, {
  texture: "textures/particle/deep_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 300 },
    shape: {
      kind: "box",
      offset: [0, 2, 0],
      halfDimensions: [1.5, 2.5, 1.5],
      direction: "outwards",
    },
  },
  particle: {
    lifetime: 1.5,
    speed: 0,
    appearance: {
      size: [({ particle }) => 0.2 - particle.age * 0.12, ({ particle }) => 0.2 - particle.age * 0.12],
      facing: "rotate_xyz",
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const hostOfDeepTipParticle = defineParticle("dec:host_of_deep_tip_particle", {}, {
  texture: "textures/particle/deep_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 10 },
    shape: {
      kind: "box",
      offset: [0, 2, 0],
      halfDimensions: [1.5, 2.5, 1.5],
      direction: "outwards",
    },
  },
  particle: {
    lifetime: 1.5,
    speed: 0,
    appearance: {
      size: [({ particle }) => 0.2 - particle.age * 0.12, ({ particle }) => 0.2 - particle.age * 0.12],
      facing: "rotate_xyz",
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const lapisBulletBoomParticle = defineParticle("dec:lapis_bullet_boom_particle", {}, {
  texture: "textures/particle/lapis_bullet_boom",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 } },
  particle: {
    lifetime: 0.2,
    speed: 0,
    appearance: {
      size: [({ particle }) => 0.2 + particle.age * 5, ({ particle }) => 0.2 + particle.age * 5],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 64],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 4, frames: 4, stretchToLifetime: true },
      },
    },
  },
});

export const lavaSpurtParticle = defineParticle("dec:lava_spurt_particle", {}, {
  texture: "textures/particle/lava_spurt_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 10 } },
  particle: {
    lifetime: ({ particle }) => 2 + particle.random[0] * 2,
    speed: 12,
    motion: { drag: 5 },
    appearance: {
      size: [
        ({ particle }) => (particle.age < 0.1 ? ((-0.68 * ((particle.age - 0) / 0.1) + 1.04) * ((particle.age - 0) / 0.1) + 0) * ((particle.age - 0) / 0.1) + 0 : particle.age < 0.23 ? ((-0.395 * ((particle.age - 0.1) / 0.13) + 0.573) * ((particle.age - 0.1) / 0.13) + 0.052) * ((particle.age - 0.1) / 0.13) + 0.36 : particle.age < 0.46 ? ((0.0315 * ((particle.age - 0.23) / 0.23) - 0.0645) * ((particle.age - 0.23) / 0.23) + 0.023) * ((particle.age - 0.23) / 0.23) + 0.59 : particle.age < 0.98 ? ((1.134 * ((particle.age - 0.46) / 0.52) - 1.688) * ((particle.age - 0.46) / 0.52) - 0.026) * ((particle.age - 0.46) / 0.52) + 0.58 : 0),
        ({ particle }) => (particle.age < 0.1 ? ((-0.68 * ((particle.age - 0) / 0.1) + 1.04) * ((particle.age - 0) / 0.1) + 0) * ((particle.age - 0) / 0.1) + 0 : particle.age < 0.23 ? ((-0.395 * ((particle.age - 0.1) / 0.13) + 0.573) * ((particle.age - 0.1) / 0.13) + 0.052) * ((particle.age - 0.1) / 0.13) + 0.36 : particle.age < 0.46 ? ((0.0315 * ((particle.age - 0.23) / 0.23) - 0.0645) * ((particle.age - 0.23) / 0.23) + 0.023) * ((particle.age - 0.23) / 0.23) + 0.59 : particle.age < 0.98 ? ((1.134 * ((particle.age - 0.46) / 0.52) - 1.688) * ((particle.age - 0.46) / 0.52) - 0.026) * ((particle.age - 0.46) / 0.52) + 0.58 : 0),
      ],
      facing: "rotate_xyz",
      uv: {
        textureSize: [8, 32],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 8, frames: 8, stretchToLifetime: true },
      },
    },
  },
});

export const leavesEssenceParticle = defineParticle("dec:leaves_essence_particle", {}, {
  texture: "textures/particle/leaves_essence",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: { kind: "sphere", radius: 0.01, direction: "outwards" },
  },
  particle: {
    lifetime: 3,
    speed: 0,
    appearance: {
      size: [({ particle }) => 0.14 - particle.age * 0.04, ({ particle }) => 0.14 - particle.age * 0.04],
      lit: true,
      uv: {
        textureSize: [8, 16],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 3, frames: 2, loop: true },
      },
    },
  },
});

export const magicDecreaseParticle = defineParticle("dec:magic_decrease_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 2 },
    shape: { kind: "sphere", offset: [0, 0.7, 0], radius: 3, surface: true, direction: "inwards" },
  },
  particle: {
    lifetime: 1,
    speed: 0.5,
    motion: { drag: -2.4 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
      color: [0, 0, 0, 1],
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

export const magicIncreaseParticle = defineParticle("dec:magic_increase_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 2 },
    shape: { kind: "sphere", offset: [0, 0.7, 0], radius: 3, surface: true, direction: "inwards" },
  },
  particle: {
    lifetime: 1,
    speed: 0.5,
    motion: { drag: -2.4 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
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

export const nightmareBlockParticle = defineParticle("dec:nightmare_block_particle", {}, {
  texture: "textures/particle/nightmare_block",
  material: "translucent",
  emitter: { rate: { kind: "instant", count: 2 } },
  particle: {
    lifetime: 3,
    speed: 3,
    motion: { drag: 2 },
    appearance: {
      size: [
        ({ particle }) => (0.07 + particle.random[0] * 0.05 - particle.age * 0.017),
        ({ particle }) => (0.07 + particle.random[0] * 0.05 - particle.age * 0.017),
      ],
      facing: "rotate_xyz",
      uv: {
        textureSize: [8, 16],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 2, frames: 2, loop: true },
      },
    },
  },
});

export const nightmareBlockSpawnParticle = defineParticle("dec:nightmare_block_spawn_particle", {}, {
  texture: "textures/particle/nightmare_block",
  material: "translucent",
  emitter: { rate: { kind: "instant", count: 2 } },
  particle: {
    lifetime: 3,
    speed: 3,
    motion: { drag: 2 },
    appearance: {
      size: [
        ({ particle }) => (0.07 + particle.random[0] * 0.05 - particle.age * 0.017),
        ({ particle }) => (0.07 + particle.random[0] * 0.05 - particle.age * 0.017),
      ],
      facing: "rotate_xyz",
      uv: {
        textureSize: [8, 16],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 2, frames: 2, loop: true },
      },
    },
  },
});

export const nightmareRayParticle = defineParticle("dec:nightmare_ray_particle", {}, {
  texture: "textures/particle/nightmare_block",
  material: "additive",
  emitter: { rate: { kind: "instant", count: 1 } },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.07 + particle.random[0] * 0.05 - particle.age * 0.017),
        ({ particle }) => (0.07 + particle.random[0] * 0.05 - particle.age * 0.017),
      ],
      facing: "rotate_xyz",
      lit: true,
      uv: {
        textureSize: [8, 16],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 2, frames: 2, loop: true },
      },
    },
  },
});

export const nightmareSporeParticle = defineParticle("dec:nightmare_spore_particle", {}, {
  texture: "textures/particle/nightmare_block",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 1 } },
  particle: {
    lifetime: 0.6,
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => (0.07 + particle.random[0] * 0.05 - particle.age * 0.017),
        ({ particle }) => (0.07 + particle.random[0] * 0.05 - particle.age * 0.017),
      ],
      facing: "rotate_xyz",
      lit: true,
      uv: {
        textureSize: [8, 16],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 2, frames: 2, loop: true },
      },
    },
  },
});

export const poisonSpitParticle = defineParticle("dec:poison_spit_particle", {}, {
  texture: "textures/particle/poison_spit",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: {
      kind: "point",
      direction: [
        () => (-0.05 + Math.random() * 0.1),
        () => (-0.05 + Math.random() * 0.1),
        () => (-0.05 + Math.random() * 0.1),
      ],
    },
  },
  particle: {
    lifetime: () => 4 / (1 + Math.random() * 4) + 0.1,
    speed: [() => (-0.25 + Math.random() * 0.5), 0.6, () => (-0.25 + Math.random() * 0.5)],
    collision: { radius: 0.1, drag: 10, restitution: 0.1 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * particle.random[1] * 0.6 + 0.1,
        ({ particle }) => particle.random[0] * particle.random[1] * 0.6 + 0.1,
      ],
      lit: true,
      color: [
        ({ particle }) => particle.random[0] * 0.3 + 0.7,
        ({ particle }) => particle.random[0] * 0.3 + 0.7,
        ({ particle }) => particle.random[0] * 0.3 + 0.7,
        0,
      ],
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const pureEnergyBallHitParticle = defineParticle("dec:pure_energy_ball_hit_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: { kind: "box", halfDimensions: [0.3, 0.3, 0.3], surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 15,
    motion: { drag: 12 },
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

export const smokeBombParticle = defineParticle("dec:smoke_bomb_particle", {}, {
  texture: "textures/particle/smoke_bomb_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 250 },
    shape: { kind: "sphere", offset: [0, 0.5, 0], radius: 2, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: ({ particle }) => 10 + particle.random[3] * 7,
    speed: ({ particle }) => particle.random[2] * 6,
    motion: { acceleration: [0, 0.1, 0], drag: 2.2 },
    collision: { radius: 0.5, restitution: 0.1 },
    appearance: {
      size: [
        ({ particle }) => 0.7 + particle.random[0] * 0.5,
        ({ particle }) => 0.7 + particle.random[0] * 0.5,
      ],
      facing: "rotate_xyz",
      uv: {
        textureSize: [16, 256],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 1, frames: 16, stretchToLifetime: true },
      },
    },
  },
});

export const starSpurtParticle = defineParticle("dec:star_spurt_particle", {}, {
  texture: "textures/particle/star_spurt_particle",
  material: "cutout",
  emitter: { rate: { kind: "instant", count: 5 } },
  particle: {
    lifetime: ({ particle }) => 2.3 + particle.random[0] * 2,
    speed: 15,
    motion: { drag: 5 },
    appearance: {
      size: [
        ({ particle }) => (particle.age < 0.1 ? ((-0.68 * ((particle.age - 0) / 0.1) + 1.04) * ((particle.age - 0) / 0.1) + 0) * ((particle.age - 0) / 0.1) + 0 : particle.age < 0.23 ? ((-0.395 * ((particle.age - 0.1) / 0.13) + 0.573) * ((particle.age - 0.1) / 0.13) + 0.052) * ((particle.age - 0.1) / 0.13) + 0.36 : particle.age < 0.46 ? ((0.0315 * ((particle.age - 0.23) / 0.23) - 0.0645) * ((particle.age - 0.23) / 0.23) + 0.023) * ((particle.age - 0.23) / 0.23) + 0.59 : particle.age < 0.98 ? ((1.134 * ((particle.age - 0.46) / 0.52) - 1.688) * ((particle.age - 0.46) / 0.52) - 0.026) * ((particle.age - 0.46) / 0.52) + 0.58 : 0),
        ({ particle }) => (particle.age < 0.1 ? ((-0.68 * ((particle.age - 0) / 0.1) + 1.04) * ((particle.age - 0) / 0.1) + 0) * ((particle.age - 0) / 0.1) + 0 : particle.age < 0.23 ? ((-0.395 * ((particle.age - 0.1) / 0.13) + 0.573) * ((particle.age - 0.1) / 0.13) + 0.052) * ((particle.age - 0.1) / 0.13) + 0.36 : particle.age < 0.46 ? ((0.0315 * ((particle.age - 0.23) / 0.23) - 0.0645) * ((particle.age - 0.23) / 0.23) + 0.023) * ((particle.age - 0.23) / 0.23) + 0.59 : particle.age < 0.98 ? ((1.134 * ((particle.age - 0.46) / 0.52) - 1.688) * ((particle.age - 0.46) / 0.52) - 0.026) * ((particle.age - 0.46) / 0.52) + 0.58 : 0),
      ],
      facing: "rotate_xyz",
      uv: {
        textureSize: [8, 32],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 8, frames: 8, stretchToLifetime: true },
      },
    },
  },
});

export const stickyAshParticle = defineParticle("dec:sticky_ash_particle", {}, {
  texture: "textures/particle/sticky_ash_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 50 },
    duration: 10,
    shape: { kind: "sphere", radius: 2.5, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 2,
    motion: { acceleration: [0, 0.2, 0], drag: 3 },
    collision: { radius: 0.1 },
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
        flipbook: { step: [0, 8], framesPerSecond: 2, frames: 2, stretchToLifetime: true },
      },
    },
  },
});

export const streamEnergyBallHitParticle = defineParticle("dec:stream_energy_ball_hit_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 20 },
    shape: { kind: "box", halfDimensions: [0.3, 0.3, 0.3], surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 15,
    motion: { drag: 12 },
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

export const summonStaffSpawn = defineParticle("dec:summon_staff_spawn", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 10 },
    shape: { kind: "sphere", radius: 4, surface: true, direction: "inwards" },
  },
  particle: {
    lifetime: 1,
    speed: 30,
    motion: { drag: 7 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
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

export const summonStaffSpawnDisappear = defineParticle("dec:summon_staff_spawn_disappear", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 10 },
    shape: { kind: "sphere", radius: 0.1, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 1,
    speed: 15,
    motion: { drag: 7 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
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

export const villagePortalSpurtParticle = defineParticle("dec:village_portal_spurt_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 30 },
    shape: {
      kind: "box",
      offset: [0, 3, 0],
      halfDimensions: [1.5, 3, 1.5],
      direction: [() => Math.random() * 0.02, () => Math.random() * 0.02, () => Math.random() * 0.02],
    },
  },
  particle: {
    lifetime: () => (1 + Math.random() * 4),
    speed: 0,
    motion: {
      acceleration: [
        () => (-0.02 + Math.random() * 0.04),
        () => (-0.02 + Math.random() * 0.04),
        () => (-0.02 + Math.random() * 0.04),
      ],
    },
    appearance: {
      size: [0.14, 0.14],
      lit: true,
      uv: { textureSize: [128, 128], origin: [16, 40], size: [8, 8] },
    },
  },
});

export const whiteStarParticle = defineParticle("dec:white_star_particle", {}, {
  texture: "textures/particle/white_star",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 1 },
    shape: {
      kind: "point",
      direction: [
        () => (-0.1 + Math.random() * 0.2),
        () => (0.1 + Math.random() * 0.9),
        () => (-0.1 + Math.random() * 0.2),
      ],
    },
  },
  particle: {
    lifetime: () => (0.5 + Math.random() * 1.5),
    speed: () => (5 + Math.random() * 5),
    motion: {
      acceleration: [
        ({ particle }) => (particle.random[0] * 5.0 - 2.5),
        -15,
        ({ particle }) => (particle.random[1] * 5.0 - 2.5),
      ],
    },
    collision: { radius: 0.1, drag: 50, restitution: 0.1 },
    appearance: {
      size: [
        ({ frameAlpha, particle }) =>
          (particle.random[2] * 0.15 + 0.025) * (1 - Math.pow((particle.age + frameAlpha) / particle.lifetime, 2)),
        ({ frameAlpha, particle }) =>
          (particle.random[2] * 0.15 + 0.025) * (1 - Math.pow((particle.age + frameAlpha) / particle.lifetime, 2)),
      ],
      lit: true,
      uv: { textureSize: [16, 16], origin: [0, 0], size: [16, 16] },
    },
  },
});

export const winterEnergyHitParticle = defineParticle("dec:winter_energy_hit_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 30 },
    shape: { kind: "box", halfDimensions: [0.3, 0.3, 0.3], surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 2,
    speed: 20,
    motion: { drag: 12 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
      color: {
        interpolant: ({ particle }) => particle.age / particle.lifetime,
        gradient: { "0.0": "#FF92B9FE", "1.0": "#FFFFFFFF" },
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

export const woodArmorMagicIncreaseParticle = defineParticle("dec:wood_armor_magic_increase_particle", {}, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 50 },
    shape: { kind: "sphere", offset: [0, 0.7, 0], radius: 3, surface: true, direction: "inwards" },
  },
  particle: {
    lifetime: 1,
    speed: 0.5,
    motion: { drag: -2.4 },
    appearance: {
      size: [
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
        ({ particle }) => particle.random[0] * 0.05 + 0.05,
      ],
      color: [0.56863, 0.44314, 0.25882, 1],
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

export const zombieFishCloudParticle = defineParticle("dec:zombie_fish_cloud_particle", {}, {
  texture: "textures/particle/radiate_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "instant", count: 50 },
    shape: { kind: "sphere", radius: 3, direction: "outwards" },
  },
  particle: {
    lifetime: () => (1 + Math.random()),
    speed: 0,
    appearance: {
      size: [({ particle }) => (2 - particle.age)/5, ({ particle }) => (2 - particle.age)/5],
      facing: "rotate_xyz",
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

// The current blast call has no archived particle definition. Use the local explosion sprite.
export const nukeBlast = defineParticle("dec:nuke_blast", {}, {
  texture: "textures/particle/damp_explosion_particle",
  material: "translucent",
  emitter: {
    rate: { kind: "instant", count: 160 },
    shape: { kind: "sphere", radius: 3, direction: "outwards" },
  },
  particle: {
    lifetime: ({ particle }) => 1.5 + particle.random[0],
    speed: ({ particle }) => 12 + 20 * particle.random[1],
    motion: { acceleration: [0, 3, 0], drag: 1.5 },
    appearance: {
      size: [
        ({ particle }) => 0.3 + particle.age * 1.2,
        ({ particle }) => 0.3 + particle.age * 1.2,
      ],
      color: [1, 0.8, 0.55, ({ particle }) => 1 - particle.age / particle.lifetime],
    },
  },
});
