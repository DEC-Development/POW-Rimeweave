import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// 当前项目资源的根目录。
export const root = fileURLToPath(new URL("../", import.meta.url));
export const json = path => JSON.parse(readFileSync(path, "utf8"));