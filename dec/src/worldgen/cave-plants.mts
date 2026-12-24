/** 地下花卉：仅在地面生长，群系与垂直范围各自指定。 */
export interface CavePlant {
  readonly id: string;
  readonly biome: "lush_caves" | "crimson_forest";
  readonly attempts: number;
}
export const cavePlants: readonly CavePlant[] = [
  { id: "fan_flower_crop", biome: "lush_caves", attempts: 50 },
  { id: "leaves_flower_crop", biome: "lush_caves", attempts: 50 },
  { id: "gold_flower_crop", biome: "crimson_forest", attempts: 10 },
  { id: "nether_dandelion_crop", biome: "crimson_forest", attempts: 20 },
  { id: "nether_stick_flower_crop", biome: "crimson_forest", attempts: 20 },
];
