import { world, type ItemType } from "@dec-development/rimeweave/runtime";
import { vanillaItems } from "@dec-development/rimeweave/vanilla";

// Old saves may still contain these item names. Never use aliases for new stacks.
const aliases = new Map<string, string>([
  ["minecraft:yellow_flower", vanillaItems.dandelion],
  ["minecraft:snow", vanillaItems.snow_block],
  ["dec:compat_copper_helmet", vanillaItems.copper_helmet],
  ["dec:compat_copper_chestplate", vanillaItems.copper_chestplate],
  ["dec:compat_copper_leggings", vanillaItems.copper_leggings],
  ["dec:compat_copper_boots", vanillaItems.copper_boots],
]);

export function matchesItem(actual: string | undefined, expected: ItemType) {
  if (!actual) return false;
  return world.matchesType(actual, expected) || world.matchesType(aliases.get(actual), expected);
}
