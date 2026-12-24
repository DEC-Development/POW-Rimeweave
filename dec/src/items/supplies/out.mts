import {
  projectile_firefly_bottle,
} from "../../content.mts";
import { defineItem } from "@dec-development/rimeweave/item";
import { out } from "../../creative.mts";

// ex_items/firefly_bottle.json
export const item_firefly_bottle = defineItem({
  creative: out,
  id: "firefly_bottle",
  displayName: "萤火虫瓶",
  texture: "textures/items/firefly_bottle",
  maxStackSize: 64,
  projectile: projectile_firefly_bottle,
  throwable: {},
});
