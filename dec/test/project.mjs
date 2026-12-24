import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// 资源测试只读取项目内文件。
export const root = fileURLToPath(new URL("../", import.meta.url));
export const json = path => JSON.parse(readFileSync(path, "utf8"));