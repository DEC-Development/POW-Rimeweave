import { amethystArmorMagicIncreaseParticle, woodArmorMagicIncreaseParticle } from "../particles/bursts.mts";
import { particle } from "../effects.mts";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import { item_turtle_sword } from "../items/melee/sword.mts";
import {
  item_amethyst_helmet,
  item_wood_helmet,
  item_rupert_helmet,
  item_lava_helmet,
  item_crying_helmet,
  item_everlasting_winter_helmet,
} from "../items/armor/helmet.mts";
import {
  item_turtle_boots,
  item_amethyst_boots,
  item_wood_boots,
  item_rupert_boots,
  item_lava_boots,
  item_crying_boots,
  item_everlasting_winter_boots,
} from "../items/armor/boots.mts";
import {
  item_turtle_leggings,
  item_amethyst_leggings,
  item_wood_leggings,
  item_rupert_leggings,
  item_lava_leggings,
  item_crying_leggings,
  item_everlasting_winter_leggings,
} from "../items/armor/leggings.mts";
import {
  item_turtle_chestplate,
  item_amethyst_chestplate,
  item_wood_chestplate,
  item_rupert_chestplate,
  item_lava_chestplate,
  item_crying_chestplate,
  item_everlasting_winter_chestplate,
  item_wings_from_deep,
} from "../items/armor/chestplate.mts";
import { world, type Player } from "@dec-development/rimeweave/runtime";

// 套装按实际槽位核对。海龟套使用原版头盔，其他三件来自 Dec。
const slots = ["head", "chest", "legs", "feet"] as const;
const armorSets = {
  turtle: [
    vanillaItems.turtle_helmet,
    item_turtle_chestplate,
    item_turtle_leggings,
    item_turtle_boots,
  ],
  amethyst: [
    item_amethyst_helmet,
    item_amethyst_chestplate,
    item_amethyst_leggings,
    item_amethyst_boots,
  ],
  wood: [
    item_wood_helmet,
    item_wood_chestplate,
    item_wood_leggings,
    item_wood_boots,
  ],
  rupert: [
    item_rupert_helmet,
    item_rupert_chestplate,
    item_rupert_leggings,
    item_rupert_boots,
  ],
  lava: [
    item_lava_helmet,
    item_lava_chestplate,
    item_lava_leggings,
    item_lava_boots,
  ],
  crying: [
    item_crying_helmet,
    item_crying_chestplate,
    item_crying_leggings,
    item_crying_boots,
  ],
  everlasting_winter: [
    item_everlasting_winter_helmet,
    item_everlasting_winter_chestplate,
    item_everlasting_winter_leggings,
    item_everlasting_winter_boots,
  ],
} as const;

function complete(p: Player, name: keyof typeof armorSets) {
  return slots.every((slot, index) => world.matchesType(p.equipment.get(slot), armorSets[name][index]));
}
export function periodicArmor(p: Player, tick: number, mana: number) {
  if (tick % 20 !== 0) return mana;
  if (world.matchesType(p.equipment.get("chest"), item_wings_from_deep)) {
    p.addEffect("minecraft:jump_boost", { duration: 120, amplifier: 1 });
    p.addEffect("minecraft:slow_falling", { duration: 120, amplifier: 0 });
  }
  if (
    tick % 40 === 0 &&
    p.movement.sneaking &&
    world.matchesType(p.equipment.get("mainhand"), item_turtle_sword) &&
    complete(p, "turtle")
  ) {
    p.addEffect("minecraft:slowness", { duration: 100, amplifier: 2 });
    p.addEffect("minecraft:resistance", { duration: 40, amplifier: 3 });
    p.addEffect("minecraft:regeneration", { duration: 40 });
  }
  if (mana >= 11 && mana <= 29 && complete(p, "amethyst")) {
    particle(p.dimension, p.position, amethystArmorMagicIncreaseParticle);
    return mana + 1;
  }
  if (tick % 100 === 0 && mana <= 15 && complete(p, "wood")) {
    particle(p.dimension, p.position, woodArmorMagicIncreaseParticle);
    return mana + 5;
  }
  return mana;
}

export function hurtArmor(p: Player) {
  if (p.isAlive === false) return;
  // 一次受伤共享同一次 1～100 的随机结果，哭泣套四档效果互斥。
  const roll = 1 + Math.floor(Math.random() * 100);
  if (roll <= 20 && complete(p, "rupert")) {
    p.addEffect("minecraft:regeneration", { duration: 200 });
    p.addEffect("minecraft:speed", { duration: 100 });
  }
  if (complete(p, "lava")) p.addEffect("minecraft:fire_resistance", { duration: 80 });
  if (roll <= 40 && complete(p, "crying")) {
    const i = Math.floor((roll - 1) / 10);
    p.addEffect("minecraft:" + ["weakness", "slowness", "blindness", "nausea"][i], {
      duration: [100, 80, 100, 140][i],
    });
  }
  if (roll <= 12 && complete(p, "everlasting_winter")) {
    // 原脚本在周边有其他实体时对穿戴者施加缓慢。
    if (p.nearbyEntities(5, { exclude: [p] }).length)
      p.addEffect("minecraft:slowness", { duration: 60, amplifier: 1 });
    p.addEffect("minecraft:health_boost", { duration: 600 });
  }
}
