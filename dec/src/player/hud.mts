import { animate, At, Clip, definePlayerHud, Image, Stack, Text, Visible } from "@dec-development/rimeweave/ui";
import { combo, mana, score } from "./stats.mts";

export const magicHud = definePlayerHud({
  id: "magic",
  anchor: "bottom_center",
  offset: [0, -52],
  preview: { current: 14, maximum: 20, chain: 3 },
  render(player) {
    const current = mana(player);
    const maximum = score(player, "maxmagic");
    const chain = combo(player);
    const ratio = Math.min(1, Math.max(0, current / Math.max(1, maximum)));
    const fill = animate(ratio, { duration: 4, easing: "outCirc" });
    const spent = animate(ratio, { duration: 6, delay: (from, to) => from > to ? 4 : 0 });
    // 为 100/60 和两位数连击各留一整行。进度和消耗动画共用下方的细槽。
    const meter = Stack([
      Image("textures/ui/mana.png", 48, 14),
      At(8, 2, Text(`${current}/${maximum}`, {
        width: 39, height: 9, align: "center", color: "#fff3d3", shadow: false,
      })),
      At(8, 11, Stack([
        Clip(spent, Image("textures/ui/surplus.png", 39, 2)),
        Clip(fill, Image("textures/ui/aether.png", 39, 2)),
        Visible(ratio <= 0.2, Clip(fill, Image("textures/ui/embers.png", 39, 2))),
        Visible(current > maximum, Image("textures/ui/surplus.png", 39, 2)),
      ])),
    ]);
    const streak = Stack([
      Image("textures/ui/combo.png", 48, 12),
      At(8, 1, Text(`连击×${chain}`, {
        width: 39, height: 10, align: "center", color: "#ffe7a6", shadow: false,
      })),
    ]);
    // 连击在上方显隐，保留原有的 HUD 数据顺序和魔法条位置。
    return Stack([At(0, streak.height + 1, meter), Visible(chain > 0, streak)]);
  },
});
