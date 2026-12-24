import {
  entity_blood_zombie,
  entity_dark_snow_man,
  entity_dark_werewolf,
  entity_evil_snow_man,
  entity_frozen_ghast,
  entity_frozen_heart,
  entity_frozen_heart_sleeping,
  entity_frozen_spider,
  entity_ice_blaze,
  entity_ice_zombie,
  entity_lurk_skeleton,
  entity_lurk_zombie,
  entity_mummy,
  entity_mummy_skeleton,
  entity_mushroom_zombie,
  entity_mystical_skeleton,
  entity_nether_skeleton,
  entity_nether_skeleton_wizard,
  entity_player_ghost,
  entity_pumpkin_slime,
  entity_radiate_skeleton,
  entity_rumorer,
  entity_shadow_archer,
  entity_shadow_creeper,
  entity_shadow_skeleton,
  entity_shadow_zombie,
  entity_skeleton_assassin,
  entity_skeleton_knight,
  entity_skeleton_knight_commander,
  entity_skeleton_warrior,
  entity_skeleton_wizard,
  entity_soul_skeleton,
  entity_soul_zombie,
  entity_swamp_drowned,
  entity_tnt_snow_man,
  entity_vengeful_ghost,
  entity_warped_skeleton,
  entity_watcher,
  entity_werewolf,
  entity_zombie_summoner,
  entity_zombie_warrior,
  item_pumpkin_candy,
  item_sword_of_halloween,
} from "./content.mts";
import type { EntityRef } from "@dec-development/rimeweave/runtime";
import type { Entity, EntityResources, Vector3 } from "@dec-development/rimeweave/runtime";

// Event markers own their timer. Unloading one cancels its pending spawn.
export function scheduleWave(marker: Entity, scope: EntityResources) {
  const { dimension, position } = marker;
  let landing: Vector3 | undefined;
  for (let i = 0; i < 12; i++) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 16 + Math.random() * 16;
    const x = Math.floor(position.x + Math.cos(angle) * distance) + 0.5;
    const z = Math.floor(position.z + Math.sin(angle) * distance) + 0.5;
    const floor = dimension.raycastBlock({ x, y: 319, z }, { x: 0, y: -1, z: 0 }, 384)?.block;
    if (!floor || floor.typeId.endsWith("leaves")) continue;
    const above = { x, y: floor.position.y + 1, z };
    if (dimension.getBlock(above)?.typeId !== "minecraft:air") continue;
    landing = above;
    break;
  }
  const cancel = scope.interval(() => {
    cancel();
    try {
      if (landing && (dimension.getTimeOfDay?.() ?? 0) > 12000) spawnWave(marker, landing);
    } finally {
      marker.remove();
    }
  }, 40);
}

function spawnWave(marker: Entity, position: Vector3) {
  const dimension = marker.dimension;
  function spawn(id: EntityRef | string, untilDay = false) {
    const mob = dimension.spawnEntity(id, position);
    if (untilDay) mob.addTag("dec_night_wave");
    return mob;
  }
  function nearby(typeId: EntityRef | string, radius: number) {
    return dimension.getEntities({ typeId, location: position, radius }).length > 0;
  }
  function halloween(id: EntityRef | string, carry: boolean) {
    const mob = spawn(id);
    mob.equip("head", { typeId: "minecraft:carved_pumpkin", count: 1 });
    if (!carry) return;
    const roll = Math.floor(Math.random() * 5);
    if (roll === 0) mob.equip("mainhand", { item: item_sword_of_halloween, count: 1 });
    if (roll === 1) mob.equip("mainhand", { item: item_pumpkin_candy, count: 3 });
  }
  function choose(...choices: [number, () => void][]) {
    let roll = Math.random() * choices.reduce((total, [weight]) => total + weight, 0);
    for (const [weight, summon] of choices) {
      roll -= weight;
      if (roll < 0) return summon();
    }
  }
  switch (marker.typeId) {
    case "dec:event_cold_wave":
      return choose(
        [4, () => spawn("minecraft:stray")],
        [4, () => spawn(entity_ice_zombie, true)],
        [1, () => spawn(entity_ice_blaze, true)],
        [10, () => spawn(entity_frozen_spider, true)],
        [1, () => spawn((nearby(entity_frozen_heart, 64) || nearby(entity_frozen_heart_sleeping, 64)) ? entity_frozen_ghast : entity_frozen_heart_sleeping, true)],
        [60, () => spawn(entity_tnt_snow_man, true)],
        [60, () => spawn(entity_evil_snow_man, true)],
        [60, () => spawn(entity_dark_snow_man, true)],
      );
    case "dec:event_halloween":
      return choose(
        [3, () => halloween(entity_zombie_summoner, true)],
        [10, () => halloween(entity_zombie_warrior, true)],
        [10, () => halloween("minecraft:zombie", true)],
        [10, () => halloween(entity_skeleton_knight, false)],
        [5, () => halloween(entity_skeleton_warrior, true)],
        [5, () => halloween(entity_skeleton_wizard, false)],
        [10, () => halloween("minecraft:skeleton", false)],
        [10, () => spawn(entity_pumpkin_slime, true)],
        [20, () => spawn(entity_player_ghost, true)],
        [2, () => spawn(entity_vengeful_ghost, true)],
        [20, () => spawn(entity_rumorer, true)],
        [3, () => spawn(entity_werewolf, true)],
        [1, () => spawn(entity_dark_werewolf, true)],
      );
    case "dec:event_shadow_night":
      return choose(
        [1, () => spawn(entity_shadow_archer, true)],
        [1, () => spawn(entity_shadow_creeper, true)],
        [1, () => spawn(entity_shadow_skeleton, true)],
        [1, () => spawn(entity_shadow_zombie, true)],
      );
    case "dec:event_silent_night":
      return choose(
        [1, () => spawn(entity_lurk_skeleton, true)],
        [1, () => spawn(entity_lurk_zombie, true)],
      );
    case "dec:event_skeleton_wave":
      return choose(
        [40, () => spawn("minecraft:skeleton")],
        [40, () => spawn(entity_skeleton_warrior)],
        [10, () => spawn(entity_mystical_skeleton)],
        [20, () => spawn(entity_skeleton_wizard)],
        [30, () => spawn(entity_skeleton_knight)],
        [2, () => { spawn(entity_skeleton_knight); spawn("minecraft:skeleton_horse"); }],
        [1, () => spawn(entity_soul_skeleton, true)],
        [1, () => spawn(entity_mummy_skeleton, true)],
        [1, () => spawn("minecraft:wither_skeleton", true)],
        [1, () => spawn(entity_skeleton_assassin, true)],
        [1, () => spawn(entity_nether_skeleton_wizard, true)],
        [1, () => spawn(entity_nether_skeleton, true)],
        [1, () => spawn(entity_warped_skeleton, true)],
        [1, () => spawn(entity_radiate_skeleton, true)],
        [1, () => { spawn((nearby(entity_skeleton_knight_commander, 32)) ? entity_skeleton_knight : entity_skeleton_knight_commander, true); spawn("minecraft:skeleton_horse"); }],
      );
    case "dec:event_zombie_wave":
      return choose(
        [60, () => spawn(entity_blood_zombie)],
        [30, () => spawn("minecraft:zombie")],
        [1, () => spawn(entity_zombie_summoner)],
        [3, () => spawn(entity_zombie_warrior)],
        [1, () => spawn(entity_shadow_zombie, true)],
        [2, () => spawn(entity_soul_zombie, true)],
        [3, () => spawn(entity_mushroom_zombie)],
        [2, () => spawn(entity_ice_zombie, true)],
        [2, () => spawn(entity_watcher, true)],
        [3, () => spawn(entity_swamp_drowned)],
        [1, () => spawn("minecraft:drowned")],
        [3, () => spawn(entity_mummy, true)],
        [1, () => spawn("minecraft:husk")],
      );
  }
}
