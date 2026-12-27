import { item } from "@dec-development/rimeweave/item";
import { bullets } from "../../creative.mts";

export const item_bomber_bullet = item("bomber_bullet", {
  creative: bullets,
  name: "轰炸弹",
  texture: "textures/items/bomber_bullet",
  maxStackSize: 64,
  allowOffhand: true,
});

export const item_exploding_pellets = item("exploding_pellets", {
  creative: bullets,
  name: "爆炸弹丸",
  texture: "textures/items/exploding_pellets",
  maxStackSize: 64,
  allowOffhand: true,
});

export const item_flintlock_bullet = item("flintlock_bullet", {
  creative: bullets,
  use: { animation: "eat" },
  name: "子弹",
  texture: "textures/items/flintlock_bullet",
  maxStackSize: 64,
  allowOffhand: true,
});
