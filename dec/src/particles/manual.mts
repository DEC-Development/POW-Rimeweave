import { defineParticle } from "@dec-development/rimeweave/particles";

export const bubbleLineParticle = defineParticle("dec:bubble_line_particle", { count: 1 }, {
  texture: "textures/particle/bubble",
  material: "cutout",
  emitter: {
    rate: { kind: "manual", count: ({ vars }) => vars.count, maxParticles: 1000 },
    shape: { kind: "point", direction: [0, 1, 0] },
  },
  particle: {
    lifetime: 9,
    speed: () => 0.5 + Math.random() * 0.5,
    motion: { acceleration: [0, 2, 0] },
    appearance: {
      size: [({ particle }) => 0.05 + particle.random[0] * 0.1, ({ particle }) => 0.05 + particle.random[0] * 0.1],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});

export const frozenShieldSlowParticle = defineParticle("dec:frozen_shield_slow_particle", { count: 1 }, {
  texture: "textures/particle/particles_ice",
  material: "cutout",
  estimate: { particles: 50, lifetimeTicks: 93 },
  emitter: {
    rate: { kind: "manual", count: ({ vars }) => vars.count, maxParticles: 50 },
    shape: {
      kind: "point",
      offset: [0, 1, 0],
      direction: [() => Math.random() * 2 - 1, () => Math.random() * 2 - 1, () => Math.random() * 2 - 1],
    },
  },
  particle: {
    lifetime: () => 3 + Math.random() * 0.6,
    speed: () => 10 + Math.random() * 25,
    motion: { drag: 10 },
    appearance: {
      size: [({ particle }) => 0.05 + particle.random[0] * 0.05, ({ particle }) => 0.05 + particle.random[0] * 0.05],
      lit: true,
      color: {
        interpolant: ({ particle }) => particle.random[1],
        gradient: {
          "0": [0.25, 0.5, 0.23, 1],
          "0.25": [0.27, 0.6, 0.6, 1],
          "0.5": [0.43, 0.73, 0.71, 1],
          "0.75": [0.66, 0.98, 0.99, 1],
          "1": [0.66, 0.89, 0.99, 1],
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

export const tearFromRupert = defineParticle("dec:tear_from_rupert", { count: 4 }, {
  texture: "textures/particle/tear_from_rupert",
  material: "cutout",
  emitter: {
    rate: { kind: "manual", count: ({ vars }) => vars.count, maxParticles: 50 },
    shape: { kind: "point", offset: [0, 0.1, 0] },
  },
  particle: {
    lifetime: 5,
    speed: 0,
    motion: { acceleration: [0, -19.6, 0], drag: ({ particle }) => particle.age < 2 ? 277 : 0.01 },
    collision: { radius: 0.01, expireOnContact: true },
    appearance: {
      size: [0.15, 0.15],
      lit: true,
      uv: { textureSize: [8, 8], origin: [0, 0], size: [8, 8] },
    },
  },
});
