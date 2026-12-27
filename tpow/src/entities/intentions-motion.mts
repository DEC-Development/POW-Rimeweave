import { definePlayerAnimation, motion, surface } from "@dec-development/rimeweave/entity";
import { defineParticle } from "@dec-development/rimeweave/particles";
import { mindThirdVisual } from "./ruin-visuals.mts";

// WPB delayed_attack hits at 100% of 1.2 s. The subsequent roar releases at 0.8 s.
export const contactFrame = 24, roarFrame = contactFrame + 16;
const sweepStrips = ["arc_0", "arc_1", "arc_2", "arc_3", "arc_4", "arc_5", "arc_6", "arc_7"];
const dropStrips = ["drop_0", "drop_1", "drop_2", "drop_3", "drop_4", "drop_5", "drop_6", "drop_7"];
const light = "textures/entity/intentions_duel";
export const sweepLight = [{ texture: light, bones: sweepStrips, material: surface.glow() }] as const;
export const dropLight = [{ texture: light, bones: dropStrips, material: surface.glow() }] as const;

const aura = motion.loop(motion.clip(44,
  motion.rotate("halo", 0, 0, s => s.age * 28),
  motion.rotate("sigil", 0, s => -s.age * 43, 0),
  // Sample the whole mirrored pair once. Pitch it back from the shoulder line as it opens.
  motion.rotate("wings", s => 9 + 4 * Math.sin(s.age * 3.1), 0, 0),
  motion.scale("wings", s => 1.035 + 0.035 * Math.sin(s.age * 3.1), 1, 1),
  motion.scale("halo", motion.smooth(0, 0.91, 0.91, 1), motion.smooth(22, 1.06, 1.06, 1), motion.smooth(44, 0.91, 0.91, 1)),
));
const guard = motion.loop(motion.clip(28,
  motion.rotate("body", 0, -12, 0),
  motion.rotate("head", s => s.lookPitch, s => s.lookYaw + 12, 0),
  motion.rotate("rightArm", s => -34 + 3 * Math.sin(s.age * 4), -10, -13),
  motion.rotate("wrist", 36, -14, 0),
  motion.rotate("leftArm", -24, 12, 9),
  motion.rotate("leftLeg", s => 6 + 34 * Math.sin(s.distanceMoved * 4) * s.speed, 0, 4),
  motion.rotate("rightLeg", s => -6 - 34 * Math.sin(s.distanceMoved * 4) * s.speed, 0, -4),
));
const advance = motion.loop(motion.clip(10,
  motion.rotate("body", 14, -20, -6), motion.rotate("head", -12, 20, 4),
  motion.rotate("rightArm", 29, -12, -16), motion.rotate("wrist", -29, -88, 0),
  motion.rotate("leftArm", -70, 20, 18), motion.move("root", 0, -1, 0),
  motion.rotate("rightLeg", motion.at(0, -32, 0, -5), motion.smooth(5, 32, 0, -5), motion.at(10, -32, 0, -5)),
  motion.rotate("leftLeg", motion.at(0, 32, 0, 5), motion.smooth(5, -32, 0, 5), motion.at(10, 32, 0, 5)),
));
const summon = motion.hold(motion.clip(40,
  motion.rotate("body", motion.at(0, 0, 0, 0), motion.smooth(11, -12, -15, 0), motion.at(22, 9, 10, 0), motion.smooth(40, 0, 0, 0)),
  motion.rotate("rightArm", motion.at(0, -34, -10, -13), motion.smooth(12, -138, 0, -24), motion.at(22, -65, 0, -30), motion.smooth(40, -34, -10, -13)),
  motion.rotate("wrist", motion.at(0, 36, -14, 0), motion.at(12, 51, 0, 0), motion.at(22, 68, 0, 0), motion.at(40, 36, -14, 0)),
  motion.rotate("leftArm", motion.at(0, -24, 12, 9), motion.smooth(12, -80, 0, 44), motion.smooth(40, -24, 12, 9)),
  motion.scale("sigil", motion.at(0, 0.5, 1, 0.5), motion.smooth(17, 1.8, 1, 1.8), motion.smooth(40, 1, 1, 1)),
));

const outward = motion.rotate("sword", motion.at(0, 0, -15, 0), motion.at(16, 0, -77, 0),
  motion.at(20, 0, -94, 0), motion.at(21, 0, -86, 0), motion.at(22, 0, -65, 0), motion.at(23, 0, -33, 0),
  motion.at(contactFrame, 0, 10, 0), motion.at(25, 0, 49, 0), motion.at(26, 0, 76, 0), motion.at(27, 0, 91, 0),
  motion.at(30, 0, 91, 0), motion.at(roarFrame, 0, 0, 0));
const slash = motion.clip(roarFrame, outward,
  ...motion.ribbon(outward, { axis: "y", strips: sweepStrips, stripWidth: 16, radius: 48, start: 20, end: 27, lifetime: 3 }),
  motion.rotate("body", motion.at(0, 14, -20, -6), motion.smooth(16, -5, -42, -8), motion.at(20, 0, 0, 0), motion.at(30, 0, 0, 0), motion.at(33, 9, 24, 6), motion.smooth(roarFrame, 0, -12, 0)),
  motion.rotate("head", motion.at(0, -12, 20, 4), motion.at(16, 5, 39, 5), motion.at(21, 0, 0, 0), motion.at(33, -7, -20, -4), motion.at(roarFrame, 0, 12, 0)),
  motion.rotate("rightArm", motion.at(0, 29, -12, -16), motion.at(16, -42, -21, -34), motion.at(20, -62, 0, -10), motion.at(30, -62, 0, -10), motion.smooth(roarFrame, -34, -10, -13)),
  motion.rotate("wrist", motion.at(0, -29, -73, 0), motion.at(20, 62, 0, 0), motion.at(30, 62, 0, 0), motion.smooth(roarFrame, 36, -14, 0)),
  motion.rotate("steel", motion.at(0, 0, 0, 0), motion.at(20, 0, 0, 72), motion.at(30, 0, 0, 72), motion.at(roarFrame, 0, 0, 0)),
  motion.rotate("leftArm", motion.at(0, -70, 20, 18), motion.smooth(19, -79, 32, 16), motion.at(27, 34, 0, 27), motion.smooth(roarFrame, -24, 12, 9)),
  motion.move("root", motion.at(0, 0, -1, 0), motion.at(18, -1, -2, 0), motion.at(20, 0, -1, 0), motion.at(30, 0, -1, 0), motion.at(roarFrame, 0, 0, 0)),
  motion.rotate("rightLeg", motion.at(0, 8, 0, -6), motion.at(20, -23, 0, -8), motion.at(31, -23, 0, -8), motion.at(roarFrame, -6, 0, -4)),
  motion.rotate("leftLeg", motion.at(0, -8, 0, 6), motion.at(20, 20, 0, 8), motion.at(31, 20, 0, 8), motion.at(roarFrame, 6, 0, 4)),
);

const backhand = motion.rotate("sword", motion.at(0, 0, 0, 0), motion.at(18, 0, 86, 0), motion.at(20, 0, 96, 0),
  motion.at(21, 0, 90, 0), motion.at(22, 0, 74, 0), motion.at(23, 0, 46, 0), motion.at(contactFrame, 0, 8, 0),
  motion.at(25, 0, -34, 0), motion.at(26, 0, -63, 0), motion.at(27, 0, -85, 0), motion.at(30, 0, -85, 0), motion.at(roarFrame, 0, 0, 0));
const reverse = motion.clip(roarFrame, backhand,
  ...motion.ribbon(backhand, { axis: "y", strips: sweepStrips, stripWidth: 16, radius: 48, start: 20, end: 27, lifetime: 3 }),
  motion.rotate("body", motion.at(0, 14, -20, -6), motion.at(17, 6, 40, 8), motion.at(20, 0, 0, 0), motion.at(30, 0, 0, 0), motion.at(33, -6, -26, -6), motion.at(roarFrame, 0, -12, 0)),
  motion.rotate("head", motion.at(0, -12, 20, 4), motion.at(17, -5, -36, -6), motion.at(21, 0, 0, 0), motion.at(33, 6, 22, 5), motion.at(roarFrame, 0, 12, 0)),
  motion.rotate("rightArm", motion.at(0, 29, -12, -16), motion.at(17, -72, 39, 17), motion.at(20, -62, 0, 10), motion.at(30, -62, 0, 10), motion.smooth(roarFrame, -34, -10, -13)),
  motion.rotate("wrist", motion.at(0, -29, -88, 0), motion.at(20, 62, 0, 0), motion.at(30, 62, 0, 0), motion.smooth(roarFrame, 36, -14, 0)),
  motion.rotate("steel", motion.at(0, 0, 0, 0), motion.at(20, 0, 0, -70), motion.at(30, 0, 0, -70), motion.at(roarFrame, 0, 0, 0)),
  motion.rotate("leftArm", motion.at(0, -70, 20, 18), motion.at(20, 21, -8, 39), motion.at(28, -68, 24, 16), motion.smooth(roarFrame, -24, 12, 9)),
  motion.move("root", motion.at(0, 0, -1, 0), motion.at(18, 1, -2, 0), motion.at(20, 0, -1, 0), motion.at(30, 0, -1, 0), motion.at(roarFrame, 0, 0, 0)),
  motion.rotate("leftLeg", motion.at(0, 6, 0, 4), motion.at(20, -21, 0, 9), motion.at(30, -21, 0, 9), motion.at(roarFrame, 6, 0, 4)),
  motion.rotate("rightLeg", motion.at(0, -6, 0, -4), motion.at(20, 20, 0, -8), motion.at(30, 20, 0, -8), motion.at(roarFrame, -6, 0, -4)),
);

const overhand = motion.rotate("sword", motion.at(0, 0, 0, 0), motion.at(15, -105, 0, 0), motion.at(18, -119, 0, 0),
  motion.at(19, -112, 0, 0), motion.at(20, -101, 0, 0), motion.at(21, -83, 0, 0), motion.at(22, -60, 0, 0),
  motion.at(23, -28, 0, 0), motion.at(contactFrame, 1, 0, 0), motion.at(25, 19, 0, 0), motion.at(26, 22, 0, 0),
  motion.at(31, 22, 0, 0), motion.at(roarFrame, 0, 0, 0));
const cleave = motion.clip(roarFrame, overhand,
  ...motion.ribbon(overhand, { axis: "x", strips: dropStrips, stripWidth: 16, radius: 48, start: 18, end: 26, lifetime: 3 }),
  motion.rotate("body", motion.at(0, 14, -20, -6), motion.smooth(12, -18, -12, -6), motion.at(18, 0, 8, 0), motion.at(29, 0, 8, 0), motion.at(32, 19, 9, -5), motion.smooth(roarFrame, 0, -12, 0)),
  motion.rotate("head", motion.at(0, -12, 20, 4), motion.at(12, 13, 12, 0), motion.at(19, 0, -8, 0), motion.at(32, -10, -9, 0), motion.at(roarFrame, 0, 12, 0)),
  motion.rotate("rightArm", motion.at(0, 29, -12, -16), motion.smooth(13, -149, 10, -12), motion.at(18, -77, 0, 0), motion.at(29, -77, 0, 0), motion.at(32, -39, 0, 0), motion.smooth(roarFrame, -34, -10, -13)),
  motion.rotate("wrist", motion.at(0, -29, -88, 0), motion.at(13, 127, 0, 0), motion.at(18, 77, 0, 0), motion.at(29, 77, 0, 0), motion.at(roarFrame, 36, -14, 0)),
  motion.rotate("leftArm", motion.at(0, -70, 20, 18), motion.smooth(13, -140, 38, 18), motion.at(18, -77, -54, -20), motion.at(26, -64, -54, -20), motion.at(32, -25, 6, 26), motion.smooth(roarFrame, -24, 12, 9)),
  motion.move("root", motion.at(0, 0, -1, 0), motion.smooth(14, 0, 0, 0), motion.at(18, 0, -2, 0), motion.at(32, 0, -2, 0), motion.smooth(roarFrame, 0, 0, 0)),
  motion.rotate("rightLeg", motion.at(0, -6, 0, -4), motion.at(18, -26, 0, -14), motion.at(32, -26, 0, -14), motion.at(roarFrame, -6, 0, -4)),
  motion.rotate("leftLeg", motion.at(0, 6, 0, 4), motion.at(18, 26, 0, 14), motion.at(32, 26, 0, 14), motion.at(roarFrame, 6, 0, 4)),
  motion.scale("sigil", motion.at(0, 1, 1, 1), motion.at(23, 0.46, 1, 0.46), motion.at(28, 2, 1, 2), motion.smooth(roarFrame, 1, 1, 1)),
);

// Hold both blades together for three ticks before breaking the stance.
const recoil = motion.clip(28,
  motion.rotate("rightArm", motion.at(0, -62, 0, 0), motion.at(3, -62, 0, 0), motion.at(7, -102, -28, -55), motion.smooth(15, 17, -14, -29), motion.at(21, 17, -14, -29), motion.smooth(28, -34, -10, -13)),
  motion.rotate("wrist", motion.at(0, 62, 0, 0), motion.at(3, 62, 0, 0), motion.at(7, 72, 0, 0), motion.at(15, -5, -16, 0), motion.at(28, 36, -14, 0)),
  motion.rotate("sword", motion.at(0, 0, 9, 0), motion.at(3, 0, 9, 0), motion.at(7, -46, -34, 0), motion.at(16, 0, -31, 0), motion.at(28, 0, 0, 0)),
  motion.rotate("body", motion.at(0, 0, 0, 0), motion.at(3, 0, 0, 0), motion.at(7, -19, 26, -8), motion.smooth(16, 25, -19, 8), motion.at(21, 25, -19, 8), motion.smooth(28, 0, -12, 0)),
  motion.rotate("leftArm", motion.at(0, -37, 20, 17), motion.at(7, -94, 21, 54), motion.smooth(22, -24, 12, 9)),
  motion.scale("sigil", motion.at(0, 1, 1, 1), motion.at(4, 0, 1, 0), motion.at(22, 0, 1, 0), motion.at(28, 1, 1, 1)),
);
export const crossGuard = definePlayerAnimation("intentions_guard", motion.clip(9,
  motion.rotate("rightArm", motion.at(0, -31, 0, 0), motion.at(1, -83, -36, -48), motion.at(7, -83, -36, -48), motion.at(9, 0, 0, 0)),
  motion.rotate("leftArm", motion.at(0, 0, 0, 0), motion.at(1, -74, 34, 21), motion.at(7, -74, 34, 21), motion.at(9, 0, 0, 0)),
));
export const riposte = definePlayerAnimation("intentions_riposte", motion.clip(12,
  motion.rotate("rightArm", motion.at(0, -83, -36, -48), motion.at(3, -83, -36, -48), motion.at(6, -113, 18, -17), motion.smooth(12, 0, 0, 0)),
  motion.rotate("leftArm", motion.at(0, -74, 34, 21), motion.at(3, -74, 34, 21), motion.smooth(12, 0, 0, 0)),
));

const glints = defineParticle("intentions:blade_wake", {}, {
  texture: "textures/particle/white_star", material: "additive",
  emitter: { rate: { kind: "steady", perSecond: 44, maxParticles: 20 }, duration: 2,
    shape: { kind: "sphere", radius: 0.045, direction: "outwards" } },
  particle: { lifetime: 0.22, speed: 0.6, appearance: { size: [0.08, 0.15],
    color: [0.74, 0.52, 1, ({ particle }) => 1 - particle.age / particle.lifetime] } },
});
export const wake = [{ particle: glints.id, locator: "point", space: "world" }] as const;
export const duelClient: import("@dec-development/rimeweave/entity").ActionModel = {
  geometry: "geometry.intentions_duel",
  texture: mindThirdVisual.client.texture,
  locators: { point: { bone: "sword", offset: [0, 0, -48] } },
  render: {
    layers: [
      { texture: light, bones: ["steel"], material: { blend: "cutout", emissive: true, cull: false } },
      { texture: light, bones: ["halo", "sigil"], material: { ...surface.glow(), cull: false,
        tint: [0.84, 0.78, 1, s => s.behavior === "recoil" ? 0.15 : 0.72 + 0.22 * Math.sin(s.age * 4)] } },
      { texture: "textures/entity/intentions_flash", bones: ["head", "body", "leftArm", "rightArm", "leftLeg", "rightLeg", "wings"],
        when: s => s.age < 0.5, material: { blend: "translucent", emissive: true, uv: { scale: [2, 8] }, tint: [1, 1, 1, s => 1 - s.age * 2] } },
    ],
  },
  clips: { aura, guard, advance, slash, reverse, cleave, summon, recoil },
};
