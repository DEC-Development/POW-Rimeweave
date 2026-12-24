import { spawnSync } from "node:child_process";
import { existsSync, globSync, mkdirSync } from "node:fs";
import { join, dirname, delimiter, resolve } from "node:path";
import { homedir } from "node:os";
import { root } from "./project.mjs";

// 每次在子进程中配置工具链，不修改用户的永久环境变量。
const env = { ...process.env };
const cache = join(root, ".rimeweave");
// 构建工具的临时文件留在项目所在盘，避免填满系统盘；不修改永久环境变量。
const temporary = join(cache, "tmp");
mkdirSync(temporary, { recursive: true });
env.TEMP = temporary;
env.TMP = temporary;
env.TMPDIR = temporary;
// 基岩和网易构建使用较小 Node 堆，降低 Windows 系统盘分页压力；Java 目标保留原上限。
// 如用户显式设置了堆大小，始终尊重其设置。
if (!/(?:^|\s)--max-old-space-size(?:=|\s)/.test(env.NODE_OPTIONS ?? "")) {
  const target = process.argv.slice(2).find(arg => ["bedrock", "levilamina", "netease", "fabric", "neoforge", "forge"].includes(arg));
  const heap = ["bedrock", "levilamina", "netease"].includes(target) ? 512 : 768;
  env.NODE_OPTIONS = [env.NODE_OPTIONS, `--max-old-space-size=${heap}`].filter(Boolean).join(" ");
}
const localClasspath = join(cache, "neo-classpath.txt");
if (existsSync(localClasspath)) env.RIMEWEAVE_NEOFORGE_CLASSPATH_FILE ??= localClasspath;
if (process.argv.includes("--offline")) env.RIMEWEAVE_OFFLINE = "1";

if (process.platform === "win32") {
  const jdk8 = globSync(join(cache, "jdk8/jdk1.8*"))[0];
  if (jdk8) env.JAVA8_HOME ??= jdk8;
  const jdk25 =
    env.JAVA25_HOME ?? globSync(join(homedir(), ".vscode/extensions/redhat.java-*/jre/25*"))[0];
  const homes = [env.JAVA_HOME, env.JAVA8_HOME, jdk25].filter(Boolean).join(",");
  if (homes)
    env.JAVA_TOOL_OPTIONS = [
      env.JAVA_TOOL_OPTIONS,
      "-Dorg.gradle.project.org.gradle.java.installations.paths=" + homes,
      "-Dorg.gradle.java.installations.paths=" + homes,
    ]
      .filter(Boolean)
      .join(" ");
  const git = spawnSync("where.exe", ["git"], { encoding: "utf8" }).stdout?.split(/\r?\n/)[0];
  const bin = git && resolve(dirname(git), "../mingw64/bin");
  env.Path = [
    bin && existsSync(bin) ? bin : undefined,
    env.Path ?? env.PATH,
    env.JAVA8_HOME && join(env.JAVA8_HOME, "bin"),
  ]
    .filter(Boolean)
    .join(delimiter);
}
const target = process.argv.slice(2).filter((arg) => arg !== "--offline");
const child = spawnSync(process.execPath, ["lib/cli.mts", "build", ...target, "--project", "dec"], {
  stdio: "inherit",
  cwd: resolve(root, ".."),
  env,
});
if (child.error) throw child.error;
process.exitCode = child.status ?? 1;
