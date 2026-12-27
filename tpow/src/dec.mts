import { itemRef } from "@dec-development/rimeweave/resource";

// 基础包物品只引用，不在附加包里重复注册。
export const dec = {
  magic_scroll_blue: itemRef("magic_scroll_blue", "dec"),
  magic_powder: itemRef("magic_powder", "dec"),
  ender_substance: itemRef("ender_substance", "dec"),
  red_gem_debris: itemRef("red_gem_debris", "dec"),
  blue_gem_debris: itemRef("blue_gem_debris", "dec"),
  blue_gem: itemRef("blue_gem", "dec"),
  red_gem: itemRef("red_gem", "dec"),
  heart_egg: itemRef("heart_egg", "dec"),
  spurt_egg: itemRef("spurt_egg", "dec"),
  ender_egg: itemRef("ender_egg", "dec"),
  magic_crystal: itemRef("magic_crystal", "dec"),
} as const;
