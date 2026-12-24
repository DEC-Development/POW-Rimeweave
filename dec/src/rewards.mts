import type { Player } from "@dec-development/rimeweave/runtime";
import pages from "./generated/story.json" with { type: "json" };

export function readPage(player: Player) {
  const number = (player.data.get<number>("dec.unknow_book") ?? 0) + 1;
  player.data.set("dec.unknow_book", number);
  const page = pages[String(number) as keyof typeof pages];
  if (!page) return;
  for (const line of page.lines) player.sendMessage(line);
  for (const gift of page.rewards) player.inventory?.add(gift.item, gift.count);
}
