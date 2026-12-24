// 1.21.1 的原版群系全集。先确定维度，再对每个群系求值，保留否定和嵌套逻辑。
const words = (s) => s.split(/\s+/);
const nether = words("basalt_deltas crimson_forest nether_wastes soul_sand_valley warped_forest");
const end = words("end_barrens end_highlands end_midlands small_end_islands the_end");
const overworld =
  words(`badlands bamboo_jungle beach birch_forest cherry_grove cold_ocean dark_forest
deep_cold_ocean deep_dark deep_frozen_ocean deep_lukewarm_ocean deep_ocean desert dripstone_caves
eroded_badlands flower_forest forest frozen_ocean frozen_peaks frozen_river grove ice_spikes jagged_peaks
jungle lukewarm_ocean lush_caves mangrove_swamp meadow mushroom_fields ocean old_growth_birch_forest
old_growth_pine_taiga old_growth_spruce_taiga plains river savanna savanna_plateau snowy_beach snowy_plains
snowy_slopes snowy_taiga sparse_jungle stony_peaks stony_shore sunflower_plains swamp taiga warm_ocean
windswept_forest windswept_gravelly_hills windswept_hills windswept_savanna wooded_badlands`);
const all = [...overworld, ...nether, ...end];
const hills = words("windswept_gravelly_hills windswept_hills windswept_forest windswept_savanna");
const frozen = overworld.filter(
  (b) => /snowy|frozen|ice_spikes|grove$|jagged_peaks/.test(b) && b !== "cherry_grove",
);
const groups = {
  nether,
  the_end: end,
  overworld,
  overworld_generation: overworld,
  monster: overworld.filter((b) => !["mushroom_fields", "deep_dark"].includes(b)),
  animal: overworld.filter((b) => !/ocean|river|deep_dark|caves|mushroom_fields|beach/.test(b)),
  spawn_endermen: ["warped_forest", "nether_wastes", "soul_sand_valley"],
  soulsand_valley: ["soul_sand_valley"],
  mushroom_island: ["mushroom_fields"],
  plains: ["plains", "sunflower_plains"],
  ocean: overworld.filter((b) => b.endsWith("ocean")),
  warm: ["warm_ocean", "lukewarm_ocean", "deep_lukewarm_ocean", "desert", "savanna", "jungle"],
  cold: [
    ...frozen,
    "cold_ocean",
    "deep_cold_ocean",
    "taiga",
    "old_growth_pine_taiga",
    "old_growth_spruce_taiga",
  ],
  frozen,
  ice: frozen,
  jungle: ["jungle", "sparse_jungle", "bamboo_jungle"],
  taiga: overworld.filter((b) => b.endsWith("taiga")),
  hill: hills,
  hills,
  extreme_hills: hills,
  mountain: [
    ...hills,
    "grove",
    "meadow",
    "snowy_slopes",
    "frozen_peaks",
    "stony_peaks",
    "jagged_peaks",
    "cherry_grove",
  ],
  mesa: overworld.filter((b) => b.endsWith("badlands")),
  forest: overworld.filter((b) => /forest|taiga|grove/.test(b)),
  dark_oak: ["dark_forest"],
  swamp: ["swamp", "mangrove_swamp"],
  river: ["river", "frozen_river"],
  lakes: ["river", "frozen_river"],
  savanna: ["savanna", "savanna_plateau", "windswept_savanna"],
  beach: ["beach", "snowy_beach"],
};
function matches(b, f) {
  if (Array.isArray(f)) return f.every((v) => matches(b, v));
  if (f.all_of) return matches(b, f.all_of);
  if (f.any_of) return f.any_of.some((v) => matches(b, v));
  if (f.none_of) return !f.none_of.some((v) => matches(b, v));
  const values = groups[f.value] ?? (all.includes(f.value) ? [f.value] : null);
  if (!values || f.test !== "has_biome_tag" || !["==", "!=", undefined].includes(f.operator))
    throw Error(JSON.stringify(f));
  return values.includes(b) !== (f.operator === "!=");
}
export const tags = {};
export function biomeTag(name, filter) {
  let values = all.filter((b) => matches(b, filter));
  // Java 河流没有相邻丛林的群系标签，限制到非冻结河流。
  const text = JSON.stringify(filter);
  if (!values.length && text.includes('"river"') && text.includes('"jungle"')) values = ["river"];
  if (!values.length) throw Error(name + " 的群系交集为空 " + text);
  tags[name] = values.map((b) => "minecraft:" + b);
  return "dec:" + name;
}
