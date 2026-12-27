import { animate, At, Clip, definePlayerHud, Image, Stack, Text, Visible } from "@dec-development/rimeweave/ui";
import { combo, mana, score } from "./stats.mts";

export const magicHud = definePlayerHud({
  id: "magic",
  // 右侧为连击预留 72 像素，主条保持在快捷栏正中，底部留出物品名和状态栏。
  anchor: "bottom_center",
  offset: [36, -62],
  preview: { current: 14, maximum: 20, chain: 3 },
  render(player) {
    const current = mana(player);
    const maximum = score(player, "maxmagic");
    const chain = combo(player);
    const ratio = Math.min(1, Math.max(0, current / Math.max(1, maximum)));
    const fill = animate(ratio, { duration: 4, easing: "outCirc" });
    const spent = animate(ratio, { duration: 6, delay: (from, to) => from > to ? 4 : 0 });
    return Stack([
      Image("textures/ui/mana.png", 115, 31),
      At(32, 6, Text("魔力", { width: 22, height: 11, color: "#ffdf96", shadow: false })),
      At(54, 6, Text(`${current} / ${maximum}`, { width: 47, height: 11, align: "right", color: "#fff3d3", shadow: false })),
      At(30, 18, Clip(spent, Image("textures/ui/surplus.png", 74, 5))),
      At(30, 18, Clip(fill, Image("textures/ui/aether.png", 74, 5))),
      At(30, 18, Visible(ratio <= 0.2, Clip(fill, Image("textures/ui/embers.png", 74, 5)))),
      At(30, 18, Visible(current > maximum, Image("textures/ui/surplus.png", 74, 5))),
      At(118, 7, Visible(chain > 0, Stack([
        Image("textures/ui/combo.png", 69, 17),
        At(18, 3, Text(`连击 ×${chain}`, { width: 43, height: 11, align: "center", color: "#ffe7a6", shadow: false })),
      ]))),
    ]);
  },
});
