import { world, type ItemRef, type Player, type SlotExchange } from "@dec-development/rimeweave/runtime";
import { tasks, type Order } from "./orders.mts";
import { matchesItem } from "../items/matching.mts";

const orders = new Map(tasks.map(task => [task.id, task]));

// 每张卷轴独立保存候选任务。原版允许同一任务重复抽中。
export function rollTasks() {
  return Array.from(
    { length: 1 + Math.floor(Math.random() * 3) },
    () => tasks[Math.floor(Math.random() * tasks.length)].id,
  ).join(",");
}
export function readTask(choices: string, index: number) {
  const ids = choices.split(",");
  const task = orders.get(ids[index]);
  if (!task) throw Error("无效卷轴任务");
  return { task, count: ids.length };
}

// 预览和提交使用同一套匹配规则。提交时重新计算，不复用预览时的背包快照。
export function taskProgress(p: Player, t: Order, bag = p.inventory) {
  const level = p.experience.level;
  const edits: SlotExchange[] = [];
  const counts = t.needs.map(need => {
    if (need.slot) return matchesItem(p.equipment.get(need.slot)?.typeId, need.item) ? 1 : 0;
    let left = need.count;
    for (let i = 0; bag && i < Math.min(36, bag.size) && left > 0; i++) {
      const s = bag.get(i);
      if (!s || !matchesItem(s.typeId, need.item)) continue;
      const n = Math.min(s.count, left);
      edits.push({ slot: i, consume: s, count: n });
      left -= n;
    }
    return need.count - left;
  });
  const ready = level >= t.level && counts.every((n, i) => n >= t.needs[i].count);
  return { level, counts, ready, edits };
}

// 装备和等级只检查。材料可分散在多个槽位，与当前主手卷轴一次扣除。
export function submit(p: Player, t: Order, scroll: ItemRef) {
  const bag = p.inventory;
  const held = p.selectedSlot;
  if (!bag || bag.get(held)?.typeId !== world.typeId(scroll)) return false;
  const { ready, edits } = taskProgress(p, t, bag);
  if (!ready || !bag.exchange([{ slot: held, consume: scroll, count: 1 }, ...edits])) return false;
  p.giveLoot(t.reward);
  p.addExperience(t.xp);
  p.sendMessage("§a" + t.complete + " +" + t.xp + " 经验");
  return true;
}
