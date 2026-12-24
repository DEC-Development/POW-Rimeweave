import { readFileSync } from "node:fs";
import { join } from "node:path";
import { root } from "./project.mjs";

/** 项目本地化优先，框架提供的额外键随后补充。 */
export function mergeBedrockLocales(output, prefix, generated = output) {
  for (const locale of ["zh_CN", "en_US"]) {
    const path = prefix + "texts/" + locale + ".lang";
    const authored = readFileSync(join(root, "locales/bedrock", locale + ".lang"), "utf8");
    const keys = new Set(authored.split(/\r?\n/).map(line => line.split("=")[0]));
    const additions = Buffer.from(generated[path] ?? "").toString("utf8")
      .split(/\r?\n/).filter(line => line && !keys.has(line.split("=")[0]));
    output[path] = authored.trimEnd() + "\n" + additions.join("\n") + "\n";
  }
}
