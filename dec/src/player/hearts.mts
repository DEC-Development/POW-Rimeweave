import type { Player } from "@dec-development/rimeweave/runtime";

const heartTag = /^hpl[1-8]$/;

export function restoreHeartLevel(player: Player) {
  const level = player.data.get<number>("dec.heartLevel");
  if (level !== undefined && Number.isInteger(level) && level >= 1 && level <= 8)
    return setHeartLevel(player, level);
  const tag = player.tags.find((t) => heartTag.test(t));
  setHeartLevel(player, tag ? Number(tag.slice(3)) : 1);
}

export function setHeartLevel(player: Player, level: number) {
  if (!Number.isInteger(level) || level < 1 || level > 8) return;
  const tags = player.tags;
  for (const tag of tags)
    if (heartTag.test(tag) && tag !== "hpl" + level) player.removeTag(tag);
  if (!tags.includes("hpl" + level)) player.addTag("hpl" + level);
  player.data.set("dec.heartLevel", level);
  // 重生后即使标签保留，也要给新角色重新应用基础生命，保留装备加成。
  player.setBaseMaxHealth?.(8 + level * 2);
}
