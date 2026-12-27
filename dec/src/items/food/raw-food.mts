import { item } from "@dec-development/rimeweave/item";
import { rawFood } from "../../creative.mts";

export const item_a_piece_of_salmon = item("a_piece_of_salmon", {
  creative: rawFood,
  name: "三文鱼片",
  texture: "textures/items/a_piece_of_salmon",
  maxStackSize: 64,
  food: {
    nutrition: 1,
    saturationModifier: 0.4,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 20,
    animation: "eat",
  },
});

export const item_blood_worm = item("blood_worm", {
  creative: rawFood,
  name: "血蠕虫",
  texture: "textures/items/blood_worm",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 20,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:strength", { duration: 400, amplifier: 1 });
  },
});

export const item_blue_jellyfish = item("blue_jellyfish", {
  creative: rawFood,
  name: "蓝水母",
  texture: "textures/items/blue_jellyfish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.2,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 7 / 10) {
      player.addEffect("minecraft:poison", { duration: 100, amplifier: 2 });
    }
    if (Math.random() < 1 / 2) {
      player.addEffect("minecraft:instant_damage", { duration: 20, amplifier: 0 });
    }
  },
});

export const item_coal_fish = item("coal_fish", {
  creative: rawFood,
  fuelTicks: 1600,
  name: "煤炭鱼",
  texture: "textures/items/coal_fish",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.4,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 40,
    animation: "eat",
  },
});

export const item_crab_leg = item("crab_leg", {
  creative: rawFood,
  name: "螃蟹腿",
  texture: "textures/items/crab_leg",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

export const item_diamond_fish = item("diamond_fish", {
  creative: rawFood,
  name: "钻石鱼",
  texture: "textures/items/diamond_fish",
  maxStackSize: 64,
  food: {
    nutrition: 8,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 160,
    animation: "eat",
  },
});

export const item_emerald_fish = item("emerald_fish", {
  creative: rawFood,
  name: "绿宝石鱼",
  texture: "textures/items/emerald_fish",
  maxStackSize: 64,
  food: {
    nutrition: 6,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 80,
    animation: "eat",
  },
});

export const item_ender_fish = item("ender_fish", {
  creative: rawFood,
  cooldownCategory: "ender_fish",
  name: "末影鱼",
  texture: "textures/items/ender_fish",
  maxStackSize: 64,
  cooldown: 100,
  food: {
    nutrition: 3,
    saturationModifier: 0.5,
    alwaysEdible: true,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

export const item_frozen_fish = item("frozen_fish", {
  creative: rawFood,
  name: "冰霜鱼",
  texture: "textures/items/frozen_fish",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:slowness", { duration: 600, amplifier: 1 });
  },
});

export const item_gold_fish = item("gold_fish", {
  creative: rawFood,
  name: "金矿鱼",
  texture: "textures/items/gold_fish",
  maxStackSize: 64,
  food: {
    nutrition: 5,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

export const item_intestine = item("intestine", {
  creative: rawFood,
  name: "肠子",
  texture: "textures/items/intestine",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 7 / 8) {
      player.addEffect("minecraft:poison", { duration: 200, amplifier: 0 });
    }
    if (Math.random() < 2 / 3) {
      player.addEffect("minecraft:nausea", { duration: 600, amplifier: 0 });
    }
    if (Math.random() < 4 / 5) {
      player.damage(3, { cause: "magic" });
    }
  },
});

export const item_iron_fish = item("iron_fish", {
  creative: rawFood,
  name: "铁矿鱼",
  texture: "textures/items/iron_fish",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 80,
    animation: "eat",
  },
});

export const item_lamprey = item("lamprey", {
  creative: rawFood,
  name: "七鳃鳗",
  texture: "textures/items/lamprey",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 7 / 10) {
      player.addEffect("minecraft:instant_damage", { duration: 20, amplifier: 1 });
    }
  },
});

export const item_moon_jellyfish = item("moon_jellyfish", {
  creative: rawFood,
  name: "海月水母",
  texture: "textures/items/moon_jellyfish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.2,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 7 / 10) {
      player.addEffect("minecraft:poison", { duration: 100, amplifier: 2 });
    }
    if (Math.random() < 3 / 4) {
      player.addEffect("minecraft:instant_damage", { duration: 20, amplifier: 0 });
    }
  },
});

export const item_muddy_fish = item("muddy_fish", {
  creative: rawFood,
  name: "泥鱼",
  texture: "textures/items/muddy_fish",
  maxStackSize: 64,
  food: {
    nutrition: 4,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 1 / 2) {
      player.addEffect("minecraft:slowness", { duration: 200, amplifier: 0 });
    }
  },
});

export const item_nautilus_alive = item("nautilus_alive", {
  creative: rawFood,
  stackedByData: true,
  name: "活的鹦鹉螺",
  texture: "textures/items/nautilus_alive",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.4,
    convertsTo: "minecraft:nautilus_shell",
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

export const item_perch = item("perch", {
  creative: rawFood,
  name: "鲈鱼",
  texture: "textures/items/perch",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

export const item_pink_jellyfish = item("pink_jellyfish", {
  creative: rawFood,
  name: "粉水母",
  texture: "textures/items/pink_jellyfish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.2,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 7 / 10) {
      player.addEffect("minecraft:poison", { duration: 100, amplifier: 3 });
    }
  },
});

export const item_poison_fish = item("poison_fish", {
  creative: rawFood,
  name: "剧毒鱼",
  texture: "textures/items/poison_fish",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 9 / 10) {
      player.addEffect("minecraft:poison", { duration: 100, amplifier: 3 });
    }
  },
});

export const item_sardine = item("sardine", {
  creative: rawFood,
  name: "沙丁鱼",
  texture: "textures/items/sardine",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

export const item_sea_urchin = item("sea_urchin", {
  creative: rawFood,
  stackedByData: false,
  name: "海胆",
  texture: "textures/items/sea_urchin",
  maxStackSize: 64,
  handEquipped: false,
  food: {
    nutrition: 3,
    saturationModifier: 0.5,
    alwaysEdible: false,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    player.addEffect("minecraft:poison", { duration: 100, amplifier: 1 });
  },
});

export const item_skeleton_fish = item("skeleton_fish", {
  creative: rawFood,
  name: "骷髅鱼",
  texture: "textures/items/skeleton_fish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.4,
    alwaysEdible: false,
    convertsTo: "minecraft:bone",
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

export const item_snailfish = item("snailfish", {
  creative: rawFood,
  name: "狮子鱼",
  texture: "textures/items/snailfish",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 8 / 10) {
      player.addEffect("minecraft:poison", { duration: 400, amplifier: 1 });
    }
  },
});

export const item_tropical_fish = item("tropical_fish", {
  creative: rawFood,
  name: "热带鱼",
  texture: "textures/items/tropical_fish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
});

export const item_yellow_jellyfish = item("yellow_jellyfish", {
  creative: rawFood,
  name: "黄水母",
  texture: "textures/items/yellow_jellyfish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.2,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 7 / 10) {
      player.addEffect("minecraft:poison", { duration: 100, amplifier: 2 });
    }
  },
});

export const item_zombie_brain = item("zombie_brain", {
  creative: rawFood,
  name: "僵尸大脑",
  texture: "textures/items/zombie_brain",
  maxStackSize: 64,
  food: {
    nutrition: 3,
    saturationModifier: 0.5,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 9 / 10) {
      player.addEffect("minecraft:poison", { duration: 300, amplifier: 0 });
    }
    if (Math.random() < 1 / 2) {
      player.addEffect("minecraft:nausea", { duration: 400, amplifier: 0 });
    }
  },
});

export const item_zombie_fish = item("zombie_fish", {
  creative: rawFood,
  name: "僵尸鱼",
  texture: "textures/items/zombie_fish",
  maxStackSize: 64,
  food: {
    nutrition: 2,
    saturationModifier: 0.6,
  },
  use: {
    movementModifier: 0.4,
    durationTicks: 32,
    animation: "eat",
  },
  onConsume(self, player) {
    if (Math.random() < 3 / 10) {
      player.addEffect("minecraft:poison", { duration: 200, amplifier: 0 });
    }
    if (Math.random() < 1 / 4) {
      player.addEffect("minecraft:hunger", { duration: 600, amplifier: 0 });
    }
  },
});
