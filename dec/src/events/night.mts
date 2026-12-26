import * as fogs from "./fog.mts";
import type { Fog } from "@dec-development/rimeweave/worldgen";
import {
  entity_event_cold_wave,
  entity_event_halloween,
  entity_event_shadow_night,
  entity_event_silent_night,
  entity_event_skeleton_wave,
  entity_event_zombie_wave,
} from "../entities/waves.mts";
import { world } from "@dec-development/rimeweave/runtime";
import type { EntityRef } from "@dec-development/rimeweave/runtime";

export function isNight() {
  return (world.getDimension("overworld").getTimeOfDay?.() ?? 0) > 12000;
}
// 每晚仅抽签一次，物品可改写当晚结果。寒潮每 200 刻生成，其余每 400 刻。
const waves: Record<number, [EntityRef, number, Fog]> = {
  1: [entity_event_zombie_wave, 6, fogs.zombieWave],
  2: [entity_event_skeleton_wave, 6, fogs.skeletonWave],
  3: [entity_event_shadow_night, 3, fogs.shadowNight],
  4: [entity_event_cold_wave, 7, fogs.coldWave],
  5: [entity_event_halloween, 7, fogs.halloween],
  6: [entity_event_silent_night, 2, fogs.silentNight],
};
function syncNightFog(fog?: Fog) {
  for (const player of world.getPlayers()) {
    if (player.setFog) {
      player.setFog("night_event", fog && player.dimension.id === "overworld" ? fog : undefined);
    }
  }
}

export function tickNight(tick: number) {
  let event = world.data.get<number>("dec.night");
  if (!isNight()) {
    const dimension = world.getDimension("overworld");
    for (const mob of dimension.getEntities({ predicate: (mob) => mob.tags.includes("dec_night_wave") })) {
      mob.remove();
    }
    if (event) world.data.delete("dec.night");
    syncNightFog();
    return;
  }
  if (!event) {
    event = 1 + Math.floor(Math.random() * 100);
    world.data.set("dec.night", event);
  }
  const wave = waves[event];
  syncNightFog(wave?.[2]);
  if (!wave || tick % (event === 4 ? 200 : 400) !== 0) return;
  const [type, limit] = wave;
  for (const p of world
    .getPlayers()
    .filter((p) => p.dimension.id === "overworld")
    .slice(0, limit))
    p.dimension.spawnEntity(type, p.position);
}
