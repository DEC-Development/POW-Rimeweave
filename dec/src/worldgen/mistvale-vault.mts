import { blockRef } from "@dec-development/rimeweave/resource";
import { box, compound, stamp } from "@dec-development/rimeweave/worldgen";
import { tideShrine } from "./mistvale-citadels.mts";

// 海床在 Y31，海面在 Y59。只截去地基以下的海晶石桩，三层水牢和塔冠完整保留。
const stone = "minecraft:prismarine_bricks", lamp = "minecraft:sea_lantern";
export const deepPrison = compound("abyssal_tower", [
  { path: "abyssal_tower", at: [-9, -63, -9], size: [19, 154, 19] },
],
  box("minecraft:prismarine", [-12, 30, 28], [12, 59, 60]),
  box("minecraft:prismarine", [-16, 30, 32], [16, 59, 56]),
  box(stone, [-3, 31, 16], [-3, 59, 16]), box(stone, [3, 31, 16], [3, 59, 16]),
  box(stone, [-18, 31, 44], [-18, 59, 44]), box(stone, [18, 31, 44], [18, 59, 44]),
  box(stone, [-4, 31, 63], [-4, 59, 63]), box(stone, [4, 31, 63], [4, 59, 63]),
  ...stamp(tideShrine, [0, 60, 44]),
  box(stone, [-2, 60, 10], [2, 60, 15]),
  box(stone, [-2, 61, 7], [2, 61, 10]),
  box(stone, [-2, 30, 10], [-2, 59, 10]), box(stone, [2, 30, 10], [2, 59, 10]),
  box(lamp, [-2, 62, 10]), box(lamp, [2, 62, 10]), box(blockRef("mist_cache"), [6, 61, 41]),
);
