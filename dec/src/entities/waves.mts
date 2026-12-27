import { entity } from "@dec-development/rimeweave/entity";
import { scheduleWave } from "../events/night-waves.mts";

const waveEventDefaults = {
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "invisible" },
} as const;

export const entity_event_cold_wave = entity("event_cold_wave", {
  on: {
    load(self, scope) {
      scheduleWave(self, scope, "cold");
    },
  },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  base: waveEventDefaults,
  behaviors: [],
});

export const entity_event_halloween = entity("event_halloween", {
  on: {
    load(self, scope) {
      scheduleWave(self, scope, "halloween");
    },
  },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  base: waveEventDefaults,
  behaviors: [],
});

export const entity_event_shadow_night = entity("event_shadow_night", {
  on: {
    load(self, scope) {
      scheduleWave(self, scope, "shadow");
    },
  },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  base: waveEventDefaults,
  behaviors: [],
});

export const entity_event_silent_night = entity("event_silent_night", {
  on: {
    load(self, scope) {
      scheduleWave(self, scope, "silent");
    },
  },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  base: waveEventDefaults,
  behaviors: [],
});

export const entity_event_skeleton_wave = entity("event_skeleton_wave", {
  on: {
    load(self, scope) {
      scheduleWave(self, scope, "skeleton");
    },
  },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  base: waveEventDefaults,
  behaviors: [],
});

export const entity_event_zombie_wave = entity("event_zombie_wave", {
  on: {
    load(self, scope) {
      scheduleWave(self, scope, "zombie");
    },
  },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  base: waveEventDefaults,
  behaviors: [],
});
