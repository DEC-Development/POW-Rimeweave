import { readFileSync, readdirSync, mkdirSync, writeFileSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import JSON5 from "json5";

export const root = fileURLToPath(new URL("../", import.meta.url));
export const source = resolve(process.env.DEC_SOURCE ?? "E:/MCPEAddons/Dec");
export const bp = join(source, "DecIslandB");
export const rp = join(source, "DecIslandR");

export const read = (file) => readFileSync(file, "utf8").replace(/^\uFEFF/, "");
export function json(file) {
  // 原版定义含注释、末尾逗号。只读取数据，绝不执行包内代码。
  const raw = read(file);
  try {
    return JSON.parse(raw);
  } catch {
    try {
      return JSON5.parse(raw);
    } catch (error) {
      throw Error(file + " " + error);
    }
  }
}
export function files(base) {
  return readdirSync(base, { recursive: true, withFileTypes: true })
    .filter((d) => d.isFile())
    .map((d) =>
      join(d.parentPath, d.name)
        .slice(base.length + 1)
        .replaceAll("\\", "/"),
    )
    .sort();
}
export function definitions(base, directory, key) {
  return files(join(base, directory))
    .filter((name) => name.endsWith(".json"))
    .map((name) => {
      const path = directory + "/" + name;
      const doc = json(join(base, path));
      const data = key ? doc["minecraft:" + key] : doc;
      if (!data) throw Error("Missing " + key + " in " + path);
      const id = data.description?.identifier;
      return { path, doc, data, id, local: id?.split(":").at(-1), c: data.components ?? {} };
    });
}
export function write(path, text) {
  const dest = join(root, path);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, text);
}
