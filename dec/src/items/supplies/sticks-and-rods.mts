import { item } from "@dec-development/rimeweave/item";
import { sticks_and_rods } from "../../creative.mts";

export const item_everlasting_winter_stick = item("everlasting_winter_stick", {
  creative: sticks_and_rods,
  use: { animation: "eat" },
  name: "永冬棍",
  texture: "textures/items/everlasting_winter_stick",
  maxStackSize: 64,
  handEquipped: true,
});

export const item_ice_rod = item("ice_rod", {
  creative: sticks_and_rods,
  name: "寒霜棍",
  texture: "textures/items/ice_rod",
  maxStackSize: 64,
});

export const item_iron_stick = item("iron_stick", {
  creative: sticks_and_rods,
  use: { animation: "eat" },
  name: "铁棍",
  texture: "textures/items/iron_stick",
  maxStackSize: 64,
});

export const item_soul_blaze_rod = item("soul_blaze_rod", {
  creative: sticks_and_rods,
  fuelTicks: 400,
  name: "灵魂烈焰棒",
  texture: "textures/items/soul_blaze_rod",
  maxStackSize: 64,
  handEquipped: true,
});
