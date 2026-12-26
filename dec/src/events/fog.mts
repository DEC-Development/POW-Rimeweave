import { defineFog } from "@dec-development/rimeweave/worldgen";

const transition = { initialDistance: 0.01, initialFraction: 0.25, halfwaySeconds: 20, halfwayFraction: 0.6, durationSeconds: 40 };

export const coldWave = defineFog({
  id: "event_cold_wave",
  air: { color: "#FFFFFF", start: 15, end: 64 },
  weather: { color: "#CEFCFF", start: 4, end: 32 },
  water: { color: "#CEFCFF", start: 0, end: 15, transition },
});

export const halloween = defineFog({
  id: "event_halloween",
  air: { color: "#A05A0B", start: 15, end: 32 },
  weather: { color: "#A05A0B", start: 10, end: 24 },
  water: { color: "#A05A0B", start: 0, end: 15, transition },
});

export const shadowNight = defineFog({
  id: "event_shadow_night",
  air: { color: "#3E1A77", start: 0, end: 64 },
  weather: { color: "#3E1A77", start: 16, end: 64 },
  water: { color: "#3E1A77", start: 0, end: 15, transition },
});

export const silentNight = defineFog({
  id: "event_silent_night",
  air: { color: "#000000", start: 32, end: 64 },
  weather: { color: "#000000", start: 24, end: 64 },
  water: { color: "#000000", start: 0, end: 15, transition },
});

export const skeletonWave = defineFog({
  id: "event_skeleton_wave",
  air: { color: "#C6C6C6", start: 15, end: 64 },
  weather: { color: "#C6C6C6", start: 15, end: 64 },
  water: { color: "#C6C6C6", start: 0, end: 15, transition },
});

export const zombieWave = defineFog({
  id: "event_zombie_wave",
  air: { color: "#820200", start: 15, end: 32 },
  weather: { color: "#820200", start: 22, end: 34 },
  water: { color: "#820200", start: 0, end: 15, transition },
});
