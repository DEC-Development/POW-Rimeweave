import { vanillaEntities } from "@dec-development/rimeweave/vanilla";
import * as entities from "./references.mts";

export const ash_knight = [
  entities.entity_ash_knight,
] as const;

export const werewolf = [
  entities.entity_dark_werewolf,
  entities.entity_werewolf,
] as const;

export const zombie = [
  vanillaEntities.zombie,
  entities.entity_blood_zombie,
  entities.entity_ice_zombie,
  entities.entity_illusion_zombie,
  entities.entity_lurk_zombie,
  entities.entity_mummy,
  entities.entity_mushroom_zombie,
  entities.entity_shadow_zombie,
  entities.entity_shadow_zombie_puppet,
  entities.entity_skeleton_knight,
  entities.entity_skeleton_knight_commander,
  entities.entity_soul_zombie,
  entities.entity_swamp_drowned,
  entities.entity_watcher,
  entities.entity_zombie_fish,
  entities.entity_zombie_summoner,
  entities.entity_zombie_warrior,
] as const;

export const skeleton = [
  vanillaEntities.skeleton,
  entities.entity_lurk_skeleton,
  entities.entity_mummy_skeleton,
  entities.entity_mystical_skeleton,
  entities.entity_nether_skeleton,
  entities.entity_nether_skeleton_wizard,
  entities.entity_radiate_skeleton,
  entities.entity_shadow_skeleton,
  entities.entity_shadow_skeleton_puppet,
  entities.entity_skeleton_assassin,
  entities.entity_skeleton_knight,
  entities.entity_skeleton_knight_commander,
  entities.entity_skeleton_warrior,
  entities.entity_skeleton_wizard,
  entities.entity_soul_skeleton,
  entities.entity_warped_skeleton,
] as const;
