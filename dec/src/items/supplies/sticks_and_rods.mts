import { defineItem } from "@dec-development/rimeweave/item";
import { sticks_and_rods } from "../../creative.mts";

// ex_items/everlasting_winter_stick.json
defineItem({
  creative: sticks_and_rods,
  use: { animation: "eat" },
  id: "everlasting_winter_stick",
  displayName: "永冬棍",
  texture: "textures/items/everlasting_winter_stick",
  maxStackSize: 64,
  handEquipped: true,
});

// ex_items/ice_rod.json
defineItem({
  creative: sticks_and_rods,
  id: "ice_rod",
  displayName: "寒霜棍",
  texture: "textures/items/ice_rod",
  maxStackSize: 64,
});

// ex_items/iron_stick.json
defineItem({
  creative: sticks_and_rods,
  use: { animation: "eat" },
  id: "iron_stick",
  displayName: "铁棍",
  texture: "textures/items/iron_stick",
  maxStackSize: 64,
});

// ex_items/soul_blaze_rod.json
defineItem({
  creative: sticks_and_rods,
  id: "soul_blaze_rod",
  fuelTicks: 400,
  displayName: "灵魂烈焰棒",
  texture: "textures/items/soul_blaze_rod",
  maxStackSize: 64,
  handEquipped: true,
});
