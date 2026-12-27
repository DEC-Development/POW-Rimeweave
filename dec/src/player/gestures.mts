import { definePlayerAnimation, motion } from "@dec-development/rimeweave/entity";

// archive/dec-migration/legacy/bedrock/client/animations.mjs 的 humanoid 动作按 24 帧/秒制作。
// 保留分数刻，尤其是施法第 1 帧的回拉。停顿段用线性等值帧，避免样条越过蓄力姿势。
// 下列时间已按每帧 20/24 刻折算，供声明编译器静态读取。

// 战斧环扫。头和四肢随根骨转一圈，颈部只抵消俯身，避免叠出第二圈。
export const rolling = definePlayerAnimation(
  "rolling",
  motion.clip(
    8.333333333333334,
    motion.rotate(
      "root",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, 4, 38, 0),
      motion.smooth(4.166666666666667, 10, 180, 0),
      motion.smooth(6.666666666666667, 4, 322, 0),
      motion.cut(8.333333333333334, [0, 360, 0], [0, 0, 0], "smooth"),
    ),
    motion.rotate(
      "head",
      motion.at(0, 0, 0, 0),
      motion.smooth(4.166666666666667, -7.5, 0, 0),
      motion.smooth(8.333333333333334, 0, 0, 0),
    ),
    motion.rotate(
      "rightLeg",
      motion.at(0, 0, 0, 0),
      motion.smooth(4.166666666666667, 15, 0, 0),
      motion.smooth(8.333333333333334, 0, 0, 0),
    ),
    motion.rotate(
      "leftLeg",
      motion.at(0, 0, 0, 0),
      motion.smooth(4.166666666666667, -15, 0, -2.5),
      motion.smooth(8.333333333333334, 0, 0, 0),
    ),
    motion.rotate(
      "leftArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, -27, 15, 8),
      motion.smooth(5.833333333333333, 12, 0, -18),
      motion.smooth(8.333333333333334, 0, 0, 0),
    ),
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(4.166666666666667, -26.56505, 37.76124, 50.76848),
      motion.smooth(8.333333333333334, 0, 0, 0),
    ),
    motion.rotate(
      "rightItem",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, 16, -14, 0),
      motion.smooth(5.833333333333333, 22, 12, 0),
      motion.smooth(8.333333333333334, 0, 0, 0),
    ),
  ),
);

// 横斩先拧腰架刀，刀柄保持 80°，第 5 到 9 帧由肩带动横扫。
export const brandish = definePlayerAnimation(
  "brandish",
  motion.clip(
    11.666666666666666,
    motion.rotate(
      "root",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, 2.7071, 42.66808, -3.38797),
      motion.at(4.166666666666667, 2.7071, 42.66808, -3.38797),
      motion.smooth(7.5, 0, -30, 0),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "waist",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, 10, 17.5, 0),
      motion.at(4.166666666666667, 10, 17.5, 0),
      motion.smooth(7.5, 0, -25, 0),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "head",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, -7.15324, 31.21512, -8.99968),
      motion.at(4.166666666666667, -7.15324, 31.21512, -8.99968),
      motion.smooth(7.5, -10.19383, -14.92267, 0.89744),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "rightLeg",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, 12.2127, -2.68507, 12.2127),
      motion.at(4.166666666666667, 12.2127, -2.68507, 12.2127),
      motion.smooth(7.5, 12.5, 0, 7.5),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "leftLeg",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, -7.47178, -0.65182, -4.95744),
      motion.at(4.166666666666667, -7.47178, -0.65182, -4.95744),
      motion.smooth(7.5, -17.51893, 0.43523, -4.98107),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "leftArm",
      motion.at(0, 0, 0, 0),
      motion.at(4.166666666666667, 0, 0, 0),
      motion.smooth(7.5, 22.5, 0, 0),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, 4.88206, -1.08089, 39.95392),
      motion.at(4.166666666666667, 4.88206, -1.08089, 39.95392),
      motion.smooth(7.5, -110.7019, -17.9934, 50.377),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "rightItem",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, 80, 0, 0),
      motion.at(7.5, 80, 0, 0),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
  ),
);

// 施法原稿只有持杖臂。副手先张开，杖尖稍迟于肩膀甩出，再一起收回。
export const staff_use = definePlayerAnimation(
  "staff_use",
  motion.clip(
    5.833333333333333,
    motion.rotate(
      "waist",
      motion.at(0, 0, 0, 0),
      motion.smooth(0.8333333333333334, -4, 10, 0),
      motion.smooth(4.166666666666667, 6, -12, 2),
      motion.smooth(5.833333333333333, 0, 0, 0),
    ),
    motion.rotate(
      "head",
      motion.at(0, 0, 0, 0),
      motion.smooth(0.8333333333333334, 2, -6, 0),
      motion.smooth(4.166666666666667, -5, 9, -2),
      motion.smooth(5.833333333333333, 0, 0, 0),
    ),
    motion.rotate(
      "leftArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, -34, 12, -16),
      motion.smooth(4.166666666666667, -12, 0, -24),
      motion.smooth(5.833333333333333, 0, 0, 0),
    ),
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(0.8333333333333334, 25, 0, 12.5),
      motion.smooth(4.166666666666667, -71.01541, -22.42088, 6.93561),
      motion.smooth(5.833333333333333, 0, 0, 0),
    ),
    motion.move(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(0.8333333333333334, 0, 0, 0.6),
      motion.smooth(4.166666666666667, 0, 0, -1.5),
      motion.smooth(5.833333333333333, 0, 0, 0),
    ),
    motion.rotate(
      "rightItem",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, -18, 0, 0),
      motion.smooth(4.583333333333333, 28, 4, 0),
      motion.smooth(5.833333333333333, 0, 0, 0),
    ),
  ),
);

export const sprint = definePlayerAnimation(
  "sprint",
  motion.clip(
    10.833333333333334,
    motion.rotate(
      "root",
      motion.at(0, 0, 0, 0),
      motion.smooth(3.3333333333333335, 50, 0, 0),
      motion.smooth(10.833333333333334, 0, 0, 0),
    ),
    motion.move(
      "root",
      motion.at(0, 0, 0, 0),
      motion.smooth(3.3333333333333335, 0, 3, 12),
      motion.smooth(10.833333333333334, 0, 0, 0),
    ),
    motion.rotate(
      "head",
      motion.at(0, 0, 0, 0),
      motion.smooth(3.3333333333333335, -17.5, 0, 0),
      motion.smooth(10.833333333333334, 0, 0, 0),
    ),
    motion.rotate(
      "rightLeg",
      motion.at(0, 0, 0, 0),
      motion.smooth(3.3333333333333335, -82.5, 0, 0),
      motion.smooth(10.833333333333334, 0, 0, 0),
    ),
    motion.rotate(
      "leftLeg",
      motion.at(0, 0, 0, 0),
      motion.smooth(3.3333333333333335, 10, 0, 0),
      motion.smooth(10.833333333333334, 0, 0, 0),
    ),
    motion.rotate(
      "leftArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(3.3333333333333335, 26, 0, -12),
      motion.smooth(10.833333333333334, 0, 0, 0),
    ),
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(3.3333333333333335, (state) => -90 + state.lookPitch, 0, 0),
      motion.smooth(10.833333333333334, 0, 0, 0),
    ),
    // 平视时手臂与握柄俯仰抵消，前伸仍需有清楚的刺出和收手。
    motion.move(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(3.3333333333333335, 0, 0, -2),
      motion.smooth(10.833333333333334, 0, 0, 0),
    ),
    motion.rotate(
      "rightItem",
      motion.at(0, 0, 0, 0),
      motion.smooth(3.3333333333333335, 90, 0, 0),
      motion.smooth(10.833333333333334, 0, 0, 0),
    ),
  ),
);

export const vertical_direction_brandish = definePlayerAnimation(
  "vertical_direction_brandish",
  motion.clip(
    11.666666666666666,
    motion.rotate(
      "root",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, -7.5, 0, 0),
      motion.at(3.3333333333333335, -7.5, 0, 0),
      motion.smooth(7.5, 7.5, 0, 0),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "waist",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, -12.5, 0, 0),
      motion.at(3.3333333333333335, -12.5, 0, 0),
      motion.smooth(7.5, 25, 0, 0),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "head",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, -40, 0, 0),
      motion.at(3.3333333333333335, -40, 0, 0),
      motion.smooth(7.5, 12.5, 0, 0),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "rightLeg",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, 17.5, 0, 0),
      motion.at(3.3333333333333335, 17.5, 0, 0),
      motion.smooth(7.5, -17.5, 0, 0),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "leftArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, -102.53061, 36.83503, -7.58967),
      motion.at(3.3333333333333335, -102.53061, 36.83503, -7.58967),
      motion.smooth(7.5, -75.64236, 30.13229, -4.91285),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, -105.69284, -16.88547, 4.6653),
      motion.at(3.3333333333333335, -105.69284, -16.88547, 4.6653),
      motion.smooth(7.5, -69.31794, -23.85414, -6.41596),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "rightItem",
      motion.at(0, 0, 0, 0),
      motion.smooth(1.6666666666666667, -18, 0, 0),
      motion.at(3.3333333333333335, -18, 0, 0),
      motion.smooth(7.5, 32, 0, 0),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
  ),
);

export const shoot = definePlayerAnimation(
  "shoot",
  motion.clip(
    16.666666666666668,
    motion.rotate(
      "body",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, 0, 0, 0),
      motion.smooth(5, -10, 0, 0),
      motion.smooth(9.166666666666666, 0, 0, 0),
      motion.smooth(16.666666666666668, 0, 0, 0),
    ),
    motion.move(
      "body",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, 0, 0, 0),
      motion.smooth(5, 0, 0, 2),
      motion.smooth(9.166666666666666, 0, 0, 0),
      motion.smooth(16.666666666666668, 0, 0, 0),
    ),
    motion.rotate(
      "head",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, 0, 0, 0),
      motion.smooth(5, -7.5, 0, 0),
      motion.smooth(9.166666666666666, 0, 0, 0),
      motion.smooth(16.666666666666668, 0, 0, 0),
    ),
    motion.rotate(
      "leftArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, -77.80788, 28.87909, 8.49878),
      motion.smooth(5, -92.81, 28.88, 8.5),
      motion.smooth(9.166666666666666, -77.80788, 28.87909, 8.49878),
      motion.smooth(16.666666666666668, 0, 0, 0),
    ),
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, -84.95708, -7.4713, -0.6574),
      motion.smooth(5, -102.46, -7.47, -0.66),
      motion.smooth(9.166666666666666, -84.95708, -7.4713, -0.6574),
      motion.smooth(16.666666666666668, 0, 0, 0),
    ),
    motion.rotate(
      "rightItem",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, 74, 0, 0),
      motion.smooth(5, 68, 0, 0),
      motion.smooth(9.166666666666666, 74, 0, 0),
      motion.smooth(16.666666666666668, 0, 0, 0),
    ),
    motion.move(
      "rightItem",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, 0, 0, 0),
      motion.smooth(5, 0, 0, 1.5),
      motion.smooth(9.166666666666666, 0, 0, 0),
      motion.smooth(16.666666666666668, 0, 0, 0),
    ),
  ),
);

export const sword_charge = definePlayerAnimation(
  "sword_charge",
  motion.clip(
    11.666666666666666,
    motion.rotate(
      "waist",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, 7, 9, 0),
      motion.at(9.166666666666666, 7, 9, 0),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "head",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, 22.5, 0, 0),
      motion.at(9.166666666666666, 22.5, 0, 0),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "leftArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, -31.38172, 6.71771, 18.88172),
      motion.at(9.166666666666666, -31.38172, 6.71771, 18.88172),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, -36.00521, -18.74724, -23.85865),
      motion.at(9.166666666666666, -36.00521, -18.74724, -23.85865),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
    motion.rotate(
      "rightItem",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, 22, 0, 12),
      motion.at(9.166666666666666, 22, 0, 12),
      motion.smooth(11.666666666666666, 0, 0, 0),
    ),
  ),
);

// 原稿第 23 帧已归位，保留至第 41 帧的静止段，避免收势后样条反弹。
export const sword_use = definePlayerAnimation(
  "sword_use",
  motion.clip(
    34.166666666666664,
    motion.rotate(
      "waist",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, 4, -12, 0),
      motion.smooth(5.833333333333333, 0, 18, 0),
      motion.smooth(10, -8, -10, 0),
      motion.at(15.833333333333334, -8, -10, 0),
      motion.smooth(19.166666666666668, 0, 0, 0),
      motion.at(34.166666666666664, 0, 0, 0),
    ),
    motion.rotate(
      "head",
      motion.at(0, 0, 0, 0),
      motion.smooth(5.833333333333333, 0, -10, 0),
      motion.smooth(10, -9, 7, 0),
      motion.at(15.833333333333334, -9, 7, 0),
      motion.smooth(19.166666666666668, 0, 0, 0),
      motion.at(34.166666666666664, 0, 0, 0),
    ),
    motion.rotate(
      "leftArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, -18, 12, 0),
      motion.smooth(5.833333333333333, -46, 12, -8),
      motion.smooth(10, 14, 0, -22),
      motion.at(15.833333333333334, 14, 0, -22),
      motion.smooth(19.166666666666668, 0, 0, 0),
      motion.at(34.166666666666664, 0, 0, 0),
    ),
    motion.rotate(
      "rightArm",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, -44.81213, -45.18665, -35.52964),
      motion.smooth(5.833333333333333, -10.49947, 19.35122, 11.70157),
      motion.smooth(10, -168.78777, 21.73902, -21.62929),
      motion.at(15.833333333333334, -168.78777, 21.73902, -21.62929),
      motion.smooth(19.166666666666668, 0, 0, 0),
      motion.at(34.166666666666664, 0, 0, 0),
    ),
    motion.rotate(
      "rightItem",
      motion.at(0, 0, 0, 0),
      motion.smooth(2.5, 45, 0, 0),
      motion.at(15.833333333333334, 45, 0, 0),
      motion.smooth(19.166666666666668, 0, 0, 0),
      motion.at(34.166666666666664, 0, 0, 0),
    ),
  ),
);
