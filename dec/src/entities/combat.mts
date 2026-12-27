import { entity_sea_urchin } from "./creatures/animals.mts";
import { entity_rumorer } from "./creatures/humanoids.mts";
import { entity_end_stone_golem, entity_warped_skeleton } from "./creatures/nether-and-end.mts";
import {
  entity_enchant_armor,
  entity_enchant_armor_by_boss,
  entity_enchant_diamond_armor,
  entity_ender_witch_puppet,
  entity_friendly_spider,
  entity_ghost_diamond_axe,
  entity_ghost_diamond_staff,
  entity_ghost_diamond_sword,
  entity_ghost_iron_axe,
  entity_ghost_iron_sword,
  entity_ghost_wooden_staff,
  entity_shadow_zombie_puppet,
} from "./creatures/summons.mts";
import {
  entity_mushroom_zombie,
  entity_soul_skeleton,
  entity_soul_zombie,
  entity_mummy,
  entity_radiate_skeleton,
  entity_skeleton_warrior,
} from "./creatures/undead.mts";
import {
  entity_ash_horse_head,
  entity_ash_knight_head,
  entity_ash_sword,
  entity_enchant_illager,
  entity_enchant_illager_1,
  entity_host_of_deep,
  entity_host_of_deep_1,
  entity_host_of_deep_2,
  entity_shadow_soul_1,
  entity_shadow_soul_2,
  entity_escaped_soul_3,
  entity_escaped_soul_2,
  entity_escaped_soul_1,
  entity_escaped_soul,
  entity_entity_soul,
  entity_entity_soul_1,
  entity_everlasting_winter_ghast_anchor,
  entity_everlasting_winter_ghast_1,
  entity_ash_horse,
  entity_ash_knight,
  entity_everlasting_winter_ghast,
  entity_escaped_soul_entity,
  entity_vengeful_ghost,
  entity_obsidian_golem,
} from "./bosses.mts";
import {
  entity_gargoyle,
  entity_radiate_enderman,
  entity_mushroom_monster,
} from "./creatures/monsters.mts";
import {
  entity_elf_of_deep,
  entity_shadow_of_deep,
  entity_little_soul,
  entity_soul_insect,
  entity_soul_blaze,
  entity_player_ghost,
  entity_real_soul,
  entity_son_of_chaos,
  entity_soul,
  entity_soul_soldier,
} from "./creatures/spirits.mts";
import {
  entity_frozen_man,
  entity_frozen_spider,
  entity_ice_zombie,
  entity_ice_bat,
  entity_ice_spirit,
} from "./creatures/winter.mts";
import { l_entities_soul_blaze } from "../loot/entities.mts";
import {
  events,
  vec,
  world,
  type EntityType,
  type EntityDamageEvent,
  type EntityDeathEvent,
} from "@dec-development/rimeweave/runtime";
import { exposeSoul, finishSoulForm, soulFeedback } from "./lifecycle.mts";

const ghosts = [entity_ghost_diamond_axe, entity_ghost_diamond_staff, entity_ghost_diamond_sword,
  entity_ghost_iron_axe, entity_ghost_iron_sword, entity_ghost_wooden_staff];
const deep = [entity_host_of_deep, entity_host_of_deep_1, entity_host_of_deep_2, entity_elf_of_deep, entity_shadow_of_deep];
const souls = [entity_soul, entity_little_soul, entity_real_soul, entity_soul_blaze, entity_soul_insect, entity_soul_skeleton,
  entity_soul_soldier, entity_soul_zombie, entity_entity_soul, entity_entity_soul_1, entity_shadow_soul_1, entity_shadow_soul_2,
  entity_escaped_soul, entity_escaped_soul_1, entity_escaped_soul_2, entity_escaped_soul_3, entity_escaped_soul_entity];

if (events.entity.hurt.before.supported) events.entity.hurt.before.subscribe(event => {
  const { entity, source, cause } = event;
  if (!world.isLocalType(entity.typeId)) return;
  if (world.matchesType(entity, entity_escaped_soul_3)) return event.cancel();
  if (cause === "fall" && [entity_entity_soul, entity_entity_soul_1, entity_shadow_soul_1, entity_shadow_soul_2,
    entity_escaped_soul_entity, entity_elf_of_deep, entity_shadow_of_deep].some(type => world.matchesType(entity, type))) return event.cancel();
  if (!source || !world.isLocalType(source.typeId)) return;
  if (deep.some(type => world.matchesType(entity, type)) && deep.some(type => world.matchesType(source, type))) return event.cancel();
  if ((world.matchesType(entity, entity_enchant_illager) || world.matchesType(entity, entity_enchant_illager_1)) &&
    ghosts.some(type => world.matchesType(source, type))) return event.cancel();
  if ((world.matchesType(entity, entity_entity_soul) || world.matchesType(entity, entity_entity_soul_1) ||
    world.matchesType(entity, entity_soul_soldier) && world.getEntity(entity.id)?.data.get("dec_boss_owner")) &&
    souls.some(type => world.matchesType(source, type))) event.cancel();
});

export function onDeath({ entity, source, position, dimensionId, tags }: EntityDeathEvent) {
  if (!world.isLocalType(entity.typeId)) return;
  const mob = world.getEntity(entity.id);
  const deathTags = tags ?? mob?.tags ?? [];
  const linkedId = (prefix: string) => deathTags.find(tag => tag.startsWith(prefix))?.slice(prefix.length);
  const where = position ?? mob?.position;
  const ownerId = linkedId("dec_boss_owner=") ?? mob?.data.get<string>("dec_boss_owner");
  if (ownerId) {
    const owner = world.getEntity(ownerId);
    // Original soul death events target their boss within 64 blocks. Some hosts only retain tags.
    const dimension = dimensionId ?? mob?.dimension.id;
    if (owner?.isAlive && (!dimension || owner.dimension.id === dimension) && (!where || vec.distance(owner.position, where) <= 64)) {
      if (world.matchesType(entity, entity_soul_soldier) && world.matchesType(owner, entity_escaped_soul)) {
        soulFeedback(owner);
      } else if ((world.matchesType(entity, entity_entity_soul) && world.matchesType(owner, entity_escaped_soul_1)) ||
        (world.matchesType(entity, entity_entity_soul_1) && world.matchesType(owner, entity_escaped_soul_2))) {
        exposeSoul(owner, entity.id);
      } else if (world.matchesType(entity, entity_escaped_soul_entity)) finishSoulForm(owner, entity.id);
    }
  }
  const dimension = dimensionId ? world.getDimension(dimensionId) : mob?.dimension;
  if (!where || !dimension) return;
  const spawn = (type: EntityType) => dimension.spawnEntity(type, where, mob);
  switch (entity.typeId) {
    case world.typeId(entity_ash_horse): spawn(entity_ash_horse_head); break;
    case world.typeId(entity_ash_knight): spawn(entity_ash_knight_head); spawn(entity_ash_sword); break;
    case world.typeId(entity_mushroom_zombie):
      for (let i = 0; i < 4; i++) spawn(entity_mushroom_monster);
      break;
    case world.typeId(entity_everlasting_winter_ghast): {
      const next = spawn(entity_everlasting_winter_ghast_1);
      const anchorId = linkedId("dec_winter_anchor=");
      if (anchorId) next.addTag("dec_winter_anchor=" + anchorId);
      for (let i = 0; i < 3; i++) spawn(entity_ice_spirit);
      break;
    }
    case world.typeId(entity_everlasting_winter_ghast_1): {
      const anchorId = linkedId("dec_winter_anchor=");
      const anchor = anchorId ? world.getEntity(anchorId) : undefined;
      if (anchor && world.matchesType(anchor, entity_everlasting_winter_ghast_anchor)) anchor.remove();
      break;
    }
    case world.typeId(entity_soul_blaze):
    case world.typeId(entity_soul_skeleton):
    case world.typeId(entity_soul_zombie): {
      const soul = spawn(entity_soul);
      soul.addTag("dec_temporary_soul");
      if (world.matchesType(entity, entity_soul_blaze)) soul.addTag("dec_blaze_soul");
      break;
    }
    case world.typeId(entity_soul): {
      if (!(tags ?? mob?.tags)?.includes("dec_blaze_soul") || !source) break;
      const player = world.getPlayer(source.id);
      player?.giveLoot(l_entities_soul_blaze);
      player?.addExperience(12);
      break;
    }
  }
}

export function onMeleeHit({ entity, source, amount, cause }: EntityDamageEvent) {
  if (!source || amount <= 0 || !["melee", "mob", "mobAttack", "mob_attack", "entityAttack", "entity_attack"].includes(cause)) return;
  const target = world.getEntity(entity.id);
  if (!target?.isAlive) return;
  switch (source.typeId) {
    case world.typeId(entity_enchant_armor):
    case world.typeId(entity_enchant_armor_by_boss):
      target.addEffect("minecraft:weakness", { duration: 400 });
      break;
    case world.typeId(entity_enchant_diamond_armor):
      target.addEffect("minecraft:weakness", { duration: 800 });
      break;
    case world.typeId(entity_end_stone_golem):
      target.addEffect("minecraft:levitation", { duration: 80 });
      break;
    case world.typeId(entity_ender_witch_puppet):
    case world.typeId(entity_player_ghost):
      target.addEffect("minecraft:blindness", { duration: 60 });
      break;
    case world.typeId(entity_friendly_spider):
      target.addEffect("minecraft:poison", { duration: 140 });
      break;
    case world.typeId(entity_frozen_man):
      target.addEffect("minecraft:slowness", { duration: 120 });
      break;
    case world.typeId(entity_frozen_spider):
    case world.typeId(entity_ice_zombie):
      target.addEffect("minecraft:slowness", { duration: 140 });
      break;
    case world.typeId(entity_gargoyle):
      target.addEffect("minecraft:mining_fatigue", { duration: 6000 });
      break;
    case world.typeId(entity_ghost_diamond_axe):
      target.addEffect("minecraft:slowness", { duration: 300 });
      break;
    case world.typeId(entity_ghost_iron_axe):
      target.addEffect("minecraft:slowness", { duration: 200 });
      break;
    case world.typeId(entity_ice_bat):
      target.addEffect("minecraft:slowness", { duration: 240 });
      break;
    case world.typeId(entity_mummy):
      target.addEffect("minecraft:wither", { duration: 200 });
      break;
    case world.typeId(entity_radiate_enderman):
      target.addEffect("minecraft:nausea", { duration: 400 });
      break;
    case world.typeId(entity_radiate_skeleton):
      target.addEffect("minecraft:poison", { duration: 100 });
      break;
    case world.typeId(entity_real_soul):
    case world.typeId(entity_rumorer):
    case world.typeId(entity_soul):
    case world.typeId(entity_shadow_of_deep):
    case world.typeId(entity_shadow_soul_1):
    case world.typeId(entity_shadow_soul_2):
    case world.typeId(entity_escaped_soul_entity):
      target.addEffect("minecraft:blindness", { duration: 20 });
      break;
    case world.typeId(entity_sea_urchin):
      target.addEffect("minecraft:poison", { duration: 200 });
      break;
    case world.typeId(entity_shadow_zombie_puppet):
    case world.typeId(entity_vengeful_ghost):
      target.addEffect("minecraft:blindness", { duration: 100 });
      break;
    case world.typeId(entity_skeleton_warrior):
      target.addEffect("minecraft:weakness", { duration: 100 });
      break;
    case world.typeId(entity_son_of_chaos):
      target.addEffect("minecraft:wither", { duration: 100 });
      break;
    case world.typeId(entity_soul_zombie):
      target.addEffect("minecraft:blindness", { duration: 40 });
      break;
    case world.typeId(entity_warped_skeleton):
      target.addEffect("minecraft:wither", { duration: 120 });
      break;
    case world.typeId(entity_obsidian_golem):
      target.addEffect("minecraft:slowness", { duration: 40 });
      break;
  }
}
