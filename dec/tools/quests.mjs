import { join } from "node:path";
import { bp, read, write } from "./source.mjs";
import { zh, registered, emit } from "./catalog.mjs";

// 只提取任务的静态参数。原包的命令不进入运行时，扣物与结算由卷轴自身完成。
export function quests(tables) {
  const src = read(join(bp, "scripts/ExcellentMInecraftscripts/src/dec/server/data/Task.ts"));
  const body = src.split("export let DecTasks = [")[1].split("export let PomTasks")[0];
  const entries = [...body.matchAll(/new DecTask\("(\d+)",\s*(\d+),\s*\[([\s\S]*?)\]\)/g)];
  if (entries.length !== 114) throw Error("任务数异常 " + entries.length);
  const tasks = entries.map(([, original, xp, conditions], i) => {
    // 原文件第二个 074 和紧接的 075 对应语言表中的生、熟螃蟹腿 075 和 076。
    const id = String(i).padStart(3, "0");
    if (original !== id && !(i === 75 && original === "074") && !(i === 76 && original === "075"))
      throw Error("任务编号异常 " + id);
    const key = "text.dec:task_" + id;
    const title = zh[key + "_title.name"],
      text = zh[key + "_body.name"];
    if (!title || !text || !tables.ids.has("tasks/" + id)) throw Error("缺少任务资料 " + id);
    const needs = [
      ...conditions.matchAll(
        /hasitem=\{(?:location=slot\.armor\.(\w+),)?item=([\w:]+)(?:,quantity=(\d+)\.\.)?\}/g,
      ),
    ].map(([, slot, item, count]) => {
      const alias = {
        "dec:artificial_meat": "minecraft:cooked_beef",
        "dec:echo_shard": "minecraft:echo_shard",
        yellow_flower: "dandelion",
        snow: "snow_block",
        "dec:brizarre_chilli": "dec:bizarre_chilli",
      };
      const name = alias[item] ?? item;
      if (name.startsWith("dec:") && !registered.has(name)) throw Error("任务物品不存在 " + name);
      return {
        slot: slot ?? "",
        item: name.includes(":") ? name : "minecraft:" + name,
        count: Number(count ?? 1),
      };
    });
    const level = Number(conditions.match(/@s\[lm=(\d+)\]/)?.[1] ?? 0);
    if (
      needs.length !== (conditions.match(/hasitem=/g) ?? []).length ||
      (!needs.length && !level && !["011", "012"].includes(id))
    )
      throw Error("未知条件 " + id);
    const costs = [...conditions.matchAll(/clear @s (\S+) -?\d+ (\d+)/g)];
    if (costs.length !== needs.filter((n) => !n.slot).length) throw Error("任务消耗项不符 " + id);
    // 限定消耗为实际通过检查的物品。原包 083、103 的 clear 和检测物不同。
    const lore = id
      .split("")
      .map((n) => ["Ao", "Jf", "Sk", "Ch", "Om", "Bs", "Hd", "Oa", "Gx", "Xe"][+n])
      .join(" ");
    // 界面按实际检测项与脚本经验显示，防止语言表的旧数值误导玩家。
    const fixes = {
      "016": ["64木炭", "64云杉原木"],
      "078": ["人造肉", "熟牛肉（原包缺少人造肉）"],
      103: ["熟鳕鱼", "熟鲑鱼"],
      104: ["熟羊肉", "熟鳕鱼"],
      106: ["31熟兔肉", "71生兔肉"],
      107: ["214熟鲑鱼", "217熟鲑鱼"],
    };
    const description = fixes[id] ? text.replace(...fixes[id]) : text;
    return {
      id,
      lore,
      title,
      text: description.replace(/\d+(?=点?经验)/, xp),
      level,
      needs,
      xp: Number(xp),
      complete: zh[key + "_complete.name"] ?? "任务完成！",
    };
  });
  write("src/generated/quests.json", emit(tasks) + "\n");
}
