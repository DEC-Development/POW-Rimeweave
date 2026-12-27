import { defineStructures } from "@dec-development/rimeweave/worldgen";
import "./cave-plants.mts";
import "./ores.mts";
import "./overworld.mts";
import "./mistvale.mts";
import { structureProcessors } from "./processors.mts";
import { structureSets } from "./structure-sets.mts";
import { structureStarts } from "./structure-starts.mts";
import { structureChoices, structureFeatures, structureRules } from "./structures.mts";
import { templatePools } from "./template-pools.mts";

export default /* @__PURE__ */ defineStructures({
  structureProcessors,
  structureSets,
  structureStarts,
  structureChoices,
  structureFeatures,
  structureRules,
  templatePools,
});
