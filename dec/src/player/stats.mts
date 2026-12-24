import type { Player } from "@dec-development/rimeweave/runtime";

const defaults: Record<string, number> = {
  magicpoint: 20,
  maxmagic: 20,
  magicgain: 0,
  skill_count: 0,
};
export function score(p: Player, key: string) {
  return p.data.get<number>("dec." + key) ?? defaults[key] ?? 0;
}
export function setScore(p: Player, key: string, n: number) {
  p.data.set("dec." + key, n);
}

export function mana(player: Player) {
  return score(player, "magicpoint");
}
export function combo(player: Player) {
  return score(player, "skill_count");
}
export function wet(player: Player) {
  return (
    player.movement.swimming ||
    ["minecraft:water", "minecraft:flowing_water"].includes(
      player.dimension.getBlock(player.position)?.typeId ?? "",
    ) ||
    player.dimension.isRainingAt?.(player.position) === true
  );
}

export function recoveryDelay(gain: number, elapsed: number) {
  // DecClient 的低增益曲线，先映射再做指数衰减。保留小数直到下一次扣减。
  const mapped = gain < 1 ? 10 * Math.pow(1.05, gain - 1) - 9 : gain;
  return 60 * Math.pow(1 / (1.009 + 0.001 * mapped), elapsed);
}
