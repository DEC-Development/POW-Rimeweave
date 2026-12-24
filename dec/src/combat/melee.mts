import {
  world,
  vec,
  system,
  type Entity,
  type Player,
  type Vector3,
} from "@dec-development/rimeweave/runtime";
export const bosses = new Set([
  "dec:abyssal_controller",
  "dec:ash_horse",
  "dec:ash_horse_head",
  "dec:ash_horse_head_tp_anchor",
  "dec:ash_knight",
  "dec:ash_knight_head",
  "dec:ash_knight_head_tp_anchor",
  "dec:ash_sword",
  "dec:enchant_illager",
  "dec:enchant_illager_1",
  "dec:enchant_illager_2",
  "dec:entity_soul",
  "dec:entity_soul_1",
  "dec:escaped_soul",
  "dec:escaped_soul_1",
  "dec:escaped_soul_2",
  "dec:escaped_soul_3",
  "dec:escaped_soul_entity",
  "dec:everlasting_winter_ghast",
  "dec:everlasting_winter_ghast_1",
  "dec:everlasting_winter_ghast_anchor",
  "dec:host_of_deep",
  "dec:host_of_deep_1",
  "dec:host_of_deep_2",
  "dec:king_of_pillager",
  "dec:leaves_golem",
  "dec:predators",
  "dec:radiate_crystal",
  "dec:shadow_crystal",
  "dec:shadow_soul_1",
  "dec:shadow_soul_2",
  "minecraft:wither",
  "minecraft:ender_dragon",
]);
export function ahead(p: Player, distance: number) {
  return vec.add(p.position, vec.scale(p.viewDirection, distance));
}
export function nearby(p: Player, radius: number, min = 0, location = p.position) {
  return p.dimension
    .getEntities({ location, radius })
    .filter(
      (e) =>
        e.id !== p.id &&
        e.health !== undefined &&
        e.typeId !== "minecraft:item" &&
        vec.distance(e.position, location) >= min,
    );
}
export function hit(p: Player, targets: Entity[], amount: number) {
  for (const target of targets) target.damage(amount, { source: p, cause: "melee" });
}
/** 刀刃位于视线前方 0.8 格。原短剑命中盒宽 0.6、高 2，脚下留 0.4 格余量。 */
export function stab(p: Player, damage: number) {
  const center = ahead(p, 0.8);
  const targets = nearby(p, 2, 0, center).filter(
    ({ position: v }) =>
      Math.abs(v.x - center.x) <= 0.3 &&
      Math.abs(v.z - center.z) <= 0.3 &&
      v.y >= center.y - 0.4 &&
      v.y <= center.y + 1.6,
  );
  hit(p, targets, damage);
  return targets;
}
export function sweep(p: Player, radius: number, damage: number) {
  const targets = nearby(p, radius, 0, ahead(p, 1));
  hit(p, targets, damage);
  return targets;
}
/** 战斧每个方向各判定一次。风暴战斧额外覆盖四个对角线。 */
export function spin(p: Player, damage: number, storm = false) {
  for (const side of [-1, 1]) {
    const distance = storm ? side * 2 : side;
    const centers = [
      [distance, 0],
      [0, distance],
    ];
    if (storm) centers.push([side, 1], [side, -1]);
    for (const [x, z] of centers)
      hit(p, nearby(p, storm ? 2 : 1.3, 0, vec.add(p.position, vec.of(x, 0, z))), damage);
  }
}
export function dash(p: Player, speed: number) {
  const { x, z } = p.viewDirection,
    scale = speed / Math.max(0.000001, Math.hypot(x, z));
  p.applyImpulse(vec.of(x * scale, 0, z * scale));
}
// 刺剑的每一段伤害以玩家的实时位置为中心。最后一段结束后再保留一个间隔的免伤标签。
const pulses = new Map<string, number>();
export function sustain(p: Player, kind: "lightning" | "magic", damage: number, tag: string) {
  const key = p.id + ":" + tag;
  const previous = pulses.get(key);
  if (previous !== undefined) system.clearRun(previous);
  p.addTag(tag);
  let left = 5;
  const strike = (p: Player) => {
    left--;
    for (const e of p.dimension.getEntities({ location: p.position, radius: 2 })) {
      if (
        e.id === p.id ||
        ["minecraft:item", "minecraft:painting", "minecraft:armor_stand"].includes(e.typeId)
      )
        continue;
      if (e.health === undefined || e.tags.includes(tag)) continue;
      e.damage(
        damage,
        kind === "lightning"
          ? { source: p, damageType: "minecraft:lightning_bolt" }
          : { source: p, cause: "magic" },
      );
    }
  };
  const timer = system.runInterval(() => {
    const online = world.getPlayer(p.id);
    if (online?.isAlive && left > 0) return strike(online);
    system.clearRun(timer);
    pulses.delete(key);
    online?.removeTag(tag);
  }, 4);
  pulses.set(key, timer);
  strike(p);
}
export function stopStrikes(id: string) {
  for (const [key, handle] of pulses)
    if (key.startsWith(id + ":")) {
      system.clearRun(handle);
      pulses.delete(key);
    }
}
