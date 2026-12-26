import { join } from "node:path";
import { discoverDeclarations } from "../../framework/lib/compiler/declarations.mts";
import { root, json } from "./project.mjs";

const project = json(join(root, "rimeweave.json"));
export const declarations = await discoverDeclarations({ ...project, root, entry: join(root, project.entry) });
