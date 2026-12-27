import type { Player } from "@dec-development/rimeweave/runtime";

function scoreValue(key: string, value: number | undefined) {
  const n = value !== undefined && Number.isFinite(value) ? value : undefined;
  switch (key) {
    case "magicpoint":
      // maxmagic 只限制自然恢复。末影晶核在 60 点时仍可补 40 点。
      return Math.max(0, Math.min(100, Math.trunc(n ?? 20)));
    case "maxmagic":
      return Math.max(20, Math.min(60, Math.trunc(n ?? 20)));
    case "magicgain":
      return Math.max(0, Math.min(20, Math.trunc(n ?? 0)));
    default:
      return n ?? 0;
  }
}

export function score(p: Player, key: string) {
  return scoreValue(key, p.data.get<number>("dec." + key));
}
export function setScore(p: Player, key: string, n: number) {
  // 图腾、方块也能在玩家更新之外结算魔力。
  if (!Number.isFinite(n) || (key === "magicpoint" && p.isAlive === false)) return;
  p.data.set("dec." + key, scoreValue(key, n));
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
