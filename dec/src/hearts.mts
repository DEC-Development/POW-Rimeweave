import type { Player } from "@dec-development/rimeweave/runtime";
// 基岩版玩家组件组按 hpl 标签切换。Java 只调整基础生命，套装加成继续生效。
export function setHeartLevel(player: Player, level: number) {
  for (const tag of player.tags)
    if (/^hpl[1-8]$/.test(tag) && tag !== "hpl" + level) player.removeTag(tag);
  if (!player.tags.includes("hpl" + level)) player.addTag("hpl" + level);
  player.data.set("dec.heartLevel", level);
  player.setBaseMaxHealth?.(8 + level * 2);
}
