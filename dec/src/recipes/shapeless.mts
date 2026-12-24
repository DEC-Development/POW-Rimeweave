import { vanillaItems } from "@dec-development/rimeweave/vanilla";
import * as content from "../content.mts";
import { defineRecipe } from "@dec-development/rimeweave/recipe";

defineRecipe({
  id: "r_bomber_bullet",
  kind: "shapeless",
  ingredients: [vanillaItems.fire_charge, vanillaItems.blaze_powder],
  result: { item: content.item_bomber_bullet, count: 3 },
});
defineRecipe({
  id: "r_dragon_fireball_by_player",
  kind: "shapeless",
  ingredients: [content.item_ender_breath, vanillaItems.fire_charge],
  result: { item: content.item_dragon_fireball_by_player, count: 2 },
});
defineRecipe({
  id: "r_everlasting_winter_stick",
  kind: "shapeless",
  ingredients: [content.item_ice_rod, content.item_everlasting_winter_ingot],
  result: content.item_everlasting_winter_stick,
});
defineRecipe({
  id: "r_frozen_power",
  kind: "shapeless",
  ingredients: [
    content.item_frozen_power_debris,
    content.item_frozen_power_debris,
    content.item_frozen_power_debris,
    content.item_frozen_power_debris,
    content.item_frozen_power_debris,
    content.item_frozen_power_debris,
    content.item_frozen_power_debris,
  ],
  result: content.item_frozen_power,
});
defineRecipe({
  id: "r_spurt_egg",
  kind: "shapeless",
  ingredients: [content.item_lava_nugget, content.item_heart_egg],
  result: content.item_spurt_egg,
});
defineRecipe({
  id: "r_sticky_ash",
  kind: "shapeless",
  ingredients: [vanillaItems.fire_charge, content.block_ash, content.block_ash, content.block_ash, content.block_ash],
  result: content.item_sticky_ash,
});
