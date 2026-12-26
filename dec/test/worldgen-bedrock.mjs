import * as bedrock from "../../framework/lib/platforms/bedrock/vanilla-worldgen.mts";
import { declarations } from "./declarations.mjs";
const data = declarations.worldgen;

const emit = renderer => (output, prefix) => renderer(output, prefix, "dec:", data);

export const addBedrockSurfaceFeatures = emit(bedrock.addBedrockSurfaceFeatures);
export const addBedrockOres = emit(bedrock.addBedrockOres);
export const addBedrockStructureFeatures = emit(bedrock.addBedrockStructureFeatures);
export const addBedrockUndergroundFeatures = emit(bedrock.addBedrockUndergroundFeatures);
export const addBedrockProcessors = emit(bedrock.addBedrockProcessors);
export const addBedrockStructureSets = emit(bedrock.addBedrockStructureSets);
export const addBedrockTemplatePools = emit(bedrock.addBedrockTemplatePools);
export const addBedrockStructureStarts = emit(bedrock.addBedrockStructureStarts);
