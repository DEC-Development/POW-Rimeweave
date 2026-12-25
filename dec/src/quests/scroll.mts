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

// 先检查全部条件，只在最后一步同时消耗材料和当前主手卷轴。
// 大宗订单可分散在不同槽位，禁止用背包中另一张卷轴代交。
export function submit(p: Player, t: Order, scroll: ItemRef) {
  const bag = p.inventory;
  if (!bag || p.experience.level < t.level) return false;
  const held = p.selectedSlot;
  if (bag.get(held)?.typeId !== world.typeId(scroll)) return false;
  const edits: SlotExchange[] = [{ slot: held, consume: scroll, count: 1 }];
  for (const need of t.needs) {
    if (need.slot) {
      if (!matchesItem(p.equipment.get(need.slot)?.typeId, need.item)) return false;
      continue;
    }
    let left = need.count;
    for (let i = 0; i < Math.min(36, bag.size) && left > 0; i++) {
      const s = bag.get(i);
      if (!s) continue;
      if (!matchesItem(s.typeId, need.item)) continue;
      const n = Math.min(s.count, left);
      edits.push({ slot: i, consume: s, count: n });
      left -= n;
    }
    if (left) return false;
  }
  if (!bag.exchange(edits)) return false;
  p.giveLoot(t.reward);
  p.addExperience(t.xp);
  p.sendMessage("§a" + t.complete + " +" + t.xp + " 经验");
  return true;
}
