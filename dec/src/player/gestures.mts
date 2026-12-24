import { definePlayerAnimation, motion } from "@dec-development/rimeweave/entity";
// 共用人形骨骼，动作结束时恢复持物姿势。
export const rolling = definePlayerAnimation(
  "rolling",
  motion.clip(
    10,
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(3, -95, -70, 25),
      motion.smooth(10, 0, 0, 0),
    ),
  ),
);
export const brandish = definePlayerAnimation(
  "brandish",
  motion.clip(
    10,
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(3, -105, -55, 0),
      motion.smooth(10, 0, 0, 0),
    ),
  ),
);
export const staff_use = definePlayerAnimation(
  "staff_use",
  motion.clip(
    10,
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(3, -135, 12, 0),
      motion.smooth(10, 0, 0, 0),
    ),
  ),
);
export const sprint = definePlayerAnimation(
  "sprint",
  motion.clip(
    10,
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(3, -78, 10, -8),
      motion.smooth(10, 0, 0, 0),
    ),
  ),
);
export const vertical_direction_brandish = definePlayerAnimation(
  "vertical_direction_brandish",
  motion.clip(
    10,
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(3, -154, 5, 0),
      motion.smooth(10, 0, 0, 0),
    ),
  ),
);
export const shoot = definePlayerAnimation(
  "shoot",
  motion.clip(
    10,
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(3, -95, -15, 0),
      motion.smooth(10, 0, 0, 0),
    ),
  ),
);
export const sword_charge = definePlayerAnimation(
  "sword_charge",
  motion.clip(
    10,
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(3, -105, 25, 46),
      motion.smooth(10, 0, 0, 0),
    ),
  ),
);
export const sword_use = definePlayerAnimation(
  "sword_use",
  motion.clip(
    10,
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(3, -82, -50, 15),
      motion.smooth(10, 0, 0, 0),
    ),
  ),
);
