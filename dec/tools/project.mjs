import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// 构建阶段仅使用项目目录和严格 JSON。原包路径与 JSON5 解析只供对照工具使用。
export const root = fileURLToPath(new URL("../", import.meta.url));
export const json = path => JSON.parse(readFileSync(path, "utf8"));