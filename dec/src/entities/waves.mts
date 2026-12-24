import { defineEntity } from "@dec-development/rimeweave/entity";
import { scheduleWave } from "../events/night-waves.mts";

export const entity_event_cold_wave = defineEntity({
  id: "event_cold_wave",
  on: {
    load(self, scope) {
      scheduleWave(self, scope);
    },
  },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "invisible" },
  behaviors: [],
});

export const entity_event_halloween = defineEntity({
  id: "event_halloween",
  on: {
    load(self, scope) {
      scheduleWave(self, scope);
    },
  },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "invisible" },
  behaviors: [],
});

export const entity_event_shadow_night = defineEntity({
  id: "event_shadow_night",
  on: {
    load(self, scope) {
      scheduleWave(self, scope);
    },
  },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "invisible" },
  behaviors: [],
});

export const entity_event_silent_night = defineEntity({
  id: "event_silent_night",
  on: {
    load(self, scope) {
      scheduleWave(self, scope);
    },
  },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "invisible" },
  behaviors: [],
});

export const entity_event_skeleton_wave = defineEntity({
  id: "event_skeleton_wave",
  on: {
    load(self, scope) {
      scheduleWave(self, scope);
    },
  },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "invisible" },
  behaviors: [],
});

export const entity_event_zombie_wave = defineEntity({
  id: "event_zombie_wave",
  on: {
    load(self, scope) {
      scheduleWave(self, scope);
    },
  },
  health: 100000,
  size: { width: 0.01, height: 0.01 },
  gravity: false,
  canClimb: false,
  knockbackResistance: 1,
  spawnable: false,
  navigation: "walk",
  appearance: { model: "layer", layer: "invisible" },
  behaviors: [],
});
