export const amethystRepair = {
  rates: [
    { items: ["minecraft:amethyst_shard"], fraction: 0.3 },
    { items: ["minecraft:amethyst_cluster"], fraction: 0.3 },
    { items: ["minecraft:amethyst_block"], fraction: 0.2 },
    { items: ["minecraft:budding_amethyst"], fraction: 0.2 },
  ],
  items: [
    "minecraft:amethyst_shard",
    "minecraft:amethyst_cluster",
    "minecraft:amethyst_block",
    "minecraft:budding_amethyst",
  ],
} as const;

export const clothingRepair = {
  rates: [
    { items: ["minecraft:wool"], fraction: 0.05 },
    { items: ["minecraft:string"], fraction: 0.015 },
    { items: ["minecraft:leather"], fraction: 0.06 },
    { items: ["minecraft:slime_ball"], fraction: 0.06 },
  ],
  items: [
    "minecraft:white_wool",
    "minecraft:string",
    "minecraft:leather",
    "minecraft:slime_ball",
  ],
} as const;

export const cryingObsidianRepair = {
  rates: [
    { items: ["minecraft:obsidian"], fraction: 0.3 },
    { items: ["minecraft:crying_obsidian"], fraction: 0.5 },
  ],
  items: ["minecraft:obsidian", "minecraft:crying_obsidian"],
} as const;

export const rupertRepair = {
  rates: [
    { items: ["minecraft:ghast_tear"], fraction: 0.2 },
  ],
  items: ["minecraft:ghast_tear"],
} as const;

export const turtleScuteRepair = {
  rates: [
    { items: ["minecraft:turtle_scute"], fraction: 0.3 },
  ],
  items: ["minecraft:turtle_scute"],
} as const;

export const woodRepair = {
  rates: [
    { items: ["minecraft:log"], fraction: 0.2 },
    { items: ["minecraft:log2"], fraction: 0.2 },
    { items: ["minecraft:planks"], fraction: 0.04 },
  ],
  items: ["minecraft:oak_log", "minecraft:acacia_log", "minecraft:oak_planks"],
} as const;

export const woolRepair = {
  rates: [
    { items: ["minecraft:wool"], fraction: 0.3 },
  ],
  items: ["minecraft:white_wool"],
} as const;
