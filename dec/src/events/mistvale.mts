import { world, type Player } from "@dec-development/rimeweave/runtime";
import { defineFog, sampleRegion } from "@dec-development/rimeweave/worldgen";
import { mistvale, regions } from "../worldgen/mistvale.mts";

const water = {
  color: "#235963", start: 0, end: 26,
  transition: { initialDistance: 7, initialFraction: 0.25, halfwaySeconds: 3, halfwayFraction: 0.8, durationSeconds: 8 },
};
const rain = { color: "#879BAA", start: 16, end: 72 };
const haze = defineFog({
  id: "mist_meadow", air: { color: "#ACC7C5", start: 45, end: 120 }, weather: rain, water,
});
const forest = defineFog({
  id: "mist_forest", air: { color: "#9389B0", start: 26, end: 78 },
  weather: { color: "#736988", start: 12, end: 56 }, water,
});
const leaves = defineFog({
  id: "mist_verdant", air: { color: "#86AE91", start: 30, end: 86 },
  weather: { color: "#647F75", start: 15, end: 61 }, water,
});
const dust = defineFog({
  id: "mist_dust", air: { color: "#D7AA83", start: 48, end: 118 },
  weather: { color: "#B6886B", start: 20, end: 76 }, water,
});
const frost = defineFog({
  id: "mist_frost", air: { color: "#C7DFEB", start: 68, end: 276 },
  weather: { color: "#D4E3EC", start: 26, end: 112 }, water,
});
const smoke = defineFog({
  id: "mist_cinders", air: { color: "#916D62", start: 31, end: 86 },
  weather: { color: "#63595D", start: 19, end: 64 }, water,
});
const souls = defineFog({
  id: "mist_souls", air: { color: "#587886", start: 27, end: 81 },
  weather: { color: "#485665", start: 15, end: 64 }, water,
});
const spores = defineFog({
  id: "mist_crimson", air: { color: "#A96675", start: 29, end: 85 },
  weather: { color: "#724E66", start: 16, end: 61 }, water,
});
const tide = defineFog({
  id: "mist_lagoon", air: { color: "#85BDCC", start: 44, end: 112 }, weather: rain, water,
});
const hollow = defineFog({ id: "mist_hollow", air: { color: "#25004A", start: 32, end: 84 }, water });
const ancient = defineFog({ id: "mist_ancient", air: { color: "#00AE57", start: 32, end: 80 }, water });
const mind = defineFog({ id: "mist_mind", air: { color: "#17002F", start: 32, end: 64 }, water });
const guard = defineFog({ id: "mist_guard", air: { color: "#FFA74F", start: 32, end: 64 }, water });
const underground = defineFog({
  id: "mist_caves", air: { color: "#383F54", start: 16, end: 60 }, water,
});

const land = {
  meadow: ["风铃草甸", haze], frost: ["永冬高地", frost], mystic_forest: ["神秘森林", forest],
  verdant: ["古树深林", leaves], badlands: ["赤岩荒地", dust], lagoon: ["回潮潟湖", tide],
  cinders: ["灰烬山脊", smoke], soul_valley: ["亡魂谷", souls], crimson: ["绯红渊谷", spores],
  hollow: ["深板岩山地", hollow], ancient: ["苔石高原", ancient], mind: ["紫晶台地", mind],
  guard_desert: ["金砂海", guard],
} as const;

// 同一玩家只维护一层雾。初次轮询也要清掉基岩版随存档保存的旧雾。
const last = new Map<string, string>();
export function forgetMist(playerId: string) {
  last.delete(playerId);
}

export function tickMist(player: Player) {
  const previous = last.get(player.id);
  if (!world.matchesType(player.dimension.id, mistvale)) {
    if (previous !== "") {
      player.setFog?.("mistvale", undefined);
      last.set(player.id, "");
    }
    return;
  }
  const { x, y, z } = player.position;
  const region = sampleRegion(regions, x, z);
  const [name, fog] = land[region.biome as keyof typeof land];
  // 在两片林地的交界留一段浅雾。跨界后走进内侧才切换，避免沿界行走时闪烁。
  const cave = fog !== hollow && fog !== mind && y < (previous === underground.id ? 51 : 47);
  const edge = region.gap < (previous === haze.id ? 18 : 10);
  const next = cave ? underground : edge ? haze : fog;
  if (previous === next.id) return;
  player.setFog?.("mistvale", next);
  if (!previous) player.title("§b雾境", { subtitle: "§f归途门  8, 8  ·  手持紫水晶碎片返回", stayTicks: 55 });
  else if (!edge || cave) player.actionBar(`§b雾境  §7·  §f${cave ? "岩下洞窟" : name}`);
  last.set(player.id, next.id);
}
