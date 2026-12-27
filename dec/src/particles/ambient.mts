import { defineParticle } from "@dec-development/rimeweave/particles";

export const ashCageHugeParticle = defineParticle("dec:ash_cage_huge_particle", {}, {
  texture: "textures/particle/ash_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "steady", perSecond: 70, maxParticles: 1000 },
    loop: { activeTicks: 200, cycles: 1 },
    shape: { kind: "sphere", offset: [0, 10, 0], radius: 40, direction: "outwards" },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    motion: { acceleration: [0, 1.5, 0] },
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

export const ashCageSmallParticle = defineParticle("dec:ash_cage_small_particle", {}, {
  texture: "textures/particle/ash_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "steady", perSecond: 5, maxParticles: 50 },
    loop: { activeTicks: 200, cycles: 1 },
    shape: {
      kind: "box",
      offset: [0, 0.3, 0],
      halfDimensions: [1.3, 1.3, 1.3],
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

export const bloodSporeBallParticle = defineParticle("dec:blood_spore_ball_particle", {}, {
  texture: "textures/particle/blood_spore_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "steady", perSecond: 10, maxParticles: 100 },
    loop: { activeTicks: 20, cycles: 1 },
    shape: { kind: "sphere", offset: [0, 1, 0], radius: 4, surface: true, direction: "outwards" },
  },
  particle: {
    lifetime: 1,
    speed: 0,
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

export const bloodSporeSeepParticle = defineParticle("dec:blood_spore_seep_particle", {}, {
  texture: "textures/particle/blood_spore_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "steady", perSecond: 2, maxParticles: 100 },
    loop: { activeTicks: 20, cycles: 1 },
    shape: {
      kind: "point",
      offset: [0, 1, 0],
      direction: [
        () => (-1 + Math.random() * 2),
        () => (-0.1 + Math.random() * 1.1),
        () => (-1 + Math.random() * 2),
      ],
    },
  },
  particle: {
    lifetime: 1,
    speed: 3,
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

export const bubbleRingParticle = defineParticle("dec:bubble_ring_particle", {}, {
  texture: "textures/particle/bubble",
  material: "cutout",
  emitter: {
    rate: { kind: "steady", perSecond: 40, maxParticles: 200 },
    shape: {
      kind: "point",
      offset: [
        ({ emitter }) => (1.5 + 2.5 * emitter.random[0]) * Math.cos(((360 * emitter.random[1]) + emitter.age * 360) * (Math.PI / 180)),
        ({ emitter }) => (1.3 * emitter.random[2]),
        ({ emitter }) => (1.5 + 2.5 * emitter.random[0]) * Math.sin(((360 * emitter.random[1]) + emitter.age * 360) * (Math.PI / 180)),
      ],
    },
  },
  particle: {
    lifetime: 0.4,
    speed: 0,
    appearance: {
      size: [({ particle }) => 2 * (0.4 - particle.age), ({ particle }) => 2 * (0.4 - particle.age)],
      facing: "rotate_xyz",
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const bubbleVortexParticle = defineParticle("dec:bubble_vortex_particle", {}, {
  texture: "textures/particle/bubble",
  material: "cutout",
  emitter: {
    rate: { kind: "steady", perSecond: 10, maxParticles: 100 },
    shape: {
      kind: "point",
      offset: [
        ({ emitter }) => Math.cos(((360 * emitter.random[0]) + emitter.age * 240) * (Math.PI / 180)) * (1.5 + 1.8 * emitter.random[1]),
        ({ emitter }) => emitter.age * ( 3 - (-1 + Math.random() * 2)),
        ({ emitter }) => Math.sin(((360 * emitter.random[0]) + emitter.age * 240) * (Math.PI / 180)) * (1.5 + 1.8 * emitter.random[1]),
      ],
    },
  },
  particle: {
    lifetime: ({ emitter }) => (1 + emitter.random[2]),
    appearance: {
      size: [
        ({ particle }) => (0.75 * Math.pow(1 - particle.age / particle.lifetime, 0.08)) * 0.2,
        ({ particle }) => (0.75 * Math.pow(1 - particle.age / particle.lifetime, 0.08)) * 0.2,
      ],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const copperBattleaxeRingParticle = defineParticle("dec:copper_battleaxe_ring_particle", {}, {
  texture: "textures/particle/copper_battleaxe_ring_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "steady", perSecond: 40, maxParticles: 200 },
    shape: {
      kind: "point",
      offset: [
        ({ emitter }) => (1.1 + 1.7 * emitter.random[0]) * Math.cos(((360 * emitter.random[1]) + emitter.age * 360) * (Math.PI / 180)),
        ({ emitter }) => (1.3 * emitter.random[2]),
        ({ emitter }) => (1.1 + 1.7 * emitter.random[0]) * Math.sin(((360 * emitter.random[1]) + emitter.age * 360) * (Math.PI / 180)),
      ],
    },
  },
  particle: {
    lifetime: 0.4,
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => 1.5 * (0.4 - 0.6 * particle.age),
        ({ particle }) => 1.5 * (0.4 - 0.6 * particle.age),
      ],
      facing: "rotate_xyz",
      uv: {
        textureSize: [8, 32],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 4, frames: 4, stretchToLifetime: true },
      },
    },
  },
});

export const enderBreathParticle = defineParticle("dec:ender_breath_particle", {}, {
  texture: "textures/particle/ender_breath_particle",
  material: "translucent",
  emitter: { rate: { kind: "steady", perSecond: 5, maxParticles: 50 } },
  particle: {
    lifetime: 8,
    spin: { speed: 320 },
    appearance: {
      size: [0.5, 0.5],
      facing: "rotate_xyz",
      color: [1, 1, 1, 0.6],
      uv: {
        textureSize: [16, 128],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 8, frames: 8, stretchToLifetime: true },
      },
    },
  },
});

export const enderBreathFireballParticle = defineParticle("dec:ender_breath_fireball_particle", {}, {
  texture: "textures/particle/ender_breath_particle",
  material: "translucent",
  // trailParticle 每刻触发一次，单次一粒对应原挂载发射器的每秒 20 粒。
  emitter: { rate: { kind: "instant", count: 1 } },
  particle: {
    lifetime: 0.5,
    spin: { speed: 320 },
    appearance: {
      size: [0.3, 0.3],
      facing: "rotate_xyz",
      color: [1, 1, 1, 0.6],
      uv: {
        textureSize: [16, 128],
        origin: [0, 0],
        size: [16, 16],
        flipbook: { step: [0, 16], framesPerSecond: 8, frames: 8, stretchToLifetime: true },
      },
    },
  },
});

export const frozenCageHugeParticle = defineParticle("dec:frozen_cage_huge_particle", {}, {
  texture: "textures/particle/blizzard_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "steady", perSecond: 100, maxParticles: 1000 },
    loop: { activeTicks: 100, cycles: 1 },
    shape: {
      kind: "point",
      offset: [
        ({ particle }) => (35 * particle.random[3]) * Math.cos(((359 * particle.random[1])) * (Math.PI / 180)),
        ({ particle }) => (384 * particle.random[2]),
        ({ particle }) => (35 * particle.random[3]) * Math.sin(((359 * particle.random[1])) * (Math.PI / 180)),
      ],
    },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    motion: { acceleration: [0, -1.5, 0] },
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

export const frozenCageSmallParticle = defineParticle("dec:frozen_cage_small_particle", {}, {
  texture: "textures/particle/blizzard_wake",
  material: "cutout",
  emitter: {
    rate: { kind: "steady", perSecond: 5, maxParticles: 50 },
    loop: { activeTicks: 100, cycles: 1 },
    shape: {
      kind: "box",
      offset: [0, 0.3, 0],
      halfDimensions: [1.3, 1.3, 1.3],
      surface: true,
      direction: "outwards",
    },
  },
  particle: {
    lifetime: () => (0.6 + Math.random() * 1.4),
    speed: 0,
    motion: { acceleration: [0, -1.5, 0] },
    collision: { radius: 0.1 },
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

export const particlesFlyiceblock = defineParticle("dec:particles_flyiceblock", {}, {
  texture: "textures/particle/particles_ice",
  material: "translucent",
  emitter: { rate: { kind: "steady", perSecond: 5, maxParticles: 10 }, duration: 10 },
  particle: {
    lifetime: () => (5 + Math.random() * 0),
    speed: 0,
    appearance: {
      size: [0.2, 0.2],
      lit: true,
      color: [1, 1, 1, 0.43922],
      uv: {
        textureSize: [128, 128],
        origin: [64, 16],
        size: [8, 8],
        flipbook: {
          step: [-8, 0],
          framesPerSecond: 64,
          frames: 64,
          stretchToLifetime: true,
          loop: true,
        },
      },
    },
  },
});

export const steelBattleaxeRingParticle = defineParticle("dec:steel_battleaxe_ring_particle", {}, {
  texture: "textures/particle/steel_battleaxe_ring_particle",
  material: "cutout",
  emitter: {
    rate: { kind: "steady", perSecond: 40, maxParticles: 200 },
    shape: {
      kind: "point",
      offset: [
        ({ emitter }) => (1.1 + 1.7 * emitter.random[0]) * Math.cos(((360 * emitter.random[1]) + emitter.age * 360) * (Math.PI / 180)),
        ({ emitter }) => (1.3 * emitter.random[2]),
        ({ emitter }) => (1.1 + 1.7 * emitter.random[0]) * Math.sin(((360 * emitter.random[1]) + emitter.age * 360) * (Math.PI / 180)),
      ],
    },
  },
  particle: {
    lifetime: 0.4,
    speed: 0,
    appearance: {
      size: [
        ({ particle }) => 1.5 * (0.4 - 0.6 * particle.age),
        ({ particle }) => 1.5 * (0.4 - 0.6 * particle.age),
      ],
      facing: "rotate_xyz",
      uv: {
        textureSize: [8, 32],
        origin: [0, 0],
        size: [8, 8],
        flipbook: { step: [0, 8], framesPerSecond: 4, frames: 4, stretchToLifetime: true },
      },
    },
  },
});
