/** 不依赖游戏对象的数值规则，服务端和离线回归测试共用。 */
export function choose<T extends { weight?: number }>(
  entries: readonly T[],
  random = Math.random,
): T | undefined {
  const total = entries.reduce((sum, x) => sum + (x.weight ?? 1), 0);
  let cursor = random() * total;
  for (const entry of entries) if ((cursor -= entry.weight ?? 1) < 0) return entry;
}

export function recoveryDelay(gain: number, elapsed: number) {
  // DecClient 的低增益曲线，先映射再做指数衰减。保留小数直到下一次扣减。
  const mapped = gain < 1 ? 10 * Math.pow(1.05, gain - 1) - 9 : gain;
  return 60 * Math.pow(1 / (1.009 + 0.001 * mapped), elapsed);
}
