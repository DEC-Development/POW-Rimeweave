import { blockRef } from "@dec-development/rimeweave/resource";
import { vanillaBlocks as vanilla } from "@dec-development/rimeweave/vanilla";
import { box, grove, ore, scatter, stamp, template } from "@dec-development/rimeweave/worldgen";

// 树冠分成偏心的小枝团，随枝杈错层旋转。用叶串垂蔓，末端的垂根只挂在实心块下。
const tassel = template(
  "mv_tassel",
  box(vanilla.mangrove_leaves, [0, 2, 0], [0, 4, 0]),
  box(vanilla.azalea_leaves, [1, 3, 0], [1, 4, 0]),
  box(vanilla.moss_block, [0, 1, 0]),
  box(vanilla.hanging_roots, [0, 0, 0]),
);

// 神秘森林的花冠从暗绿过渡到樱粉，蓝花藏在靠近林下视线的一侧。
const mistBloom = template(
  "mv_mist_bloom",
  box(vanilla.dark_oak_leaves, [-1, 0, -1], [1, 0, 1]),
  box(vanilla.azalea_leaves, [-2, 1, -1], [2, 1, 1]),
  box(vanilla.azalea_leaves, [-1, 1, -2], [1, 1, 2]),
  box(vanilla.azalea_leaves, [2, 0, -1]),
  box(blockRef("blue_flower_block"), [-1, 0, 1]),
  box(vanilla.cherry_leaves, [-1, 2, -1], [1, 2, 1]),
  box(vanilla.cherry_leaves, [-2, 2, 0], [-2, 2, 1]),
  box(vanilla.cherry_leaves, [1, 2, -2]),
  box(vanilla.cherry_leaves, [0, 3, -1], [1, 3, 0]),
);

const veilTree = template(
  "mv_veil_tree",
  ...stamp(mistBloom, [-1, 7, -2], 1),
  ...stamp(mistBloom, [1, 8, 2], 2),
  ...stamp(mistBloom, [-2, 11, 1]),
  ...stamp(mistBloom, [1, 13, -1], 3),
  box(vanilla.cherry_log, [0, 0, 0], [0, 5, 0]),
  box(vanilla.cherry_wood, [-1, 0, 0], [-1, 2, 0]),
  box(vanilla.cherry_wood, [0, 0, 1]),
  box(vanilla.cherry_wood, [-1, 5, -2], [-1, 5, 0]),
  box(vanilla.cherry_wood, [-1, 6, -2], [-1, 7, -2]),
  box(vanilla.cherry_log, [1, 5, 0], [1, 12, 0]),
  box(vanilla.cherry_wood, [1, 7, 1], [1, 7, 2]),
  box(vanilla.cherry_wood, [1, 8, 2]),
  box(vanilla.cherry_wood, [-2, 10, 0], [0, 10, 0]),
  box(vanilla.cherry_wood, [-2, 10, 1], [-2, 11, 1]),
  box(vanilla.cherry_wood, [1, 12, -1], [1, 13, -1]),
  ...stamp(tassel, [-2, 2, -3]),
  ...stamp(tassel, [2, 3, 3], 2),
  ...stamp(tassel, [-3, 6, 2], 3),
  box(vanilla.cherry_leaves, [0, 5, -3], [0, 7, -3]),
  box(blockRef("pink_flower_block"), [0, 4, -3]),
  box(vanilla.hanging_roots, [-1, 4, -1]),
  box(vanilla.amethyst_block, [0, 0, -1]),
);

const splitBloom = template(
  "mv_split_bloom",
  ...stamp(mistBloom, [1, 6, -1], 2),
  ...stamp(mistBloom, [-1, 9, 1], 1),
  box(vanilla.dark_oak_log, [0, 0, 0], [0, 7, 0]),
  box(vanilla.dark_oak_wood, [1, 4, 0]),
  box(vanilla.dark_oak_wood, [1, 4, -1], [1, 6, -1]),
  box(vanilla.dark_oak_wood, [0, 7, 1]),
  box(vanilla.dark_oak_wood, [-1, 7, 1], [-1, 9, 1]),
  box(vanilla.azalea_leaves, [-3, 7, -1], [-1, 7, 0]),
  box(vanilla.cherry_leaves, [-2, 8, -1], [-1, 8, 0]),
  box(vanilla.cherry_leaves, [-3, 5, -1], [-3, 6, -1]),
  ...stamp(tassel, [2, 2, -2], 1),
  ...stamp(tassel, [-2, 4, 2]),
  box(vanilla.moss_block, [1, 0, 0]),
  box(blockRef("fan_flower_crop"), [1, 1, 0]),
);

// 古树的厚冠沿不同高度的横枝展开，板根、苔台和枝下气根与主干相连。
const greenBough = template(
  "mv_green_bough",
  box(vanilla.jungle_leaves, [-1, 0, -1], [1, 0, 1]),
  box(vanilla.jungle_leaves, [-2, 0, 0], [-2, 1, 1]),
  box(vanilla.oak_leaves, [-2, 1, -1], [2, 2, 1]),
  box(vanilla.oak_leaves, [-1, 1, -2], [1, 2, -2]),
  box(vanilla.oak_leaves, [-1, 1, 2], [2, 1, 2]),
  box(vanilla.mangrove_leaves, [2, 0, -1], [2, 0, 0]),
  box(vanilla.azalea_leaves, [-1, 3, 0], [1, 3, 1]),
  box(vanilla.azalea_leaves, [0, 3, -1], [1, 3, -1]),
  box(vanilla.azalea_leaves, [-1, 2, 2], [0, 2, 2]),
);

const buttressOak = template(
  "mv_buttress_oak",
  ...stamp(greenBough, [-2, 8, 1], 3),
  ...stamp(greenBough, [2, 10, 2], 1),
  ...stamp(greenBough, [1, 12, -2]),
  ...stamp(greenBough, [-2, 15, -1], 2),
  ...stamp(greenBough, [0, 17, 1], 3),
  box(vanilla.dark_oak_log, [0, 0, 0], [1, 8, 1]),
  box(vanilla.dark_oak_log, [0, 9, 0], [0, 17, 0]),
  box(vanilla.dark_oak_wood, [-1, 0, 0], [-1, 4, 0]),
  box(vanilla.dark_oak_wood, [-2, 0, 0], [-2, 1, 0]),
  box(vanilla.dark_oak_wood, [1, 0, -1], [1, 3, -1]),
  box(vanilla.mangrove_roots, [1, 0, -2]),
  box(vanilla.dark_oak_wood, [0, 0, 2], [0, 2, 2]),
  box(vanilla.moss_block, [2, 0, 1]),
  box(blockRef("leaves_flower_crop"), [2, 1, 1]),
  box(vanilla.dark_oak_wood, [-2, 6, 1], [-1, 6, 1]),
  box(vanilla.dark_oak_wood, [-2, 7, 1], [-2, 8, 1]),
  box(vanilla.dark_oak_wood, [2, 8, 1], [2, 9, 1]),
  box(vanilla.dark_oak_wood, [2, 9, 2], [2, 10, 2]),
  box(vanilla.dark_oak_wood, [0, 10, -2], [0, 10, -1]),
  box(vanilla.dark_oak_wood, [1, 10, -2], [1, 12, -2]),
  box(vanilla.dark_oak_wood, [-2, 13, 0], [-1, 13, 0]),
  box(vanilla.dark_oak_wood, [-2, 13, -1], [-2, 15, -1]),
  ...stamp(tassel, [-3, 3, 2], 1),
  ...stamp(tassel, [-3, 5, 0], 2),
  ...stamp(tassel, [3, 5, 3], 3),
  ...stamp(tassel, [2, 7, -3], 2),
  box(vanilla.mangrove_leaves, [1, 4, 3], [1, 9, 3]),
  box(vanilla.mangrove_roots, [-2, 4, 1], [-2, 5, 1]),
  box(vanilla.moss_block, [0, 4, -1]),
  box(vanilla.fern, [0, 5, -1]),
  box(vanilla.hanging_roots, [0, 3, -1]),
);

const leaningOak = template(
  "mv_leaning_oak",
  ...stamp(greenBough, [1, 6, 1]),
  ...stamp(greenBough, [-1, 9, -1], 2),
  ...stamp(greenBough, [-1, 12, 1], 1),
  box(vanilla.oak_log, [0, 0, 0], [0, 6, 0]),
  box(vanilla.oak_wood, [1, 0, 0], [1, 1, 0]),
  box(vanilla.oak_wood, [1, 5, 0], [1, 5, 1]),
  box(vanilla.oak_log, [-1, 6, 0], [-1, 11, 0]),
  box(vanilla.oak_wood, [-1, 8, -1], [-1, 9, -1]),
  box(vanilla.oak_wood, [-1, 11, 1], [-1, 12, 1]),
  box(vanilla.oak_leaves, [1, 10, -2], [3, 10, -1]),
  box(vanilla.azalea_leaves, [1, 11, -2], [2, 11, -1]),
  box(vanilla.mangrove_leaves, [3, 7, -1], [3, 9, -1]),
  ...stamp(tassel, [2, 3, 2], 2),
  ...stamp(tassel, [-2, 4, -2], 1),
  box(vanilla.moss_block, [-1, 0, 0]),
  box(vanilla.flowering_azalea, [-1, 1, 0]),
);

// 狭窄林隙中的次冠。树干仍从落点正中起，低枝留出通行空间。
const silkTree = template(
  "mv_silk_tree",
  ...stamp(mistBloom, [0, 7, 0], 3),
  box(vanilla.cherry_log, [0, 0, 0], [0, 7, 0]),
  box(vanilla.cherry_wood, [-1, 4, 0], [-1, 4, 1]),
  box(vanilla.azalea_leaves, [-2, 5, 0], [0, 5, 2]),
  box(vanilla.cherry_leaves, [-1, 6, 0], [0, 6, 1]),
  box(vanilla.cherry_leaves, [-2, 3, 2], [-2, 4, 2]),
  box(blockRef("pink_flower_block"), [-2, 2, 2]),
  box(vanilla.mangrove_leaves, [2, 4, -1], [2, 7, -1]),
  box(vanilla.hanging_roots, [-1, 3, 1]),
);

const youngOak = template(
  "mv_young_oak",
  ...stamp(greenBough, [0, 8, 0]),
  box(vanilla.oak_log, [0, 0, 0], [0, 8, 0]),
  box(vanilla.oak_wood, [0, 4, -2], [0, 4, -1]),
  box(vanilla.jungle_leaves, [-1, 5, -2], [2, 5, -1]),
  box(vanilla.azalea_leaves, [0, 6, -2], [1, 6, 0]),
  box(vanilla.jungle_leaves, [-2, 6, 0], [-1, 6, 1]),
  box(vanilla.oak_leaves, [-2, 7, 1], [0, 7, 2]),
  ...stamp(tassel, [1, 3, 1], 1),
  box(vanilla.hanging_roots, [0, 3, -2]),
);

const hazel = template(
  "mv_hazel",
  box(vanilla.oak_log, [0, 0, 0], [0, 4, 0]),
  box(vanilla.oak_leaves, [-1, 3, -1], [-1, 4, 0]),
  box(vanilla.azalea_leaves, [0, 4, 1], [1, 5, 1]),
  box(vanilla.azalea_leaves, [-1, 5, -1], [1, 5, 0]),
  box(vanilla.azalea_leaves, [0, 6, -1], [0, 6, 0]),
);

const nurseLog = template(
  "mv_nurse_log",
  box(vanilla.dark_oak_wood, [-2, 0, 0], [1, 0, 0]),
  box(vanilla.stripped_dark_oak_wood, [2, 0, 0]),
  box(vanilla.dark_oak_wood, [1, 0, -1], [1, 1, -1]),
  box(vanilla.moss_carpet, [-2, 1, 0], [0, 1, 0]),
  box(vanilla.moss_block, [-1, 0, 1]),
  box(blockRef("leaves_flower_crop"), [-1, 1, 1]),
  box(vanilla.mossy_cobblestone, [-2, 0, -1]),
);

const fernBank = template(
  "mv_fern_bank",
  box(vanilla.moss_block, [-1, 0, 0], [1, 0, 0]),
  box(vanilla.mossy_cobblestone, [0, 0, 1]),
  box(vanilla.moss_carpet, [0, 1, 1]),
  box(vanilla.fern, [-1, 1, 0]),
  box(vanilla.azalea_leaves, [0, 1, -1], [0, 1, 0]),
  box(blockRef("fan_flower_crop"), [1, 1, 0]),
);

// 卫树之间的林下层。古树群的地基会排除随机植被，沿根脉补上小树与倒木。
export const undergrowth = template("forest_understory",
  ...stamp(buttressOak, [0, 0, 0]), ...stamp(leaningOak, [9, 0, -12], 2),
  ...stamp(youngOak, [-8, 0, -7], 3), ...stamp(youngOak, [14, 0, 4]),
  ...stamp(fernBank, [4, 0, -5]), ...stamp(fernBank, [-5, 0, 3], 2),
  ...stamp(nurseLog, [-4, 0, -12], 3), ...stamp(nurseLog, [10, 0, 6]),
);

const amethystSeam = template(
  "mv_amethyst_seam",
  box(vanilla.tuff, [0, 0, -1], [0, 0, 1]),
  box(vanilla.calcite, [-1, 0, 0], [-1, 1, 0]),
  box(vanilla.amethyst_block, [0, 1, 0], [0, 2, 0]),
  box(vanilla.amethyst_block, [0, 1, -1]),
  box(vanilla.moss_block, [1, 0, 0]),
  box(vanilla.allium, [1, 1, 0]),
);

// 草甸保留长视线，白桦的两簇枝叶向同一侧偏斜。
const windBirch = template(
  "mv_wind_birch",
  box(vanilla.birch_log, [0, 0, 0], [0, 4, 0]),
  box(vanilla.birch_wood, [1, 4, 0], [1, 6, 0]),
  box(vanilla.birch_leaves, [-1, 4, -1], [1, 4, -1]),
  box(vanilla.birch_leaves, [-2, 5, -1], [0, 5, 0]),
  box(vanilla.birch_leaves, [-1, 6, -1], [0, 6, 1]),
  box(vanilla.birch_leaves, [1, 5, 1], [2, 6, 1]),
  box(vanilla.birch_leaves, [0, 7, -1], [2, 7, 1]),
  box(vanilla.birch_leaves, [1, 8, 0], [2, 8, 0]),
  box(vanilla.birch_leaves, [1, 6, 2]),
);

const flowerHedge = template(
  "mv_flower_hedge",
  box(vanilla.azalea_leaves, [-1, 0, 0], [0, 0, 0]),
  box(vanilla.azalea_leaves, [0, 0, 1], [1, 0, 1]),
  box(blockRef("white_flower_block"), [0, 1, 0]),
  box(vanilla.dirt, [1, 0, 0]),
  box(blockRef("breeze_flower_crop"), [1, 1, 0]),
);

// 荒地的深色硬盖向背风侧探出，腰部留出被风削薄的软岩层。
const hoodoo = template(
  "mv_hoodoo",
  box(vanilla.red_sandstone, [-2, 0, -1], [1, 1, 1]),
  box(vanilla.red_sandstone, [-1, 0, -2], [1, 0, 2]),
  box(vanilla.orange_terracotta, [-1, 2, -1], [1, 2, 1]),
  box(vanilla.red_terracotta, [-2, 2, 0], [-2, 3, 1]),
  box(vanilla.red_sandstone, [-1, 3, 0], [0, 5, 1]),
  box(vanilla.yellow_terracotta, [-1, 6, -1], [1, 6, 1]),
  box(vanilla.red_terracotta, [-1, 7, -1], [2, 8, 1]),
  box(vanilla.red_terracotta, [0, 7, -2], [1, 8, -2]),
  box(vanilla.brown_terracotta, [-2, 9, -1], [3, 9, 1]),
  box(vanilla.brown_terracotta, [-1, 9, -2], [2, 9, 2]),
  box(vanilla.orange_terracotta, [0, 10, -1], [2, 10, 1]),
  box(vanilla.red_sandstone, [1, 11, 0], [2, 11, 0]),
);

const splitFin = template(
  "mv_split_fin",
  box(vanilla.red_sandstone, [-3, 0, 0], [3, 1, 0]),
  box(vanilla.orange_terracotta, [-2, 0, -1], [0, 2, 1]),
  box(vanilla.red_terracotta, [2, 0, -1], [2, 3, 0]),
  box(vanilla.orange_terracotta, [1, 4, -1], [2, 4, 0]),
  box(vanilla.yellow_terracotta, [-2, 3, -1], [-1, 3, 1]),
  box(vanilla.red_sandstone, [-2, 4, -1], [-1, 6, 0]),
  box(vanilla.red_terracotta, [-2, 7, 0], [0, 7, 0]),
  box(vanilla.brown_terracotta, [-2, 8, 0], [-2, 9, 0]),
);

const snag = template(
  "mv_snag",
  box(vanilla.acacia_log, [0, 0, 0], [0, 3, 0]),
  box(vanilla.acacia_wood, [-1, 0, 0]),
  box(vanilla.acacia_wood, [0, 0, 1]),
  box(vanilla.acacia_wood, [-2, 2, 0], [-1, 2, 0]),
  box(vanilla.stripped_acacia_wood, [-2, 3, 0], [-2, 4, 0]),
  box(vanilla.acacia_wood, [1, 3, 0], [1, 5, 0]),
  box(vanilla.acacia_wood, [1, 5, -1], [2, 5, -1]),
  box(vanilla.stripped_acacia_wood, [2, 6, -1]),
  box(vanilla.stripped_acacia_wood, [1, 6, 0], [1, 7, 0]),
);

const dryScrub = template(
  "mv_dry_scrub",
  box(vanilla.dirt, [0, 0, 0]),
  box(blockRef("russet_grass_crop"), [0, 1, 0]),
  box(vanilla.red_sandstone, [1, 0, 0]),
  box(vanilla.mangrove_roots, [0, 0, -1]),
);

// 永冬的扇形雪枝沿树干错开，冰脊留在林间和风口。
const snowFan = template(
  "mv_snow_fan",
  box(vanilla.spruce_leaves, [-2, 0, -1], [0, 0, 1]),
  box(vanilla.spruce_leaves, [-1, 0, -2], [1, 0, 0]),
  box(vanilla.spruce_leaves, [-1, 1, -1], [0, 1, 0]),
  box(vanilla.spruce_leaves, [-3, 0, 0]),
  box(vanilla.snow, [-2, 1, 0], [-2, 1, 1]),
  box(vanilla.snow, [0, 1, -2], [1, 1, -2]),
);

const snowPine = template(
  "mv_snow_pine",
  ...stamp(snowFan, [0, 3, 0]),
  ...stamp(snowFan, [0, 5, 0], 2),
  ...stamp(snowFan, [0, 7, 0], 1),
  ...stamp(snowFan, [0, 9, 0], 3),
  box(vanilla.spruce_log, [0, 0, 0], [0, 10, 0]),
  box(vanilla.spruce_leaves, [-1, 11, 0], [1, 11, 0]),
  box(vanilla.spruce_leaves, [0, 11, -1], [0, 11, 1]),
  box(vanilla.spruce_leaves, [0, 12, 0], [0, 13, 0]),
  box(vanilla.snow, [0, 14, 0]),
);

const iceComb = template(
  "mv_ice_comb",
  box(vanilla.packed_ice, [-2, 0, 0], [2, 1, 0]),
  box(vanilla.packed_ice, [-1, 0, -1], [1, 2, 1]),
  box(vanilla.blue_ice, [-1, 1, 0], [0, 5, 0]),
  box(vanilla.packed_ice, [-1, 6, 0], [-1, 8, 0]),
  box(vanilla.blue_ice, [1, 2, 1], [1, 4, 1]),
  box(vanilla.snow, [-2, 2, 0]),
  box(vanilla.snow, [-1, 3, -1], [0, 3, -1]),
);

// 灰烬地的玄武岩沿裂隙错落升起，只在剥落的岩壳内露出余火。
const emberVent = template(
  "mv_ember_vent",
  box(vanilla.blackstone, [-2, 0, 0], [2, 1, 0]),
  box(vanilla.basalt, [-1, 0, -1], [0, 3, 1]),
  box(vanilla.basalt, [1, 1, -1], [1, 5, 0]),
  box(vanilla.smooth_basalt, [1, 6, -1], [1, 7, -1]),
  box(vanilla.smooth_basalt, [-1, 4, 0], [-1, 4, 1]),
  box(vanilla.blackstone, [0, 0, 2], [0, 1, 2]),
  box(vanilla.glowstone, [0, 2, 1]),
  box(blockRef("ash"), [-2, 2, 0]),
  box(blockRef("ash"), [1, 0, 1]),
);

const burntStump = template(
  "mv_burnt_stump",
  box(blockRef("ash"), [0, 0, 0], [1, 0, 0]),
  box(vanilla.blackstone, [-1, 0, 0], [-1, 0, 1]),
  box(vanilla.dark_oak_wood, [0, 1, 0], [0, 3, 0]),
  box(vanilla.basalt, [0, 2, -1], [0, 4, -1]),
  box(blockRef("red_spider_lily_crop"), [1, 1, 0]),
);

// 魂谷留下断裂的脊骨，长短不一的肋骨从沙土中向内弯折。
const ribs = template(
  "mv_ribs",
  box(vanilla.soul_soil, [-2, 0, 0], [2, 0, 0]),
  box(vanilla.bone_block, [0, 0, -2], [0, 0, 2]),
  box(vanilla.bone_block, [-2, 0, -1], [2, 0, -1]),
  box(vanilla.bone_block, [-2, 0, 1], [2, 0, 1]),
  box(vanilla.bone_block, [-2, 1, -1], [-2, 4, -1]),
  box(vanilla.bone_block, [-1, 4, -1], [-1, 5, -1]),
  box(vanilla.bone_block, [2, 1, -1], [2, 2, -1]),
  box(vanilla.bone_block, [2, 1, 1], [2, 3, 1]),
  box(vanilla.bone_block, [1, 3, 1]),
  box(vanilla.bone_block, [-2, 1, 1]),
  box(vanilla.warped_roots, [-1, 1, 0]),
);

const soulSprout = template(
  "mv_soul_sprout",
  box(vanilla.soul_soil, [-1, 0, 0], [0, 0, 0]),
  box(vanilla.warped_roots, [-1, 1, 0]),
  box(vanilla.warped_stem, [0, 1, 0], [0, 2, 0]),
  box(vanilla.warped_wart_block, [0, 2, -1], [1, 2, -1]),
  box(vanilla.warped_wart_block, [0, 3, 0]),
  box(blockRef("blue_flower_block"), [1, 1, -1]),
);

// 绯红渊谷的菌盖向侧面伸出，菌光体嵌在盖底，盖缘垂下短须。
const bracket = template(
  "mv_bracket",
  box(vanilla.nether_wart_block, [-1, 0, -1], [1, 0, 1]),
  box(vanilla.nether_wart_block, [2, 0, -1], [2, 0, 1]),
  box(vanilla.nether_wart_block, [0, 0, -2], [1, 0, -2]),
  box(vanilla.nether_wart_block, [0, 0, 2], [1, 0, 2]),
  box(vanilla.nether_wart_block, [0, 1, -1], [1, 1, 1]),
  box(vanilla.shroomlight, [1, 0, 0]),
);

const canopyFungus = template(
  "mv_canopy_fungus",
  ...stamp(bracket, [-1, 4, 0], 2),
  ...stamp(bracket, [1, 7, 1]),
  ...stamp(bracket, [0, 10, -1], 3),
  box(vanilla.crimson_stem, [0, 0, 0], [0, 9, 0]),
  box(vanilla.crimson_hyphae, [-1, 2, 0], [-1, 3, 0]),
  box(vanilla.crimson_hyphae, [0, 6, 1], [1, 6, 1]),
  box(vanilla.crimson_hyphae, [0, 9, -1]),
  box(vanilla.nether_wart_block, [-3, 2, 1], [-3, 3, 1]),
  box(vanilla.nether_wart_block, [3, 4, 0], [3, 6, 0]),
  box(vanilla.crimson_hyphae, [2, 5, 3], [2, 6, 3]),
  box(vanilla.nether_wart_block, [-1, 7, -3], [-1, 9, -3]),
);

const buttonFungus = template(
  "mv_button_fungus",
  box(vanilla.crimson_stem, [0, 0, 0], [0, 2, 0]),
  box(vanilla.nether_wart_block, [-1, 3, 0], [1, 3, 0]),
  box(vanilla.nether_wart_block, [0, 3, -1], [0, 3, 1]),
  box(vanilla.nether_wart_block, [0, 4, 0], [1, 4, 0]),
  box(vanilla.nether_wart_block, [-1, 0, 0]),
  box(blockRef("nether_stick_flower_crop"), [-1, 1, 0]),
);

// 泻湖只在露出水面的岸滩落地。根系围着主干展开，枯珊瑚无需水浸状态。
const saltTree = template(
  "mv_salt_tree",
  box(vanilla.mangrove_log, [0, 0, 0], [0, 3, 0]),
  box(vanilla.mangrove_roots, [-1, 0, 0], [-1, 2, 0]),
  box(vanilla.mangrove_roots, [0, 0, 1], [0, 1, 1]),
  box(vanilla.mangrove_roots, [1, 0, 0], [1, 0, 1]),
  box(vanilla.mangrove_wood, [1, 3, 0], [1, 5, 0]),
  box(vanilla.mangrove_leaves, [-2, 4, -1], [0, 4, 1]),
  box(vanilla.mangrove_leaves, [-1, 5, -1], [0, 5, 0]),
  box(vanilla.mangrove_leaves, [1, 5, -2], [2, 5, -1]),
  box(vanilla.mangrove_leaves, [0, 6, -1], [2, 6, 1]),
  box(vanilla.mangrove_leaves, [2, 4, 1], [2, 5, 1]),
  box(vanilla.mangrove_leaves, [1, 7, -1], [1, 7, 0]),
);

const tideWrack = template(
  "mv_tide_wrack",
  box(vanilla.stripped_birch_wood, [-2, 0, 0], [1, 0, 0]),
  box(vanilla.stripped_birch_wood, [1, 0, -1], [2, 0, -1]),
  box(vanilla.mangrove_roots, [-2, 0, 1]),
  box(vanilla.dead_tube_coral_block, [-1, 0, -1]),
  box(vanilla.calcite, [0, 0, 1]),
);

// 草甸边缘的高桦只有两条主枝，风下保留短桦和花篱。
const highBirch = template(
  "mv_high_birch",
  box(vanilla.birch_log, [0, 0, 0], [0, 10, 0]),
  box(vanilla.birch_wood, [-1, 0, 0], [-1, 2, 0]),
  box(vanilla.birch_wood, [-2, 8, 0], [-1, 8, 0]),
  box(vanilla.birch_wood, [1, 10, 0], [1, 11, 1]),
  ...stamp(windBirch, [-2, 8, 0]),
  ...stamp(windBirch, [1, 12, 1]),
  box(vanilla.birch_leaves, [0, 13, 2], [2, 14, 3]),
  box(vanilla.birch_leaves, [-2, 11, 2], [-1, 12, 2]),
  box(blockRef("white_flower_block"), [2, 13, 3]),
);

// 山肩的雪松逐层收尖，冰柱错开高低，林线上方仍能看到巉岩。
const fir = template(
  "mv_fir",
  ...stamp(snowFan, [-1, 5, 0]), ...stamp(snowFan, [1, 6, 0], 2),
  ...stamp(snowFan, [0, 8, -1], 1), ...stamp(snowFan, [0, 9, 1], 3),
  ...stamp(snowFan, [0, 11, 0], 2), ...stamp(snowFan, [0, 12, 0]),
  ...stamp(snowFan, [0, 14, 0], 3), ...stamp(snowFan, [0, 15, 0], 1),
  ...stamp(snowPine, [0, 15, 0], 2),
  box(vanilla.spruce_leaves, [-1, 8, -1], [1, 16, 1]),
  box(vanilla.spruce_log, [0, 0, 0], [0, 17, 0]),
  box(vanilla.spruce_wood, [0, 0, -1], [0, 6, -1]),
  box(vanilla.spruce_wood, [-1, 0, 0], [-1, 3, 0]),
);
const serac = template(
  "mv_serac",
  ...stamp(iceComb, [-2, 0, 1]), ...stamp(iceComb, [2, 0, -1], 2),
  box(vanilla.packed_ice, [-1, 0, -2], [1, 9, 2]),
  box(vanilla.blue_ice, [-2, 2, -1], [-1, 14, 1]),
  box(vanilla.packed_ice, [-1, 10, -1], [1, 17, 1]),
  box(vanilla.blue_ice, [-1, 17, -1], [0, 24, 0]),
  box(vanilla.packed_ice, [0, 25, 0], [0, 30, 0]),
  box(vanilla.snow, [0, 31, 0]),
  box(vanilla.snow, [1, 18, -1], [1, 18, 1]),
);

// 粉冠向两边展开，枝下长串的花瓣和叶蔓遮住部分林窗。
const weepingCherry = template(
  "mv_weeping_cherry",
  ...stamp(mistBloom, [-4, 14, 0]), ...stamp(mistBloom, [-2, 16, 3], 1),
  ...stamp(mistBloom, [3, 19, 2], 3), ...stamp(mistBloom, [4, 20, -1]),
  ...stamp(mistBloom, [-2, 22, -3], 2), ...stamp(mistBloom, [1, 23, -4], 3),
  ...stamp(mistBloom, [-2, 25, 1]), ...stamp(mistBloom, [1, 26, 1], 1),
  ...stamp(mistBloom, [0, 28, -1], 2),
  box(vanilla.cherry_log, [-1, 0, 0], [0, 12, 1]),
  box(vanilla.cherry_wood, [1, 0, 0], [1, 6, 0]),
  box(vanilla.cherry_wood, [0, 0, -1], [0, 3, -1]),
  box(vanilla.cherry_wood, [-4, 11, 0], [-2, 12, 0]),
  box(vanilla.cherry_wood, [-4, 13, 0], [-4, 14, 0]),
  box(vanilla.cherry_wood, [-2, 12, 1], [-2, 12, 3]),
  box(vanilla.cherry_wood, [-2, 13, 3], [-2, 16, 3]),
  box(vanilla.cherry_log, [0, 13, 0], [1, 19, 0]),
  box(vanilla.cherry_wood, [2, 17, 0], [3, 18, 0]),
  box(vanilla.cherry_wood, [3, 18, -1], [3, 19, 2]),
  box(vanilla.cherry_wood, [0, 18, -3], [0, 20, -1]),
  box(vanilla.cherry_wood, [-2, 20, -3], [1, 22, -3]),
  box(vanilla.cherry_log, [0, 20, -1], [0, 28, -1]),
  box(vanilla.cherry_wood, [-2, 24, 0], [1, 25, 1]),
  ...stamp(tassel, [-4, 9, 1]), ...stamp(tassel, [4, 15, -2], 3),
  ...stamp(tassel, [2, 14, 3], 2), ...stamp(tassel, [-3, 17, -3], 1),
  box(vanilla.cherry_leaves, [-5, 8, 0], [-5, 14, 0]),
  box(vanilla.cherry_leaves, [-3, 12, 4], [-3, 16, 4]),
  box(vanilla.cherry_leaves, [4, 12, 1], [4, 19, 1]),
  box(blockRef("pink_flower_block"), [4, 11, 1]),
);

// 板根托住几层偏心横枝，最高的树梢超过林下小树三倍。
const greatOak = template(
  "mv_great_oak",
  ...stamp(buttressOak, [0, 0, 0]),
  ...stamp(greenBough, [-4, 20, -1]), ...stamp(greenBough, [-4, 22, 2], 1),
  ...stamp(greenBough, [2, 25, -4], 2), ...stamp(greenBough, [4, 27, -1]),
  ...stamp(greenBough, [3, 31, 3], 3), ...stamp(greenBough, [0, 32, 4]),
  ...stamp(greenBough, [-3, 34, 0], 2), ...stamp(greenBough, [0, 34, -3], 1),
  ...stamp(greenBough, [2, 36, -1]), ...stamp(greenBough, [-1, 37, 1], 1),
  box(vanilla.dark_oak_log, [-1, 0, -1], [1, 15, 1]),
  box(vanilla.dark_oak_wood, [2, 0, 0], [2, 7, 1]),
  box(vanilla.dark_oak_wood, [-1, 0, -2], [0, 6, -2]),
  box(vanilla.dark_oak_log, [-1, 16, 0], [0, 32, 1]),
  box(vanilla.dark_oak_wood, [-4, 18, 0], [-2, 19, 0]),
  box(vanilla.dark_oak_wood, [-4, 19, -1], [-4, 21, 2]),
  box(vanilla.dark_oak_wood, [0, 21, -2], [0, 22, -1]),
  box(vanilla.dark_oak_wood, [1, 22, -3], [2, 25, -2]),
  box(vanilla.dark_oak_wood, [2, 24, -1], [4, 26, -1]),
  box(vanilla.dark_oak_wood, [0, 28, 2], [3, 29, 2]),
  box(vanilla.dark_oak_wood, [0, 29, 3], [3, 31, 3]),
  box(vanilla.dark_oak_wood, [-3, 32, 0], [0, 34, 0]),
  box(vanilla.dark_oak_wood, [0, 33, -3], [0, 34, -1]),
  box(vanilla.dark_oak_wood, [0, 35, -1], [2, 36, 0]),
  ...stamp(tassel, [-5, 15, -1]), ...stamp(tassel, [4, 22, -2], 2),
  ...stamp(tassel, [2, 20, -5]), ...stamp(tassel, [3, 26, 4], 2),
  box(vanilla.mangrove_leaves, [-4, 12, 3], [-4, 22, 3]),
  box(vanilla.mangrove_leaves, [1, 24, 4], [1, 32, 4]),
);

// 苔石高原的树从斜裂的石台顶端长出，苔藓和气根绕下岩壁。
const stoneOak = template(
  "mv_stone_oak",
  box(vanilla.tuff, [-2, 0, -1], [1, 7, 1]),
  box(vanilla.mossy_cobblestone, [-1, 0, -2], [1, 4, 2]),
  box(vanilla.mossy_cobblestone, [0, 3, -1], [2, 11, 1]),
  box(vanilla.tuff, [-1, 8, 0], [0, 14, 1]),
  box(vanilla.moss_block, [-2, 15, -1], [2, 15, 2]),
  box(vanilla.moss_block, [-2, 8, 0], [-2, 10, 1]),
  box(vanilla.mangrove_roots, [-1, 10, -1], [-1, 15, -1]),
  box(vanilla.mangrove_roots, [2, 12, 0], [2, 15, 0]),
  ...stamp(tassel, [2, 10, 2], 2), ...stamp(tassel, [0, 0, -2]),
  ...stamp(leaningOak, [0, 16, 0]),
  ...stamp(greenBough, [2, 25, -2]), ...stamp(greenBough, [-2, 26, 2], 2),
);

// 伞盖边缘下翻，菌光体朝谷底，底下还能看见小型侧生菌。
const parasol = template(
  "mv_parasol",
  box(vanilla.crimson_stem, [0, 0, -1], [1, 18, 0]),
  box(vanilla.crimson_hyphae, [-1, 0, 0], [-1, 6, 0]),
  box(vanilla.crimson_hyphae, [0, 0, 1], [1, 3, 1]),
  ...stamp(bracket, [-2, 6, 0], 2), ...stamp(bracket, [2, 11, -1]),
  ...stamp(bracket, [0, 15, 1], 1),
  box(vanilla.crimson_hyphae, [-1, 17, 0], [0, 24, 1]),
  box(vanilla.nether_wart_block, [-5, 23, -2], [5, 25, 2]),
  box(vanilla.nether_wart_block, [-2, 23, -5], [2, 25, 5]),
  box(vanilla.nether_wart_block, [-4, 24, -4], [4, 26, 4]),
  box(vanilla.nether_wart_block, [-3, 27, -2], [2, 27, 3]),
  box(vanilla.nether_wart_block, [-2, 28, -1], [1, 28, 2]),
  box(vanilla.nether_wart_block, [-5, 20, 0], [-5, 22, 2]),
  box(vanilla.nether_wart_block, [2, 21, -5], [2, 22, -5]),
  box(vanilla.nether_wart_block, [4, 18, 3], [4, 23, 3]),
  box(vanilla.crimson_hyphae, [-3, 16, 4], [-3, 23, 4]),
  box(vanilla.shroomlight, [-3, 23, 1], [-2, 23, 2]),
  box(vanilla.shroomlight, [2, 23, -3], [2, 23, -2]),
  box(vanilla.shroomlight, [3, 23, 3]),
);

const tideCrown = template(
  "mv_tide_crown",
  box(vanilla.mangrove_leaves, [-3, 0, -1], [3, 1, 1]),
  box(vanilla.mangrove_leaves, [-2, 0, -2], [1, 1, 2]),
  box(vanilla.mangrove_leaves, [0, 0, -3], [1, 0, 3]),
  box(vanilla.mangrove_leaves, [-1, 2, -1], [1, 2, 1]),
  box(vanilla.azalea_leaves, [-2, 1, 2], [-1, 1, 2]),
  box(vanilla.mangrove_wood, [-1, 0, 0], [1, 0, 0]),
);
const stiltTree = template(
  "mv_stilt_tree",
  box(vanilla.mangrove_log, [0, 0, 0], [0, 11, 0]),
  box(vanilla.mangrove_roots, [-2, 0, 0], [-2, 3, 1]),
  box(vanilla.mangrove_roots, [-1, 3, 0], [-1, 5, 0]),
  box(vanilla.mangrove_roots, [1, 0, -2], [1, 2, -2]),
  box(vanilla.mangrove_roots, [0, 2, -1], [1, 4, -1]),
  box(vanilla.mangrove_roots, [1, 0, 1], [1, 3, 2]),
  box(vanilla.mangrove_wood, [0, 3, 1], [0, 5, 1]),
  box(vanilla.mangrove_wood, [-3, 10, 0], [-1, 10, 0]),
  box(vanilla.mangrove_wood, [-3, 11, 0], [-3, 12, 0]),
  box(vanilla.mangrove_wood, [1, 11, 0], [1, 16, 0]),
  box(vanilla.mangrove_wood, [1, 14, 1], [2, 14, 2]),
  box(vanilla.mangrove_wood, [0, 16, -2], [1, 17, -1]),
  ...stamp(tideCrown, [-3, 13, 0]), ...stamp(tideCrown, [2, 15, 2], 1),
  ...stamp(tideCrown, [0, 18, -2]),
  ...stamp(tassel, [-4, 8, 1]), ...stamp(tassel, [2, 10, 3], 2), ...stamp(tassel, [0, 13, -4]),
);

const ghostTree = template(
  "mv_ghost_tree",
  box(vanilla.warped_stem, [0, 0, 0], [0, 8, 0]),
  box(vanilla.warped_hyphae, [-2, 5, 0], [-1, 5, 0]),
  box(vanilla.warped_stem, [-2, 6, 0], [-2, 10, 0]),
  box(vanilla.warped_hyphae, [1, 8, 0], [1, 11, 0]),
  box(vanilla.warped_wart_block, [-3, 10, -1], [-1, 11, 1]),
  box(vanilla.warped_wart_block, [0, 12, -1], [3, 13, 1]),
  box(vanilla.warped_wart_block, [1, 13, -2], [2, 14, 2]),
  box(vanilla.warped_wart_block, [3, 7, 0], [3, 11, 0]),
  box(vanilla.shroomlight, [-2, 10, 1]),
);
const thornTree = template(
  "mv_thorn_tree",
  box(vanilla.acacia_log, [0, 0, 0], [0, 6, 0]),
  box(vanilla.acacia_wood, [-1, 6, 0], [-1, 8, 0]),
  box(vanilla.acacia_wood, [-2, 8, 0], [-2, 10, 0]),
  box(vanilla.acacia_wood, [1, 4, 0], [1, 6, 0]),
  box(vanilla.acacia_wood, [2, 6, 0], [2, 7, 0]),
  box(vanilla.acacia_leaves, [-4, 10, -1], [0, 10, 1]),
  box(vanilla.acacia_leaves, [-3, 10, -2], [-1, 11, 2]),
  box(vanilla.acacia_leaves, [1, 8, -1], [4, 8, 1]),
  box(vanilla.acacia_leaves, [2, 9, 0], [3, 9, 1]),
);

// 窄冠树可以靠近区块边缘，与宽冠穿插，林中不再只有等距的同一层树梢。
const forkCherry = template(
  "mv_fork_cherry",
  box(vanilla.cherry_log, [0, 0, 0], [0, 8, 0]),
  box(vanilla.cherry_wood, [-1, 0, 0], [-1, 2, 0]),
  box(vanilla.cherry_wood, [1, 7, 0], [1, 9, 0]),
  ...stamp(silkTree, [1, 10, 0]),
  box(vanilla.cherry_wood, [-1, 8, -1], [0, 10, 0]),
  ...stamp(silkTree, [-1, 11, -1], 2),
  ...stamp(mistBloom, [0, 21, 1], 3),
  box(vanilla.cherry_wood, [0, 18, 0], [0, 21, 1]),
);
const longOak = template(
  "mv_long_oak",
  box(vanilla.dark_oak_log, [0, 0, 0], [0, 12, 1]),
  box(vanilla.dark_oak_wood, [-1, 0, 0], [-1, 4, 0]),
  box(vanilla.dark_oak_wood, [1, 0, 1], [1, 2, 1]),
  box(vanilla.dark_oak_wood, [1, 8, 0], [1, 10, 0]),
  ...stamp(greenBough, [1, 11, -1], 1),
  ...stamp(leaningOak, [0, 13, 0], 2),
  ...stamp(tassel, [2, 6, -1]),
);
const lanternCap = template(
  "mv_lantern_cap",
  box(vanilla.crimson_stem, [0, 0, 0], [0, 7, 0]),
  ...stamp(bracket, [0, 4, 0], 1),
  ...stamp(canopyFungus, [0, 8, 0]),
  box(vanilla.shroomlight, [-2, 12, 0]),
);

const snowBush = template(
  "mv_snow_bush",
  box(vanilla.spruce_wood, [0, 0, 0], [0, 1, 0]),
  box(vanilla.spruce_leaves, [-1, 1, 0], [1, 1, 1]),
  box(vanilla.spruce_leaves, [0, 1, -1], [1, 2, 0]),
  box(vanilla.snow, [0, 3, 0]),
);
const talus = template(
  "mv_talus",
  box(vanilla.cobbled_deepslate, [-1, 0, 0], [1, 1, 0]),
  box(vanilla.tuff, [0, 0, -1], [1, 0, 1]),
  box(vanilla.deepslate, [1, 1, 0], [1, 2, 0]),
);

const forests = ["mystic_forest", "verdant", "ancient"] as const;

export const mistvaleFlora = [
  // 林冠与贴地的小丛分别采样，风铃草甸保留大片可通行的花坡。
  grove("mv_birch_rise", { form: "tree", habitat: "shelter", biomes: ["meadow"], attempts: 2, chance: 0.28, maxSlope: 4 }, highBirch),
  grove("mv_ice_fields", { form: "rock", habitat: "ridge", biomes: ["frost"], attempts: 2, chance: 0.12, maxSlope: 6 }, serac),
  grove("mv_snow_firs", { form: "tree", habitat: "shelter", biomes: ["frost"], attempts: 4, chance: 0.63, maxSlope: 5 }, fir, snowPine),
  grove("mv_hanging_gardens", { form: "tree", habitat: "bank", biomes: ["mystic_forest"], attempts: 3, chance: 0.75, maxSlope: 6 }, weepingCherry, forkCherry),
  grove("mv_high_canopy", { form: "tree", habitat: "shelter", biomes: ["verdant"], attempts: 3, chance: 0.88, maxSlope: 6 }, greatOak, longOak),
  grove("mv_stone_wood", { form: "tree", habitat: "slope", biomes: ["ancient"], attempts: 3, chance: 0.72, maxSlope: 5 }, stoneOak, buttressOak),
  grove("mv_parasols", { form: "tree", habitat: "shelter", biomes: ["crimson"], attempts: 3, chance: 0.65, maxSlope: 5 }, parasol, lanternCap),
  grove("mv_ghost_wood", { form: "tree", habitat: "shelter", biomes: ["soul_valley"], attempts: 4, chance: 0.63, maxSlope: 4 }, ghostTree),
  grove("mv_tide_forest", { form: "tree", habitat: "bank", biomes: ["lagoon"], attempts: 4, chance: 0.77, maxSlope: 6 }, stiltTree, saltTree),
  grove("mv_thorn_wood", { form: "tree", habitat: "open", biomes: ["guard_desert", "badlands"], attempts: 3, chance: 0.29, maxSlope: 4 }, thornTree),
  grove("mv_mist_crowns", { form: "tree", habitat: "shelter", biomes: ["mystic_forest"], attempts: 8, chance: 0.62, maxSlope: 5 }, veilTree, splitBloom),
  grove("mv_old_growth", { form: "tree", habitat: "shelter", biomes: ["verdant", "ancient"], attempts: 8, chance: 0.65, maxSlope: 5 }, buttressOak, leaningOak),
  grove("mv_silk_grove", { form: "tree", habitat: "slope", biomes: ["mystic_forest"], attempts: 12, chance: 0.65, maxSlope: 4 }, silkTree),
  grove("mv_oak_grove", { form: "tree", habitat: "slope", biomes: ["verdant", "ancient"], attempts: 12, chance: 0.64, maxSlope: 4 }, youngOak),
  grove("mv_fallen", { form: "ground", habitat: "shelter", biomes: forests, attempts: 3, chance: 0.65, maxSlope: 0 }, nurseLog),
  grove("mv_geodes", { form: "ground", habitat: "slope", biomes: ["mystic_forest", "mind"], attempts: 2, chance: 0.42, maxSlope: 1 }, amethystSeam),
  grove("mv_understory", { form: "ground", habitat: "shelter", biomes: forests, attempts: 10, chance: 0.49, maxSlope: 1 }, hazel, fernBank),

  grove("mv_birches", { form: "tree", habitat: "shelter", biomes: ["meadow"], attempts: 5, chance: 0.37, maxSlope: 3 }, windBirch),
  grove("mv_meadow_scrub", { form: "ground", habitat: "bank", biomes: ["meadow"], attempts: 3, chance: 0.34, maxSlope: 2 }, hazel, fernBank),
  grove("mv_hedges", { form: "ground", habitat: "open", biomes: ["meadow"], attempts: 6, chance: 0.41, maxSlope: 1 }, flowerHedge),
  grove("mv_windcut", { form: "rock", habitat: "slope", biomes: ["badlands"], attempts: 4, chance: 0.28, maxSlope: 2 }, hoodoo, splitFin),
  grove("mv_deadwood", { form: "tree", habitat: "open", biomes: ["badlands"], attempts: 3, chance: 0.44, maxSlope: 2 }, snag),
  grove("mv_alpine_scrub", { form: "ground", habitat: "open", biomes: ["frost"], attempts: 4, chance: 0.36, maxSlope: 2 }, snowBush),
  grove("mv_tidal_scrub", { form: "ground", habitat: "bank", biomes: ["lagoon"], attempts: 5, chance: 0.54, maxSlope: 2 }, fernBank, tideWrack),
  grove("mv_thorns", { form: "ground", habitat: "slope", biomes: ["badlands", "guard_desert"], attempts: 4, chance: 0.54, maxSlope: 1 }, dryScrub),
  grove("mv_snowline", { form: "tree", habitat: "slope", biomes: ["frost"], attempts: 8, chance: 0.33, maxSlope: 4 }, snowPine),
  grove("mv_ice_ridges", { form: "ground", habitat: "ridge", biomes: ["frost"], attempts: 4, chance: 0.06, maxSlope: 3 }, iceComb),
  grove("mv_burn", { form: "ground", habitat: "slope", biomes: ["cinders"], attempts: 5, chance: 0.5, maxSlope: 3 }, emberVent, burntStump),
  grove("mv_scree", { form: "ground", habitat: "slope", biomes: ["hollow", "mind"], attempts: 6, chance: 0.39, maxSlope: 3 }, talus),
  grove("mv_fossils", { form: "ground", habitat: "open", biomes: ["soul_valley", "hollow"], attempts: 2, chance: 0.26, maxSlope: 0 }, ribs),
  grove("mv_soul_brush", { form: "ground", habitat: "bank", biomes: ["soul_valley"], attempts: 5, chance: 0.38, maxSlope: 2 }, soulSprout),
  grove("mv_shelves", { form: "tree", habitat: "open", biomes: ["crimson"], attempts: 6, chance: 0.25, maxSlope: 4 }, canopyFungus),
  grove("mv_buttons", { form: "ground", habitat: "open", biomes: ["crimson"], attempts: 5, chance: 0.68, maxSlope: 1 }, buttonFungus),
  grove("mv_mangroves", { form: "tree", habitat: "shelter", biomes: ["lagoon"], attempts: 8, chance: 0.86, maxSlope: 3 }, saltTree),
  grove("mv_driftwood", { form: "ground", habitat: "bank", biomes: ["lagoon"], attempts: 3, chance: 0.6, maxSlope: 0 }, tideWrack),

  // 水岸与背风洼地长出成片阔叶林。坡面向上过渡到矮林、落木和裸岩。
  grove("mv_riparian", { form: "tree", habitat: "bank", biomes: ["meadow", "verdant"], attempts: 4, chance: 0.52 }, saltTree, leaningOak),
  grove("mv_bloom_glades", { form: "ground", habitat: "open", biomes: forests, attempts: 3, chance: 0.28 }, flowerHedge, fernBank),
  grove("mv_mixed_oaks", { form: "tree", habitat: "shelter", biomes: ["mystic_forest", "lagoon"], attempts: 4, chance: 0.66 }, leaningOak, youngOak),
  grove("mv_windbreak", { form: "tree", habitat: "open", biomes: forests, attempts: 3, chance: 0.17 }, windBirch, youngOak),
  grove("mv_alpine_stones", { form: "ground", habitat: "ridge", biomes: ["frost", "ancient", "hollow"], attempts: 3, chance: 0.31 }, talus),
  grove("mv_sheltered_pines", { form: "tree", habitat: "shelter", biomes: ["ancient", "hollow", "mind"], attempts: 3, chance: 0.46 }, snowPine, stoneOak),
  grove("mv_oasis", { form: "tree", habitat: "bank", biomes: ["guard_desert", "badlands"], attempts: 4, chance: 0.61 }, thornTree, saltTree),
  grove("mv_lava_margin", { form: "ground", habitat: "slope", biomes: ["crimson", "soul_valley"], attempts: 3, chance: 0.32 }, emberVent, burntStump),
  grove("mv_cinders_snags", { form: "tree", habitat: "shelter", biomes: ["cinders", "soul_valley"], attempts: 3, chance: 0.42 }, snag, ghostTree),
  grove("mv_dry_beds", { form: "ground", habitat: "open", biomes: ["soul_valley", "badlands", "guard_desert"], attempts: 3, chance: 0.29 }, ribs, dryScrub),

  // scatter 按地面高度筛选，海平面上两格仍在岸线内。先铺大片草苔，后穿插小丛花。
  scatter(vanilla.short_grass, { biomes: ["meadow"], minY: 67, maxY: 252, attempts: 34, size: 8 }),
  scatter(vanilla.short_grass, { habitat: "open", biomes: forests, minY: 67, maxY: 252, attempts: 16, size: 6 }),
  scatter(vanilla.poppy, { habitat: "open", biomes: ["meadow"], minY: 67, attempts: 3, size: 8 }),
  scatter(vanilla.azure_bluet, { habitat: "bank", biomes: ["meadow"], minY: 67, attempts: 4, size: 7 }),
  scatter(vanilla.oxeye_daisy, { habitat: "open", biomes: ["meadow"], minY: 67, attempts: 4, size: 4 }),
  scatter(vanilla.cornflower, { habitat: "slope", biomes: ["meadow"], minY: 67, attempts: 3, size: 3 }),
  scatter(vanilla.dandelion, { habitat: "open", biomes: ["meadow"], minY: 67, attempts: 3, size: 2 }),
  scatter(vanilla.blue_orchid, { habitat: "bank", biomes: ["meadow", "verdant"], minY: 65, attempts: 7, size: 4 }),
  scatter(vanilla.oxeye_daisy, { habitat: "open", biomes: forests, minY: 67, attempts: 5, size: 6 }),
  scatter(vanilla.moss_carpet, { habitat: "shelter", biomes: forests, minY: 65, maxY: 252, attempts: 22, size: 8 }),
  scatter(vanilla.fern, { habitat: "shelter", biomes: forests, minY: 67, attempts: 15, size: 4 }),
  scatter(vanilla.allium, { habitat: "open", biomes: ["mystic_forest"], minY: 67, attempts: 4, size: 3 }),
  scatter(vanilla.blue_orchid, { habitat: "bank", biomes: ["mystic_forest"], minY: 67, attempts: 3, size: 2 }),
  scatter(vanilla.flowering_azalea, { habitat: "shelter", biomes: ["verdant"], minY: 67, attempts: 3, size: 2 }),
  scatter(vanilla.lily_of_the_valley, { habitat: "shelter", biomes: ["verdant"], minY: 67, attempts: 4, size: 3 }),
  scatter(blockRef("leaves_flower_crop"), { biomes: ["verdant"], minY: 67, attempts: 2, size: 2 }),
  scatter(blockRef("small_stone_block_entity"), {
    biomes: ["meadow", "mystic_forest", "verdant", "badlands", "lagoon"], minY: 64, attempts: 4, size: 2,
  }),
  scatter(blockRef("stone_heap"), { biomes: ["cinders", "soul_valley"], minY: 67, attempts: 3, size: 2 }),
  scatter(vanilla.red_sandstone, { habitat: "slope", biomes: ["badlands"], minY: 67, attempts: 2, size: 3 }),
  scatter(vanilla.snow_layer, { biomes: ["frost"], minY: 67, maxY: 252, attempts: 22, size: 8 }),
  scatter(vanilla.packed_ice, { habitat: "ridge", biomes: ["frost"], minY: 65, attempts: 2, size: 3 }),
  scatter(blockRef("ash"), { biomes: ["cinders"], minY: 65, attempts: 4, size: 4 }),
  scatter(vanilla.smooth_basalt, { habitat: "slope", biomes: ["cinders"], minY: 65, attempts: 2, size: 3 }),
  scatter(vanilla.warped_roots, { habitat: "bank", biomes: ["soul_valley"], minY: 67, attempts: 14, size: 6 }),
  scatter(vanilla.crimson_roots, { habitat: "shelter", biomes: ["crimson"], minY: 67, maxY: 252, attempts: 17, size: 7 }),
  scatter(blockRef("red_spider_lily_crop"), { biomes: ["crimson"], minY: 67, attempts: 2, size: 2 }),
  scatter(vanilla.tuff, { habitat: "slope", biomes: ["hollow"], minY: 65, attempts: 5, size: 5 }),
  scatter(vanilla.amethyst_block, { habitat: "ridge", biomes: ["mind"], minY: 65, attempts: 5, size: 4 }),
  scatter(vanilla.smooth_sandstone, { biomes: ["guard_desert"], minY: 65, attempts: 3, size: 4 }),
  scatter(vanilla.moss_carpet, { habitat: "shelter", biomes: ["lagoon"], minY: 67, attempts: 12, size: 6 }),
  scatter(vanilla.gravel, { habitat: "slope", biomes: ["hollow", "cinders"], minY: 65, maxY: 252, attempts: 8, size: 6 }),
  scatter(vanilla.dead_horn_coral_block, { biomes: ["lagoon"], minY: 64, maxY: 66, attempts: 4, size: 3 }),
  scatter(vanilla.calcite, { biomes: ["lagoon"], minY: 64, maxY: 68, attempts: 2, size: 2 }),

  ore(vanilla.coal_ore, { minY: 16, maxY: 94, attempts: 6, size: 12 }),
  ore(vanilla.iron_ore, { minY: 6, maxY: 62, attempts: 5, size: 8 }),
  ore(vanilla.copper_ore, { minY: 18, maxY: 58, attempts: 3, size: 9 }),
  ore(vanilla.gold_ore, { minY: 5, maxY: 32, attempts: 2, size: 5 }),
  ore(vanilla.gold_ore, { biomes: ["badlands"], minY: 33, maxY: 76, attempts: 2, size: 5 }),
  ore(vanilla.lapis_ore, { minY: 6, maxY: 36, attempts: 2, size: 4 }),
  ore(vanilla.redstone_ore, { minY: 4, maxY: 20, attempts: 3, size: 6 }),
  ore(vanilla.diamond_ore, { minY: 4, maxY: 14, attempts: 1, size: 4 }),
  ore(vanilla.emerald_ore, { biomes: ["frost", "verdant"], minY: 40, maxY: 92, attempts: 2, size: 2 }),

  // 沿用 ores.mts 中四种主世界 DEC 矿的高度上限，按群系分开，每种只尝试一条小矿脉。
  ore(blockRef("blue_gem_ore"), { biomes: ["mystic_forest", "frost"], minY: 8, maxY: 64, attempts: 1, size: 3 }),
  ore(blockRef("red_gem_ore"), { biomes: ["badlands", "crimson"], minY: 5, maxY: 32, attempts: 1, size: 3 }),
  ore(blockRef("stream_ore"), { biomes: ["meadow", "verdant", "lagoon"], minY: 6, maxY: 32, attempts: 1, size: 4 }),
  ore(blockRef("uranium_ore"), { biomes: ["cinders", "soul_valley"], minY: 4, maxY: 21, attempts: 1, size: 2 }),
] as const;
