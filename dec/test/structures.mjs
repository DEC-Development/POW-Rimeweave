import { addBedrockStructures as addStructures } from "../../framework/lib/platforms/bedrock/vanilla-worldgen.mts";
import { declarations } from "./declarations.mjs";
import { root } from "./project.mjs";

export function addBedrockStructures(output, prefix) {
  addStructures(output, prefix, root, declarations.worldgen);
}
