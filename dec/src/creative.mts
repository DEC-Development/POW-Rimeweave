import { creative } from "@dec-development/rimeweave/creative";

const melee = creative.tab("dec_melee", "Dec · 近战", { fallback: "combat", order: 0 });
export const sword = creative.group("sword", "剑", { in: melee, order: 0 });
export const katanas = creative.group("katanas", "刀", { in: melee, order: 2 });
export const daggers = creative.group("daggers", "短剑", { in: melee, order: 4 });
export const rapiers = creative.group("rapiers", "刺剑", { in: melee, order: 6 });
export const sickles = creative.group("sickles", "镰刀", { in: melee, order: 8 });
export const spears = creative.group("spears", "长矛", { in: melee, order: 10 });

const ranged = creative.tab("dec_ranged", "Dec · 远程", { fallback: "combat", order: 1 });
export const flintlocks = creative.group("flintlocks", "火器", { in: ranged, order: 0 });
export const bullets = creative.group("bullets", "弹药", { in: ranged, order: 2 });
export const bullet_bags = creative.group("bullet_bags", "弹药袋", { in: ranged, order: 4 });
export const darts = creative.group("darts", "飞镖", { in: ranged, order: 6 });
export const thrown_sundries = creative.group("thrown_sundries", "投掷物", {
  in: ranged,
  order: 8,
});

const magic = creative.tab("dec_magic", "Dec · 魔法", { fallback: "tools", order: 2 });
export const staffs = creative.group("staffs", "法杖", { in: magic, order: 0 });
export const destroy_staffs = creative.group("destroy_staffs", "破坏法杖", { in: magic, order: 2 });
export const magic_books = creative.group("magic_books", "魔法书", { in: magic, order: 4 });
export const crystal_nucleus = creative.group("crystal_nucleus", "晶核", { in: magic, order: 6 });
export const totems = creative.group("totems", "图腾", { in: magic, order: 8 });
export const magic_accessories = creative.group("magic_accessories", "魔法饰品", {
  in: magic,
  order: 10,
});
export const rings = creative.group("rings", "戒指", { in: magic, order: 12 });
export const magic_gems = creative.group("magic_gems", "魔法宝石", { in: magic, order: 14 });
export const heart_eggs = creative.group("heart_eggs", "生命之卵", { in: magic, order: 16 });

const armor = creative.tab("dec_armor", "Dec · 护甲", { fallback: "combat", order: 3 });
export const helmet = creative.group("helmet", "头盔", { in: armor, order: 0 });
export const chestplate = creative.group("chestplate", "胸甲", { in: armor, order: 2 });
export const leggings = creative.group("leggings", "护腿", { in: armor, order: 4 });
export const boots = creative.group("boots", "靴子", { in: armor, order: 6 });

const fashion = creative.tab("dec_fashion", "Dec · 时装", { fallback: "combat", order: 4 });
export const masks = creative.group("masks", "面具", { in: fashion, order: 0 });
export const clothes_helmets = creative.group("clothes_helmets", "头饰", { in: fashion, order: 2 });
export const clothes_chestplates = creative.group("clothes_chestplates", "上衣", {
  in: fashion,
  order: 4,
});
export const clothes_leggings = creative.group("clothes_leggings", "裤子", {
  in: fashion,
  order: 6,
});
export const clothes_boots = creative.group("clothes_boots", "鞋子", { in: fashion, order: 8 });

const food = creative.tab("dec_food", "Dec · 食物与种植", { fallback: "food", order: 5 });
export const rawFood = creative.group("raw_food", "生食", { in: food, order: 0 });
export const cookedFood = creative.group("cooked_food", "熟食", { in: food, order: 2 });
export const miscFood = creative.group("misc_food", "食物", { in: food, order: 4 });
export const potion = creative.group("potion", "饮品", { in: food, order: 6 });
export const seed = creative.group("seed", "种子", { in: food, order: 8 });
export const crop = creative.group("crop", "作物", { in: food, order: 10 });
export const flower = creative.group("flower", "花卉", { in: food, order: 12 });

const supplies = creative.tab("dec_supplies", "Dec · 工具与材料", {
  fallback: "materials",
  order: 6,
});
export const axe = creative.group("axe", "斧", { in: supplies, order: 0 });
export const pickaxe = creative.group("pickaxe", "镐", { in: supplies, order: 2 });
export const navigation = creative.group("navigation", "导航", { in: supplies, order: 4 });
export const ingots = creative.group("ingots", "锭", { in: supplies, order: 6 });
export const nuggets = creative.group("nuggets", "粒", { in: supplies, order: 8 });
export const sticks_and_rods = creative.group("sticks_and_rods", "杆与棒", {
  in: supplies,
  order: 10,
});
export const evil_crystals = creative.group("evil_crystals", "结晶", { in: supplies, order: 12 });
export const summon_items = creative.group("summon_items", "召唤物", { in: supplies, order: 14 });
export const night_event_items = creative.group("night_event_items", "夜间事件", {
  in: supplies,
  order: 16,
});
export const enchantedBook = creative.group("enchanted_book", "附魔书", {
  in: supplies,
  order: 18,
});
export const other_books = creative.group("other_books", "书籍", { in: supplies, order: 20 });
export const decorations = creative.group("decorations", "装饰", { in: supplies, order: 22 });
export const out = creative.group("out", "杂项", { in: supplies, order: 24 });

const building = creative.tab("dec_building", "Dec · 方块", { fallback: "building", order: 7 });
export const crops = creative.group("crops", "作物", { in: building, order: 0 });
export const devices = creative.group("devices", "机关", { in: building, order: 2 });
export const summoners = creative.group("summoners", "召唤台", { in: building, order: 4 });
export const decor = creative.group("decor", "装饰方块", { in: building, order: 6 });
export const nature = creative.group("nature", "自然方块", { in: building, order: 8 });
export const construction = creative.group("construction", "建筑方块", { in: building, order: 10 });
