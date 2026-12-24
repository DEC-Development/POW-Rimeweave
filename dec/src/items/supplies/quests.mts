import { item_magic_scroll_blue } from "./navigation.mts";
import type { Player, SlotExchange } from "@dec-development/rimeweave/runtime";
import * as rewards from "../../loot/tasks.mts";
import orders from "../../generated/quests.json" with { type: "json" };

const rewardsByTask = new Map<string, import("@dec-development/rimeweave/loot").LootTableDefinition>([
  ["000", rewards.l_tasks_000],
  ["001", rewards.l_tasks_001],
  ["002", rewards.l_tasks_002],
  ["003", rewards.l_tasks_003],
  ["004", rewards.l_tasks_004],
  ["005", rewards.l_tasks_005],
  ["006", rewards.l_tasks_006],
  ["007", rewards.l_tasks_007],
  ["008", rewards.l_tasks_008],
  ["009", rewards.l_tasks_009],
  ["010", rewards.l_tasks_010],
  ["011", rewards.l_tasks_011],
  ["012", rewards.l_tasks_012],
  ["013", rewards.l_tasks_013],
  ["014", rewards.l_tasks_014],
  ["015", rewards.l_tasks_015],
  ["016", rewards.l_tasks_016],
  ["017", rewards.l_tasks_017],
  ["018", rewards.l_tasks_018],
  ["019", rewards.l_tasks_019],
  ["020", rewards.l_tasks_020],
  ["021", rewards.l_tasks_021],
  ["022", rewards.l_tasks_022],
  ["023", rewards.l_tasks_023],
  ["024", rewards.l_tasks_024],
  ["025", rewards.l_tasks_025],
  ["026", rewards.l_tasks_026],
  ["027", rewards.l_tasks_027],
  ["028", rewards.l_tasks_028],
  ["029", rewards.l_tasks_029],
  ["030", rewards.l_tasks_030],
  ["031", rewards.l_tasks_031],
  ["032", rewards.l_tasks_032],
  ["033", rewards.l_tasks_033],
  ["034", rewards.l_tasks_034],
  ["035", rewards.l_tasks_035],
  ["036", rewards.l_tasks_036],
  ["037", rewards.l_tasks_037],
  ["038", rewards.l_tasks_038],
  ["039", rewards.l_tasks_039],
  ["040", rewards.l_tasks_040],
  ["041", rewards.l_tasks_041],
  ["042", rewards.l_tasks_042],
  ["043", rewards.l_tasks_043],
  ["044", rewards.l_tasks_044],
  ["045", rewards.l_tasks_045],
  ["046", rewards.l_tasks_046],
  ["047", rewards.l_tasks_047],
  ["048", rewards.l_tasks_048],
  ["049", rewards.l_tasks_049],
  ["050", rewards.l_tasks_050],
  ["051", rewards.l_tasks_051],
  ["052", rewards.l_tasks_052],
  ["053", rewards.l_tasks_053],
  ["054", rewards.l_tasks_054],
  ["055", rewards.l_tasks_055],
  ["056", rewards.l_tasks_056],
  ["057", rewards.l_tasks_057],
  ["058", rewards.l_tasks_058],
  ["059", rewards.l_tasks_059],
  ["060", rewards.l_tasks_060],
  ["061", rewards.l_tasks_061],
  ["062", rewards.l_tasks_062],
  ["063", rewards.l_tasks_063],
  ["064", rewards.l_tasks_064],
  ["065", rewards.l_tasks_065],
  ["066", rewards.l_tasks_066],
  ["067", rewards.l_tasks_067],
  ["068", rewards.l_tasks_068],
  ["069", rewards.l_tasks_069],
  ["070", rewards.l_tasks_070],
  ["071", rewards.l_tasks_071],
  ["072", rewards.l_tasks_072],
  ["073", rewards.l_tasks_073],
  ["074", rewards.l_tasks_074],
  ["075", rewards.l_tasks_075],
  ["076", rewards.l_tasks_076],
  ["077", rewards.l_tasks_077],
  ["078", rewards.l_tasks_078],
  ["079", rewards.l_tasks_079],
  ["080", rewards.l_tasks_080],
  ["081", rewards.l_tasks_081],
  ["082", rewards.l_tasks_082],
  ["083", rewards.l_tasks_083],
  ["084", rewards.l_tasks_084],
  ["085", rewards.l_tasks_085],
  ["086", rewards.l_tasks_086],
  ["087", rewards.l_tasks_087],
  ["088", rewards.l_tasks_088],
  ["089", rewards.l_tasks_089],
  ["090", rewards.l_tasks_090],
  ["091", rewards.l_tasks_091],
  ["092", rewards.l_tasks_092],
  ["093", rewards.l_tasks_093],
  ["094", rewards.l_tasks_094],
  ["095", rewards.l_tasks_095],
  ["096", rewards.l_tasks_096],
  ["097", rewards.l_tasks_097],
  ["098", rewards.l_tasks_098],
  ["099", rewards.l_tasks_099],
  ["100", rewards.l_tasks_100],
  ["101", rewards.l_tasks_101],
  ["102", rewards.l_tasks_102],
  ["103", rewards.l_tasks_103],
  ["104", rewards.l_tasks_104],
  ["105", rewards.l_tasks_105],
  ["106", rewards.l_tasks_106],
  ["107", rewards.l_tasks_107],
  ["108", rewards.l_tasks_108],
  ["109", rewards.l_tasks_109],
  ["110", rewards.l_tasks_110],
  ["111", rewards.l_tasks_111],
  ["112", rewards.l_tasks_112],
  ["113", rewards.l_tasks_113],
]);
const tasks = orders.map(order => {
  const reward = rewardsByTask.get(order.id);
  if (!reward) throw Error("缺少任务奖励 " + order.id);
  return { ...order, reward };
});

type Order = (typeof tasks)[number];
type Slot = "head" | "chest" | "legs" | "feet";

// 每张卷轴独立保存候选任务。原版允许同一任务重复抽中。
export function rollTasks() {
  return Array.from(
    { length: 1 + Math.floor(Math.random() * 3) },
    () => tasks[Math.floor(Math.random() * tasks.length)].id,
  ).join(",");
}
export function readTask(choices: string, index: number) {
  const ids = choices.split(",");
  const task = tasks[Number(ids[index])];
  if (!task || task.id !== ids[index]) throw Error("无效卷轴任务");
  return { task, count: ids.length };
}

// 先检查全部条件，只在最后一步同时消耗材料和当前主手卷轴。
// 大宗订单可分散在不同槽位，禁止用背包中另一张卷轴代交。
export function submit(p: Player, t: Order) {
  const bag = p.inventory;
  if (!bag || p.experience.level < t.level) return false;
  const held = p.selectedSlot;
  if (bag.get(held)?.typeId !== "dec:magic_scroll_blue") return false;
  const edits: SlotExchange[] = [{ slot: held, consume: item_magic_scroll_blue, count: 1 }];
  for (const need of t.needs) {
    if (need.slot) {
      const actual = p.equipment.get(need.slot as Slot)?.typeId;
      if (
        actual !== need.item &&
        actual !== need.item.replace("minecraft:copper_", "dec:compat_copper_")
      )
        return false;
      continue;
    }
    let left = need.count;
    for (let i = 0; i < Math.min(36, bag.size) && left > 0; i++) {
      const s = bag.get(i);
      if (!s) continue;
      const id =
        s.typeId === "minecraft:yellow_flower"
          ? "minecraft:dandelion"
          : s.typeId === "minecraft:snow"
            ? "minecraft:snow_block"
            : s.typeId;
      if (id !== need.item) continue;
      const n = Math.min(s.count, left);
      edits.push({ slot: i, consume: s.typeId, count: n });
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
