import { hud, type Player, type ScriptItem } from "@dec-development/rimeweave/runtime";
import { binding, bookPage } from "./book-page.mts";
import { item_magic_scroll_blue } from "../items/references.mts";
import type { Order } from "./orders.mts";
import { readTask, rollTasks, submit, taskProgress } from "./scroll.mts";

type Scroll = ScriptItem<{ orders: string; page: number }>;

// 部分归档正文的材料顺序与 needs 不同。只补没有 displayName 的名称，数量以 needs 为准。
const materialNames: Record<string, string[]> = {
  "004": ["铜头盔", "铜胸甲", "铜护腿", "铜靴"],
  "008": ["骑士头盔", "铁胸甲", "铁护腿", "铁靴"],
  "017": ["雪块", "水桶"],
  "021": ["冰锭", "铁锭", "金锭"],
  "022": ["溪流石", "紫水晶碎片"],
  "025": ["溪流石", "海晶碎片"],
  "030": ["回响碎片"],
};

function needName(task: Order, i: number) {
  const { item } = task.needs[i];
  if (typeof item !== "string" && "displayName" in item && typeof item.displayName === "string")
    return item.displayName;
  const description = task.text.split("奖励")[0];
  return materialNames[task.id]?.[i] ?? description.match(/\d+([^\d，。 （]+)(?:（.*）)?\s*。$/)?.[1] ?? "材料";
}

function pageLabel(task: Order, index: number) {
  const name = task.needs.length ? needName(task, 0) : task.level ? "等级" : "邮件";
  return `${index + 1} ${name.slice(0, 3)}`;
}

function preview(player: Player, task: Order, page: number, total: number, tab: number) {
  const { counts, level, ready } = taskProgress(player, task);
  const title = task.title.replace(/^魔法邮件NO:\S+\s*/, "魔法邮件").replace(/^来自地府的/, "");
  const status = ready ? "可提交" : task.needs[0]?.slot ? "待穿戴" : "未满足";
  const [description, reward] = task.text.split(/奖励[：:]?/);
  const needs = task.needs.map((need, i) =>
    (need.slot ? "穿戴  " : "交付  ") + needName(task, i) + "   " + counts[i] + " / " + need.count,
  );
  if (task.level) needs.push("等级  " + level + " / " + task.level);
  if (!needs.length) needs.push("无需额外材料或装备");
  let lines;
  if (tab === 1) {
    lines = description.match(/.{1,20}/gu) ?? [];
  } else if (tab === 2) {
    const prizes = reward.split(/[，。]/).filter(s => s && !s.includes("经验"));
    lines = ["完成后获得", ...prizes];
    if (!prizes.length) lines.push("本次委托只奖励经验。");
  } else {
    const header = tab === 3
      ? ready ? "确认后消耗卷轴及所需材料" : "条件未满足，无法提交"
      : "任务要求 · 装备和等级不扣除";
    lines = [header, ...needs];
  }
  return bookPage("textures/items/magic_scroll_blue.png", title, (page + 1) + " / " + total + " · " + status,
    task.xp ? "经验 +" + task.xp : "物品奖励", lines);
}

export async function useScroll(self: Scroll, player: Player) {
  const first = !self.data.orders;
  if (first) self.data.orders = rollTasks();
  const { orders, page } = self.data;
  const slot = player.selectedSlot;
  const pages = orders.split(",").map((_, i) => readTask(orders, i).task);
  let poll;
  try {
    poll = hud?.openChoices?.(player, {
      title: "蓝魔法卷轴",
      skin: binding("textures/ui/letter.png"),
      rows: [
        { label: "翻页", choices: pages.map(pageLabel), selected: page },
        { label: "操作", choices: ["进度", "原文", "奖励", "提交"], selected: 0 },
      ],
      preview: ([index, tab]) => preview(player, pages[index], index, pages.length, tab),
    });
  } catch (error) {
    if (!(error instanceof Error && error.message === "This runtime does not support choice forms")) throw error;
  }

  let index = page;
  if (poll) {
    // 返回物品脚本的 Promise，让 RW 排斥重复使用。waitTicks 每刻校验原卷轴实例。
    for (;;) {
      await self.waitTicks(1);
      if (!player.isAlive || player.selectedSlot !== slot) return;
      const result = poll();
      if (result === undefined) continue;
      if (!result || self.data.orders !== orders || self.data.page !== page) return;
      index = result[0];
      if (!pages[index]) return;
      self.data.page = index;
      if (result[1] !== 3) return;
      break;
    }
  } else if (first || !player.movement.sneaking) {
    // 无选择面板时沿用首次查看、普通翻页、潜行提交。
    if (!first) self.data.page = index = (page + 1) % pages.length;
    const task = pages[index];
    player.sendMessage(
      `§b蓝魔法卷轴 ${index + 1}/${pages.length} · ${task.lore} §f${task.title}\n${task.text}` +
        "\n§e使用翻页，潜行使用提交。完成一项后消耗卷轴。",
    );
    return;
  }
  if (!submit(player, pages[index], item_magic_scroll_blue)) player.sendMessage("§c请检查主手卷轴、装备、等级和材料。");
}
