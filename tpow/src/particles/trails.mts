import { defineParticle } from "@dec-development/rimeweave/particles";

export const amethystEnergyWakeParticle = defineParticle("wb:amethyst_energy_wake_particle", {}, {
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
