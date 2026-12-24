import { bp, definitions } from "./source.mjs";
import { biomeTag } from "./biomes.mjs";
import { custom } from "./catalog.mjs";

export const spawns = new Map();
const actors = new Set(custom.map((x) => x.id));
for (const x of definitions(bp, "spawn_rules", "spawn_rules")) {
  const category = {
    monster: "monster",
    animal: "creature",
    water_animal: "water_creature",
    ambient: "ambient",
  }[x.data.description.population_control];
  for (const [i, c] of x.data.conditions.entries()) {
    const field = (key) => c["minecraft:" + key];
    const choices = field("permute_type") ?? [{ weight: 1 }];
    const total = choices.reduce((n, v) => n + v.weight, 0);
    for (const option of choices) {
      const type = option.entity_type ?? x.id;
      // 原版生物继续使用原版生成表。空白项仍占概率，不会成为地图上的实体。
      if (type === "dec:empty" || !actors.has(type)) continue;
      const expected = (field("weight").default * option.weight) / total;
      const weight = Math.ceil(expected);
      const tag = biomeTag(
        "spawn_" + x.local + "_" + i + "_" + type.slice(4),
        field("biome_filter"),
      );
      const herd = field("herd"),
        light = field("brightness_filter"),
        height = field("height_filter"),
        distance = field("distance_filter");
      const surface = !!field("spawns_on_surface"),
        cave = !!field("spawns_underground");
      const medium = field("spawns_underwater") ? "water" : field("spawns_lava") ? "lava" : "land";
      const spawn = spawns.get(type) ?? { category, groups: [] };
      spawn.groups.push({
        tag,
        weight,
        min: Math.max(1, herd?.min_size ?? 1),
        max: herd?.max_size ?? 1,
        // Java 刷怪表只接收整数。小数余量在自然生成检查中按比例抽样。
        chance: expected === weight ? undefined : expected / weight,
        light: light && [light.min, light.max],
        height: height && [height.min, height.max],
        medium,
        distance: distance && [distance.min, distance.max],
        density: field("density_limit"),
        exposure:
          medium !== "land" || surface === cave ? undefined : surface ? "surface" : "underground",
        peaceful: field("difficulty_filter")?.min === "easy" ? false : undefined,
        excludedFloor: field("spawns_on_block_prevented_filter"),
      });
      spawns.set(type, spawn);
    }
  }
}
