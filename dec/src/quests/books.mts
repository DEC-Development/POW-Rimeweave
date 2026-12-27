import { hud, world, type Player, type ScriptItem } from "@dec-development/rimeweave/runtime";
import { binding, bookPage } from "./book-page.mts";
import type { ChoiceForm } from "@dec-development/rimeweave/ui";
import { mana, score } from "../player/stats.mts";
import { pages } from "./pages.mts";

// 书页只供查阅。离手后由物品脚本取消等待，翻页不触发奖励或任务结算。
async function browse(self: ScriptItem, player: Player, form: ChoiceForm, fallback: string) {
  let read;
  try {
    read = hud.openChoices(player, form);
  } catch (error) {
    if (!(error instanceof Error && error.message === "This runtime does not support choice forms")) throw error;
    player.sendMessage(fallback);
    return;
  }
  do {
    await self.waitTicks(2);
  } while (player.isAlive && read() === undefined);
}

type Target = { x: number; z: number };

export function openGuide(self: ScriptItem, player: Player) {
  const current = mana(player);
  const maximum = score(player, "maxmagic");
  const gain = score(player, "magicgain");
  const hp = Math.ceil(player.health ?? 0);
  const maxHp = Math.ceil(player.maxHealth ?? 0);
  const night = world.data.get<number>("dec.night") ?? 0;
  const wave = ["", "僵尸潮", "骷髅潮", "暗影之夜", "寒潮", "万圣夜", "寂静之夜"][night];
  const target = world.data.get<Target>("dec.hunter");
  const progress = player.data.get<number>("dec.unknow_book") ?? 0;
  const known = Object.entries(pages).filter(([key]) => Number(key) <= progress);
  const rows = [{ label: "篇目", choices: ["生存", "魔力", "任务", "首领", "手记", "雾境"], selected: 0 }];
  if (known.length) rows.push({ label: "手记", choices: known.map(([n]) => n), selected: known.length - 1 });
  return browse(self, player, {
    title: "指引之书",
    skin: binding("textures/ui/codex.png"),
    rows,
    preview: ([section, index]) => {
      switch (section) {
        case 1:
          return bookPage("textures/items/magic_crystal.png", "魔力", `${current} / ${maximum}`, `恢复 ${gain} / 20`, [
            maximum < 40 ? "使用蓝宝石提高上限" : maximum < 60 ? "使用红宝石提高上限" : "自然恢复上限已满",
            "蓝宝石升至 40，再用红宝石升至 60。",
            "魔法水晶可以加快自然恢复。",
            "连续施法会打断恢复加速。",
            "用晶核可暂时超过自然恢复上限。",
          ]);
        case 2:
          return bookPage("textures/items/magic_scroll_blue.png", "委托", "猎人目标", target ? `${target.x}, ${target.z}` : "尚未发布", [
            "蓝魔法卷轴 · 任选一项",
            "先核对材料、装备和等级。",
            "选中提交并确认，消耗材料和卷轴。",
            "猎人之书的目标由所有人共享。",
            "在目标附近再次使用猎人之书领奖。",
          ]);
        case 3:
          return bookPage("textures/items/nature_essence.png", "首领结界", "边界 32 格", "回场 2 秒", [
            "召唤前先集合队友",
            "开战时在结界内的玩家参战。",
            "后来进入的玩家会暂时旁观。",
            "越界两秒后会被送回战场。",
            "首领变身时，原有队伍继续作战。",
          ]);
        case 5:
          return bookPage("textures/items/magic_crystal.png", "雾境", "归途门 8, 8", "铁钥匙开匣", [
            "苔石砖围成宽四高五的空门框",
            "用紫水晶碎片点亮门框，穿门往返。",
            "北行寻围寨与高塔，越山入永冬城。",
            "西行赤岩蝠洞，东寻古树，西北潟湖、东北秘林。",
            "南面从西向东是灰烬、亡魂地宫、绯红。",
          ]);
        case 4: {
          const page = known[index];
          return bookPage("textures/items/unknow_book.png", "旅途手记", `已收集 ${known.length} 页`, page ? `第 ${page[0]} 页` : "尚未解锁",
            page ? page[1].lines.join("").match(/.{1,18}/gu) ?? [] : ["尚未找到书页", "翻开未知的书或寻找漂流瓶。", "已读的故事可以在这里重温。"]);
        }
        default:
          return bookPage("textures/items/guide_book.png", "生存", `生命 ${hp} / ${maxHp}`, wave || "暂无异象", [
            "入夜之前，先找到落脚处",
            "你起初很虚弱，别让怪物靠得太近。",
            "夜间若起雾，尽量留在屋内。",
            "备好照明和食物，再出门探索。",
            "在魔力页查看上限与恢复等级。",
          ]);
      }
    },
  }, `§a指引之书\n苔石砖搭宽四高五的门框，用紫水晶碎片点亮门框后走入雾境。\n魔力 ${current}/${maximum} · 恢复 ${gain}/20`);
}

export function openHunt(self: ScriptItem, player: Player, target: Target) {
  const { x, z } = player.position;
  const dx = target.x - x, dz = target.z - z;
  const distance = Math.round(Math.hypot(dx, dz));
  const coordinate = `X ${target.x}   Z ${target.z}`;
  return browse(self, player, {
    title: "猎人之书",
    skin: binding("textures/ui/atlas.png"),
    rows: [{ label: "查看", choices: ["路线", "结算"], selected: 0 }],
    preview: ([tab]) => bookPage("textures/items/hunter_book.png", "猎人委托", `约 ${distance} 格`, "水平距离", tab ? [
      coordinate,
      "到达后再次使用猎人之书。",
      "两个坐标与目标相差都须在 3 格内。",
      "最先交付的玩家获得战利品和经验。",
      "交付成功后，所有人共享新目标。",
    ] : [
      coordinate,
      `当前位置  ${Math.floor(x)}, ${Math.floor(z)}`,
      `向${dx < 0 ? "西" : "东"}约 ${Math.round(Math.abs(dx))} 格`,
      `向${dz < 0 ? "北" : "南"}约 ${Math.round(Math.abs(dz))} 格`,
      "重新使用猎人之书可更新路线。",
    ]),
  }, `§a任务地点 ${coordinate} · 约 ${distance} 格`);
}
