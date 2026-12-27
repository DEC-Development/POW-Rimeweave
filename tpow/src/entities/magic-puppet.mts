import { ai, defineEntity, motion } from "@dec-development/rimeweave/entity";
import { defineLootTable } from "@dec-development/rimeweave/loot";
import { vec, world, type Entity, type Vector3 } from "@dec-development/rimeweave/runtime";
import { vanillaEntities, vanillaItems, vanillaSounds } from "@dec-development/rimeweave/vanilla";

// WPB uses the vanilla iron golem table. Each stack rolls independently.
const loot = defineLootTable({
  id: "l_entities_magic_puppet",
  context: "entity",
  drops: [
    { item: vanillaItems.iron_ingot, count: [3, 5] },
    { item: vanillaItems.poppy, count: [0, 2] },
  ],
});

function inReach(self: Entity, target: Entity) {
  if (vec.distance(self.position, target.position) > 2) return false;
  const eyes = self.eyePosition, ray = vec.subtract(target.eyePosition, eyes);
  const distance = vec.length(ray);
  return !distance || !self.dimension.raycastBlock(eyes, ray, distance);
}

const goals = [
  // A single scripted hit keeps the damage roll independent of native hurt cooldowns.
  ai.custom(1, {
    id: "strike",
    controls: ["move", "look"],
    create(self) {
      return {
        canStart() {
          const target = self.attackTarget;
          return !!target?.isAlive && inReach(self, target);
        },
        onTick() {
          const target = self.attackTarget;
          if (!target) return;
          self.lookAt(target.eyePosition);
          if (!self.actions?.start("swing")) return;
          const [min, max] = self.state === "heavy" ? [40, 60] : [7, 21];
          target.damage(min + Math.floor(Math.random() * (max - min + 1)), { source: self, cause: "melee" });
        },
      };
    },
  }),
  ai.retaliate(2),
  ai.nearestTarget(3, { targets: ["player"], mustSee: true }),
  ai.moveTowardsTarget(3, { distance: 32, speedMultiplier: 0.9 }),
  ai.lookAtTarget(4, { distance: 32 }),
  ai.wander(6),
  ai.lookAtPlayer(7, { distance: 6, probability: 0.02 }),
  ai.randomLook(8),
];

const summon = ai.custom(0, {
  id: "fangs",
  controls: ["move", "look"],
  create(self) {
    return {
      canStart: () => !!self.attackTarget?.isAlive && !self.actions?.current("spell"),
      canContinue: () => self.actions?.isRunning("cast") === true,
      onStart() { self.actions?.start("cast"); },
    };
  },
});

// Bedrock's evocation_fang is absent from the SDK's typed vanilla entity list.
let bedrockFangs: boolean | undefined;
function fang(self: Entity, at: Vector3) {
  const dim = self.dimension;
  const ground = dim.raycastBlock({ ...at, y: at.y + 1.5 }, { x: 0, y: -1, z: 0 }, 4);
  if (!ground) return;
  if (!bedrockFangs) {
    try {
      dim.spawnEntity(vanillaEntities.evoker_fangs, ground.position, self);
      bedrockFangs = false;
      return;
    } catch (error) {
      if (bedrockFangs === false) throw error;
    }
  }
  world.spawnEntity("minecraft:evocation_fang", { ...ground.position, dimension: dim.id });
  bedrockFangs = true;
}

export const entity_magic_puppet = defineEntity({
  id: "magic_puppet",
  spawnable: true,
  health: 120,
  size: { width: 1.4, height: 2.9 },
  movement: 0.23,
  navigation: "walk",
  canClimb: true,
  followRange: 64,
  knockbackResistance: 1,
  damageResistance: { fall: 1 },
  experience: [5, 5],
  equipmentExperience: [1, 3],
  loot,
  behaviors: goals,
  appearance: { model: "geometry" },
  client: {
    geometry: "geometry.wb.magic_puppet",
    texture: "textures/entity/magic_puppet",
    spawnEgg: { base: "#551982", spots: "#CA0F0D" },
    clips: {
      gait: motion.loop(motion.clip(20,
        motion.scale("root", 1.7, 1.7, 1.7),
        motion.rotate("head", s => s.lookPitch, s => s.lookYaw, 0),
        motion.rotate("body", 0, 0, s => Math.max(-12.5, Math.min(12.5,
          Math.cos(s.distanceMoved * 13.5 * Math.PI / 180) * Math.min(s.speed, 0.6) * 25))),
        motion.rotate("leg0", s => Math.cos(s.distanceMoved * 0.6662) * s.speed * 60, 0, 0),
        motion.rotate("leg1", s => -Math.cos(s.distanceMoved * 0.6662) * s.speed * 60, 0, 0),
        motion.rotate("arm0", s => -Math.cos(s.distanceMoved * 0.6662) * s.speed * 30, 0, 0),
        motion.rotate("arm1", s => Math.cos(s.distanceMoved * 0.6662) * s.speed * 30, 0, 0),
      )),
      attack: motion.clip(10,
        motion.rotate("arm0", motion.at(0, 0, 0, 0), motion.smooth(3, -145, 0, 0), motion.at(10, 0, 0, 0)),
        motion.rotate("arm1", motion.at(0, 0, 0, 0), motion.smooth(3, -145, 0, 0), motion.at(10, 0, 0, 0)),
      ),
    },
  },
  actions: {
    idle: { play: "gait", duration: 40, next: "choose" },
    choose: { play: "gait" },
    normal: { play: "gait", duration: 120, next: "choose" },
    heavy: {
      play: "gait",
      duration: 120,
      next: "choose",
      movement: 0.28,
      behaviors: [ai.leapAtTarget(2, { height: 0.35 }), ...goals],
      // The shell's UVs occupy transparent space on the base texture.
      layers: [{
        texture: "textures/entity/magic_wbarmor",
        bones: ["charged_body", "charged_head", "charged_arm0", "charged_arm1", "charged_leg0", "charged_leg1"],
        material: {
          blend: "additive", emissive: true, depthWrite: false,
          tint: [0.5, 0.5, 0.5, 1],
          uv: { offset: [s => s.age * 0.2 % 1, s => s.age * 0.2 % 1] },
        },
      }],
    },
    summon: {
      play: "gait",
      duration: 300,
      next: "choose",
      behaviors: [summon, ...goals],
      onExit(self) { self.actions.stop("spell"); },
    },
    swing: { channel: "arms", duration: 20, play: "attack" },
    cast: {
      channel: "spell",
      duration: 20,
      next: "cooldown",
      async run(self) {
        const target = self.attackTarget;
        if (!target) return;
        self.lookAt(target.eyePosition);
        const { x, y, z } = self.position, aim = target.position;
        const angle = Math.atan2(aim.z - z, aim.x - x);
        const spawn = (r: number, a: number) => fang(self, { x: x + r * Math.cos(a), y, z: z + r * Math.sin(a) });
        for (const [count, radius] of [[8, 2], [18, 4]]) {
          await self.waitTicks(1);
          for (let i = 0; i < count; i++) {
            if (radius === 2 && i > 0) await self.waitTicks(2);
            spawn(radius, angle + i * 2 * Math.PI / count);
            if (i === 0) self.playSound(bedrockFangs
              ? "mob.evocation_illager.prepare_attack" : vanillaSounds["entity.evoker.prepare_attack"]);
          }
        }
        for (let line = 0; line < 2; line++) {
          await self.waitTicks(1);
          for (let i = 1; i <= 48; i++) spawn(30 * i / 48, angle);
        }
      },
    },
    cooldown: { channel: "spell", duration: 40 },
  },
  on: {
    tick(_self, current) {
      if (current === "choose") return (["heavy", "normal", "summon"] as const)[Math.floor(Math.random() * 3)];
    },
  },
});
