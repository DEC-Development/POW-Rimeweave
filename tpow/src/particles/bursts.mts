import { defineParticle } from "@dec-development/rimeweave/particles";

export const ashSwordPhantomParticle = defineParticle("wb:ash_sword_phantom_particle", {}, {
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

export const everlastingWinterExplodeParticle = defineParticle("wb:everlasting_winter_explode_particle", {}, {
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

export const starSpurtParticle = defineParticle("wb:star_spurt_particle", {}, {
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
