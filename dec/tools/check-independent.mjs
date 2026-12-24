// 验证构建是否仍读取外部原附加包。此检查不会移动、修改或删除原包。
// 用法：node dec/tools/check-independent.mjs [bedrock|levilamina|netease|fabric|neoforge|forge]
import { mkdirSync, mkdtempSync, rmdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { root } from "./project.mjs";

const targets = ["bedrock", "levilamina", "netease", "fabric", "neoforge", "forge"];
const target = process.argv[2] ?? "bedrock";
if (!targets.includes(target)) throw Error("未知平台：" + target);

// 指向一个不存在的子目录，避免依靠当前机器上的源文件产生假阳性。
const temporaryRoot = join(root, ".rimeweave", "tmp");
mkdirSync(temporaryRoot, { recursive: true });
const temp = mkdtempSync(join(temporaryRoot, "dec-independent-"));
try {
  const result = spawnSync(process.execPath, ["framework/lib/cli.mts", "build", "--project", "dec", target, ...process.argv.slice(3)], {
    cwd: resolve(root, ".."),
    env: { ...process.env, RIMEWEAVE_OFFLINE: "1", DEC_SOURCE: join(temp, "unavailable") },
    encoding: "utf8",
  });
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.error) throw result.error;
  if (result.status !== 0) {
    console.error("未通过独立构建检查：" + target + "。请检查以上失败原因。");
    process.exitCode = 1;
  } else {
    console.log("独立构建通过：" + target + "（未提供原附加包目录）。");
  }
} finally {
  rmdirSync(temp);
}
