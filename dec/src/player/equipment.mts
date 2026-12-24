import type { Player } from "@dec-development/rimeweave/runtime";

// 套装按实际槽位核对。海龟套使用原版头盔，其他三件来自 Dec。
function complete(p: Player, name: string) {
  const prefix = "dec:" + name + "_";
  return (
    p.equipment.get("head")?.typeId ===
      (name === "turtle" ? "minecraft:turtle_helmet" : prefix + "helmet") &&
    p.equipment.get("chest")?.typeId === prefix + "chestplate" &&
    p.equipment.get("legs")?.typeId === prefix + "leggings" &&
    p.equipment.get("feet")?.typeId === prefix + "boots"
  );
}
export function periodicArmor(p: Player, tick: number, mana: number) {
  if (tick % 20 !== 0) return mana;
  if (p.equipment.get("chest")?.typeId === "dec:wings_from_deep") {
    p.addEffect("minecraft:jump_boost", { duration: 120, amplifier: 1 });
    p.addEffect("minecraft:slow_falling", { duration: 120, amplifier: 0 });
  }
  if (
    tick % 40 === 0 &&
    p.movement.sneaking &&
    p.equipment.get("mainhand")?.typeId === "dec:turtle_sword" &&
    complete(p, "turtle")
  ) {
    p.addEffect("minecraft:slowness", { duration: 100, amplifier: 2 });
    p.addEffect("minecraft:resistance", { duration: 40, amplifier: 3 });
    p.addEffect("minecraft:regeneration", { duration: 40 });
  }
  if (mana >= 11 && mana <= 29 && complete(p, "amethyst")) return mana + 1;
  if (tick % 100 === 0 && mana <= 15 && complete(p, "wood")) return mana + 5;
  return mana;
}

export function hurtArmor(p: Player) {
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
