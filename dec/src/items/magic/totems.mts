import { entity_gingerbread_man_by_totem } from "../../entities/references.mts";
import { vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { defineItem } from "@dec-development/rimeweave/item";
import { world, type ItemType, type Player } from "@dec-development/rimeweave/runtime";
import { mana, setScore } from "../../player/stats.mts";
import { sound } from "../../effects.mts";
import { totems } from "../../creative.mts";

export const item_energy_totem = defineItem({
  creative: totems,
  stackedByData: false,
  id: "energy_totem",
  displayName: "能量图腾",
  texture: "textures/items/energy_totem",
  maxStackSize: 1,
  allowOffhand: true,
});

export const item_fire_totem = defineItem({
  creative: totems,
  stackedByData: false,
  id: "fire_totem",
  fuelTicks: 3600,
  displayName: "火焰图腾",
  texture: "textures/items/fire_totem",
  maxStackSize: 1,
  allowOffhand: true,
});

export const item_gingerbread_totem = defineItem({
  creative: totems,
  stackedByData: false,
  id: "gingerbread_totem",
  displayName: "姜饼图腾",
  texture: "textures/items/gingerbread_totem",
  maxStackSize: 1,
  allowOffhand: true,
});

export const item_ocean_totem = defineItem({
  creative: totems,
  stackedByData: false,
  id: "ocean_totem",
  displayName: "海洋图腾",
  texture: "textures/items/ocean_totem",
  maxStackSize: 1,
  allowOffhand: true,
});

// 原包每五游戏刻触发一次长刻。双持相同图腾只结算一次。
export function heldTotems(player: Player, tick: number) {
  const holds = (item: ItemType) =>
    world.matchesType(player.equipment.get("mainhand"), item) ||
    world.matchesType(player.equipment.get("offhand"), item);
  if (tick % 200 === 0 && holds(item_gingerbread_totem) && mana(player) >= 5) {
    player.dimension.spawnEntity(entity_gingerbread_man_by_totem, player.position);
    sound(player.dimension, player.position, vanillaSounds["entity.generic.eat"]);
    setScore(player, "magicpoint", mana(player) - 5);
  }
  if (tick % 600 === 0) {
    if (holds(item_ocean_totem) && mana(player) >= 15) {
      player.addEffect("minecraft:water_breathing", { duration: 600, amplifier: 0 });
      setScore(player, "magicpoint", mana(player) - 15);
    }
    if (holds(item_fire_totem) && mana(player) >= 20) {
      player.addEffect("minecraft:fire_resistance", { duration: 580, amplifier: 0 });
      setScore(player, "magicpoint", mana(player) - 15);
    }
  }
  if (holds(item_energy_totem) && mana(player) < 20)
    setScore(player, "magicpoint", mana(player) + 1);
}
