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

const forests = ["mystic_forest", "verdant"] as const;

export const mistvaleFlora = [
  // 同一区块内 grove 互斥。先留出主冠，再用半径 2 和 1 的小树填林隙。
  grove("mv_mist_crowns", { biomes: ["mystic_forest"], attempts: 8, chance: 1, maxSlope: 2 }, veilTree, splitBloom),
  grove("mv_old_growth", { biomes: ["verdant", "ancient"], attempts: 8, chance: 1, maxSlope: 3 }, buttressOak, leaningOak),
  grove("mv_silk_grove", { biomes: ["mystic_forest"], attempts: 12, chance: 1, maxSlope: 2 }, silkTree),
  grove("mv_oak_grove", { biomes: ["verdant"], attempts: 12, chance: 1, maxSlope: 2 }, youngOak),
  grove("mv_fallen", { biomes: forests, attempts: 3, chance: 0.65, maxSlope: 0 }, nurseLog),
  grove("mv_geodes", { biomes: ["mystic_forest", "mind"], attempts: 2, chance: 0.42, maxSlope: 1 }, amethystSeam),
  grove("mv_understory", { biomes: forests, attempts: 10, chance: 0.9, maxSlope: 1 }, hazel, fernBank),

  grove("mv_birches", { biomes: ["meadow"], attempts: 3, chance: 0.34, maxSlope: 2 }, windBirch),
  grove("mv_hedges", { biomes: ["meadow"], attempts: 4, chance: 0.52, maxSlope: 1 }, flowerHedge),
  grove("mv_windcut", { biomes: ["badlands"], attempts: 4, chance: 0.42, maxSlope: 1 }, hoodoo, splitFin),
  grove("mv_deadwood", { biomes: ["badlands"], attempts: 3, chance: 0.44, maxSlope: 2 }, snag),
  grove("mv_thorns", { biomes: ["badlands", "guard_desert"], attempts: 4, chance: 0.54, maxSlope: 1 }, dryScrub),
  grove("mv_snowline", { biomes: ["frost"], attempts: 6, chance: 0.74, maxSlope: 2 }, snowPine),
  grove("mv_ice_ridges", { biomes: ["frost"], attempts: 3, chance: 0.42, maxSlope: 1 }, iceComb),
  grove("mv_burn", { biomes: ["cinders"], attempts: 4, chance: 0.55, maxSlope: 1 }, emberVent, burntStump),
  grove("mv_fossils", { biomes: ["soul_valley", "hollow"], attempts: 2, chance: 0.26, maxSlope: 0 }, ribs),
  grove("mv_soul_brush", { biomes: ["soul_valley"], attempts: 3, chance: 0.45, maxSlope: 1 }, soulSprout),
  grove("mv_shelves", { biomes: ["crimson"], attempts: 6, chance: 0.82, maxSlope: 2 }, canopyFungus),
  grove("mv_buttons", { biomes: ["crimson"], attempts: 5, chance: 0.68, maxSlope: 1 }, buttonFungus),
  grove("mv_mangroves", { biomes: ["lagoon"], attempts: 4, chance: 0.62, maxSlope: 1 }, saltTree),
  grove("mv_driftwood", { biomes: ["lagoon"], attempts: 3, chance: 0.6, maxSlope: 0 }, tideWrack),

  // scatter 按地面高度筛选，海平面上两格仍在岸线内。先铺大片草苔，后穿插小丛花。
  scatter(vanilla.short_grass, { biomes: ["meadow"], minY: 67, attempts: 21, size: 5 }),
  scatter(vanilla.oxeye_daisy, { biomes: ["meadow"], minY: 67, attempts: 4, size: 4 }),
  scatter(vanilla.cornflower, { biomes: ["meadow"], minY: 67, attempts: 3, size: 3 }),
  scatter(vanilla.dandelion, { biomes: ["meadow"], minY: 67, attempts: 3, size: 2 }),
  scatter(vanilla.moss_carpet, { biomes: forests, minY: 65, attempts: 14, size: 6 }),
  scatter(vanilla.fern, { biomes: forests, minY: 67, attempts: 15, size: 4 }),
  scatter(vanilla.allium, { biomes: ["mystic_forest"], minY: 67, attempts: 4, size: 3 }),
  scatter(vanilla.blue_orchid, { biomes: ["mystic_forest"], minY: 67, attempts: 3, size: 2 }),
  scatter(vanilla.flowering_azalea, { biomes: ["verdant"], minY: 67, attempts: 3, size: 2 }),
  scatter(vanilla.lily_of_the_valley, { biomes: ["verdant"], minY: 67, attempts: 4, size: 3 }),
  scatter(blockRef("leaves_flower_crop"), { biomes: ["verdant"], minY: 67, attempts: 2, size: 2 }),
  scatter(blockRef("small_stone_block_entity"), {
    biomes: ["meadow", "mystic_forest", "verdant", "badlands", "lagoon"], minY: 64, attempts: 4, size: 2,
  }),
  scatter(blockRef("stone_heap"), { biomes: ["cinders", "soul_valley"], minY: 67, attempts: 3, size: 2 }),
  scatter(vanilla.red_sandstone, { biomes: ["badlands"], minY: 67, attempts: 2, size: 3 }),
  scatter(vanilla.snow_layer, { biomes: ["frost"], minY: 67, attempts: 12, size: 6 }),
  scatter(vanilla.packed_ice, { biomes: ["frost"], minY: 65, attempts: 2, size: 3 }),
  scatter(blockRef("ash"), { biomes: ["cinders"], minY: 65, attempts: 4, size: 4 }),
  scatter(vanilla.smooth_basalt, { biomes: ["cinders"], minY: 65, attempts: 2, size: 3 }),
  scatter(vanilla.warped_roots, { biomes: ["soul_valley"], minY: 67, attempts: 6, size: 3 }),
  scatter(vanilla.crimson_roots, { biomes: ["crimson"], minY: 67, attempts: 10, size: 4 }),
  scatter(blockRef("red_spider_lily_crop"), { biomes: ["crimson"], minY: 67, attempts: 2, size: 2 }),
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
