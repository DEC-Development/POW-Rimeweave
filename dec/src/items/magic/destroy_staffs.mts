import { defineItem } from "@dec-development/rimeweave/item";
import { excavate } from "../../terrain.mts";
import { destroy_staffs } from "../../creative.mts";

// ex_items/destroy_staff.json
defineItem({
  creative: destroy_staffs,
  stackedByData: false,
  bedrockDamage: 5,
  durabilityDamageChance: "default",
  bedrockToolDefaults: false,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  id: "destroy_staff",
  displayName: "破坏神杖",
  texture: "textures/items/destroy_staff",
  maxStackSize: 1,
  durability: 5651,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "diamond",
  },
  weapon: {
    attackDamage: 6,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:iron_ingot"], fraction: 0.3 },
      { items: ["minecraft:iron_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:iron_ingot", "minecraft:iron_nugget"],
  },
  onUse(self, player) {
    excavate(player.dimension, player.position, [
      "stone",
      "sandstone",
      "red_sandstone",
      "cobblestone",
    ]);
    if (player.gameMode !== "creative") self.damage(1);
  },
});

// ex_items/god_of_destroy.json
defineItem({
  creative: destroy_staffs,
  stackedByData: false,
  bedrockDamage: 6,
  durabilityDamageChance: "default",
  bedrockToolDefaults: false,
  use: { bedrockDurationTicks: 200, movementModifier: 0.7 },
  id: "god_of_destroy",
  displayName: "破坏之神",
  texture: "textures/items/god_of_destroy",
  maxStackSize: 1,
  durability: 12310,
  handEquipped: true,
  tool: {
    kind: "sword",
    tier: "diamond",
  },
  weapon: {
    attackDamage: 7,
  },
  wear: {
    onHit: 1,
    onMine: 1,
  },
  repair: {
    rates: [
      { items: ["minecraft:iron_ingot"], fraction: 0.3 },
      { items: ["minecraft:iron_nugget"], fraction: 0.03 },
    ],
    items: ["minecraft:iron_ingot", "minecraft:iron_nugget"],
  },
  onUse(self, player) {
    excavate(player.dimension, player.position, [
      "stone",
      "sandstone",
      "red_sandstone",
      "cobblestone",
      "cobbled_deepslate",
      "gravel",
      "netherrack",
      "end_stone",
      "dirt",
      "grass",
      "sand",
      "soul_sand",
      "log",
      "log2",
      "leaves",
      "leaves2",
      "tallgrass",
      "red_flower",
      "yellow_flower",
      "double_plant",
      "cactus",
      "chorus_flower",
      "chorus_plant",
      "snow_layer",
      "snow",
      "ice",
      "packed_ice",
    ]);
    if (player.gameMode !== "creative") self.damage(1);
  },
});
