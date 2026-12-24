import { defineItem } from "@dec-development/rimeweave/item";
import { bullets } from "../../creative.mts";

// ex_items/bomber_bullet.json
export const item_bomber_bullet = defineItem({
  creative: bullets,
  id: "bomber_bullet",
  displayName: "轰炸弹",
  texture: "textures/items/bomber_bullet",
  maxStackSize: 64,
  allowOffhand: true,
});

// ex_items/exploding_pellets.json
export const item_exploding_pellets = defineItem({
  creative: bullets,
  id: "exploding_pellets",
  displayName: "爆炸弹丸",
  texture: "textures/items/exploding_pellets",
  maxStackSize: 64,
  allowOffhand: true,
});

// ex_items/flintlock_bullet.json
export const item_flintlock_bullet = defineItem({
  creative: bullets,
  use: { animation: "eat" },
  id: "flintlock_bullet",
  displayName: "子弹",
  texture: "textures/items/flintlock_bullet",
  maxStackSize: 64,
  allowOffhand: true,
});
