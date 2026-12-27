import { purpurSummoner } from "../../blocks/summoner-types.mts";
import { entity_shadow_crystal } from "../../entities/references.mts";
import { item } from "@dec-development/rimeweave/item";
import { place } from "../use.mts";
import { evil_crystals } from "../../creative.mts";

export const item_radiate_crystal = item("radiate_crystal", {
  creative: evil_crystals,
  stackedByData: false,
  glint: true,
  name: "辐射水晶",
  texture: "textures/items/radiate_crystal",
  maxStackSize: 64,
});

export const item_shadow_crystal = item("shadow_crystal", {
  creative: evil_crystals,
  stackedByData: false,
  entityPlacer: { entity: entity_shadow_crystal, useOn: [purpurSummoner], dispenseOn: [purpurSummoner] },
  glint: true,
  name: "暗影水晶",
  texture: "textures/items/shadow_crystal",
  maxStackSize: 1,
  onUseOnBlock(self, player, { block }) {
    place(self, player, block, { entity: entity_shadow_crystal }, [purpurSummoner]);
  },
});
