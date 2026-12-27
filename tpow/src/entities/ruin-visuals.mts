import { motion, type AnimationPredicate, type EntityRenderLayer, type EntityRendering } from "@dec-development/rimeweave/entity";

const appearance = { model: "geometry" } as const;
const look = motion.loop(motion.clip(20,
  motion.rotate("head", state => state.lookPitch, state => state.lookYaw, 0),
));

// Without actions, stance runs automatically. Bind idle.play to "stance" when
// using action clips so that a skill replaces the idle pose and weapon visibility.
const startStrike: AnimationPredicate = state => state.attackProgress > 0;
const endStrike: AnimationPredicate = state => state.finished && state.attackProgress === 0;

export const headlessVisual = {
  appearance,
  client: {
    geometry: "geometry.headless_guard",
    texture: "textures/entity/headless_guard",
    animations: {
      move: "animation.headless_guard.move",
      attack: "animation.headless_guard.attack",
      summon: "animation.headless_guard.summon",
      roaring: "animation.headless_guard.roaring",
      charged: "animation.headless_guard.charged",
    },
    clips: {
      // A pivot at the feet keeps both clients at the original visual scale.
      scale: motion.loop(motion.clip(20, motion.scale("root", 1.5, 1.5, 1.5))),
      hide_blocks: motion.loop(motion.clip(20, motion.scale("blocks", 0, 0, 0))),
      // Feet leave the ground at tick 10. The arms drive down just before impact on tick 26.
      vault: motion.hold(motion.clip(44,
        motion.scale("blocks", 0, 0, 0),
        motion.move("ALIFANGZHE", motion.at(0, 0, 0, 0), motion.smooth(9, 0, -5, 0), motion.at(12, 0, 1, 0),
          motion.at(25, 0, 0, 0), motion.at(27, 0, -6, 0), motion.smooth(33, 0, -3, 0), motion.at(44, 0, 0, 0)),
        motion.rotate("ALIFANG", motion.at(0, 0, 0, 0), motion.smooth(9, 18, 0, 0), motion.at(17, -16, 0, 0),
          motion.at(22, -12, 0, 0), motion.at(26, 23, 0, 0), motion.smooth(34, 13, 0, 0), motion.at(44, 0, 0, 0)),
        motion.rotate("ZHE", motion.at(0, 0, 0, 0), motion.smooth(9, 28, 0, 14), motion.at(17, -127, 0, 24),
          motion.at(22, -139, 0, 17), motion.at(26, -38, 0, 8), motion.at(33, -33, 0, 8), motion.smooth(44, 0, 0, 0)),
        motion.rotate("ZHE5", motion.at(0, 0, 0, 0), motion.smooth(9, 28, 0, -14), motion.at(17, -127, 0, -24),
          motion.at(22, -139, 0, -17), motion.at(26, -38, 0, -8), motion.at(33, -33, 0, -8), motion.smooth(44, 0, 0, 0)),
        motion.rotate("rightleg1", motion.at(10, 0, 0, 0), motion.smooth(18, -38, 0, -8), motion.at(26, 0, 0, 0)),
        motion.rotate("rightleg2", motion.at(10, 0, 0, 0), motion.smooth(18, 67, 0, 0), motion.at(26, 0, 0, 0)),
        motion.rotate("leftleg3", motion.at(10, 0, 0, 0), motion.smooth(18, -26, 0, 8), motion.at(26, 0, 0, 0)),
        motion.rotate("leftleg4", motion.at(10, 0, 0, 0), motion.smooth(18, 53, 0, 0), motion.at(26, 0, 0, 0)),
      )),
    },
    controllers: {
      proportions: motion.controller("active", { active: { play: ["scale"] } }),
      stance: motion.controller("ready", {
        ready: {
          play: ["hide_blocks", { clip: "move", weight: state => state.speed }],
          transitions: [{ to: "strike", when: startStrike }],
        },
        strike: { play: ["attack"], transitions: [{ to: "ready", when: endStrike }] },
      }),
    },
  },
} as const;

export const ancientVisual = {
  appearance,
  client: {
    geometry: "geometry.ancient_stone",
    texture: "textures/entity/ancient_stone",
    animations: {
      base: "animation.ancient_stone.base",
      attack: "animation.ancient_stone.attack",
      spell: "animation.ancient_stone.spell",
      chopping: "animation.ancient_stone.chopping",
      sword: "animation.ancient_stone.sword",
      swordx: "animation.ancient_stone.swordx",
    },
    clips: { look },
    controllers: {
      facing: motion.controller("active", { active: { play: ["look"] } }),
      stance: motion.controller("ready", {
        ready: { play: ["base"], transitions: [{ to: "strike", when: startStrike }] },
        strike: {
          play: ["base", "attack"],
          transitions: [{ to: "ready", when: state => state.elapsed >= 0.4 && state.attackProgress === 0 }],
        },
      }),
    },
  },
} as const;

// Only the first form folds its arm and hides the sword. Stacking two zero-scale
// tracks would mirror the sword on Java during casting or the draw animation.
export const ancientFirstVisual = {
  ...ancientVisual,
  client: {
    ...ancientVisual.client,
    animations: { ...ancientVisual.client.animations, unarmed: "animation.ancient_stone.unarmed" },
    controllers: {
      ...ancientVisual.client.controllers,
      weapon: motion.controller("active", { active: { play: ["unarmed"] } }),
    },
  },
} as const;

// Both beam meshes sample an empty texel on the cannon skin. Only the glowing
// layer paints them. The narrow guide stays visible between firing windows.
const cannonRender: EntityRendering = {
  visibility: {
    headx: state => state.baby ? state.attackProgress > 0 : (state.age > 1 && state.age < 1.5) || state.age > 3.5,
  },
  layers: [{
    texture: "textures/entity/ball_green",
    bones: ["headx", "headxx"],
    material: { blend: "additive", emissive: true },
  }],
};

export const cannonVisual = {
  appearance,
  client: {
    geometry: "geometry.cannon_ancient_stone",
    texture: "textures/entity/cannon_ancient_stone",
    render: cannonRender,
    clips: {
      look,
      scale: motion.loop(motion.clip(20, motion.scale("root", 0.7, 0.7, 0.7))),
    },
    controllers: { pose: motion.controller("active", { active: { play: ["scale", "look"] } }) },
  },
} as const;

// The original border_fugitive stride is shared with the three intentions forms.
const stride = motion.loop(motion.clip(20,
  motion.rotate("leftArm", state => Math.cos(state.distanceMoved * 38.17 * Math.PI / 180) * 57.3, 0, 0),
  motion.rotate("rightArm", state => -Math.cos(state.distanceMoved * 38.17 * Math.PI / 180) * 57.3, 0, 0),
  motion.rotate("leftLeg", state => -Math.cos(state.distanceMoved * 38.17 * Math.PI / 180) * 57.3 * 1.4, 0, 0),
  motion.rotate("rightLeg", state => Math.cos(state.distanceMoved * 38.17 * Math.PI / 180) * 57.3 * 1.4, 0, 0),
));
const walking = motion.controller("active", {
  active: { play: ["look", { clip: "stride", weight: state => state.speed }] },
});
const shield = motion.loop(motion.clip(20, motion.rotate("dun", 0, state => state.age * 60, 0)));
const unshielded = motion.loop(motion.clip(20, motion.scale("dun", 0, 0, 0)));

// WPR uses a 10 s white overlay for the first form and 0.5 s for later forms.
const firstFlash: EntityRenderLayer = {
  texture: "textures/entity/intentions_flash",
  when: state => state.age < 10,
  material: { blend: "translucent", emissive: true, tint: [1, 1, 1, state => 1 - state.age * 0.1] },
};
const briefFlash: EntityRenderLayer = {
  texture: "textures/entity/intentions_flash",
  when: state => state.age < 0.5,
  material: { blend: "translucent", emissive: true, tint: [1, 1, 1, state => 1 - state.age * 2] },
};

export const mindFirstVisual = {
  appearance,
  client: {
    geometry: "geometry.intentions_first",
    texture: "textures/entity/intentions_first",
    render: { layers: [firstFlash] },
    clips: {
      look, stride, shield,
      attack: motion.loop(motion.clip(20,
        motion.scale("dun", 0, 0, 0),
        motion.rotate("rightArm", state => Math.abs(Math.sin(state.attackProgress * Math.PI) * 90), 0, 0),
      )),
    },
    controllers: {
      walking,
      stance: motion.controller("ready", { ready: { play: ["attack"] } }),
    },
  },
} as const;

export const mindSecondVisual = {
  appearance,
  client: { ...mindFirstVisual.client, render: { layers: [briefFlash] } },
} as const;

// The third form combines the 128x64 skin and the original 256x256 sword UVs.
const thirdRender: EntityRendering = {
  visibility: { sword: state => state.age > 0.5 },
  layers: [
    { ...briefFlash, material: { ...briefFlash.material, uv: { scale: [2, 8] } } },
    { texture: "textures/entity/intentions_third", bones: ["sword"], material: { emissive: true } },
  ],
};

export const mindThirdVisual = {
  appearance,
  client: {
    geometry: "geometry.intentions_third",
    texture: "textures/entity/intentions_third",
    render: thirdRender,
    animations: {
      pre: "animation.intentions_third.pre",
      roaring: "animation.intentions_third.roaring",
      delayed_attacking: "animation.intentions_third.delayed_attacking",
    },
    clips: {
      look, stride, shield, unshielded,
      blade: motion.loop(motion.clip(20,
        motion.rotate("rightArmx", state => -Math.cos(state.distanceMoved * 38.17 * Math.PI / 180) * 57.3 * state.speed, 0, 0),
        motion.rotate("swordb", 45, 0, 0),
      )),
    },
    controllers: {
      walking,
      weapon: motion.controller("active", { active: { play: ["blade"] } }),
      stance: motion.controller("ready", {
        ready: { play: ["unshielded"], transitions: [{ to: "strike", when: startStrike }] },
        strike: { play: ["delayed_attacking"], transitions: [{ to: "ready", when: endStrike }] },
      }),
    },
  },
} as const;

export const mindShadowVisual = {
  appearance,
  client: {
    geometry: "geometry.border_fugitive",
    texture: "textures/entity/shadow_intentions_first",
    clips: { look, stride },
    controllers: { walking },
  },
} as const;

const guardWalking = motion.controller("active", {
  active: { play: ["look", { clip: "walk", weight: state => state.behavior === "windup" || state.behavior === "dash" ? 0 : state.speed }] },
});
const guardClient = {
  geometry: "geometry.god_of_guard",
  render: { layers: [{ ...briefFlash, texture: "textures/entity/god_of_guard_flash" }] },
  clips: {
    look,
    // Plant the front foot and draw the sword back. Hold the pose until the path is locked.
    windup: motion.hold(motion.clip(10,
      motion.move("AllBody", motion.at(0, 0, 0, 0), motion.smooth(7, 0, -2.25, 1), motion.at(10, 0, -2, 0)),
      motion.rotate("upbody", motion.at(0, 0, 0, 0), motion.smooth(8, 20, -28, -6)),
      motion.rotate("head", motion.at(0, 0, 0, 0), motion.smooth(8, -15, 28, 4)),
      motion.rotate("rightArm", motion.at(0, 0, 0, 0), motion.smooth(8, 44, -8, -31)),
      motion.rotate("rightarm_lower", motion.at(0, 0, 0, 0), motion.smooth(8, -45, -25, -9)),
      motion.rotate("leftArm", motion.at(0, 0, 0, 0), motion.smooth(8, -82, 17, 16)),
      motion.rotate("leftLeg", motion.at(0, 0, 0, 0), motion.smooth(7, -37, 0, 8)),
      motion.rotate("leftleg_lower", motion.at(0, 0, 0, 0), motion.smooth(7, 40, 0, 0)),
      motion.rotate("rightLeg", motion.at(0, 0, 0, 0), motion.smooth(7, 23, 0, -10)),
      motion.rotate("rightwing", motion.at(0, 0, 0, 0), motion.smooth(9, -12, -31, 26)),
      motion.rotate("leftwing", motion.at(0, 0, 0, 0), motion.smooth(9, -12, 31, -26)),
    )),
    dash: motion.hold(motion.clip(8,
      motion.move("AllBody", motion.at(0, 0, -2, 0), motion.smooth(4, 0, 0, 0)),
      motion.rotate("upbody", motion.at(0, 20, -28, -6), motion.at(3, 33, 12, 6), motion.smooth(8, 24, 18, 5)),
      motion.rotate("head", motion.at(0, -15, 28, 4), motion.at(3, -27, -12, -4), motion.at(8, -20, -18, -4)),
      motion.rotate("rightArm", motion.at(0, 44, -8, -31), motion.at(3, -66, 7, -15), motion.at(8, -59, 9, -12)),
      motion.rotate("rightarm_lower", motion.at(0, -45, -25, -9), motion.at(3, -35, -9, 4)),
      motion.rotate("leftArm", motion.at(0, -82, 17, 16), motion.smooth(5, 37, 3, 27)),
      motion.rotate("leftLeg", motion.at(0, -37, 0, 8), motion.smooth(5, 18, 0, 6)),
      motion.rotate("leftleg_lower", motion.at(0, 40, 0, 0), motion.smooth(5, 29, 0, 0)),
      motion.rotate("rightLeg", motion.at(0, 23, 0, -10), motion.smooth(5, -21, 0, -8)),
      motion.rotate("rightleg_lower", motion.at(0, 0, 0, 0), motion.smooth(5, 35, 0, 0)),
      motion.rotate("rightwing", motion.at(0, -12, -31, 26), motion.at(4, 18, 58, -12), motion.at(8, 12, 46, -8)),
      motion.rotate("leftwing", motion.at(0, -12, 31, -26), motion.at(4, 18, -58, 12), motion.at(8, 12, -46, 8)),
      motion.rotate("down_cloak_upper", motion.at(0, 0, 0, 0), motion.smooth(5, 52, 0, 0)),
    )),
  },
  animations: {
    walk: "animation.god_of_guard.walk",
    staff: "animation.god_of_guard.staff",
    sword: "animation.god_of_guard.sword",
    shoot: "animation.god_of_guard.staff_effect_only",
    melee_attack: "animation.god_of_guard.melee_attack",
  },
} as const;

export const guardVisual = {
  appearance,
  client: {
    ...guardClient,
    texture: "textures/entity/god_of_guard",
    animations: { ...guardClient.animations, melee_skill_all: "animation.god_of_guard.melee_skill_all" },
    controllers: {
      walking: guardWalking,
      stance: motion.controller("ready", {
        ready: { play: ["staff"], transitions: [{ to: "strike", when: startStrike }] },
        strike: { play: ["melee_attack"], transitions: [{ to: "ready", when: endStrike }] },
      }),
    },
  },
} as const;

// The staff phase has no sword actions. Its movement controller only uses the walk cycle.
export const guardFirstVisual = {
  ...guardVisual,
  client: {
    ...guardVisual.client,
    controllers: {
      ...guardVisual.client.controllers,
      walking: motion.controller("active", {
        active: { play: ["look", { clip: "walk", weight: state => state.speed }] },
      }),
    },
  },
} as const;

export const guardShadowVisual = {
  appearance,
  client: {
    ...guardClient,
    texture: "textures/entity/god_of_guard_shadow",
    animations: { ...guardClient.animations, shadow_melee_skill: "animation.god_of_guard.shadow_melee_skill" },
    controllers: {
      walking: guardWalking,
      stance: motion.controller("ready", {
        ready: { play: ["sword"], transitions: [{ to: "strike", when: startStrike }] },
        strike: { play: ["shadow_melee_skill"], transitions: [{ to: "ready", when: endStrike }] },
      }),
    },
  },
} as const;
