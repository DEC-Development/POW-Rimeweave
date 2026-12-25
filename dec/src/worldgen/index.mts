import { defineWorldgen } from "@dec-development/rimeweave/worldgen";
import { cavePlants } from "./cave-plants.mts";
import { oreFeatures } from "./ores.mts";
import { surfaceFeatures } from "./overworld.mts";
import { structureProcessors } from "./processors.mts";
import { structureSets } from "./structure-sets.mts";
import { structureStarts } from "./structure-starts.mts";
import { structureChoices, structureFeatures, structureRules } from "./structures.mts";
import { templatePools } from "./template-pools.mts";

export default /* @__PURE__ */ defineWorldgen({
  cavePlants,
  oreFeatures,
  surfaceFeatures,
  structureProcessors,
  structureSets,
  structureStarts,
  structureChoices,
  structureFeatures,
  structureRules,
  templatePools,
});
