import { projectile_firefly_bottle } from "../../entities/projectiles.mts";
import { item } from "@dec-development/rimeweave/item";
import { out } from "../../creative.mts";

export const item_firefly_bottle = item("firefly_bottle", {
  creative: out,
  name: "萤火虫瓶",
  texture: "textures/items/firefly_bottle",
  maxStackSize: 64,
  projectile: projectile_firefly_bottle,
  throwable: {},
});
