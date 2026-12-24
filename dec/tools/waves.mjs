import { custom, ticks } from "./catalog.mjs";

// 六种夜间标记均为一次性刷怪点。只导入加权结果，原命令不会在 Java 解释执行。
export function wave(x) {
  if (!x.local.startsWith("event_")) return;
  const summon = x.data.events["minecraft:summon"];
  const choices = summon.sequence[1].randomize.map((branch) => {
    const commands = (branch.queue_command ?? branch.sequence[0].queue_command).command;
    const ids = commands.flatMap((line) => {
      const name = line.match(/\bsummon ([\w:]+)/)?.[1];
      if (!name) return [];
      if (name.startsWith("dec:") && !custom.some((c) => c.id === name))
        throw Error("未注册的波次生物 " + name);
      return [name.includes(":") ? name : "minecraft:" + name];
    });
    if (!ids.length) throw Error(x.path);
    const guards = commands.flatMap((line) =>
      [...line.matchAll(/unless entity @e\[([^\]]+)\]/g)].map((m) => m[1]),
    );
    const blockedBy = guards.map((g) => g.match(/type=([\w:]+)/)[1]);
    const fallback = guards.length ? ids.splice(1, 1)[0] : undefined;
    const hands = branch.sequence?.[1]?.randomize.map((choice) => {
      const match = choice.queue_command?.command[0].match(/mainhand 0 ([\w:]+)(?: (\d+))?/);
      return { weight: choice.weight, item: match?.[1], count: Number(match?.[2] ?? 1) };
    });
    return {
      weight: branch.weight,
      ids,
      blockedBy,
      range: guards.length ? Number(guards[0].match(/r=(\d+)/)[1]) : 0,
      fallback,
      helmet: commands.some((line) => line.endsWith("carved_pumpkin"))
        ? "minecraft:carved_pumpkin"
        : undefined,
      hands,
      untilDay: commands.some((line) => line.includes("minecraft:from_night_event")),
    };
  });
  return { delay: ticks(x.c["minecraft:timer"].time), choices };
}
export function nativeEquipment(c, loot) {
  const source = c["minecraft:equipment"];
  if (!source) return;
  const path = source.table.replace(/^loot_tables\//, "").replace(/\.json$/, "");
  const table = loot.ids.get(path);
  if (!table) return;
  const slots = { hand: "mainhand", chestplate: "chest", leggings: "legs", boots: "feet" };
  const drops = {};
  for (const { slot, drop_chance } of source.slot_drop_chance ?? []) {
    const part = slot.split(".").at(-1);
    drops[slots[part] ?? part] = drop_chance;
  }
  return { table: "dec:rimeweave/" + table, drops };
}
