import { defineItem } from "@dec-development/rimeweave/item";
import { place } from "../../player.mts";
import { evil_crystals } from "../../creative.mts";

// ex_items/radiate_crystal.json
defineItem({
  creative: evil_crystals,
  stackedByData: false,
  id: "radiate_crystal",
  glint: true,
  displayName: "辐射水晶",
  texture: "textures/items/radiate_crystal",
  maxStackSize: 64,
});

// ex_items/shadow_crystal.json
defineItem({
  creative: evil_crystals,
  stackedByData: false,
  entityPlacer: { entity: "dec:shadow_crystal", useOn: ["dec:purpur_summoner"], dispenseOn: ["dec:purpur_summoner"] },
  id: "shadow_crystal",
  glint: true,
  displayName: "暗影水晶",
  texture: "textures/items/shadow_crystal",
  maxStackSize: 1,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, "dec:shadow_crystal", ["dec:purpur_summoner"], true);
  },
});
