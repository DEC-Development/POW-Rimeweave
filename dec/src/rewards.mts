import type { Player } from "@dec-development/rimeweave/runtime";
import type { LootTableDefinition, LootRange } from "@dec-development/rimeweave/loot";
import * as tables from "./generated/loot.mts";
import pages from "./generated/story.json" with { type: "json" };
import { choose } from "./logic.mts";

export function readPage(player: Player) {
  const number = (player.data.get<number>("dec.unknow_book") ?? 0) + 1;
  player.data.set("dec.unknow_book", number);
  const page = pages[String(number) as keyof typeof pages];
  if (!page) return;
  for (const line of page.lines) player.sendMessage(line);
  for (const gift of page.rewards) player.inventory?.add(gift.item, gift.count);
}

function roll(n: LootRange = 1) {
  return typeof n === "number" ? n : n[0] + Math.floor(Math.random() * (n[1] - n[0] + 1));
}
export function reward(p: Player, table: LootTableDefinition, depth = 0) {
  if (depth > 12) return;
  for (const pool of table.pools) {
    if (Math.random() >= (pool.chance ?? 1)) continue;
    for (let i = roll(pool.rolls); i > 0; i--) {
      const entry = choose(pool.entries.filter((e) => Math.random() < (e.chance ?? 1)));
      if (entry && "table" in entry)
        reward(p, tables[entry.table as keyof typeof tables], depth + 1);
      if (entry && "item" in entry) {
        const count = roll(entry.count);
        if (count > 0) p.inventory?.add(entry.item, count);
      }
    }
  }
}
