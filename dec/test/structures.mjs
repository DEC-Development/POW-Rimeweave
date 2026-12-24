import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { root } from "./project.mjs";

// 二进制结构是项目资产；清单固定路径和内容，防止打包时遗漏或误用外部目录。
export function addBedrockStructures(output, prefix) {
  const base = join(root, "worldgen/bedrock");
  const manifest = JSON.parse(readFileSync(join(base, "structures.sha256.json"), "utf8"));
  for (const [name, hash] of Object.entries(manifest)) {
    if (!/^[a-zA-Z0-9_./-]+\.mcstructure$/.test(name) || name.split("/").includes(".."))
      throw Error("无效的结构模板路径：" + name);
    const data = readFileSync(join(base, "structures", name));
    if (createHash("sha256").update(data).digest("hex") !== hash)
      throw Error("结构模板与项目清单不符：" + name);
    output[prefix + "structures/" + name] = data;
  }
}
