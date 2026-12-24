import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import { item_bomber_bullet } from "../items/ranged/bullets.mts";
import { item_ender_breath, item_frozen_power_debris } from "../items/supplies/decorations.mts";
import { item_dragon_fireball_by_player, item_sticky_ash } from "../items/ranged/thrown_sundries.mts";
import { item_everlasting_winter_stick, item_ice_rod } from "../items/supplies/sticks_and_rods.mts";
import { item_everlasting_winter_ingot } from "../items/supplies/ingots.mts";
import { item_frozen_power } from "../items/supplies/summon_items.mts";
import { item_lava_nugget } from "../items/supplies/nuggets.mts";
import { item_heart_egg, item_spurt_egg } from "../items/magic/heart_eggs.mts";
import { block_ash } from "../blocks/construction.mts";
import { defineRecipe } from "@dec-development/rimeweave/recipe";

defineRecipe({
  id: "r_bomber_bullet",
  kind: "shapeless",
  ingredients: [vanillaItems.fire_charge, vanillaItems.blaze_powder],
  result: { item: item_bomber_bullet, count: 3 },
});
defineRecipe({
  id: "r_dragon_fireball_by_player",
  kind: "shapeless",
  ingredients: [item_ender_breath, vanillaItems.fire_charge],
  result: { item: item_dragon_fireball_by_player, count: 2 },
});
defineRecipe({
  id: "r_everlasting_winter_stick",
  kind: "shapeless",
  ingredients: [item_ice_rod, item_everlasting_winter_ingot],
  result: item_everlasting_winter_stick,
});
defineRecipe({
  id: "r_frozen_power",
  kind: "shapeless",
  ingredients: [
    item_frozen_power_debris,
    item_frozen_power_debris,
    item_frozen_power_debris,
    item_frozen_power_debris,
    item_frozen_power_debris,
    item_frozen_power_debris,
    item_frozen_power_debris,
  ],
  result: item_frozen_power,
});
defineRecipe({
  id: "r_spurt_egg",
  kind: "shapeless",
  ingredients: [item_lava_nugget, item_heart_egg],
  result: item_spurt_egg,
});
defineRecipe({
  id: "r_sticky_ash",
  kind: "shapeless",
  ingredients: [vanillaItems.fire_charge, block_ash, block_ash, block_ash, block_ash],
  result: item_sticky_ash,
});
