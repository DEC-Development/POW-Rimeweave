import { block } from "@dec-development/rimeweave/block";
import { defineLootTable } from "@dec-development/rimeweave/loot";
import { world } from "@dec-development/rimeweave/runtime";
import { vanillaBlocks, vanillaItems, vanillaSounds } from "@dec-development/rimeweave/vanilla";
import { sampleRegion } from "@dec-development/rimeweave/worldgen";
import { sound } from "../effects.mts";
import * as parts from "../items/supplies/decorations.mts";
import { item_ice_ingot } from "../items/supplies/ingots.mts";
import { consumeSummonItem, item_ash_key, item_soul_key } from "../items/supplies/summon-items.mts";
import { l_empty } from "../loot/empty.mts";
import { mistvale, regions } from "../worldgen/mistvale.mts";
import { block_ash, block_rotten_flesh_block } from "./construction.mts";

// 分散保管合成材料，不直接替玩家激活召唤台。结界内外都只可取一次。
const stores = {
  meadow: defineLootTable({ id: "mist_watch", drops: [parts.item_mysterious_key_debris, vanillaItems.lapis_lazuli] }),
  frost: defineLootTable({ id: "mist_frost", drops: [parts.item_frozen_power_debris, item_ice_ingot] }),
  hollow: defineLootTable({ id: "mist_hollow", drops: [parts.item_blue_gem_debris, parts.item_red_gem_debris] }),
  badlands: defineLootTable({ id: "mist_den", drops: [parts.item_complete_bat_wing, block_rotten_flesh_block] }),
  mystic_forest: defineLootTable({ id: "mist_hall", pools: [
    { entries: [{ item: parts.item_pollution_algae, count: 4 }] }, { entries: [{ item: vanillaItems.ender_pearl }] },
  ] }),
  verdant: defineLootTable({ id: "mist_wood", drops: [parts.item_eye_of_nature, vanillaItems.iron_ingot] }),
  lagoon: defineLootTable({ id: "mist_tide", pools: [
    { entries: [{ item: parts.item_stream_stone }] }, { entries: [{ item: parts.item_pollution_algae, count: 8 }] },
  ] }),
  cinders: defineLootTable({ id: "mist_ash", pools: [
    { entries: [{ item: item_ash_key }] }, { entries: [{ item: block_ash, count: 4 }] },
    { entries: [{ item: vanillaItems.ancient_debris }] },
  ] }),
  soul_valley: defineLootTable({ id: "mist_soul", pools: [
    { entries: [{ item: item_soul_key, count: [1, 2] }] }, { entries: [{ item: parts.item_soul, count: 4 }] },
    { entries: [{ item: parts.item_ice_heart }] },
  ] }),
  crimson: defineLootTable({ id: "mist_deep", pools: [
    { entries: [{ item: vanillaItems.crimson_fungus, count: 2 }] }, { entries: [{ item: vanillaItems.ancient_debris }] },
  ] }),
};

export const mistCache = block("mist_cache", {
  name: "雾境藏匣", texture: "textures/blocks/mist_cache",
  mapColor: "#457269", light: 6, lightDampening: 15, destroyTime: 4, explosionResistance: 40,
  dropsSelf: false, loot: l_empty, pistonReaction: "block",
  onInteract(block, player) {
    const { dimension, position } = block;
    if (!world.matchesType(dimension.id, mistvale) || dimension.getBlock(position)?.typeId !== block.typeId) return;
    if (!consumeSummonItem(player, parts.item_iron_key)) {
      player.actionBar("§b用铁钥匙开启雾境藏匣");
      return;
    }
    const region = sampleRegion(regions, position.x, position.z);
    dimension.setBlock(position, vanillaBlocks.air);
    player.giveLoot(stores[region.biome as keyof typeof stores] ?? stores.meadow);
    sound(dimension, position, vanillaSounds["block.conduit.activate"]);
  },
});
