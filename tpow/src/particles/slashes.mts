import { defineParticle } from "@dec-development/rimeweave/particles";

export const illagerSwordParticle = defineParticle("wb:illager_sword_particle", {}, {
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
