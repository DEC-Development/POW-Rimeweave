import {
  entity_ash_horse_head,
  entity_ash_knight_head,
  entity_ash_sword,
  entity_escaped_soul_3,
  entity_everlasting_winter_ghast_1,
} from "./bosses.mts";
import { entity_mushroom_monster } from "./creatures/monsters.mts";
import { entity_soul } from "./creatures/spirits.mts";
import { entity_ice_spirit } from "./creatures/winter.mts";
import { l_entities_soul_blaze } from "../loot/entities.mts";
import { world, type EntityType, type EntityDamageEvent, type EntityDeathEvent } from "@dec-development/rimeweave/runtime";
import { distance } from "./lifecycle.mts";

export function onDeath({ entity, source, position, dimensionId, tags }: EntityDeathEvent) {
  if (!entity.typeId.startsWith("dec:")) return;
  const mob = world.getEntity(entity.id);
  const where = position ?? mob?.position;
  const dimension = dimensionId ? world.getDimension(dimensionId) : mob?.dimension;
  if (!where || !dimension) return;
  const spawn = (type: EntityType) => dimension.spawnEntity(type, where, mob);
  switch (entity.typeId) {
    case "dec:ash_horse": spawn(entity_ash_horse_head); break;
    case "dec:ash_knight": spawn(entity_ash_knight_head); spawn(entity_ash_sword); break;
    case "dec:mushroom_zombie":
      for (let i = 0; i < 4; i++) spawn(entity_mushroom_monster);
      break;
    case "dec:everlasting_winter_ghast":
      spawn(entity_everlasting_winter_ghast_1);
      for (let i = 0; i < 3; i++) spawn(entity_ice_spirit);
      break;
    case "dec:escaped_soul_entity": {
      const candidates = dimension.getEntities({ typeId: entity_escaped_soul_3, location: where, radius: 64 });
      candidates.sort((a, b) => distance(a.position, where) - distance(b.position, where));
      candidates[0]?.remove();
      break;
    }
    case "dec:soul_blaze":
    case "dec:soul_skeleton":
    case "dec:soul_zombie": {
      const soul = spawn(entity_soul);
      soul.addTag("dec_temporary_soul");
      if (entity.typeId === "dec:soul_blaze") soul.addTag("dec_blaze_soul");
      break;
    }
    case "dec:soul": {
      if (!(tags ?? mob?.tags)?.includes("dec_blaze_soul") || !source) break;
      const player = world.getPlayer(source.id);
      player?.giveLoot(l_entities_soul_blaze);
      player?.addExperience(12);
      break;
    }
  }
}

export function onMeleeHit({ entity, source, amount, cause }: EntityDamageEvent) {
  if (!source || amount <= 0 || !["melee", "mob", "mobAttack", "entityAttack", "entity_attack"].includes(cause)) return;
  const target = world.getEntity(entity.id);
  if (!target?.isAlive) return;
  switch (source.typeId) {
    case "dec:enchant_armor":
    case "dec:enchant_armor_by_boss":
      target.addEffect("minecraft:weakness", { duration: 400 });
      break;
    case "dec:enchant_diamond_armor":
      target.addEffect("minecraft:weakness", { duration: 800 });
      break;
    case "dec:end_stone_golem":
      target.addEffect("minecraft:levitation", { duration: 80 });
      break;
    case "dec:ender_witch_puppet":
    case "dec:player_ghost":
      target.addEffect("minecraft:blindness", { duration: 60 });
      break;
    case "dec:friendly_spider":
      target.addEffect("minecraft:poison", { duration: 140 });
      break;
    case "dec:frozen_man":
      target.addEffect("minecraft:slowness", { duration: 120 });
      break;
    case "dec:frozen_spider":
    case "dec:ice_zombie":
      target.addEffect("minecraft:slowness", { duration: 140 });
      break;
    case "dec:gargoyle":
      target.addEffect("minecraft:mining_fatigue", { duration: 6000 });
      break;
    case "dec:ghost_diamond_axe":
      target.addEffect("minecraft:slowness", { duration: 300 });
      break;
    case "dec:ghost_iron_axe":
      target.addEffect("minecraft:slowness", { duration: 200 });
      break;
    case "dec:ice_bat":
      target.addEffect("minecraft:slowness", { duration: 240 });
      break;
    case "dec:mummy":
      target.addEffect("minecraft:wither", { duration: 200 });
      break;
    case "dec:radiate_enderman":
      target.addEffect("minecraft:nausea", { duration: 400 });
      break;
    case "dec:radiate_skeleton":
      target.addEffect("minecraft:poison", { duration: 100 });
      break;
    case "dec:real_soul":
    case "dec:rumorer":
    case "dec:soul":
    case "dec:escaped_soul_entity":
      target.addEffect("minecraft:blindness", { duration: 20 });
      break;
    case "dec:sea_urchin":
      target.addEffect("minecraft:poison", { duration: 200 });
      break;
    case "dec:shadow_zombie_puppet":
    case "dec:vengeful_ghost":
      target.addEffect("minecraft:blindness", { duration: 100 });
      break;
    case "dec:skeleton_warrior":
      target.addEffect("minecraft:weakness", { duration: 100 });
      break;
    case "dec:son_of_chaos":
      target.addEffect("minecraft:wither", { duration: 100 });
      break;
    case "dec:soul_zombie":
      target.addEffect("minecraft:blindness", { duration: 40 });
      break;
    case "dec:warped_skeleton":
      target.addEffect("minecraft:wither", { duration: 120 });
      break;
    case "dec:obsidian_golem":
      target.addEffect("minecraft:slowness", { duration: 40 });
      break;
  }
}
