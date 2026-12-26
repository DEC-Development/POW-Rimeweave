import { item_archer_hat } from "../items/fashion/clothes-helmets.mts";
import { item_blue_gem_hat, item_red_gem_hat } from "../items/armor/helmet.mts";
import {
  item_diamond_ring,
  item_emerald_ring,
  item_ender_ring,
  item_fire_ring,
  item_gold_ring,
  item_heart_ring,
  item_natural_ring,
  item_dust_ring,
} from "../items/magic/rings.mts";
import { item_fire_heart } from "../items/supplies/navigation.mts";
import {
  item_magic_surge_core,
  item_alchemic_stone,
  item_herb_bag,
  item_shadow_feather,
  item_tear_from_dream,
  item_time_compass,
} from "../items/magic/magic-accessories.mts";
import {
  item_archer_bullet_bag,
  item_lava_bullet_bag,
  item_blood_bullet_bag,
  item_hunter_bullet_bag,
  item_pirate_bullet_bag,
  item_bullet_bag,
  item_stones_bag,
  item_archer_stones_bag,
} from "../items/ranged/bullet-bags.mts";
import { world, type ItemType, type Player } from "@dec-development/rimeweave/runtime";

// 每 20 刻结算一次。副手和头盔分别生效，同一类别可以叠加。
type Reduction = readonly [ItemType, Readonly<Record<string, number>>];
const accessoryCooldowns: Record<"offhand" | "head", readonly Reduction[]> = {
  offhand: [
    [item_archer_bullet_bag, { gun: 9 }],
    [item_lava_bullet_bag, { gun: 7 }],
    [item_blood_bullet_bag, { gun: 4 }],
    [item_hunter_bullet_bag, { gun: 3 }],
    [item_pirate_bullet_bag, { gun: 3 }],
    [item_bullet_bag, { gun: 2 }],
    [item_stones_bag, { catapult: 5 }],
    [item_archer_stones_bag, { catapult: 13 }],
    [item_magic_surge_core, { staff: 4 }],
    [item_alchemic_stone, { staff: 3 }],
    [item_fire_heart, { katana: 6 }],
    [item_herb_bag, { magic_book: 4 }],
    [item_shadow_feather, { magic_book: 7 }],
    [item_tear_from_dream, { staff: 8 }],
    [item_time_compass, { staff: 6 }],
    [item_diamond_ring, { missile: 3 }],
    [item_emerald_ring, { missile: 4 }],
    [item_ender_ring, { missile: 7 }],
    [item_fire_ring, { missile: 6 }],
    [item_gold_ring, { missile: 4 }],
    [item_heart_ring, { missile: 5 }],
    [item_natural_ring, { missile: 3 }],
    [item_dust_ring, { missile: 7 }],
  ],
  head: [
    [item_blue_gem_hat, { staff: 1, magic_book: 2 }],
    [item_red_gem_hat, { staff: 2, magic_book: 2 }],
    [item_archer_hat, { gun: 2 }],
  ],
};

export function reduceEquippedCooldowns(p: Player) {
  for (const slot of ["offhand", "head"] as const) {
    const item = p.equipment.get(slot);
    if (!item) continue;
    const reduction = accessoryCooldowns[slot].find(([accessory]) =>
      world.matchesType(item, accessory),
    );
    if (!reduction) continue;
    for (const [category, ticks] of Object.entries(reduction[1]))
      p.reduceCooldown(category, ticks);
  }
}
