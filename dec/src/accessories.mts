import type { Player } from "@dec-development/rimeweave/runtime";

// 每 20 刻结算一次。副手和头盔分别生效，同一类别可以叠加。
// 网易适配器在打包时读取同一份数值，避免 Python 再维护一份装备清单。
type Reductions = Record<string, Record<string, number>>;
export const accessoryCooldowns: Record<"offhand" | "head", Reductions> = {
  offhand: {
    "dec:archer_bullet_bag": { gun: 9 },
    "dec:lava_bullet_bag": { gun: 7 },
    "dec:blood_bullet_bag": { gun: 4 },
    "dec:hunter_bullet_bag": { gun: 3 },
    "dec:pirate_bullet_bag": { gun: 3 },
    "dec:bullet_bag": { gun: 2 },
    "dec:stones_bag": { catapult: 5 },
    "dec:archer_stones_bag": { catapult: 13 },
    "dec:magic_surge_core": { staff: 4 },
    "dec:alchemic_stone": { staff: 3 },
    "dec:fire_heart": { katana: 6 },
    "dec:herb_bag": { magic_book: 4 },
    "dec:shadow_feather": { magic_book: 7 },
    "dec:tear_from_dream": { staff: 8 },
    "dec:time_compass": { staff: 6 },
    "dec:diamond_ring": { missile: 3 },
    "dec:emerald_ring": { missile: 4 },
    "dec:ender_ring": { missile: 7 },
    "dec:fire_ring": { missile: 6 },
    "dec:gold_ring": { missile: 4 },
    "dec:heart_ring": { missile: 5 },
    "dec:natural_ring": { missile: 3 },
    "dec:dust_ring": { missile: 7 },
  },
  head: {
    "dec:blue_gem_hat": { staff: 1, magic_book: 2 },
    "dec:red_gem_hat": { staff: 2, magic_book: 2 },
    "dec:archer_hat": { gun: 2 },
  },
};

export function reduceEquippedCooldowns(p: Player) {
  for (const slot of ["offhand", "head"] as const) {
    const item = p.equipment.get(slot)?.typeId;
    if (!item) continue;
    for (const [category, ticks] of Object.entries(accessoryCooldowns[slot][item] ?? {}))
      p.reduceCooldown(category, ticks);
  }
}
