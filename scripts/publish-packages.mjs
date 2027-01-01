import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

const dryRun = process.argv.includes("--dry-run");
const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
const npmToken = process.env.NPM_TOKEN;
let temporaryUserConfig;
let temporaryDirectory;

if (npmToken) {
  temporaryDirectory = mkdtempSync(join(tmpdir(), "alyra-npm-"));
  temporaryUserConfig = join(temporaryDirectory, "npmrc");
  writeFileSync(
    temporaryUserConfig,
    "//registry.npmjs.org/:_authToken=" + npmToken + "\n",
    { mode: 0o600 }
  );
}

process.on("exit", () => {
  if (temporaryDirectory) rmSync(temporaryDirectory, { recursive: true, force: true });
});

function publishArguments(extraArguments = []) {
  return temporaryUserConfig
    ? ["--userconfig", temporaryUserConfig, ...extraArguments]
    : extraArguments;
}

function run(command, argumentsList, options = {}) {
  if (process.platform === "win32") {
    return spawnSync(process.env.ComSpec ?? "cmd.exe", [
      "/d",
      "/s",
      "/c",
      [command, ...argumentsList].join(" ")
    ], options);
  }
  return spawnSync(command, argumentsList, options);
}

if (!dryRun) {
  const whoami = run(npmCommand, publishArguments(["whoami"]), { encoding: "utf8" });
  if (whoami.status !== 0) {
    console.error("npm oturumu veya NPM_TOKEN bulunamadi. npm login veya granular access token kullanin.");
    process.exit(1);
  }
  console.log(`npm kullanicisi: ${whoami.stdout.trim()}`);
}

for (const directory of readdirSync("packages", { withFileTypes: true })) {
  if (!directory.isDirectory()) continue;

  const packageDirectory = join("packages", directory.name);
  const packageJson = JSON.parse(readFileSync(join(packageDirectory, "package.json"), "utf8"));

  if (!dryRun) {
    const existing = run(
      npmCommand,
      publishArguments(["view", `${packageJson.name}@${packageJson.version}`, "version"]),
      { encoding: "utf8" }
    );
    if (existing.status === 0) {
      console.log(`Atilandi: ${packageJson.name}@${packageJson.version} zaten yayinlanmis.`);
      continue;
    }
  }

  const argumentsList = publishArguments(["publish", "--access", "public"]);
  if (dryRun) argumentsList.push("--dry-run");

  console.log(`${dryRun ? "Kontrol" : "Yayinlama"}: ${packageJson.name}@${packageJson.version}`);
  const result = run(npmCommand, argumentsList, {
    cwd: packageDirectory,
    stdio: "inherit"
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
